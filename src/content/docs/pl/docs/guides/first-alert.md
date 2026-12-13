---
title: Jak utworzyć pierwsze wyszukiwanie
description: Dowiedz się, jak skonfigurować przydatne wyszukiwanie bez komplikacji.
sidebar:
  order: 2
---

Tworzenie wyszukiwania w Vallax jest proste: mówisz, czego szukasz i ile chcesz zapłacić, a Vallax zajmuje się resztą. Jeśli chcesz dopracować szczegóły, formularz ma kilka pól, które warto dobrze zrozumieć, żeby powiadomienia były naprawdę przydatne.

Nie musisz od razu używać wszystkiego. Ważne, żeby wiedzieć, do czego służy każda część, i używać tylko tego, co potrzebne. Ten poradnik ma tę samą kolejność co formularz.

> Aplikacja nie ma jeszcze wersji polskiej, dlatego nazwy przycisków i pól podajemy tak, jak widzisz je w aplikacji, z polskim tłumaczeniem w nawiasie.

## Szybki sposób: napisz to tak, jak byś powiedział

W zakładce **Búsquedas** (wyszukiwania) stuknij pasek **¿Qué buscas?** (czego szukasz?) i wpisz, czego chcesz. To najszybszy sposób na utworzenie wyszukiwania:

- Przy **jednym lub dwóch słowach** (`bugaboo`, `nintendo switch`) Vallax szuka dokładnie tego.
- Przy **całym zdaniu**, np. `wózek bugaboo w Madrycie poniżej 200`, AI zamienia je w pełne wyszukiwanie: słowa kluczowe, cenę, okolicę, platformy i kategorię. Jeśli podasz np. rozmiar, kolor lub stan, zastosuje też filtry Wallapop i Vinted i powie Ci, jeśli któraś platforma nie obsługuje danego filtra.

Poniżej zobaczysz ogłoszenia z **ostatnich 24 godzin**, które by pasowały, ile zwykle się za ten przedmiot żąda, i podsumowanie decyzji AI: np. inne sposoby zapisu, których też szuka, albo platformy, które pomija, bo tam się tego nie sprzedaje. Cenę, okolicę, kategorię i platformy możesz poprawić przyciskami na górze, a gdy wszystko pasuje, stuknij **Guardar búsqueda** (zapisz wyszukiwanie).

Rozumienie zdania **nie zużywa tokenów AI**. Zdanie może mieć do 200 znaków, a jeśli wpiszesz wiele pod rząd (ponad 10 w ciągu minuty), trzeba będzie chwilę odczekać.

Jeśli chcesz kontrolować każdy szczegół, stuknij ikonę **Más filtros** (więcej filtrów; ta z suwakami) obok paska — otworzy się pełny formularz, opisany poniżej pole po polu. W formularzu przycisk **?** na górze otwiera krótką pomoc do każdego pola.

### Zmiana wyszukiwania jednym zdaniem

Podczas edycji wyszukiwania na górze jest pole **¿Qué quieres cambiar?** (co chcesz zmienić?). Opisz zmianę własnymi słowami, np. `dostaję dużo etui` albo `podnieś do 150 €`, a Vallax wprowadzi ją w formularzu i powie, co się zmieniło. To też nie zużywa tokenów. Zmiana nie zostanie zapisana, dopóki nie zapiszesz wyszukiwania, i możesz ją cofnąć przyciskiem **Deshacer** (cofnij).

## Słowa kluczowe (¿Qué buscas?)

To najważniejsze pole. Mówi Vallax, jakiego ogłoszenia szukasz.

Wpisuj słowa jak w wyszukiwarce. Każde słowo staje się etykietą, a **ogłoszenie musi zawierać je wszystkie, w dowolnej kolejności**. Pod polem Vallax podsumowuje wyszukiwanie: „Te avisaremos si el anuncio contiene…” (powiadomimy Cię, jeśli ogłoszenie zawiera…).

Jeśli potrzebujesz dokładnej frazy, wpisz ją **w cudzysłowie**: `"play station 2"`.

### Alternatywy: kilka sposobów na to samo

Przyciskiem **Añadir alternativa (O)** (dodaj alternatywę – LUB) możesz dodać kilka **opcji**. Każda opcja jest sprawdzana osobno i wystarczy, że ogłoszenie spełni **jedną** z nich.

Na przykład:

