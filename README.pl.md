🌐 [EN](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md) · [DE](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.de.md) · [IT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.it.md) · [FR](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.fr.md) · [ES](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.es.md) · [NL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.nl.md) · **PL** · [PT](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.pt.md) · [SV](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sv.md) · [DA](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.da.md) · [CS](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.cs.md) · [SL](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.sl.md)

# matterbridge-ambientika

Wtyczka [Matterbridge](https://github.com/Luligu/matterbridge) dla zdecentralizowanych urządzeń wentylacyjnych z odzyskiem ciepła **Ambientika**. Każde urządzenie Twojego konta Ambientika pojawia się w kontrolerze Matter, z którym sparujesz Matterbridge, na przykład Apple Home, Google Home, Amazon Alexa, SmartThings lub Home Assistant. Opracowane i utrzymywane przez **Südwind GmbH** (SUEDWIND S.R.L.), Eppan, Południowy Tyrol, producenta Ambientika.

## Co pojawia się w Matter

- **Wentylator:** wyłączony, niski, średni, wysoki i automatyczny, z aktualnym biegiem
- **Czujniki:** temperatura, wilgotność, jakość powietrza
- **Wybór trybu:** tryb pracy urządzenia. Nie każdy kontroler go pokazuje; Apple Home go nie pokazuje.

**Urządzenia sprzężone:** Slave pracuje z Masterem swojej strefy. Tryb pracy ustawia się na Masterze.

## Wymagania

- Urządzenia są **skonfigurowane w aplikacji Ambientika** i tam działają.

## Instalacja

1. Zainstaluj [Matterbridge](https://matterbridge.io) (dostępny także jako dodatek Home Assistant) i otwórz jego interfejs.
2. W **Install plugins** wpisz `matterbridge-ambientika` i wybierz **Install**.
3. W ustawieniach wtyczki wpisz adres e-mail i hasło aplikacji Ambientika, zapisz i uruchom ponownie Matterbridge.
4. Sparuj Matterbridge ze swoim kontrolerem za pomocą kodu QR z interfejsu, jeśli jeszcze tego nie zrobiono. Urządzenia pojawią się tam po ponownym uruchomieniu.

## Z chmurą lub bez

Urządzenia są odczytywane i sterowane przez chmurę Ambientika, z tym samym kontem co aplikacja Ambientika. Potrzebują swojego połączenia Wi-Fi, a połączenie z internetem jest wymagane. Od wersji 1.2.0 wtyczka działa także bez chmury: w ustawieniach wtyczki wpisz w polu „Without the cloud: MQTT broker” adres swojego brokera MQTT, na przykład `192.168.1.10`. Wtyczka odczytuje urządzenia i steruje nimi przez ten broker; adres e-mail i hasło nie są potrzebne.

Dla zaawansowanych użytkowników, którzy chcą być niezależni od naszych serwerów, jest [Ambientika Local App](https://github.com/ambientika-eu/ambientika-local-app): w trybie lokalnym urządzenia komunikują się bezpośrednio z Twoim serwerem domowym, całkowicie bez chmury. W tym celu ustaw w Local App `HA_DISCOVERY_PROFILE=addon`. Bez chmury działa z Home Assistant, Apple Home ([homebridge-ambientika](https://github.com/ambientika-eu/ambientika-mqtt-bridge/tree/main/homebridge-plugin)), Matter (Google Home, Amazon Alexa, SmartThings), Homey, Homematic IP, ioBroker, Node-RED, Loxone, openHAB i KNX.

## Więcej

- To jest skrócona instrukcja. Wszystkie ustawienia, wartości i pełne rozwiązywanie problemów znajdują się w [instrukcji po angielsku](https://github.com/ambientika-eu/matterbridge-ambientika/blob/main/README.md).
- **Rzut mieszkania z przepływem powietrza:** bezpłatna [aplikacja internetowa Ambientika](https://app.ambientika.it) pokazuje urządzenia na Twoim własnym rzucie i powietrze przepływające między nimi. Logowanie odbywa się tym samym kontem Ambientika.
- Wsparcie: info@ambientika.eu · [www.ambientika.eu](https://www.ambientika.eu)

Matter jest znakiem towarowym Connectivity Standards Alliance. Ta wtyczka nie jest certyfikowana przez Alliance; działa na Matterbridge, projekcie open source.
