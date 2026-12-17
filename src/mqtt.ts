/**
 * The units without the Ambientika cloud: through an MQTT broker.
 *
 * AmbientikaMqtt offers the same calls as the client for the cloud (cloud.ts), so the
 * rest of the plugin does not notice the difference. It reads the topics of
 *
 *   - the Ambientika Local App in local mode (HA_DISCOVERY_PROFILE=addon): the units talk
 *     to a home server directly, nothing passes through the cloud, and
 *   - the Ambientika MQTT Bridge.
 *
 *   <prefix>/<serial>/state           JSON with all values of a unit (retained)
 *   <prefix>/<serial>/availability    online | offline (retained)
 *   <prefix>/bridge/availability      online | offline (retained)
 *   homeassistant/button/+/config     carries the room name of a unit (retained)
 *   <prefix>/<serial>/set/<attribute> commands
 *
 * MqttClient is a small client for MQTT 3.1.1 written with the net and tls modules of
 * Node.js only: connect, subscribe, publish and receive with QoS 0, keep-alive. That is
 * all this plugin needs, and it keeps the plugin free of further packages.
 *
 * @file mqtt.ts
 * @author Südwind GmbH
 * @license MIT
 */

import { EventEmitter } from 'node:events';
import net from 'node:net';
import tls from 'node:tls';

import { CloudError, FAN_SPEEDS, HUMIDITY_LEVELS, LIGHT_SENSOR_LEVELS, OPERATING_MODES, type Unit, type UnitMode, type UnitStatus } from './cloud.js';

const DEFAULT_PREFIX = 'ambientika';
const DEFAULT_DISCOVERY = 'homeassistant';
/** Seconds between two keep-alive packets. */
const KEEPALIVE_S = 30;
/** Largest packet that is read. A state message has about one kilobyte. */
const MAX_PACKET = 1024 * 1024;
/** A command not reported by the unit within that time is no longer assumed. */
const PENDING_MS = 120 * 1000;
/** An object, so that the tests can shorten it. */
export const MQTT_TIMING = {
  /** milliseconds the retained messages get to arrive after subscribing */
  settleMs: 1500,
};

const CONNACK_TEXT: Record<number, string> = {
  1: 'the MQTT broker does not support this protocol version',
  2: 'the MQTT broker did not accept the client name',
  3: 'the MQTT broker is not available',
  4: 'the MQTT broker did not accept user name and password',
  5: 'the MQTT broker did not accept user name and password',
};

/** Where a broker is, as parseBroker reads it. */
export interface BrokerTarget {
  host: string;
  port: number;
  secure: boolean;
  /** the address without a user name, for the log */
  label: string;
  username?: string;
}

/**
 * A text as MQTT sends it: two bytes of length, then UTF-8.
 *
 * @param {string} text - The text.
 * @returns {Buffer} The bytes.
 */
function str(text: string): Buffer {
  const body = Buffer.from(text, 'utf8');
  const head = Buffer.alloc(2);
  head.writeUInt16BE(body.length);
  return Buffer.concat([head, body]);
}

/**
 * A packet: first byte, length, body.
 *
 * @param {number} first - Type and flags.
 * @param {Buffer} body - What follows the length.
 * @returns {Buffer} The packet.
 */
function packet(first: number, body: Buffer): Buffer {
  const length: number[] = [];
  let n = body.length;
  do {
    let digit = n % 128;
    n = Math.floor(n / 128);
    if (n > 0) digit += 128;
    length.push(digit);
  } while (n > 0);
  return Buffer.concat([Buffer.from([first, ...length]), body]);
}

/**
 * Address of a broker as the user may enter it: "192.168.1.10", "192.168.1.10:1884",
 * "mqtt://host", "mqtts://host:8883", with a user name "mqtt://user@host".
 *
 * @param {unknown} value - What was entered.
 * @returns {BrokerTarget | null} The broker, or null when the address cannot be read.
 */
