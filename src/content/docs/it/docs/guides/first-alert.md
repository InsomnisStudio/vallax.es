---
title: Come creare la tua prima ricerca
description: Impara a configurare una ricerca utile senza complicarti.
sidebar:
  order: 2
---

Creare una ricerca in Vallax è semplice: gli dici cosa cerchi e quanto vuoi spendere, e Vallax si occupa del resto. Se vuoi rifinirla di più, il modulo ha diversi campi che conviene capire bene perché gli avvisi siano davvero utili.

Non serve complicare tutto fin dall'inizio. L'importante è sapere a cosa serve ogni parte e usare solo il necessario. Questa guida segue lo stesso ordine del modulo.

## Il modo veloce: scrivilo come lo diresti

Nella scheda **Búsquedas** (Ricerche), tocca la barra **¿Qué buscas?** (Cosa cerchi?) e scrivi quello che vuoi. È il modo più veloce per creare una ricerca:

- Con **una o due parole** (`bugaboo`, `nintendo switch`), Vallax cerca esattamente quello.
- Con **una frase**, come `passeggino bugaboo a Madrid sotto i 200`, l'IA la trasforma in una ricerca completa: parole chiave, prezzo, zona, piattaforme e categoria. Se indichi cose come la taglia, il colore o le condizioni, applica anche i filtri di Wallapop e Vinted, e ti avvisa se qualche piattaforma non permette quel filtro.

Sotto vedrai gli annunci delle **ultime 24 ore** che avrebbero corrisposto, quanto si chiede di solito per quell'articolo e un riepilogo di ciò che ha deciso l'IA: per esempio, altri modi di scriverlo che cerca anche, o piattaforme dove non lo cerca perché lì non si vende. Puoi regolare prezzo, zona, categoria e piattaforme dai pulsanti in alto e, quando ti va bene, toccare **Guardar búsqueda** (Salva ricerca).

Capire la frase **non consuma token IA**. La frase può avere fino a 200 caratteri e, se ne fai molte di fila (più di 10 in un minuto), dovrai aspettare un po'.

Se vuoi controllare ogni dettaglio, tocca l'icona **Más filtros** (Altri filtri, quella dei cursori) accanto alla barra e si apre il modulo completo, spiegato qui sotto campo per campo. Nel modulo, il pulsante **?** in alto apre un aiuto rapido su ogni campo.

### Cambiare una ricerca con una frase

Quando modifichi una ricerca, in alto c'è il riquadro **¿Qué quieres cambiar?** (Cosa vuoi cambiare?). Scrivi la modifica con parole tue, per esempio `mi arrivano tante cover` o `alzalo a 150 €`, e Vallax la applica al modulo e ti dice cosa è cambiato. Anche questo non consuma token. La modifica non viene salvata finché non salvi la ricerca, e puoi annullarla con **Deshacer** (Annulla).

## Cosa cerchi (parole chiave)

È il campo più importante. Dice a Vallax che tipo di annuncio vuoi trovare.

