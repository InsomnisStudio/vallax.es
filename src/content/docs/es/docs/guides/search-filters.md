---
title: Afina tu búsqueda
description: Todos los filtros de una búsqueda, explicados uno a uno y con ejemplos.
sidebar:
  order: 3
---

Abre **Más filtros** al crear una búsqueda, o edita una ya guardada, para ver el formulario completo. No hace falta usarlo todo: empieza por lo básico y añade filtros solo si te llegan avisos que no te interesan.

## ¿Qué buscas? (palabras clave)

El anuncio tiene que contener **todas** las palabras, en cualquier orden.

- No importan mayúsculas ni tildes: `nino` encuentra «niño».
- Para una frase exacta, usa comillas: `"play station 2"`.
- Cuidado: `tractor` también encuentra «ex**tractor**».

Con **Añadir alternativa (O)** añades otras formas de decir lo mismo. Basta con que encaje una:

| Opción 1 | Opción 2 | Te avisa si el anuncio contiene… |
|---|---|---|
| `nintendo switch` | `consola nintendo` | *nintendo* y *switch*, o bien *consola* y *nintendo* |

Puedes usar **5 palabras en Gratis, 15 en Plus e ilimitadas en Pro**.

## Sin estas palabras

Descarta los anuncios que contengan alguna de estas palabras. Es el filtro que más ruido quita:

`roto`, `réplica`, `para piezas`, `funda`, `caja vacía`, `no funciona`

## Dónde buscar

Elige las plataformas: **Wallapop**, **Vinted**, **Milanuncios** y **Todocolección**. Las cuatro están disponibles en todos los planes.

En cada plataforma puedes elegir una **categoría**. Es opcional: úsala solo si te llegan productos de otro tipo.

### Filtros de Wallapop y Vinted

Para filtrar por **km, año, marca, estado, talla, color, material**… usa los filtros de la propia plataforma:

1. Haz la búsqueda en Wallapop o Vinted con sus filtros.
2. Copia el enlace de la búsqueda.
3. En Vallax, toca **Filtros de Wallapop** o **Filtros de Vinted**, pega el enlace y pulsa **Importar filtros**.

Solo te avisaremos de anuncios que **indiquen esos datos**: si pides la talla M y el anuncio no dice la talla, no te llega.

## Precio y zona

- **Precio:** un máximo, o un rango mínimo–máximo.
- **Zona:** una ubicación y un radio, como «Alicante, 50 km». Útil si quieres recogerlo en persona.

En **Vinted** la zona no se aplica, porque la plataforma no da una ubicación precisa.

## Vendedores

- **Solo de estos vendedores:** solo te avisa de sus anuncios.
- **Nunca de estos vendedores:** descarta sus anuncios.

[Cómo encontrar el identificador de un vendedor](/es/guides/get-seller-identifier).

## Dónde mirar en el anuncio

Elige si cada filtro de texto se comprueba en el **título**, en la **descripción** o en **ambos**. En Vinted no hay descripción: se mira el título y la marca.

## Filtro con IA

Activa **Revisar cada anuncio con IA** y dile qué tiene que cumplir el anuncio, como se lo dirías a una persona:

- `Quiero una PS4 completa, no un mando ni un accesorio.`
- `Solo si incluye la caja original.`
- `Hasta 40 € si trae juegos; si no, hasta 20 €.`

La IA es un **segundo filtro**: solo revisa los anuncios que ya han pasado tus otros filtros y descarta los que no cumplen tu instrucción. **Nunca añade anuncios.**

En **Fotos que mira la IA** eliges cuántas fotos revisa: ninguna, de 1 a 10, o todas. Más fotos, más fiable, pero gasta más.

Cada anuncio revisado gasta [tokens de IA](/es/docs/guides/ai-tokens), encaje o no. Necesitas al menos **3 tokens** para activarlo. Si te quedas sin tokens, la búsqueda sigue funcionando sin IA.

:::tip[Gasta menos tokens]
Afina primero las palabras, el precio y las palabras a descartar. Así la IA solo revisa los anuncios que de verdad pueden interesarte.
:::

## Regex (solo Pro)

Para patrones de texto avanzados, cuando las palabras se quedan cortas:

- **Regex personalizado:** el anuncio pasa si encaja con tus palabras **o** con el patrón. Ej.: `(leica|hasselblad).*m[0-9]`
- **Regex a ignorar:** descarta lo que cumpla el patrón. Ej.: `(replica|copia|inspirad[oa])`

Escribe los patrones en minúsculas y sin tildes. Puedes probarlos en [regex101](https://regex101.com) con el motor de **Rust**.

## Antes de guardar

Abajo del formulario verás cuántos avisos al día recibirías más o menos (**≈ N avisos al día**). Toca **Ver ejemplos** para ver anuncios de las últimas 24 horas que habrían encajado.

- **Demasiados:** pon un precio máximo o añade palabras.
- **Ninguno:** quita palabras o relaja el precio, la zona o la categoría.