- Opcja 1: `nintendo switch` → ogłoszenie musi zawierać *nintendo* **i** *switch*.
- Opcja 2: `konsola nintendo`
- Opcja 3: `"switch oled"`

Alternatywy przydają się do synonimów i różnych zapisów tego samego (`PS4`, `PlayStation 4`…).

Im więcej słów w jednej opcji, tym mniej ogłoszeń będzie pasować.

### Jak porównywany jest tekst

- Słowa kluczowe **nie rozróżniają wielkich i małych liter ani akcentów**: `halcon` znajdzie „Halcón”, a `nino` znajdzie „niño”.
- Dopasowanie **nie dotyczy wyłącznie całych słów**. Jeśli szukasz `tractor`, może pasować też `extractor`.
- Oprócz tytułu i opisu Vallax bierze pod uwagę także **markę** z ogłoszenia, jeśli platforma ją podaje.

Jeśli potrzebujesz czegoś bardziej rygorystycznego, użyj cudzysłowu albo, w Pro, **regex**.

### Limit słów kluczowych

Liczba słów kluczowych w wyszukiwaniu zależy od planu: **5 w Darmowym, 15 w Plus i bez limitu w Pro**. Ten sam limit dotyczy pola **Sin estas palabras** (bez tych słów).

## Wykluczone słowa (Sin estas palabras)

Działa odwrotnie niż słowa kluczowe: odrzuca ogłoszenia zawierające określone słowa.

Typowy przykład: szukasz konsoli, ale nie chcesz ogłoszeń ze słowami `pad`, `uszkodzona`, `na części` czy `puste pudełko`. Pod polem masz podpowiedzi, które dodasz jednym stuknięciem. To bardzo przydatny sposób na usunięcie szumu bez zmieniania reszty wyszukiwania.

## Gdzie szukać: platformy i kategoria

Wybierz, gdzie Vallax ma szukać: Wallapop, Vinted, Milanuncios i Todocoleccion. Możesz wybrać wszystkie cztery w każdym planie, także w **Darmowym**.

Każda platforma ma własną sekcję, z polem **Categoría** (kategoria) i, w Wallapop i Vinted, własnymi filtrami.

**Kategoria** jest opcjonalna. Każda platforma ma własne drzewo kategorii. Używaj jej tylko wtedy, gdy wyszukiwanie zwraca wyniki z innego rodzaju produktów.

### Filtry Wallapop i Vinted

Wallapop i Vinted mają własne filtry, których nie ma w formularzu: **przebieg, rok, marka, stan, rozmiar, kolor, materiał**… Aby użyć ich w Vallax:

1. Wyszukaj na Wallapop lub Vinted z tymi filtrami.
2. Skopiuj link do wyszukiwania.
3. W sekcji tej platformy stuknij **Filtros de Wallapop** lub **Filtros de Vinted** (filtry Wallapop / Vinted) i wklej link. Filtry importują się od razu i pojawiają jako etykiety, które możesz usuwać pojedynczo.

Vallax zachowuje tylko te filtry specyficzne dla platformy: cenę, kategorię i słowa kluczowe ustawiasz w formularzu. Jeśli link dotyczy konkretnej kategorii (samochody, ubrania, mieszkania…), Vallax zaproponuje ustawienie jej jako **Categoría**, bo te filtry mają sens tylko w jej obrębie. Jeśli później zmienisz kategorię, zostaną usunięte.

Pamiętaj, że **powiadomimy Cię tylko o ogłoszeniach, które podają te dane**: jeśli wybierzesz rozmiar, a ogłoszenie go nie podaje, nie dostaniesz go. Jeśli jakiś filtr z linku nie jest jeszcze obsługiwany, Vallax Ci o tym powie i zastosuje pozostałe.

## Zawęź wyniki: cena i okolica

Oba pola są opcjonalne. Zostaw je puste, żeby niczego nie odrzucać.

- **Precio máximo o rango (€)** (cena maksymalna lub zakres): podaj maksimum albo zakres minimum–maksimum.
- **Zona** (okolica): wybierz miejsce i maksymalny promień, np. Alicante w promieniu 50 km. Przydaje się, gdy chcesz kupić blisko, obejrzeć przedmiot osobiście lub uniknąć dalekich dojazdów.

Bardzo niska cena maksymalna lub mały promień oznaczają mniej powiadomień.

### Ważne: Vinted

