🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · [PL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pl.md) · **PT** · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

Plugin do [Matterbridge](https://github.com/Luligu/matterbridge) para as unidades de ventilação descentralizada com recuperação de calor **Ambientika**. Cada unidade da sua conta Ambientika aparece no controlador Matter com que emparelhar o Matterbridge, por exemplo Apple Home, Google Home, Amazon Alexa, SmartThings ou Home Assistant. Desenvolvido e mantido pela **Südwind GmbH** (SUEDWIND S.R.L.), Appiano, Tirol do Sul, o fabricante da Ambientika.

## O que aparece no Matter

- **Ventilador:** desligado, baixo, médio, alto e automático, com a velocidade atual
- **Sensores:** temperatura, humidade, qualidade do ar
- **Seleção do modo:** o modo de funcionamento da unidade. Nem todos os controladores a mostram; o Apple Home não a mostra.

**Unidades acopladas:** um Slave funciona com o Master da sua zona. Defina o modo de funcionamento no Master.

## Requisitos

- As unidades estão **configuradas na app Ambientika** e funcionam nela.

## Instalação

1. Instale o [Matterbridge](https://matterbridge.io) (também disponível como add-on do Home Assistant) e abra a sua interface.
2. Em **Install plugins** introduza `matterbridge-ambientika` e escolha **Install**.
3. Nas definições do plugin introduza o endereço de e-mail e a palavra-passe da app Ambientika, guarde e reinicie o Matterbridge.
4. Emparelhe o Matterbridge com o seu controlador através do código QR da interface, se ainda não o fez. As unidades aparecem lá depois do reinício.

## Com ou sem cloud

As unidades são lidas e controladas através da cloud Ambientika, com a mesma conta da app Ambientika. Precisam da sua ligação Wi-Fi e é necessária uma ligação à Internet. A partir da versão 1.2.0 o plugin também funciona sem cloud: nas definições do plugin, introduza em «Without the cloud: MQTT broker» o endereço do seu broker MQTT, por exemplo `192.168.1.10`. O plugin lê e controla as unidades através desse broker; o endereço de e-mail e a palavra-passe não são necessários.

Para os utilizadores avançados que querem ser independentes dos nossos servidores existe a [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): no seu modo local as unidades comunicam diretamente com o seu servidor doméstico, totalmente sem cloud. Para isso, defina `HA_DISCOVERY_PROFILE=addon` na Local App. Sem cloud funciona com Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB e KNX.

## Mais

- Este é o guia resumido. Todas as definições, os valores e a resolução de problemas completa estão no [guia em inglês](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Planta com o fluxo de ar:** a [aplicação web Ambientika](https://app.ambientika.it), gratuita, mostra as unidades na sua própria planta e o ar a circular entre elas. O acesso faz-se com a mesma conta Ambientika.
- Suporte: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter é uma marca da Connectivity Standards Alliance. Este plugin não é certificado pela Alliance; funciona sobre o Matterbridge, um projeto de código aberto.
