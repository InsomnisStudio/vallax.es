---
title: Fine-tune your search
description: Every search filter, explained one by one with examples.
sidebar:
  order: 3
---

Open **More filters** when creating a search, or edit a saved one, to see the full form. You don't need to use everything: start with the basics and add filters only if you get alerts you don't want.

## What are you looking for? (keywords)

The listing must contain **all** the words, in any order.

- Capitals and accents don't matter.
- For an exact phrase, use quotes: `"play station 2"`.
- Careful: `tractor` also finds "ex**tractor**".

With **Add an alternative (OR)** you add other ways of saying the same thing. Only one has to match:

| Option 1 | Option 2 | Alerts you if the listing contains… |
|---|---|---|
| `nintendo switch` | `nintendo console` | *nintendo* and *switch*, or *nintendo* and *console* |

You can use **5 words on Free, 15 on Plus and unlimited on Pro**.

## Without these words

Discards listings that contain any of these words. It's the filter that removes the most noise:

`broken`, `replica`, `for parts`, `case`, `empty box`, `not working`

## Where to search

Choose the platforms: **Wallapop**, **Vinted**, **Milanuncios** and **Todocoleccion**. All four are available on every plan.

On each platform you can pick a **category**. It's optional: use it only if you get products of another kind.

### Wallapop and Vinted filters

To filter by **km, year, brand, condition, size, colour, material**… use the platform's own filters:

1. Run the search on Wallapop or Vinted with its filters.
2. Copy the search link.
3. In Vallax, tap **Wallapop filters** or **Vinted filters**, paste the link and tap **Import filters**.

We'll only alert you about listings that **state that data**: if you ask for size M and the listing doesn't say the size, you won't get it.

## Price and area

- **Price:** a maximum, or a min–max range.
- **Area:** a location and a radius, like "Alicante, 50 km". Useful if you want to pick it up in person.

On **Vinted** the area doesn't apply, because the platform doesn't give a precise location.

## Sellers

- **Only from these sellers:** only alerts you about their listings.
- **Never from these sellers:** discards their listings.

[How to find a seller's identifier](/en/guides/get-seller-identifier).

## Where to look in the listing

Choose whether each text filter checks the **title**, the **description** or **both**. Vinted has no description: it checks the title and brand.

## AI filter

Turn on **Check each listing with AI** and tell it what the listing must meet, the way you'd tell a person:

- `I want a complete PS4, not a controller or an accessory.`
- `Only if it includes the original box.`
- `Up to €40 if it comes with games; otherwise, up to €20.`

The AI is a **second filter**: it only checks listings that already passed your other filters and discards those that don't meet your instruction. **It never adds listings.**

In **Photos the AI looks at** you choose how many photos it checks: none, 1 to 10, or all. More photos, more reliable, but it uses more.

Each listing checked uses [AI tokens](/en/docs/guides/ai-tokens), whether it matches or not. You need at least **3 tokens** to turn it on. If you run out of tokens, the search keeps working without AI.

:::tip[Use fewer tokens]
Tune the words, price and excluded words first. That way the AI only checks listings that could really interest you.
:::

## Regex (Pro only)

For advanced text patterns, when words fall short:

- **Custom regex:** the listing passes if it matches your words **or** the pattern. E.g.: `(leica|hasselblad).*m[0-9]`
- **Ignore regex:** discards whatever matches the pattern. E.g.: `(replica|copia|inspirad[oa])`

Write patterns in lowercase and without accents. You can test them on [regex101](https://regex101.com) with the **Rust** engine.

## Before saving

At the bottom of the form you'll see roughly how many alerts a day you'd get (**≈ N alerts a day**). Tap **See examples** to see listings from the last 24 hours that would have matched.

- **Too many:** set a maximum price or add words.
- **None:** remove words or loosen the price, area or category.