W **Vinted** okolica nie jest stosowana, bo platforma nie podaje wystarczająco dokładnej lokalizacji do pracy z odległościami. Nawet jeśli ją ustawisz, dostaniesz ogłoszenia spoza swojej okolicy.

## Nazwa (opcjonalnie)

Służy tylko do rozpoznania wyszukiwania na liście. Nie wpływa na wyniki. Jeśli zostawisz ją pustą, Vallax użyje Twoich słów kluczowych.

## Więcej filtrów

### Sprzedawcy

- **Solo de estos vendedores** (tylko od tych sprzedawców): wyszukiwanie skupia się na tych użytkownikach.
- **Nunca de estos vendedores** (nigdy od tych sprzedawców): ich ogłoszenia są odrzucane.

Przydatne, jeśli znasz już ciekawych sprzedawców albo chcesz unikać konkretnych kont. Jak znaleźć identyfikator sprzedawcy, opisuje [ten poradnik](/pl/guides/get-seller-identifier).

### Gdzie szukać w ogłoszeniu

Dla każdego filtra tekstowego (słowa, słowa do ignorowania, regex i regex do ignorowania) możesz wybrać, czy sprawdza **tytuł**, **opis** czy **oba**.

**Vinted** nie ma opisu, więc filtry są sprawdzane w **tytule** i **marce**.

## Sztuczna inteligencja

Po włączeniu **Revisar cada anuncio con IA** (sprawdzaj każde ogłoszenie z AI) możesz dać dodatkowe polecenie sztucznej inteligencji Vallax w polu **Instrucciones para la IA** (polecenia dla AI), do 1000 znaków.

AI to **drugi filtr**: nie działa na wszystkie ogłoszenia. Najpierw działają Twoje słowa, cena, okolica i inne filtry, a dopiero potem AI sprawdza ogłoszenia, które już pasują, i odrzuca te, które nie spełniają polecenia. **Nigdy nie dodaje ogłoszeń**, których Twoje filtry by nie znalazły.

### Co analizuje

AI może sprawdzić:

- **Zdjęcia** ogłoszenia: wybierasz **Sin fotos** (bez zdjęć), **1**, **3** lub **Todas** (wszystkie). Bez zdjęć czyta tylko tekst.
- **Tytuł**.
- **Opis**, jeśli platforma go udostępnia.
- **Cenę**.
- W **Vinted** także **markę**.

### Do czego służy

AI przydaje się, gdy chcesz potwierdzić coś, czego same słowa kluczowe nie rozstrzygają.

Przykład: wyszukiwanie może wykryć `PS4`, ale to nie znaczy, że ogłoszenie dotyczy konsoli. Może to być pad, puste pudełko albo akcesorium. Wtedy możesz dodać polecenie:

`Chcę kompletną konsolę PlayStation 4, a nie pada ani akcesorium.`

AI użyje tekstu i zdjęć, żeby sprawdzić, czy ogłoszenie to naprawdę to, czego szukasz.

### Cena w kontekście

AI potrafi też powiązać cenę z zawartością ogłoszenia, czego nie wyrazi sama cena minimalna czy maksymalna:

`Akceptuj ogłoszenia do 40 €, jeśli zawierają gry; jeśli nie zawierają gier, akceptuj tylko do 20 €.`

### Tokeny AI

Każde ogłoszenie sprawdzone przez AI zużywa **tokeny AI**, niezależnie od tego, czy pasuje. Zużycie zależy głównie od liczby analizowanych zdjęć i długości ogłoszenia.

- Każdy plan, także **Darmowy**, może używać AI, jeśli ma tokeny.
- Aby włączyć ją w wyszukiwaniu, musisz mieć saldo tokenów.
- Gdy saldo spadnie do 0, sprawdzanie z AI się wyłącza, ale wyszukiwanie dalej działa bez niego.

Żeby zużywać mniej, używaj konkretnych słów kluczowych, słów do ignorowania i zakresu cen: wtedy AI sprawdza tylko ogłoszenia, które naprawdę mogą Cię zainteresować. I wybierz **Sin fotos** albo **1**, jeśli to wystarczy.