export function parseBroker(value: unknown): BrokerTarget | null {
  if (typeof value !== 'string') return null;
  let text = value.trim();
  if (text === '') return null;
  let secure = false;
  const scheme = /^([a-z][a-z0-9+.-]*):\/\//i.exec(text);
  if (scheme) {
    const s = scheme[1].toLowerCase();
    if (s === 'mqtts' || s === 'ssl' || s === 'tls') secure = true;
    else if (s !== 'mqtt' && s !== 'tcp') return null;
    text = text.slice(scheme[0].length);
  }
  text = text.replace(/\/+$/, '');
  let username: string | undefined;
  const at = text.lastIndexOf('@');
  if (at >= 0) {
    username = text.slice(0, at);
    text = text.slice(at + 1);
    try {
      username = decodeURIComponent(username);
    } catch {
      // taken as written
    }
    if (username === '' || /[\s:]/.test(username)) return null;
  }
  let host: string;
  let port = secure ? 8883 : 1883;
  const v6 = /^\[([0-9a-f:.]+)\](?::(\d+))?$/i.exec(text);
  const plain = /^([^:\s/]+)(?::(\d+))?$/.exec(text);
  if (v6) {
    host = v6[1];
    if (v6[2]) port = Number(v6[2]);
  } else if (plain) {
    host = plain[1];
    if (plain[2]) port = Number(plain[2]);
  } else {
    return null;
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
  const shown = host.includes(':') ? `[${host}]` : host;
  const target: BrokerTarget = { host, port, secure, label: `${secure ? 'mqtts' : 'mqtt'}://${shown}:${port}` };
  if (username !== undefined) target.username = username;
  return target;
}

interface ClientOptions extends BrokerTarget {
  password?: string;
  timeoutMs?: number;
}

export class MqttClient extends EventEmitter {
  connected = false;
  private socket: net.Socket | null = null;
  private buffer: Buffer = Buffer.alloc(0);
  private ping: NodeJS.Timeout | null = null;
  private lastHeard = 0;
  private packetId = 0;

  constructor(private readonly options: ClientOptions) {
    super();
  }

  /**
   * Connects to the broker.
   *
   * @returns {Promise<void>} Resolves when the broker has accepted the connection.
   */
  async connect(): Promise<void> {
    const o = this.options;
    const timeoutMs = o.timeoutMs ?? 20000;
    await new Promise<void>((resolve, reject) => {
      let settled = false;
      let timer: NodeJS.Timeout | undefined;
      const done = (error?: CloudError): void => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (error) {
          this.drop();
          reject(error);
        } else {
          resolve();
        }
      };
      const socket = o.secure ? tls.connect({ host: o.host, port: o.port, servername: net.isIP(o.host) ? undefined : o.host }) : net.connect({ host: o.host, port: o.port });
      this.socket = socket;
      this.buffer = Buffer.alloc(0);
      timer = setTimeout(() => {
        done(new CloudError(`no answer from the MQTT broker within ${Math.round(timeoutMs / 1000)} seconds`, { kind: 'timeout' }));
      }, timeoutMs);
      socket.setNoDelay(true);
      socket.once(o.secure ? 'secureConnect' : 'connect', () => {
        let flags = 2; // clean session
        const parts = [str(`ambientika-${Math.random().toString(16).slice(2, 12)}`)];
        if (o.username) {
          flags += 128;
          parts.push(str(o.username));
          if (o.password) {
            flags += 64;
            parts.push(str(o.password));
          }
        }
        const head = Buffer.concat([str('MQTT'), Buffer.from([4, flags, Math.floor(KEEPALIVE_S / 256), KEEPALIVE_S % 256])]);
        socket.write(packet(0x10, Buffer.concat([head, ...parts])));
      });
      socket.on('data', (chunk: Buffer) => {
        this.lastHeard = Date.now();
        this.buffer = this.buffer.length > 0 ? Buffer.concat([this.buffer, chunk]) : chunk;
        try {
          this.read((code) => {
            if (code === 0) {
              this.connected = true;
              this.ping = setInterval(
                () => {
                  this.keepAlive();
                },
                (KEEPALIVE_S * 1000) / 2,
              );
              this.ping.unref();
              done();
            } else {
              done(new CloudError(CONNACK_TEXT[code] ?? `the MQTT broker refused the connection (code ${code})`, { kind: code === 4 || code === 5 ? 'auth' : 'network' }));
            }
          });
        } catch {
          this.drop();
          done(new CloudError('the MQTT broker sent data that cannot be read', { kind: 'format' }));
        }
      });
      socket.on('error', (e: NodeJS.ErrnoException) => {
        done(new CloudError(`no connection to the MQTT broker (${e.code ?? e.message})`, { kind: 'network' }));
      });
      socket.on('close', () => {
        if (this.socket === socket) this.drop();
        done(new CloudError('the MQTT broker closed the connection', { kind: 'network' }));
      });
    });
  }

  /**
   * Reads the complete packets in the buffer.
   *
   * @param {(code: number) => void} onConnack - Called with the answer of the broker to the connection.
   */
  private read(onConnack: (code: number) => void): void {
    for (;;) {
      const buf = this.buffer;
      if (buf.length < 2) return;
      let length = 0;
      let used = 1;
      let factor = 1;
      for (;;) {
        if (used >= buf.length) return; // length not complete yet
        const digit = buf[used++];
        length += (digit % 128) * factor;
        if (digit < 128) break;
        factor *= 128;
        if (factor > 128 * 128 * 128) throw new Error('length');
      }
      if (length > MAX_PACKET) throw new Error('too long');
      if (buf.length < used + length) return;
      const body = buf.subarray(used, used + length);
      const type = Math.floor(buf[0] / 16);
      this.buffer = buf.subarray(used + length);
      if (type === 2) {
        onConnack(body.length >= 2 ? body[1] : 255);
      } else if (type === 3) {
        const qos = Math.floor(buf[0] / 2) % 4;
        if (body.length < 2) throw new Error('publish');
        let at = 2 + body.readUInt16BE(0);
        if (body.length < at + (qos > 0 ? 2 : 0)) throw new Error('publish');
        const topic = body.toString('utf8', 2, at);
        if (qos > 0) {
          if (qos === 1 && this.socket) this.socket.write(Buffer.from([0x40, 0x02, body[at], body[at + 1]]));
          at += 2;
        }
        this.emit('message', topic, body.toString('utf8', at));
      }
      // SUBACK, PINGRESP and the rest need no answer
    }
  }

  private keepAlive(): void {
    if (!this.connected || !this.socket) return;
    if (Date.now() - this.lastHeard > KEEPALIVE_S * 1500) {
      this.socket.destroy(); // the broker fell silent: 'close' follows
      return;
    }
    this.socket.write(Buffer.from([0xc0, 0x00]));
  }

  /**
   * Subscribes with QoS 0.
   *
   * @param {string[]} topics - The topic filters.
   */
  subscribe(topics: string[]): void {
    if (!this.connected || !this.socket) return;
    this.packetId = (this.packetId % 65535) + 1;
    const id = Buffer.alloc(2);
    id.writeUInt16BE(this.packetId);
    this.socket.write(packet(0x82, Buffer.concat([id, ...topics.map((t) => Buffer.concat([str(t), Buffer.from([0])]))])));
  }

  /**
   * Publishes with QoS 0.
   *
   * @param {string} topic - The topic.
   * @param {string} payload - The message.
   * @returns {boolean} False when there is no connection.
   */
  publish(topic: string, payload: string): boolean {
    if (!this.connected || !this.socket) return false;
    this.socket.write(packet(0x30, Buffer.concat([str(topic), Buffer.from(payload, 'utf8')])));
    return true;
  }

  private drop(): void {
    if (this.ping) clearInterval(this.ping);
    this.ping = null;
    this.connected = false;
    const socket = this.socket;
    this.socket = null;
    if (socket) socket.destroy();
  }

  /** Ends the connection. */
  close(): void {
    if (this.connected && this.socket) this.socket.write(Buffer.from([0xe0, 0x00]));
    this.drop();
  }
}

