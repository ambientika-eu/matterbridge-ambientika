🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · **FR** · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

Plugin [Matterbridge](https://github.com/Luligu/matterbridge) pour les unités de ventilation décentralisée avec récupération de chaleur **Ambientika**. Chaque unité de votre compte Ambientika apparaît dans le contrôleur Matter auquel vous associez Matterbridge, par exemple Apple Home, Google Home, Amazon Alexa, SmartThings ou Home Assistant. Développé et maintenu par **Südwind GmbH** (SUEDWIND S.R.L.), Appiano, Tyrol du Sud, le fabricant d'Ambientika.

## Ce qui apparaît dans Matter

- **Ventilateur :** arrêt, bas, moyen, élevé et automatique, avec la vitesse actuelle
- **Capteurs :** température, humidité, qualité de l'air
- **Sélection du mode :** le mode de fonctionnement de l'unité. Tous les contrôleurs ne l'affichent pas ; Apple Home ne l'affiche pas.

**Unités couplées :** un Slave fonctionne avec le Master de sa zone. Réglez le mode de fonctionnement sur le Master.

## Prérequis

- Les unités sont **configurées dans l'application Ambientika** et y fonctionnent.

## Installation

1. Installez [Matterbridge](https://matterbridge.io) (disponible aussi comme module complémentaire de Home Assistant) et ouvrez son interface.
2. Sous **Install plugins**, saisissez `matterbridge-ambientika` et choisissez **Install**.
3. Dans les réglages du plugin, saisissez l'adresse e-mail et le mot de passe de l'application Ambientika, enregistrez et redémarrez Matterbridge.
4. Associez Matterbridge à votre contrôleur avec le code QR de l'interface, si ce n'est pas déjà fait. Les unités y apparaissent après le redémarrage.

## Avec ou sans cloud

Les unités sont lues et commandées via le cloud Ambientika, avec le même compte que l'application Ambientika. Elles ont besoin de leur connexion Wi-Fi et une connexion Internet est nécessaire. Depuis la version 1.2.0, le plugin fonctionne aussi sans cloud : dans les réglages du plugin, saisissez sous « Without the cloud: MQTT broker » l'adresse de votre broker MQTT, par exemple `192.168.1.10`. Le plugin lit et commande alors les unités via ce broker ; l'adresse e-mail et le mot de passe ne sont pas nécessaires.

Pour les utilisateurs avancés qui veulent être indépendants de nos serveurs, il y a l'[Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app) : dans son mode local, les unités communiquent directement avec votre serveur domestique, entièrement sans cloud. Pour cela, réglez `HA_DISCOVERY_PROFILE=addon` dans la Local App. Sans cloud, elle fonctionne avec Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB et KNX.

## En savoir plus

- Ceci est le guide abrégé. Tous les réglages, toutes les valeurs et le dépannage complet se trouvent dans le [guide en anglais](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Plan avec le flux d'air :** l'[application web Ambientika](https://app.ambientika.it), gratuite, montre les unités sur votre propre plan et l'air qui circule entre elles. On s'y connecte avec le même compte Ambientika.
- Assistance : info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter est une marque de la Connectivity Standards Alliance. Ce plugin n'est pas certifié par l'Alliance ; il fonctionne sur Matterbridge, un projet open source.