Jak zdobyć tokeny (Pro, pakiety i sklep punktów), opisujemy w [Plany i tokeny AI](/pl/docs/guides/plans#tokeny-ai).

## Zaawansowana precyzja: regex (tylko Pro)

**Regex** pozwala szukać bardziej precyzyjnych wzorców tekstu. Nie jest potrzebny w zwykłych wyszukiwaniach, ale pomaga, gdy słowa kluczowe nie wystarczają: warianty nazw, modele czy formaty tekstu.

- **Regex personalizado** (własny regex): działa jak kolejna alternatywa dla słów kluczowych. Ogłoszenie przechodzi, jeśli pasuje do Twoich słów kluczowych **lub** do wzorca. Przykład: `^(leica|hasselblad).*m[0-9]`
- **Regex a ignorar** (regex do ignorowania): odrzuca ogłoszenia pasujące do wzorca, nawet jeśli spełniają resztę. Przykład: `(replika|kopia|inspirowan[ya])`

Vallax porównuje tekst **małymi literami i bez akcentów**, więc pisz wzorce małymi literami i bez akcentów (albo zacznij od `(?i)`).

Do testów przyda się strona **regex101**. Wybierz silnik **Rust**.

Regex to funkcja planu **Pro**. Jeśli przejdziesz na niższy plan, wyszukiwania z regex zostaną wstrzymane, dopóki ich nie edytujesz (więcej w [Plany](/pl/docs/guides/plans#zmiana-na-niższy-plan)).

## Przetestuj wyszukiwanie przed zapisaniem

Podczas wypełniania formularza na dole zobaczysz, mniej więcej ile powiadomień dziennie byś dostawał (**≈ N avisos al día**, czyli ≈ N powiadomień dziennie). Vallax liczy to na podstawie ogłoszeń opublikowanych w **ostatnich 24 godzinach**.

Stuknij **Ver ejemplos** (zobacz przykłady), żeby zobaczyć kilka z tych ogłoszeń. To już opublikowane ogłoszenia, nie powiadomienia: nie pojawią się na Twojej liście.

Jeśli jest ich za dużo, ustaw cenę maksymalną lub dodaj kolejne słowo. Jeśli nie ma żadnego, zwykle winne jest któreś słowo kluczowe albo zbyt restrykcyjna cena, okolica lub kategoria.

W zapisanym już wyszukiwaniu możesz zrobić to samo z poziomu jego akcji, wybierając **Probar búsqueda** (przetestuj wyszukiwanie).

## Zarządzanie wyszukiwaniami

W zakładce **Búsquedas** masz wszystkie swoje wyszukiwania i informację, ile pozwala Ci mieć Twój plan.

- Stuknij wyszukiwanie, żeby je **edytować**, i użyj przełącznika, żeby je **wstrzymać lub włączyć**.
- Przesuń w lewo, żeby je **usunąć**. Przez kilka sekund możesz to cofnąć przyciskiem **Deshacer**.
- Przytrzymaj wyszukiwanie albo stuknij **⋮**, żeby zobaczyć jego akcje: edycję, test, udostępnianie lub usunięcie.
- Przy każdym wyszukiwaniu widać, mniej więcej ile powiadomień dziennie generuje i kiedy przyszło ostatnie.

Jeśli wyszukiwanie przez **miesiąc nie wyśle żadnego powiadomienia i go nie edytujesz**, Vallax je usuwa i informuje Cię o tym. Możesz utworzyć je ponownie, kiedy chcesz.

## Udostępnianie i import wyszukiwań

W akcjach wyszukiwania możesz wybrać **Compartir búsqueda** (udostępnij wyszukiwanie): Vallax wygeneruje kod i skopiuje go do schowka. Odbiorca może użyć **Importar búsqueda** (importuj wyszukiwanie), przejrzeć je i zapisać. Kod wygasa po **7 dniach**.

Jeśli importowane wyszukiwanie korzysta z opcji Pro (np. regex), a nie masz Pro, musisz je usunąć, żeby zapisać wyszukiwanie.

## Rada na start

Przy pierwszym wyszukiwaniu najpraktyczniej jest:

1. Wpisać, czego szukasz, w pasku **¿Qué buscas?**, z ceną, jeśli ją znasz.
2. Jeśli pojawiają się niepasujące ogłoszenia, dodać słowa w **Sin estas palabras** albo alternatywy dla synonimów.
3. Dodać **okolicę**, jeśli chcesz kupić blisko.
4. Przed zapisaniem sprawdzić, ile powiadomień dziennie byś dostawał.
5. Użyć **AI**, gdy trzeba powiązać tekst, zdjęcia i cenę albo zastosować warunki, których nie wyrażą podstawowe filtry.

Tyle wystarczy, by tworzyć bardzo precyzyjne wyszukiwania bez zbędnych komplikacji.