const SERIAL = /^[A-Za-z0-9_-]{4,40}$/;
const NOT_UNITS = new Set(['bridge', 'neuracell', 'radon', 'dewpoint', 'weather']);
type State = Record<string, unknown>;

/**
 * A value of a state message as a text.
 *
 * @param {unknown} value - The value.
 * @returns {string | undefined} The text, undefined for everything else.
 */
function text(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

/**
 * A value of a state message as a number.
 *
 * @param {unknown} value - The value.
 * @returns {number | undefined} The number, undefined for everything else.
 */
function num(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

/**
 * The values of a state message in the form of a status packet of the cloud.
 *
 * @param {State} state - The state message of the bridge.
 * @returns {UnitStatus} The status packet.
 */
export function toPacket(state: State): UnitStatus {
  return {
    operatingMode: text(state.operating_mode) ?? '',
    fanSpeed: text(state.fan_speed),
    humidityLevel: text(state.humidity_level),
    lightSensorLevel: text(state.light_sensor_level),
    temperature: num(state.temperature),
    humidity: num(state.humidity),
    airQuality: text(state.air_quality),
    humidityAlarm: state.humidity_alarm === true,
    filtersStatus: text(state.filters_status),
    nightAlarm: state.night_alarm === true,
    deviceRole: text(state.device_role),
    lastOperatingMode: text(state.last_operating_mode),
  };
}

export interface MqttOptions {
  broker: unknown;
  username?: string;
  password?: string;
  prefix?: string;
  timeoutS?: number;
}

export class AmbientikaMqtt {
  /** the address of the broker, for the log */
  readonly host: string;
  /** Set to null by the plugin to have the connection checked before the next call. */
  token: string | null = null;
  private readonly target: BrokerTarget | null;
  private readonly username: string;
  private readonly password: string;
  private readonly prefix: string;
  private readonly timeoutMs: number;
  private client: MqttClient | null = null;
  private connecting: Promise<void> | null = null;
  private closed = false;
  /** serial -> last state message */
  private readonly states = new Map<string, State>();
  /** serial -> room name */
  private readonly names = new Map<string, string>();
  /** serial -> false while the bridge reports the unit offline */
  private readonly online = new Map<string, boolean>();
  private bridgeOnline: boolean | null = null;
  /** serial -> attribute -> what was sent and not reported by the unit yet */
  private readonly pending = new Map<string, Map<string, { value: string; at: number }>>();

  constructor(options: MqttOptions) {
    this.target = parseBroker(options.broker);
    this.host = this.target ? this.target.label : String(options.broker);
    const given = options.username ?? '';
    this.username = given === '' ? (this.target?.username ?? '') : given;
    this.password = options.password ?? '';
    this.prefix = (options.prefix ?? DEFAULT_PREFIX).replace(/^\/+|\/+$/g, '') || DEFAULT_PREFIX;
    this.timeoutMs = (options.timeoutS !== undefined && options.timeoutS > 0 ? options.timeoutS : 20) * 1000;
  }

  /** Ends the connection; nothing is sent afterwards. */
  close(): void {
    this.closed = true;
    if (this.client) this.client.close();
    this.client = null;
  }

  /**
   * Connects to the broker and waits for the messages it keeps.
   *
   * @returns {Promise<void>} Resolves when the units are known.
   */
  async signIn(): Promise<void> {
    if (this.closed) throw new CloudError('the plugin is stopping', { kind: 'network' });
    const target = this.target;
    if (!target) throw new CloudError(`the address of the MQTT broker cannot be read: "${this.host}"`, { kind: 'format' });
    if (this.client?.connected) {
      this.token = 'mqtt';
      return;
    }
    this.connecting ??= (async (): Promise<void> => {
      if (this.client) this.client.close();
      const client = new MqttClient({ ...target, username: this.username, password: this.password, timeoutMs: this.timeoutMs });
      this.client = client;
      client.on('message', (topic: string, message: string) => {
        this.take(topic, message);
      });
      // What the broker keeps is sent again after the next connection: nothing old stays.
      this.states.clear();
      this.online.clear();
      this.bridgeOnline = null;
      await client.connect();
      if (this.closed) {
        client.close();
        throw new CloudError('the plugin is stopping', { kind: 'network' });
      }
      client.subscribe([`${DEFAULT_DISCOVERY}/button/+/config`, `${this.prefix}/+/availability`, `${this.prefix}/+/state`]);
      await new Promise<void>((resolve) => {
        setTimeout(resolve, MQTT_TIMING.settleMs);
      });
      this.token = 'mqtt';
    })().finally(() => {
      this.connecting = null;
    });
    await this.connecting;
  }

  /**
   * One message of the broker.
   *
   * @param {string} topic - Its topic.
   * @param {string} message - Its payload.
   */
  private take(topic: string, message: string): void {
    if (topic.startsWith(`${DEFAULT_DISCOVERY}/`)) {
      const device = parse(message)?.device;
      if (!isState(device)) return;
      const ids = device.identifiers;
      const serial: unknown = Array.isArray(ids) ? ids[0] : undefined;
      const name = text(device.name)?.trim() ?? '';
      if (typeof serial === 'string' && name !== '') this.names.set(serial, name.slice(0, 120));
      return;
    }
    if (!topic.startsWith(`${this.prefix}/`)) return;
    const parts = topic.slice(this.prefix.length + 1).split('/');
    if (parts.length !== 2) return;
    const [serial, what] = parts;
    if (serial === 'bridge') {
      if (what === 'availability') this.bridgeOnline = message.trim().toLowerCase() === 'online';
      return;
    }
    if (NOT_UNITS.has(serial) || !SERIAL.test(serial)) return;
    if (what === 'availability') {
      this.online.set(serial, message.trim().toLowerCase() === 'online');
    } else if (what === 'state') {
      const data = parse(message) ?? {};
      if (typeof data.operating_mode !== 'string') return;
      this.states.set(serial, data);
      const pending = this.pending.get(serial);
      if (pending) {
        for (const [key, entry] of pending) {
          if (data[key] === entry.value || Date.now() - entry.at > PENDING_MS) pending.delete(key);
        }
      }
    }
  }

  /**
   * The units the bridge reports.
   *
   * @returns {Promise<Unit[]>} The units, sorted by serial number.
   */
  async units(): Promise<Unit[]> {
    await this.signIn();
    if (this.states.size === 0 && this.bridgeOnline === null) {
      // Nothing at all under this prefix: wrong broker, wrong prefix, or no bridge running.
      throw new CloudError(
        `no Ambientika units on the MQTT broker (nothing under "${this.prefix}/"). Is the Ambientika Local App or the MQTT Bridge running and using this broker?`,
        {
          kind: 'network',
        },
      );
    }
    const units: Unit[] = [];
    for (const [serial, state] of this.states) {
      const name = this.names.get(serial) ?? '';
      const zone = num(state.zone_index);
      units.push({
        serial,
        name,
        role: text(state.device_role) ?? '',
        zone: zone !== undefined && Number.isInteger(zone) ? zone : null,
        type: '',
        room: name,
        house: '',
        houseId: 'mqtt',
      });
    }
    return units.toSorted((a, b) => (a.serial < b.serial ? -1 : 1));
  }

  /**
   * The last status the bridge reported for a unit.
   *
   * @param {string} serial - Serial number of the unit.
   * @returns {Promise<UnitStatus>} The status packet.
   */
  async status(serial: string): Promise<UnitStatus> {
    await this.signIn();
    if (this.bridgeOnline === false) throw new CloudError('the bridge is offline', { kind: 'network' });
    const state = this.states.get(serial);
    // Marked like an answer about this one unit (as the cloud gives with a status below 500):
    // the unit is not reachable, the broker and the bridge are.
    if (!state) throw new CloudError('no status of this unit on the MQTT broker', { status: 404, kind: 'http' });
    if (this.online.get(serial) === false) throw new CloudError('the bridge reports the unit offline', { status: 404, kind: 'http' });
    return toPacket(state);
  }

  private send(serial: string, attribute: string, value: string): void {
    if (!this.client?.publish(`${this.prefix}/${serial}/set/${attribute}`, value)) {
      throw new CloudError('no connection to the MQTT broker', { kind: 'network' });
    }
  }

  /**
   * Sets mode, fan step, humidity level and light sensor of a unit.
   *
   * @param {string} serial - Serial number of the unit.
   * @param {UnitMode} mode - The settings by name; without a light sensor level the unit keeps its own.
   * @returns {Promise<void>} Resolves when the command is on its way to the bridge.
   */
  async changeMode(serial: string, mode: UnitMode): Promise<void> {
    const known = (list: readonly string[], value: string): boolean => list.includes(value);
    if (!known(OPERATING_MODES, mode.operatingMode) || !known(FAN_SPEEDS, mode.fanSpeed) || !known(HUMIDITY_LEVELS, mode.humidityLevel)) {
      throw new CloudError('this combination cannot be sent', { kind: 'format' });
    }
    await this.signIn();
    const wanted: Array<[string, string]> = [
      ['operating_mode', mode.operatingMode],
      ['fan_speed', mode.fanSpeed],
      ['humidity_level', mode.humidityLevel],
    ];
    if (mode.lightSensorLevel !== undefined && (LIGHT_SENSOR_LEVELS as readonly string[]).indexOf(mode.lightSensorLevel) > 0)
      wanted.push(['light_sensor_level', mode.lightSensorLevel]);
    // Only what differs from the unit's state and from what was sent a moment ago goes out:
    // the bridge puts the single settings together again.
    const state = this.states.get(serial) ?? {};
    const pending = this.pending.get(serial) ?? new Map<string, { value: string; at: number }>();
    this.pending.set(serial, pending);
    const now = Date.now();
    let sent = 0;
    for (const [key, value] of wanted) {
      const entry = pending.get(key);
      const current = entry && now - entry.at <= PENDING_MS ? entry.value : state[key];
      if (current === value) continue;
      this.send(serial, key, value);
      pending.set(key, { value, at: now });
      sent++;
    }
    // The same combination again still sends the mode, so a command is never swallowed.
    if (sent === 0) this.send(serial, 'operating_mode', mode.operatingMode);
  }
}

/**
 * True for an object with named values.
 *
 * @param {unknown} value - Anything.
 * @returns {boolean} Whether it is one.
 */
function isState(value: unknown): value is State {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * A JSON message of the broker.
 *
 * @param {string} message - The payload.
 * @returns {State | null} The object, or null when the payload is something else.
 */
function parse(message: string): State | null {
  try {
    const data: unknown = JSON.parse(message);
    return isState(data) ? data : null;
  } catch {
    return null;
  }
}
