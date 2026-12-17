🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · **DA** · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

[Matterbridge](https://github.com/Luligu/matterbridge)-plugin til **Ambientikas** decentrale ventilationsenheder med varmegenvinding. Hver enhed på din Ambientika-konto vises i den Matter-controller, som du parrer Matterbridge med, for eksempel Apple Home, Google Home, Amazon Alexa, SmartThings eller Home Assistant. Udviklet og vedligeholdt af **Südwind GmbH** (SUEDWIND S.R.L.), Eppan, Sydtyrol, producenten af Ambientika.

## Det vises i Matter

- **Ventilator:** slukket, lav, middel, høj og automatik, med det aktuelle trin
- **Sensorer:** temperatur, luftfugtighed, luftkvalitet
- **Valg af tilstand:** enhedens driftstilstand. Ikke alle controllere viser det; Apple Home viser det ikke.

**Koblede enheder:** en Slave kører sammen med zonens Master. Indstil driftstilstanden på Masteren.

## Forudsætninger

- Enhederne er **sat op i Ambientika-appen** og virker der.

## Installation

1. Installer [Matterbridge](https://matterbridge.io) (findes også som Home Assistant-tilføjelse), og åbn brugerfladen.
2. Angiv `matterbridge-ambientika` under **Install plugins**, og vælg **Install**.
3. Angiv e-mailadresse og adgangskode til Ambientika-appen i pluginets indstillinger, gem, og genstart Matterbridge.
4. Par Matterbridge med din controller med QR-koden i brugerfladen, hvis du ikke allerede har gjort det. Enhederne vises dér efter genstarten.

## Med eller uden cloud

Enhederne læses og styres via Ambientika-clouden, med samme konto som Ambientika-appen. De skal have deres Wi-Fi-forbindelse, og der kræves en internetforbindelse. Fra version 1.2.0 virker pluginet også uden cloud: i pluginets indstillinger angiver du adressen på din MQTT-broker under »Without the cloud: MQTT broker«, for eksempel `192.168.1.10`. Pluginet læser og styrer så enhederne via den broker; e-mailadresse og adgangskode er ikke nødvendige.

Til avancerede brugere, der vil være uafhængige af vores servere, findes [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): i lokal tilstand kommunikerer enhederne direkte med din hjemmeserver, helt uden cloud. Indstil `HA_DISCOVERY_PROFILE=addon` i Local App til dette. Uden cloud virker den med Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB og KNX.

## Mere

- Dette er den korte vejledning. Alle indstillinger, værdier og den fulde fejlfinding står i den [engelske vejledning](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Plantegning med luftstrøm:** den gratis [Ambientika-webapp](https://app.ambientika.it) viser enhederne på din egen plantegning og luften, der bevæger sig mellem dem. Du logger ind med den samme Ambientika-konto.
- Support: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter er et varemærke tilhørende Connectivity Standards Alliance. Dette plugin er ikke certificeret af alliancen; det kører på Matterbridge, et open source-projekt.
