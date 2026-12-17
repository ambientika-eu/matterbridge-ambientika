# Changelog

All notable changes to this project are documented in this file.

## [1.2.0] - 2026-12-17

### Added

- Without the cloud, for power users: the plugin can read and control the units through an MQTT broker instead of the Ambientika cloud - the broker of the [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app) in local mode (`HA_DISCOVERY_PROFILE=addon`) or of the Ambientika MQTT Bridge. Set in the settings of the plugin: "Without the cloud: MQTT broker", optionally the user name and password of the broker. E-mail address and password of the Ambientika app are then not needed.
- The client for the broker is written with the net and tls modules of Node.js only (MQTT 3.1.1), so the plugin stays free of further packages.

## [1.1.0] - 2026-11-25

### Changed

- The rules of the Ambientika MQTT Bridge, so that Matter, Home Assistant, ioBroker and Homey show the same values.
- A Slave is shown with the operating mode of its zone Master; the role a unit reports itself counts.
- A single impossible temperature or humidity reading is held back; a saturated humidity sensor reads 100 %.
- A command stays shown until the unit reports it, for up to two minutes; the log says so when a unit never does.
- A fixed fan step out of Night, Away or Surveillance changes to manual heat recovery, as out of Smart and Auto.
- After a sign-in that was not accepted the next one comes after a minute, then later each time (30 minutes at most).

## [1.0.0] - 2026-11-21

### Added

- Every Ambientika unit of the account as a bridged fan with temperature, humidity and air quality.
- The operating modes of the unit as a mode selection.
- Sign-in with the e-mail address and password of the Ambientika app; the sign-in is renewed on its own.
- The units of the last run are there at once after a restart, also while the Ambientika cloud cannot be reached.
- White list and black list for units.
