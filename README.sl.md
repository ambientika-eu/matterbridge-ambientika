🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · **SL**

# matterbridge-ambientika

Vtičnik za [Matterbridge](https://github.com/Luligu/matterbridge) za decentralne prezračevalne naprave z rekuperacijo toplote **Ambientika**. Vsaka naprava vašega računa Ambientika se prikaže v krmilniku Matter, s katerim seznanite Matterbridge, na primer Apple Home, Google Home, Amazon Alexa, SmartThings ali Home Assistant. Razvija in vzdržuje **Südwind GmbH** (SUEDWIND S.R.L.), Eppan, Južna Tirolska, proizvajalec naprav Ambientika.

## Kaj se prikaže v Matter

- **Ventilator:** izklop, nizka, srednja, visoka stopnja in samodejno, s trenutno stopnjo
- **Senzorji:** temperatura, vlažnost zraka, kakovost zraka
- **Izbira načina:** način delovanja naprave. Ne prikaže je vsak krmilnik; Apple Home je ne prikaže.

**Povezane naprave:** Slave deluje z napravo Master svojega območja. Način delovanja nastavite na napravi Master.

## Pogoji

- Naprave so **nastavljene v aplikaciji Ambientika** in tam delujejo.

## Namestitev

1. Namestite [Matterbridge](https://matterbridge.io) (na voljo tudi kot dodatek za Home Assistant) in odprite njegov vmesnik.
2. Pod **Install plugins** vnesite `matterbridge-ambientika` in izberite **Install**.
3. V nastavitve vtičnika vnesite e-poštni naslov in geslo aplikacije Ambientika, shranite in znova zaženite Matterbridge.
4. Matterbridge seznanite s svojim krmilnikom s kodo QR v vmesniku, če tega še niste storili. Naprave se tam prikažejo po ponovnem zagonu.

## Z oblakom ali brez njega

Naprave se berejo in upravljajo prek oblaka Ambientika, z istim računom kot aplikacija Ambientika. Potrebujejo svojo povezavo Wi-Fi, potrebna je tudi internetna povezava. Od različice 1.2.0 vtičnik deluje tudi brez oblaka: v nastavitvah vtičnika v polje »Without the cloud: MQTT broker« vnesite naslov svojega posrednika MQTT, na primer `192.168.1.10`. Vtičnik nato naprave bere in upravlja prek tega posrednika; e-poštni naslov in geslo nista potrebna.

Za napredne uporabnike, ki želijo biti neodvisni od naših strežnikov, je na voljo [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): v lokalnem načinu naprave komunicirajo neposredno z vašim domačim strežnikom, povsem brez oblaka. V ta namen v Local App nastavite `HA_DISCOVERY_PROFILE=addon`. Brez oblaka deluje s Home Assistantom, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBrokerjem, Node-RED, Loxone, openHAB in KNX.

## Več

- To so kratka navodila. Vse nastavitve, vrednosti in celotno odpravljanje težav so v [angleških navodilih](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Tloris s tokom zraka:** brezplačna [spletna aplikacija Ambientika](https://app.ambientika.it) prikazuje naprave na vašem tlorisu in zrak, ki se giblje med njimi. Prijavite se z istim računom Ambientika.
- Podpora: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter je blagovna znamka združenja Connectivity Standards Alliance. Ta vtičnik ni certificiran s strani združenja; deluje na Matterbridge, odprtokodnem projektu.
