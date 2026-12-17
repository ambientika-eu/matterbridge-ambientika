🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · **DE** · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

[Matterbridge](https://github.com/Luligu/matterbridge)-Plugin für die dezentralen Lüftungsgeräte mit Wärmerückgewinnung von **Ambientika**. Jedes Gerät Ihres Ambientika-Kontos erscheint in dem Matter-Controller, mit dem Sie Matterbridge koppeln, zum Beispiel Apple Home, Google Home, Amazon Alexa, SmartThings oder Home Assistant. Entwickelt und gepflegt von der **Südwind GmbH** (SUEDWIND S.R.L.), Eppan, Südtirol, dem Hersteller von Ambientika.

## Was in Matter erscheint

- **Lüfter:** Aus, niedrig, mittel, hoch und Automatik, mit der aktuellen Stufe
- **Sensoren:** Temperatur, Luftfeuchtigkeit, Luftqualität
- **Betriebsart als Auswahl:** die Betriebsart des Geräts. Nicht jeder Controller zeigt sie an; Apple Home zeigt sie nicht.

**Gekoppelte Geräte:** Ein Slave läuft mit dem Master seiner Zone. Stellen Sie die Betriebsart am Master ein.

## Voraussetzungen

- Die Geräte sind **in der Ambientika App eingerichtet** und laufen dort.

## Installation

1. [Matterbridge](https://matterbridge.io) installieren (auch als Home-Assistant-Add-on erhältlich) und seine Oberfläche öffnen.
2. Unter **Install plugins** `matterbridge-ambientika` eingeben und **Install** wählen.
3. In den Einstellungen des Plugins E-Mail-Adresse und Passwort der Ambientika App eintragen, speichern und Matterbridge neu starten.
4. Matterbridge mit dem QR-Code der Oberfläche mit Ihrem Controller koppeln, falls noch nicht geschehen. Die Geräte erscheinen dort nach dem Neustart.

## Mit oder ohne Cloud

Die Geräte werden über die Ambientika Cloud gelesen und gesteuert, mit demselben Konto wie in der Ambientika App. Sie brauchen ihre WLAN-Verbindung, und eine Internetverbindung ist nötig. Seit Version 1.2.0 funktioniert das Plugin auch ohne Cloud: Tragen Sie in den Einstellungen des Plugins unter „Without the cloud: MQTT broker“ die Adresse Ihres MQTT-Brokers ein, zum Beispiel `192.168.1.10`. Das Plugin liest und steuert die Geräte dann über diesen Broker; E-Mail-Adresse und Passwort werden nicht gebraucht.

Für Power-User, die unabhängig von unseren Servern sein wollen, gibt es die [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): In ihrem lokalen Modus sprechen die Geräte direkt mit Ihrem Heimserver, komplett ohne Cloud. Stellen Sie dafür in der Local App `HA_DISCOVERY_PROFILE=addon` ein. Ohne Cloud funktioniert sie mit Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB und KNX.

## Mehr

- Dies ist die Kurzanleitung. Alle Einstellungen, Werte und die vollständige Fehlersuche stehen in der [englischen Anleitung](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Grundriss mit Luftströmung:** Die kostenlose [Ambientika Web-App](https://app.ambientika.it) zeigt die Geräte im eigenen Grundriss und die Luft, die zwischen ihnen strömt. Angemeldet wird mit demselben Ambientika-Konto.
- Support: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter ist eine Marke der Connectivity Standards Alliance. Dieses Plugin ist nicht von der Alliance zertifiziert; es läuft auf Matterbridge, einem Open-Source-Projekt.
