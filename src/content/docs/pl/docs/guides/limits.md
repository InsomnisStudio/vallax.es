---
title: Limity i przerwy bezpieczeństwa
description: Zrozum, dlaczego wyszukiwanie może przestać wysyłać powiadomienia lub zniknąć.
sidebar:
  order: 6
---

Warto wiedzieć jedną ważną rzecz: Vallax ma limity bezpieczeństwa, które zapobiegają generowaniu przez Twoje konto zbyt wielu powiadomień w bardzo krótkim czasie.

To nie błąd. To ochrona przed nietypowym zachowaniem, która utrzymuje stabilność systemu. Te limity są **takie same w każdym planie**.

## Globalny limit powiadomień

Twoje konto ma globalny limit **240 znalezionych ogłoszeń na minutę**, łącznie ze wszystkich wyszukiwań. Liczą się wszystkie ogłoszenia pasujące do Twoich filtrów, także te, które AI później odrzuci.

Jeśli razem przekroczą ten limit, Vallax **wyłączy wszystkie Twoje wyszukiwania** i wyśle Ci powiadomienie. Wtedy:

- Wyszukiwania **nie włączą się same**: musisz włączyć je ponownie w zakładce **Búsquedas** (wyszukiwania).
- Przez **1 minutę** po wyłączeniu nie dostaniesz powiadomień, nawet jeśli je włączysz.

## Limit wyszukiwań z AI

Wyszukiwania z AI mają surowszy limit globalny: **20 analiz na minutę** łącznie.

Jeśli AI musi sprawdzić więcej niż 20 ogłoszeń w ciągu minuty, Vallax **wyłączy wszystkie Twoje wyszukiwania korzystające z AI**. Pozostałe wyszukiwania działają dalej. Aby znów z nich korzystać, włącz je ponownie, najlepiej po ich doprecyzowaniu, żeby AI sprawdzała mniej ogłoszeń.

## Wstrzymane, bo powiadomienia nie docierają

Jeśli Vallax nie może dostarczyć powiadomień na żaden telefon z Twojego konta (np. bo odinstalowałeś aplikację albo wyłączyłeś powiadomienia), **wstrzymuje wszystkie Twoje wyszukiwania** i informuje Cię o tym. Otwórz ponownie aplikację, sprawdź, czy powiadomienia są dozwolone, i włącz wyszukiwania z powrotem.

## Wstrzymane przez plan

To coś innego niż przerwy bezpieczeństwa. Jeśli widzisz wyszukiwanie oznaczone jako **Pausada por tu plan** (wstrzymane przez plan), Twój obecny plan go nie obejmuje: masz więcej aktywnych wyszukiwań, niż pozwala plan, albo korzysta ono z regex, słów kluczowych lub platform ponad limit.

Możesz je edytować, żeby mieściło się w planie, albo przejść na wyższy plan. Wyjaśniamy to w [Zmiana na niższy plan](/pl/docs/guides/plans#zmiana-na-niższy-plan).

## Wyszukiwania bez powiadomień przez miesiąc

Jeśli wyszukiwanie przez **30 dni nie znajdzie żadnego ogłoszenia i go nie edytujesz**, Vallax je usuwa i wysyła Ci powiadomienie. Dotyczy to także wyszukiwań wstrzymanych, również **wstrzymanych przez plan**, bo podczas wstrzymania niczego nie znajdują.

Jeśli chcesz zachować wyszukiwanie, które od dawna nie wysyła powiadomień, edytuj je: każda zmiana liczy miesiąc od nowa. A jeśli zostanie usunięte, możesz utworzyć je ponownie, kiedy chcesz.

## Powiadomienia zostają przez 24 godziny

Powiadomienia znikają z zakładki **Avisos** (powiadomienia) po 24 godzinach. Jeśli chcesz któreś zachować, oznacz je **serduszkiem**, a znajdziesz je w **Favoritos** (ulubione).

## Co to oznacza w praktyce

Jeśli wyszukiwanie uruchamia się zbyt często, zwykle jest zbyt szerokie. Na przykład:

- Bardzo ogólne słowa kluczowe.
- Mało filtrów.
- AI użyte w wyszukiwaniach, które wciąż przepuszczają zbyt wiele ogłoszeń.

## Rekomendacja

Jeśli wyszukiwanie często się wyłącza, zrób je bardziej precyzyjnym:

- Doprecyzuj **słowa kluczowe**.
- Dodaj **słowa do ignorowania** i **cenę maksymalną**, żeby usunąć szum.
- Przed zapisaniem sprawdź w formularzu, ile **powiadomień dziennie** dostaniesz, albo użyj **Probar búsqueda** (przetestuj wyszukiwanie) w już zapisanym wyszukiwaniu.
- Używaj **AI** tylko wtedy, gdy naprawdę jest potrzebne.

Im lepiej dopracowane wyszukiwanie, tym bardziej przydatne powiadomienia i tym mniejsza szansa na osiągnięcie tych limitów.
