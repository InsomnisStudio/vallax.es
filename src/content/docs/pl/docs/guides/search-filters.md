---
title: Dopracuj wyszukiwanie
description: Wszystkie filtry wyszukiwania, wyjaśnione po kolei, z przykładami.
sidebar:
  order: 3
---

Otwórz **Más filtros** (więcej filtrów) podczas tworzenia wyszukiwania albo edytuj zapisane, aby zobaczyć pełny formularz. Nie musisz używać wszystkiego: zacznij od podstaw i dodawaj filtry tylko wtedy, gdy dostajesz niechciane powiadomienia.

## ¿Qué buscas? (słowa kluczowe)

Ogłoszenie musi zawierać **wszystkie** słowa, w dowolnej kolejności.

- Wielkość liter i akcenty nie mają znaczenia.
- Dla dokładnej frazy użyj cudzysłowu: `"play station 2"`.
- Uwaga: `tractor` znajdzie też „ex**tractor**”.

Przyciskiem **Añadir alternativa (O)** (dodaj alternatywę, LUB) dodasz inne sposoby nazwania tej samej rzeczy. Wystarczy, że pasuje jedna:

| Opcja 1 | Opcja 2 | Powiadomi Cię, jeśli ogłoszenie zawiera… |
|---|---|---|
| `nintendo switch` | `konsola nintendo` | *nintendo* i *switch* albo *konsola* i *nintendo* |

Możesz użyć **5 słów w planie Darmowym, 15 w Plus i bez limitu w Pro**.

## Sin estas palabras (bez tych słów)

Odrzuca ogłoszenia, które zawierają którekolwiek z tych słów. To filtr, który usuwa najwięcej szumu:

`roto`, `réplica`, `para piezas`, `funda`, `caja vacía`, `no funciona`

Większość ogłoszeń jest po hiszpańsku, więc słowa też najlepiej wpisywać po hiszpańsku.

## Gdzie szukać

Wybierz platformy: **Wallapop**, **Vinted**, **Milanuncios** i **Todocoleccion**. Wszystkie cztery są dostępne w każdym planie.

Na każdej platformie możesz wybrać **kategorię**. Jest opcjonalna: używaj jej tylko, jeśli dostajesz produkty innego rodzaju.

### Filtry Wallapop i Vinted

Aby filtrować po **przebiegu, roku, marce, stanie, rozmiarze, kolorze, materiale**… użyj filtrów samej platformy:

1. Wyszukaj na Wallapop lub Vinted z jej filtrami.
2. Skopiuj link do wyszukiwania.
3. W Vallax kliknij **Filtros de Wallapop** lub **Filtros de Vinted**, wklej link i kliknij **Importar filtros**.

Powiadomimy Cię tylko o ogłoszeniach, które **podają te dane**: jeśli chcesz rozmiar M, a ogłoszenie nie podaje rozmiaru, nie trafi do Ciebie.

## Cena i okolica

- **Cena:** maksimum albo przedział min–maks.
- **Okolica:** miejsce i promień, np. „Alicante, 50 km”. Przydatne, jeśli chcesz odebrać osobiście.

Na **Vinted** okolica nie działa, bo platforma nie podaje dokładnej lokalizacji.

## Sprzedający

- **Solo de estos vendedores** (tylko od tych sprzedających): powiadamia tylko o ich ogłoszeniach.
- **Nunca de estos vendedores** (nigdy od tych sprzedających): odrzuca ich ogłoszenia.

[Jak znaleźć identyfikator sprzedającego](/pl/guides/get-seller-identifier).

## Gdzie szukać w ogłoszeniu

Wybierz, czy każdy filtr tekstowy sprawdza **tytuł**, **opis**, czy **oba**. Vinted nie ma opisu: sprawdzany jest tytuł i marka.

## Filtr AI

Włącz **Revisar cada anuncio con IA** (sprawdzaj każde ogłoszenie z AI) i napisz, co ogłoszenie musi spełniać, tak jak powiedziałbyś to człowiekowi:

- `Chcę kompletne PS4, nie pada ani akcesorium.`
- `Tylko z oryginalnym pudełkiem.`
- `Do 40 €, jeśli są gry; bez gier do 20 €.`

AI to **drugi filtr**: sprawdza tylko ogłoszenia, które przeszły już Twoje pozostałe filtry, i odrzuca te, które nie spełniają polecenia. **Nigdy nie dodaje ogłoszeń.**

W **Fotos que mira la IA** (zdjęcia, które ogląda AI) wybierasz, ile zdjęć sprawdza: żadne, od 1 do 10 albo wszystkie. Więcej zdjęć to większa trafność, ale większe zużycie.

Każde sprawdzone ogłoszenie zużywa [tokeny AI](/pl/docs/guides/ai-tokens), czy pasuje, czy nie. Aby go włączyć, potrzebujesz co najmniej **3 tokenów**. Gdy tokeny się skończą, wyszukiwanie działa dalej bez AI.

:::tip[Zużywaj mniej tokenów]
Najpierw dopracuj słowa, cenę i słowa do wykluczenia. Wtedy AI sprawdza tylko ogłoszenia, które naprawdę mogą Cię interesować.
:::

## Regex (tylko Pro)

Do zaawansowanych wzorców tekstu, gdy słowa nie wystarczają:

- **Regex personalizado:** ogłoszenie przechodzi, jeśli pasuje do Twoich słów **lub** do wzorca. Np.: `(leica|hasselblad).*m[0-9]`
- **Regex a ignorar:** odrzuca to, co pasuje do wzorca. Np.: `(replica|copia|inspirad[oa])`

Pisz wzorce małymi literami i bez akcentów. Możesz je testować na [regex101](https://regex101.com) z silnikiem **Rust**.

## Przed zapisaniem

Na dole formularza zobaczysz, ile mniej więcej powiadomień dziennie byś dostawał (**≈ N avisos al día**). Kliknij **Ver ejemplos** (zobacz przykłady), aby zobaczyć ogłoszenia z ostatnich 24 godzin, które by pasowały.

- **Za dużo:** ustaw cenę maksymalną lub dodaj słowa.
- **Żadnych:** usuń słowa albo poluzuj cenę, okolicę lub kategorię.
