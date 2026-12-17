🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · **IT** · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

Plugin per [Matterbridge](https://github.com/Luligu/matterbridge) per le unità di ventilazione decentralizzata con recupero di calore **Ambientika**. Ogni unità del vostro account Ambientika compare nel controller Matter a cui abbinate Matterbridge, ad esempio Apple Home, Google Home, Amazon Alexa, SmartThings o Home Assistant. Sviluppato e mantenuto da **Südwind GmbH** (SUEDWIND S.R.L.), Appiano, Alto Adige, il produttore di Ambientika.

## Cosa compare in Matter

- **Ventilatore:** spento, basso, medio, alto e automatico, con la velocità attuale
- **Sensori:** temperatura, umidità, qualità dell'aria
- **Selezione della modalità:** la modalità di funzionamento dell'unità. Non tutti i controller la mostrano; Apple Home non la mostra.

**Unità accoppiate:** uno Slave funziona con il Master della sua zona. Impostate la modalità di funzionamento sul Master.

## Requisiti

- Le unità sono **configurate nell'app Ambientika** e lì funzionano.

## Installazione

1. Installate [Matterbridge](https://matterbridge.io) (disponibile anche come componente aggiuntivo di Home Assistant) e apritene l'interfaccia.
2. In **Install plugins** inserite `matterbridge-ambientika` e scegliete **Install**.
3. Nelle impostazioni del plugin inserite indirizzo e-mail e password dell'app Ambientika, salvate e riavviate Matterbridge.
4. Abbinate Matterbridge al vostro controller con il codice QR dell'interfaccia, se non l'avete già fatto. Le unità vi compaiono dopo il riavvio.

## Con o senza cloud

Le unità vengono lette e comandate tramite il cloud Ambientika, con lo stesso account dell'app Ambientika. Hanno bisogno della loro connessione Wi-Fi ed è necessaria una connessione a Internet. Dalla versione 1.2.0 il plugin funziona anche senza cloud: nelle impostazioni del plugin inserite alla voce «Without the cloud: MQTT broker» l'indirizzo del vostro broker MQTT, ad esempio `192.168.1.10`. Il plugin legge e comanda le unità tramite questo broker; indirizzo e-mail e password non servono.

Per gli utenti esperti che vogliono essere indipendenti dai nostri server c'è la [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): nella sua modalità locale le unità comunicano direttamente con il vostro server di casa, completamente senza cloud. A tal fine impostate `HA_DISCOVERY_PROFILE=addon` nella Local App. Senza cloud funziona con Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB e KNX.

## Altro

- Questa è la guida breve. Tutte le impostazioni, i valori e la risoluzione dei problemi completa si trovano nella [guida in inglese](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Planimetria con il flusso d'aria:** la [web app Ambientika](https://app.ambientika.it), gratuita, mostra le unità sulla vostra planimetria e l'aria che si muove tra di esse. Si accede con lo stesso account Ambientika.
- Assistenza: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter è un marchio della Connectivity Standards Alliance. Questo plugin non è certificato dall'Alliance; funziona su Matterbridge, un progetto open source.
