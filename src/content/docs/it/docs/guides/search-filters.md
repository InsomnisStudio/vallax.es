---
title: Affina la tua ricerca
description: Tutti i filtri di una ricerca, spiegati uno per uno con esempi.
sidebar:
  order: 3
---

Apri **Altri filtri** quando crei una ricerca, o modifica una ricerca salvata, per vedere il modulo completo. Non serve usare tutto: parti dalle basi e aggiungi filtri solo se ti arrivano avvisi che non ti interessano.

## Cosa stai cercando? (parole chiave)

L'annuncio deve contenere **tutte** le parole, in qualsiasi ordine.

- Maiuscole e accenti non contano.
- Per una frase esatta, usa le virgolette: `"play station 2"`.
- Attenzione: `trattore` trova anche «es**trattore**».

Con **Aggiungi un'alternativa (O)** aggiungi altri modi di dire la stessa cosa. Basta che ne corrisponda una:

| Opzione 1 | Opzione 2 | Ti avvisa se l'annuncio contiene… |
|---|---|---|
| `nintendo switch` | `console nintendo` | *nintendo* e *switch*, oppure *console* e *nintendo* |

Puoi usare **5 parole con Gratuito, 15 con Plus e illimitate con Pro**.

## Senza queste parole

Scarta gli annunci che contengono una di queste parole. È il filtro che toglie più rumore:

`rotto`, `replica`, `per pezzi`, `cover`, `scatola vuota`, `non funziona`

## Dove cercare

Scegli le piattaforme: **Wallapop**, **Vinted**, **Milanuncios** e **Todocoleccion**. Tutte e quattro sono disponibili in ogni piano.

In ogni piattaforma puoi scegliere una **categoria**. È facoltativa: usala solo se ti arrivano prodotti di un altro tipo.

### Filtri di Wallapop e Vinted

Per filtrare per **km, anno, marca, condizioni, taglia, colore, materiale**… usa i filtri della piattaforma stessa:

1. Fai la ricerca su Wallapop o Vinted con i suoi filtri.
2. Copia il link della ricerca.
3. In Vallax, tocca **Filtri di Wallapop** o **Filtri di Vinted**, incolla il link e tocca **Importa filtri**.

Ti avviseremo solo degli annunci che **indicano quei dati**: se chiedi la taglia M e l'annuncio non dice la taglia, non ti arriva.

## Prezzo e zona

- **Prezzo:** un massimo, o un intervallo min–max.
- **Zona:** un luogo e un raggio, ad esempio «Alicante, 50 km». Utile se vuoi ritirarlo di persona.

Su **Vinted** la zona non si applica, perché la piattaforma non fornisce una posizione precisa.

## Venditori

- **Solo da questi venditori:** ti avvisa solo dei loro annunci.
- **Mai da questi venditori:** scarta i loro annunci.

[Come trovare l'identificativo di un venditore](/it/guides/get-seller-identifier).

## Dove guardare nell'annuncio

Scegli se ogni filtro di testo controlla il **titolo**, la **descrizione** o **entrambi**. Vinted non ha descrizione: si controllano il titolo e la marca.

## Filtro IA

Attiva **Controlla ogni annuncio con l'IA** e digli cosa deve avere l'annuncio, come lo diresti a una persona:

- `Voglio una PS4 completa, non un controller né un accessorio.`
- `Solo se include la scatola originale.`
- `Fino a 40 € se ha dei giochi; altrimenti, fino a 20 €.`

L'IA è un **secondo filtro**: controlla solo gli annunci che hanno già superato gli altri filtri e scarta quelli che non rispettano la tua istruzione. **Non aggiunge mai annunci.**

In **Foto che l'IA guarda** scegli quante foto controlla: nessuna, da 1 a 10, o tutte. Più foto, più affidabile, ma consuma di più.

Ogni annuncio controllato consuma [token IA](/it/docs/guides/ai-tokens), che corrisponda o no. Ti servono almeno **3 token** per attivarlo. Se finisci i token, la ricerca continua a funzionare senza IA.

:::tip[Consuma meno token]
Affina prima le parole, il prezzo e le parole da escludere. Così l'IA controlla solo gli annunci che possono davvero interessarti.
:::

## Regex (solo Pro)

Per schemi di testo avanzati, quando le parole non bastano:

- **Regex personalizzata:** l'annuncio passa se corrisponde alle tue parole **o** allo schema. Es.: `(leica|hasselblad).*m[0-9]`
- **Regex da ignorare:** scarta ciò che corrisponde allo schema. Es.: `(replica|copia|inspirad[oa])`

Scrivi gli schemi in minuscolo e senza accenti. Puoi provarli su [regex101](https://regex101.com) con il motore **Rust**.

## Prima di salvare

In fondo al modulo vedrai più o meno quanti avvisi al giorno riceveresti (**≈ N avvisi al giorno**). Tocca **Vedi esempi** per vedere annunci delle ultime 24 ore che avrebbero corrisposto.

- **Troppi:** imposta un prezzo massimo o aggiungi parole.
- **Nessuno:** togli parole o allenta prezzo, zona o categoria.
