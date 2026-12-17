🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · **CS** · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

Plugin pro [Matterbridge](https://github.com/Luligu/matterbridge) pro decentrální větrací jednotky s rekuperací tepla **Ambientika**. Každá jednotka vašeho účtu Ambientika se objeví v ovladači Matter, se kterým Matterbridge spárujete, například Apple Home, Google Home, Amazon Alexa, SmartThings nebo Home Assistant. Vyvíjí a spravuje **Südwind GmbH** (SUEDWIND S.R.L.), Eppan, Jižní Tyrolsko, výrobce Ambientika.

## Co se objeví v Matter

- **Ventilátor:** vypnuto, nízký, střední, vysoký a automatika, s aktuálním stupněm
- **Senzory:** teplota, vlhkost, kvalita vzduchu
- **Výběr režimu:** provozní režim jednotky. Ne každý ovladač jej zobrazuje; Apple Home jej nezobrazuje.

**Spřažené jednotky:** Slave běží s Masterem své zóny. Provozní režim nastavujte na Masteru.

## Předpoklady

- Jednotky jsou **nastavené v aplikaci Ambientika** a fungují v ní.

## Instalace

1. Nainstalujte [Matterbridge](https://matterbridge.io) (dostupný také jako doplněk Home Assistant) a otevřete jeho rozhraní.
2. V **Install plugins** zadejte `matterbridge-ambientika` a zvolte **Install**.
3. V nastavení pluginu zadejte e-mailovou adresu a heslo aplikace Ambientika, uložte a restartujte Matterbridge.
4. Spárujte Matterbridge se svým ovladačem pomocí QR kódu v rozhraní, pokud jste tak ještě neučinili. Jednotky se tam objeví po restartu.

## S cloudem nebo bez něj

Jednotky se čtou a ovládají přes cloud Ambientika, se stejným účtem jako aplikace Ambientika. Potřebují své připojení k Wi-Fi a je nutné připojení k internetu. Od verze 1.2.0 funguje plugin i bez cloudu: v nastavení pluginu zadejte do pole „Without the cloud: MQTT broker“ adresu svého MQTT brokeru, například `192.168.1.10`. Plugin pak jednotky čte a ovládá přes tento broker; e-mailová adresa a heslo nejsou potřeba.

Pro pokročilé uživatele, kteří chtějí být nezávislí na našich serverech, je tu [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): v lokálním režimu komunikují jednotky přímo s vaším domácím serverem, zcela bez cloudu. V Local App k tomu nastavte `HA_DISCOVERY_PROFILE=addon`. Bez cloudu funguje s Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB a KNX.

## Další

- Toto je stručný návod. Všechna nastavení, hodnoty a úplné řešení potíží najdete v [anglickém návodu](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Půdorys s prouděním vzduchu:** bezplatná [webová aplikace Ambientika](https://app.ambientika.it) ukazuje jednotky na vašem vlastním půdorysu a vzduch, který mezi nimi proudí. Přihlašuje se stejným účtem Ambientika.
- Podpora: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter je ochranná známka Connectivity Standards Alliance. Tento plugin není aliancí certifikován; běží na Matterbridge, projektu s otevřeným zdrojovým kódem.
