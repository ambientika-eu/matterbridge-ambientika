🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · **NL** · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

[Matterbridge](https://github.com/Luligu/matterbridge)-plugin voor de decentrale ventilatie-units met warmteterugwinning van **Ambientika**. Elke unit van uw Ambientika-account verschijnt in de Matter-controller waarmee u Matterbridge koppelt, bijvoorbeeld Apple Home, Google Home, Amazon Alexa, SmartThings of Home Assistant. Ontwikkeld en onderhouden door **Südwind GmbH** (SUEDWIND S.R.L.), Eppan, Zuid-Tirol, de fabrikant van Ambientika.

## Wat in Matter verschijnt

- **Ventilator:** uit, laag, midden, hoog en automatisch, met de actuele stand
- **Sensoren:** temperatuur, luchtvochtigheid, luchtkwaliteit
- **Moduskeuze:** de bedrijfsmodus van de unit. Niet elke controller toont die; Apple Home toont die niet.

**Gekoppelde units:** een Slave werkt met de Master van zijn zone. Stel de bedrijfsmodus in op de Master.

## Voorwaarden

- De units zijn **ingesteld in de Ambientika-app** en werken daar.

## Installatie

1. Installeer [Matterbridge](https://matterbridge.io) (ook beschikbaar als Home Assistant-add-on) en open de interface.
2. Voer onder **Install plugins** `matterbridge-ambientika` in en kies **Install**.
3. Vul in de instellingen van de plugin het e-mailadres en wachtwoord van de Ambientika-app in, sla op en start Matterbridge opnieuw.
4. Koppel Matterbridge met uw controller via de QR-code van de interface, als u dat nog niet hebt gedaan. De units verschijnen daar na de herstart.

## Met of zonder cloud

De units worden via de Ambientika-cloud uitgelezen en bestuurd, met hetzelfde account als de Ambientika-app. Ze hebben hun wifiverbinding nodig, en een internetverbinding is vereist. Sinds versie 1.2.0 werkt de plugin ook zonder cloud: vul in de instellingen van de plugin bij “Without the cloud: MQTT broker” het adres van uw MQTT-broker in, bijvoorbeeld `192.168.1.10`. De plugin leest en bedient de units dan via die broker; e-mailadres en wachtwoord zijn niet nodig.

Voor gevorderde gebruikers die onafhankelijk van onze servers willen zijn, is er de [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): in de lokale modus communiceren de units rechtstreeks met uw thuisserver, volledig zonder cloud. Stel daarvoor in de Local App `HA_DISCOVERY_PROFILE=addon` in. Zonder cloud werkt ze met Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB en KNX.

## Meer

- Dit is de korte handleiding. Alle instellingen, waarden en de volledige probleemoplossing staan in de [Engelse handleiding](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Plattegrond met luchtstroom:** de gratis [Ambientika-webapp](https://app.ambientika.it) toont de units op uw eigen plattegrond en de lucht die ertussen stroomt. U meldt zich aan met hetzelfde Ambientika-account.
- Ondersteuning: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter is een merk van de Connectivity Standards Alliance. Deze plugin is niet door de Alliance gecertificeerd; hij draait op Matterbridge, een opensourceproject.
