---
title: Twórz alerty z ChatGPT, Claude, Gemini lub Grok
description: Połącz konto Vallax ze swoim asystentem AI i zarządzaj wyszukiwaniami, rozmawiając z nim.
sidebar:
  order: 7
---

Możesz połączyć konto Vallax z **ChatGPT**, **Claude**, **Gemini**, **Grok** lub dowolnym asystentem zgodnym z **MCP** i prosić o rzeczy własnymi słowami, tak jak prosiłbyś drugą osobę:

- „Daj mi znać, gdy na Wallapop pojawi się Nintendo Switch Lite poniżej 90 €”
- „Za ile sprzedaje się używany iPhone 13 128 GB?”
- „Jakie mam aktywne wyszukiwania?”
- „Wstrzymaj moje wyszukiwania sneakersów”

Asystent tworzy lub zmienia wyszukiwanie na Twoim koncie, a powiadomienia nadal przychodzą w **aplikacji Vallax**, jak zwykle. Nie potrzebujesz żadnej wiedzy technicznej: wystarczy połączyć go raz.

## Zanim zaczniesz

- Potrzebujesz **konta Vallax** (tego z aplikacji).
- Połączenie konfigurujesz na **stronie internetowej** asystenta, na komputerze lub w przeglądarce telefonu: [chatgpt.com](https://chatgpt.com) lub [claude.ai](https://claude.ai), albo na stronie asystenta, którego używasz. Po połączeniu działa też w ich aplikacjach.
- To jest adres, o który zostaniesz poproszony. Jest taki sam dla wszystkich:

```
https://backend.vallax.es/mcp
```

## Połączenie z Claude

1. Wejdź na [claude.ai](https://claude.ai) i otwórz **Dostosuj → Konektory**.
2. Naciśnij **+ Dodaj**, a potem **Dodaj własny konektor**.
3. Wpisz **Vallax** jako nazwę, wklej powyższy adres i naciśnij **Dalej**.
4. Claude sam wykryje uwierzytelnianie: zostaw je bez zmian i naciśnij **Dalej**.
5. W sekcji **Uwierzytelnianie** wybierz **Zaloguj się teraz** i naciśnij **Dodaj**.
6. Otworzy się strona Vallax: **zaloguj się** tym samym kontem Google, Apple lub e-mailem co w aplikacji i naciśnij **Zezwól**.

Gotowe. W nowej rozmowie naciśnij **+ → Konektory** w lewym dolnym rogu i sprawdź, czy Vallax jest włączony.

## Połączenie z ChatGPT

1. Wejdź na [chatgpt.com](https://chatgpt.com) i otwórz **Ustawienia → Aplikacje**.
2. Naciśnij **Przeglądaj katalog**.
3. W prawym górnym rogu naciśnij **Dodaj** i wybierz **Dodaj własny MCP**.
4. Uzupełnij dane:
   - **Nazwa:** Vallax
   - **Opis:** opcjonalny, możesz zostawić puste.
   - **URL połączenia:** powyższy adres.
   - **Uwierzytelnianie:** OAuth.
5. Zaakceptuj warunki i utwórz aplikację.
6. ChatGPT poprosi Cię o **połączenie** aplikacji, zanim będziesz mógł jej użyć. Otworzy się strona Vallax: **zaloguj się** tym samym kontem Google, Apple lub e-mailem co w aplikacji i naciśnij **Zezwól**.

W czacie włącz Vallax przyciskiem **+**, jeśli ChatGPT nie użyje go sam.

> Nazwy menu mogą się nieco różnić w zależności od wersji i planu. W darmowym planie Claude możesz dodać jeden własny konektor.

## Połączenie z innymi asystentami (Gemini, Grok…)

Vallax działa z każdym asystentem, który pozwala dodawać konektory **MCP**, nie tylko z ChatGPT i Claude. Kroki są prawie zawsze takie same:

1. Znajdź w jego ustawieniach opcję dodania **konektora**, **serwera MCP** lub **integracji**.
2. Wklej powyższy adres i, jeśli zostaniesz o to poproszony, wybierz **OAuth** jako uwierzytelnianie.
3. Otworzy się strona Vallax: **zaloguj się** tym samym kontem Google, Apple lub e-mailem co w aplikacji i naciśnij **Zezwól**.

## Co może zrobić asystent

- **Pokazać Twoje wyszukiwania** i wyjaśnić, co obserwuje każde z nich.
- **Tworzyć nowe wyszukiwania** ze słowami kluczowymi, wykluczonymi słowami, ceną, platformami, kategorią i okolicą. Może też dodać sprzedawców, polecenia dla AI, a w Pro regex. Może utworzyć kilka naraz (do 20).
- **Zmieniać, wstrzymywać, wznawiać lub usuwać** wyszukiwania.
- **Szukać ogłoszeń opublikowanych w tej chwili** na Wallapop, Vinted i Todocoleccion.
- **Powiedzieć, za ile sprzedaje się dana rzecz** z drugiej ręki, zanim utworzysz wyszukiwanie.
- **Pokazać ostatnie powiadomienia.**
- **Podać Twój plan, saldo tokenów i punkty** oraz Twój kod zaproszenia.
- **Odpowiadać na pytania o Vallax**: plany, tokeny AI, punkty lub limity.

## Limity

Wyszukiwania utworzone przez asystenta liczą się tak samo jak te z aplikacji, więc obowiązują te same [limity Twojego planu](/pl/docs/guides/plans).

Wyszukiwanie ogłoszeń na żywo i sprawdzanie cen rynkowych:

- W planie **Darmowym** masz **2 zapytania dziennie**, łącznie dla wyszukiwania ogłoszeń i cen. Odnawiają się o północy (czasu hiszpańskiego), a nieudane zapytania się nie liczą.
- W **Plus i Pro** nie ma dziennego limitu.
- We wszystkich planach, dla ochrony, obowiązuje maksymalnie **20 zapytań na 10 minut**.

## Prywatność i odłączanie

- Asystent może robić tylko to, co jest na liście powyżej. **Nie widzi Twojego hasła** ani danych płatności.
- Sprawdź, co proponuje, zanim potwierdzisz, zwłaszcza gdy usuwasz wyszukiwania.
- Aby go odłączyć, usuń **Vallax** z konektorów lub aplikacji w ustawieniach asystenta.

## Jeśli coś nie działa

- **Nie mogę się zalogować:** użyj tej samej metody co w aplikacji. Jeśli w telefonie logujesz się przez Google, tutaj też użyj Google.
- **Asystent mówi, że nie ma dostępu do Vallax:** sprawdź, czy konektor jest włączony w tej rozmowie, i w razie potrzeby połącz go ponownie.
- Dalej nie działa? Napisz do nas na [grupie Telegram](https://t.me/vallax_group).
