🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · **ES** · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

Plugin de [Matterbridge](https://github.com/Luligu/matterbridge) para los equipos de ventilación descentralizada con recuperación de calor **Ambientika**. Cada equipo de su cuenta de Ambientika aparece en el controlador Matter con el que empareje Matterbridge, por ejemplo Apple Home, Google Home, Amazon Alexa, SmartThings o Home Assistant. Desarrollado y mantenido por **Südwind GmbH** (SUEDWIND S.R.L.), Appiano, Tirol del Sur, el fabricante de Ambientika.

## Qué aparece en Matter

- **Ventilador:** apagado, bajo, medio, alto y automático, con la velocidad actual
- **Sensores:** temperatura, humedad, calidad del aire
- **Selección de modo:** el modo de funcionamiento del equipo. No todos los controladores la muestran; Apple Home no la muestra.

**Equipos acoplados:** un Slave funciona con el Master de su zona. Ajuste el modo de funcionamiento en el Master.

## Requisitos

- Los equipos están **configurados en la app Ambientika** y funcionan allí.

## Instalación

1. Instale [Matterbridge](https://matterbridge.io) (también disponible como complemento de Home Assistant) y abra su interfaz.
2. En **Install plugins** introduzca `matterbridge-ambientika` y elija **Install**.
3. En los ajustes del plugin introduzca el correo electrónico y la contraseña de la app Ambientika, guarde y reinicie Matterbridge.
4. Empareje Matterbridge con su controlador mediante el código QR de la interfaz, si aún no lo ha hecho. Los equipos aparecen allí después del reinicio.

## Con o sin nube

Los equipos se leen y se controlan a través de la nube de Ambientika, con la misma cuenta que la app Ambientika. Necesitan su conexión Wi-Fi y hace falta una conexión a Internet. Desde la versión 1.2.0 el plugin también funciona sin la nube: en los ajustes del plugin, introduzca en «Without the cloud: MQTT broker» la dirección de su broker MQTT, por ejemplo `192.168.1.10`. El plugin lee y controla los equipos a través de ese broker; la dirección de correo y la contraseña no son necesarias.

Para los usuarios avanzados que quieren ser independientes de nuestros servidores existe la [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): en su modo local los equipos se comunican directamente con su servidor doméstico, completamente sin la nube. Para ello, configure `HA_DISCOVERY_PROFILE=addon` en la Local App. Sin la nube funciona con Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB y KNX.

## Más

- Esta es la guía breve. Todos los ajustes, los valores y la solución de problemas completa están en la [guía en inglés](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Plano con el flujo de aire:** la [aplicación web Ambientika](https://app.ambientika.it), gratuita, muestra los equipos en su propio plano y el aire que se mueve entre ellos. Se accede con la misma cuenta de Ambientika.
- Soporte: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter es una marca de la Connectivity Standards Alliance. Este plugin no está certificado por la Alliance; funciona sobre Matterbridge, un proyecto de código abierto.
