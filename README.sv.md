🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · **SV** · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

[Matterbridge](https://github.com/Luligu/matterbridge)-plugin för **Ambientikas** decentrala ventilationsaggregat med värmeåtervinning. Varje aggregat i ditt Ambientika-konto visas i den Matter-kontroller som du parar ihop Matterbridge med, till exempel Apple Home, Google Home, Amazon Alexa, SmartThings eller Home Assistant. Utvecklad och underhållen av **Südwind GmbH** (SUEDWIND S.R.L.), Eppan, Sydtyrolen, tillverkaren av Ambientika.

## Det här visas i Matter

- **Fläkt:** av, låg, medel, hög och automatik, med aktuellt steg
- **Sensorer:** temperatur, luftfuktighet, luftkvalitet
- **Val av läge:** aggregatets driftläge. Alla kontroller visar det inte; Apple Home visar det inte.

**Kopplade aggregat:** en Slave arbetar tillsammans med zonens Master. Ställ in driftläget på Mastern.

## Förutsättningar

- Aggregaten är **konfigurerade i Ambientika-appen** och fungerar där.

## Installation

1. Installera [Matterbridge](https://matterbridge.io) (finns också som Home Assistant-tillägg) och öppna dess gränssnitt.
2. Ange `matterbridge-ambientika` under **Install plugins** och välj **Install**.
3. Ange e-postadress och lösenord för Ambientika-appen i pluginets inställningar, spara och starta om Matterbridge.
4. Para ihop Matterbridge med din kontroller med QR-koden i gränssnittet, om du inte redan har gjort det. Aggregaten visas där efter omstarten.

## Med eller utan moln

Aggregaten läses och styrs via Ambientikas moln, med samma konto som Ambientika-appen. De behöver sin Wi-Fi-anslutning, och en internetanslutning krävs. Från version 1.2.0 fungerar pluginet även utan moln: i pluginets inställningar anger du adressen till din MQTT-broker under ”Without the cloud: MQTT broker”, till exempel `192.168.1.10`. Pluginet läser och styr då aggregaten via den brokern; e-postadress och lösenord behövs inte.

För avancerade användare som vill vara oberoende av våra servrar finns [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): i lokalt läge kommunicerar aggregaten direkt med din hemserver, helt utan moln. Ställ in `HA_DISCOVERY_PROFILE=addon` i Local App för detta. Utan moln fungerar den med Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB och KNX.

## Mer

- Det här är den korta guiden. Alla inställningar, värden och den fullständiga felsökningen finns i den [engelska guiden](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Planritning med luftflöde:** den kostnadsfria [Ambientika-webbappen](https://app.ambientika.it) visar aggregaten på din egen planritning och luften som rör sig mellan dem. Du loggar in med samma Ambientika-konto.
- Support: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter är ett varumärke som tillhör Connectivity Standards Alliance. Det här pluginet är inte certifierat av alliansen; det körs på Matterbridge, ett projekt med öppen källkod.