Scrivi le parole come in un motore di ricerca. Ogni parola diventa un'etichetta e **l'annuncio deve contenerle tutte, in qualsiasi ordine**. Sotto, Vallax ti riassume la ricerca: «Te avisaremos si el anuncio contiene…» (Ti avviseremo se l'annuncio contiene…).

Se ti serve una frase esatta, scrivila **tra virgolette**: `"play station 2"`.

### Alternative: più modi di dire la stessa cosa

Con **Añadir alternativa (O)** (Aggiungi alternativa, «oppure») puoi aggiungere più **opzioni**. Ogni opzione viene controllata separatamente e basta che ne venga soddisfatta **una** perché l'annuncio superi il filtro.

Per esempio:

- Opzione 1: `nintendo switch` → l'annuncio deve contenere *nintendo* **e** *switch*.
- Opzione 2: `console nintendo`
- Opzione 3: `"switch oled"`

Le alternative servono per i sinonimi e per i diversi modi di scrivere la stessa cosa (`PS4`, `PlayStation 4`…).

Più parole metti in una stessa opzione, meno annunci corrisponderanno.

### Come viene confrontato il testo

- Le parole chiave **non distinguono tra maiuscole e minuscole né tra lettere accentate e non**: `perche` trova «Perché» e `citta` trova «città».
- La corrispondenza **non è rigida sulla parola intera**. Se cerchi `tractor`, può corrispondere anche `extractor`.
- Oltre al titolo e alla descrizione, Vallax tiene conto anche del **marchio** dell'annuncio quando la piattaforma lo indica.

Se ti serve qualcosa di più rigoroso, usa le virgolette o, con Pro, una **regex**.

### Limite di parole chiave

Il numero di parole chiave per ricerca dipende dal piano: **5 con Gratis, 15 con Plus e illimitate con Pro**. Lo stesso limite vale per **Sin estas palabras** (Senza queste parole).

## Senza queste parole

Nel modulo è il campo **Sin estas palabras**. Fa il contrario delle parole chiave: scarta gli annunci che contengono certe parole.

Un caso tipico è cercare una console senza annunci che dicono `controller`, `rotta`, `per ricambi` o `scatola vuota`. Sotto il campo trovi dei suggerimenti da aggiungere con un tocco. È un modo molto utile per eliminare il rumore senza toccare il resto della ricerca.

## Dove cercare: piattaforme e categoria

Scegli dove deve cercare Vallax: Wallapop, Vinted, Milanuncios e Todocoleccion. Puoi sceglierle tutte e quattro con qualsiasi piano, anche con il **Gratis**.

Ogni piattaforma ha il suo blocco, con la sua **Categoría** (Categoria) e, su Wallapop e Vinted, i suoi filtri specifici.

La **categoria** è facoltativa. Ogni piattaforma ha il suo albero di categorie. Usala solo se la ricerca ti porta risultati di un altro tipo di prodotto.

### Filtri di Wallapop e Vinted

Wallapop e Vinted hanno filtri propri che il modulo non ha: **km, anno, marca, condizioni, taglia, colore, materiale**… Per usarli in Vallax:

1. Fai la ricerca su Wallapop o Vinted con quei filtri.
2. Copia il link della ricerca.
3. Nel blocco di quella piattaforma, tocca **Filtros de Wallapop** o **Filtros de Vinted** (Filtri di Wallapop / di Vinted) e incolla il link. I filtri vengono importati subito e compaiono come etichette che puoi togliere una per una.

Vallax tiene solo quei filtri specifici: prezzo, categoria e parole chiave vanno nel modulo. Se il link è di una categoria precisa (auto, abbigliamento, case…), Vallax ti propone di usarla come **Categoría**, perché quei filtri hanno senso solo al suo interno. Se poi cambi categoria, vengono rimossi.

Tieni presente che **ti avviseremo solo degli annunci che indicano quei dati**: se chiedi una taglia e l'annuncio non la indica, non ti arriva. Se qualche filtro del link non è ancora supportato, Vallax te lo dice e applica gli altri.

## Restringi i risultati: prezzo e zona

Entrambi sono facoltativi. Lasciali vuoti per non scartare nulla.

- **Precio máximo o rango (€)** (Prezzo massimo o intervallo): indica un massimo o un intervallo minimo–massimo.
- **Zona:** scegli una posizione e un raggio massimo, per esempio Alicante entro 50 km. Ha senso quando vuoi comprare vicino, vedere l'articolo di persona o evitare spostamenti.

Con un prezzo massimo o un raggio molto stretti riceverai meno avvisi.

### Importante: Vinted

Su **Vinted** la zona non si applica, perché la piattaforma non offre una localizzazione abbastanza precisa per lavorare con le distanze. Continuerai a ricevere annunci fuori dalla tua zona anche se la configuri.

## Nome (facoltativo)

Nel modulo è **Nombre (opcional)**. Serve solo a riconoscere la ricerca nella tua lista. Non influisce sui risultati. Se lo lasci vuoto, Vallax usa le tue parole chiave.

## Altri filtri

### Venditori

- **Solo de estos vendedores** (Solo da questi venditori): la ricerca si concentra su quegli utenti.
- **Nunca de estos vendedores** (Mai da questi venditori): i loro annunci vengono scartati.

Utile se conosci già venditori interessanti o, al contrario, vuoi evitare account specifici. Per trovare l'identificativo di un venditore, consulta [questa guida](/it/guides/get-seller-identifier).

### Dove guardare nell'annuncio

Per ogni filtro di testo (parole, parole da ignorare, regex e regex da ignorare) puoi scegliere se controlla il **titolo**, la **descrizione** o **entrambi**.

**Vinted** non ha descrizione, quindi i filtri si applicano al **titolo** e al **marchio**.

## Intelligenza artificiale

Con **Revisar cada anuncio con IA** (Controlla ogni annuncio con l'IA) puoi dare un'istruzione in più all'intelligenza artificiale di Vallax in **Instrucciones para la IA** (Istruzioni per l'IA, fino a 1.000 caratteri).

L'IA è un **secondo filtro**: non si applica a tutti gli annunci. Prima passano le tue parole, prezzo, zona e gli altri filtri e, solo dopo, l'IA controlla gli annunci che hanno già corrisposto e scarta quelli che non rispettano la tua istruzione. **Non aggiunge mai annunci** che i tuoi filtri non avrebbero trovato.

### Cosa analizza

L'IA può controllare:

- Le **foto** dell'annuncio: scegli tra **Sin fotos** (Nessuna foto), **1**, **3** o **Todas** (Tutte). Senza foto legge solo il testo.
- Il **titolo**.
- La **descrizione**, quando la piattaforma la fornisce.
- Il **prezzo**.
- Su **Vinted**, anche il **marchio**.

### A cosa serve

L'IA è utile quando vuoi confermare qualcosa che le parole chiave da sole non chiariscono.

Esempio: la tua ricerca può rilevare `PS4`, ma non significa che l'annuncio sia una console. Potrebbe essere un controller, una scatola vuota o un accessorio. In quel caso puoi aggiungere un'istruzione come questa:

`Voglio una console PlayStation 4 completa, non un controller né un accessorio.`

Così l'IA usa testo e immagini per verificare se l'annuncio è davvero ciò che cerchi.

### Usare il prezzo con il contesto

L'IA può anche mettere in relazione il prezzo con ciò che include l'annuncio, cosa che un prezzo minimo o massimo non può esprimere:

`Accetta annunci fino a 40 € se includono giochi; se non includono giochi, accetta solo fino a 20 €.`

### Token IA

Ogni annuncio controllato dall'IA consuma **token IA**, che corrisponda o no. Il consumo dipende soprattutto dal numero di foto analizzate e dalla lunghezza dell'annuncio.

- Qualsiasi piano, anche **Gratis**, può usare l'IA se ha token.
- Per attivarla in una ricerca devi avere un saldo di token.
- Se il saldo arriva a 0, il controllo con l'IA si disattiva, ma la ricerca continua a funzionare senza.

Per consumare meno, usa parole chiave precise, parole da ignorare e un intervallo di prezzo: così l'IA controlla solo gli annunci che possono davvero interessarti. E scegli **Sin fotos** o **1** se basta.

Come ottenere token (Pro, pacchetti e negozio punti) è spiegato in [Piani e token IA](/it/docs/guides/plans#token-ia).

## Precisione avanzata: regex (solo Pro)

Una **regex** permette di cercare schemi di testo più precisi. Non serve per le ricerche normali, ma può aiutare quando le parole chiave non bastano: varianti di nomi, modelli o formati di testo.

- **Regex personalizado** (Regex personalizzata): funziona come un'alternativa in più alle parole chiave. L'annuncio passa se corrisponde alle tue parole chiave **oppure** allo schema. Esempio: `^(leica|hasselblad).*m[0-9]`
- **Regex a ignorar** (Regex da ignorare): scarta gli annunci che corrispondono allo schema anche se soddisfano il resto. Esempio: `(replica|copia|ispirat[oa])`

Vallax confronta il testo **in minuscolo e senza accenti**, quindi scrivi gli schemi in minuscolo e senza accenti (oppure inizia con `(?i)`).

Per fare prove, **regex101** è un sito utile. Usa il motore **Rust**.

Le regex sono una funzione del piano **Pro**. Se passi a un piano inferiore, le ricerche con regex vengono messe in pausa finché non le modifichi (vedi [Piani](/it/docs/guides/plans#se-passi-a-un-piano-inferiore)).

## Prova la ricerca prima di salvarla

Mentre compili il modulo, in basso vedrai quanti avvisi al giorno riceveresti più o meno (**≈ N avisos al día**, cioè circa N avvisi al giorno). Vallax lo calcola con gli annunci pubblicati nelle **ultime 24 ore**.

Tocca **Ver ejemplos** (Vedi esempi) per vedere alcuni di quegli annunci. Sono annunci già pubblicati, non avvisi: non compariranno nella tua lista.

Se sono troppi, metti un prezzo massimo o aggiungi un'altra parola. Se non ce n'è nessuno, di solito il problema è una parola chiave, oppure prezzo, zona o categoria troppo restrittivi.

Con una ricerca già salvata puoi fare lo stesso dalle sue azioni con **Probar búsqueda** (Prova ricerca).

## Gestire le tue ricerche

Nella scheda **Búsquedas** trovi tutte le tue ricerche e quante te ne permette il tuo piano.

- Tocca una ricerca per **modificarla** e usa l'interruttore per **metterla in pausa o attivarla**.
- Scorri verso sinistra per **eliminarla**. Per qualche secondo puoi usare **Deshacer**.
- Tieni premuta una ricerca o tocca **⋮** per vedere le sue azioni: modificare, provare, condividere o eliminare.
- Ogni ricerca ti mostra quanti avvisi al giorno genera, più o meno, e quando è arrivato l'ultimo.

Se una ricerca passa **un mese senza avvisi e senza che tu la modifichi**, Vallax la elimina e te lo notifica. Puoi ricrearla quando vuoi.

## Condividere e importare ricerche

Dalle azioni di una ricerca puoi usare **Compartir búsqueda** (Condividi ricerca): Vallax genera un codice e lo copia negli appunti. Chi lo riceve può usare **Importar búsqueda** (Importa ricerca), controllarla e salvarla. Il codice scade dopo **7 giorni**.

Se la ricerca importata usa opzioni Pro (come le regex) e non hai Pro, dovrai rimuoverle per salvarla.

## Consiglio per iniziare

Se è la tua prima ricerca, la cosa più pratica è:

1. Scrivere quello che cerchi nella barra **¿Qué buscas?**, con il prezzo se lo hai chiaro.
2. Se ti escono annunci che non c'entrano, aggiungere parole in **Sin estas palabras** o alternative per i sinonimi.
3. Aggiungere la **zona** se vuoi comprare vicino.
4. Guardare quanti avvisi al giorno riceveresti prima di salvare.
5. Usare l'**IA** quando devi mettere in relazione testo, foto e prezzo o applicare condizioni che i filtri base non possono esprimere.

Con questo puoi già creare ricerche molto precise senza complicarti troppo.
