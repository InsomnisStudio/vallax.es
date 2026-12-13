---
title: How to create your first search
description: Learn how to set up a useful search without overcomplicating it.
sidebar:
  order: 2
---

Creating a search in Vallax is simple: you tell it what you are looking for and how much you want to pay, and Vallax takes care of the rest. If you want to fine-tune it, the form has a few fields worth understanding so your notifications are actually useful.

You do not need to use everything from the start. What matters is knowing what each part does and using only what you need. This guide follows the same order as the form.

## The quick way: type it as you would say it

In the **Searches** tab, tap the **Search for anything** bar and type what you want. It is the fastest way to create a search:

- With **one or two words** (`bugaboo`, `nintendo switch`), Vallax searches for exactly that.
- With **a sentence**, such as `bugaboo pram in Madrid for under 200`, the AI turns it into a full search: keywords, price, area, platforms and category. If you mention things like size, colour or condition, it also applies the Wallapop and Vinted filters, and tells you if a platform does not support that filter.

Below it you will see the listings from the **last 24 hours** that would have matched, what sellers usually ask for that item, and a summary of what the AI decided: for example, other ways of writing it that it also searches for, or platforms it skips because the item is not sold there. You can adjust the price, area, category and platforms with the buttons at the top and, when you are happy, tap **Save search**.

Understanding the sentence **does not use AI tokens**. The sentence can be up to 200 characters long, and if you make many in a row (more than 10 in a minute) you will have to wait a little.

If you want to control every detail, tap the **More filters** icon (the one with the sliders) next to the bar to open the full form, explained field by field below. In the form, the **?** button at the top opens a quick help for each field.

### Change a search with a sentence

When editing a search, the **What do you want to change?** box is at the top. Write the change in your own words, for example `I get lots of phone cases` or `raise it to €150`, and Vallax applies it to the form and tells you what changed. It does not use tokens either. The change is not saved until you save the search, and you can **Undo** it.

## What are you looking for? (keywords)

This is the most important field. It tells Vallax what kind of listing you want to find.

Type the words as you would in a search engine. Each word becomes a tag and **the listing must contain all of them, in any order**. Below, Vallax sums up the search: "We'll let you know if the listing says…".

If you need an exact phrase, put it **in quotes**: `"play station 2"`.

### Alternatives: different ways of saying the same thing

With **Add an alternative (OR)** you can add several **options**. Each option is checked separately, and a listing only needs to match **one** of them to pass.

For example:

- Option 1: `nintendo switch` → the listing must contain *nintendo* **and** *switch*.
- Option 2: `nintendo console`
- Option 3: `"switch oled"`

Alternatives are useful for synonyms and different ways of writing the same thing (`PS4`, `PlayStation 4`…).

The more words you put in a single option, the fewer listings will match.

### How text matching works

- Keywords **ignore case and accents**: `cafe` finds "Café" and `nino` finds "niño".
- Matching is **not strict by whole word**. If you search for `tractor`, `extractor` may also match.
- Besides the title and description, Vallax also takes the listing's **brand** into account when the platform provides it.

If you need something stricter, use quotes or, on Pro, a **regex**.

### Keyword limit

The number of keywords per search depends on your plan: **5 on Free, 15 on Plus and unlimited on Pro**. The same limit applies to **Without these words**.

## Without these words

It does the opposite of keywords: it discards listings that contain certain words.

A typical case is searching for a console without listings that say `controller`, `broken`, `for parts` or `empty box`. Below the field there are suggestions you can add with one tap. It is a very useful way to remove noise without touching the rest of the search.

## Where to search: platforms and category

Choose where Vallax should search: Wallapop, Vinted, Milanuncios and Todocoleccion. You can pick all four on any plan, including **Free**.

Each platform has its own block, with its **Category** and, on Wallapop and Vinted, its own filters.

The **category** is optional. Each platform has its own category tree. Use it only if the search brings you results for a different type of product.

### Wallapop and Vinted filters

Wallapop and Vinted have their own filters that the form does not: **mileage, year, brand, condition, size, colour, material**… To use them in Vallax:

1. Run the search on Wallapop or Vinted with those filters.
2. Copy the search link.
3. In that platform's block, tap **Wallapop filters** or **Vinted filters** and paste the link. The filters are imported right away and show up as tags you can remove one by one.

Vallax only keeps those platform-specific filters: price, category and keywords go in the form. If the link belongs to a specific category (cars, clothing, homes…), Vallax suggests using it as the **Category**, because those filters only make sense within it. If you change the category later, they are removed.

Keep in mind that **you will only be notified of listings that state those details**: if you ask for a size and the listing does not say its size, you will not get it. If a filter in the link is not supported yet, Vallax tells you and applies the rest.

## Narrow down the results: price and area

Both are optional. Leave them empty to discard nothing.

- **Price ceiling or range (€):** set a maximum or a minimum–maximum range.
- **Area:** choose a location and a maximum radius, for example Alicante within 50 km. Useful when you want to buy nearby, see the item in person or avoid long trips.

A very tight maximum price or radius means fewer notifications.

### Important: Vinted

On **Vinted** the area is not applied, because the platform does not provide a precise enough location to work with distances. You will still get listings outside your area even if you set it.

## Name (optional)

It only helps you recognise the search in your list. It does not affect results. If you leave it empty, Vallax uses your keywords.

## More filters

### Sellers

- **Only from these sellers:** the search focuses on those users.
- **Never from these sellers:** their listings are discarded.

Useful if you already know sellers you like or, on the contrary, want to avoid specific accounts. If you do not know how to find a seller's identifier, see [this guide](/en/guides/get-seller-identifier).

### Where to look in the listing

For each text filter (words, ignored words, regex and ignored regex) you can choose whether it checks the **title**, the **description** or **both**.

**Vinted** has no description, so filters are checked against the **title** and the **brand**.

## Artificial intelligence

With **Check each listing with AI** you can give Vallax's artificial intelligence an extra instruction in **Instructions for the AI** (up to 1,000 characters).

The AI is a **second filter**: it is not applied to every listing. Your words, price, area and other filters are applied first and, only then, the AI reviews the listings that already matched and discards the ones that do not follow your instruction. It **never adds listings** your filters would not have found.

### What it analyses

The AI can review:

- The listing **photos**: you choose between **No photos**, **1**, **3** or **All**. With no photos, it only reads the text.
- The **title**.
- The **description**, when the platform provides it.
- The **price**.
- On **Vinted**, also the **brand**.

### What it is for

The AI is useful when you want to confirm something that keywords alone do not make clear.

Example: your search may detect `PS4`, but that does not mean the listing is a console. It could be a controller, an empty box or an accessory. In that case you can add an instruction like this:

`I want a complete PlayStation 4 console, not a controller or an accessory.`

The AI then uses the text and images to check whether the listing is really what you want.

### Using price with context

The AI can also relate the price to what the listing includes, something a minimum or maximum price cannot express:

`Accept listings up to €40 if they include games; if they do not include games, accept only up to €20.`

### AI tokens

Every listing the AI reviews uses **AI tokens**, whether it matches or not. The cost depends mainly on the number of photos analysed and the length of the listing.

- Any plan, including **Free**, can use the AI if it has tokens.
- To turn it on in a search you need a token balance.
- If your balance reaches 0, AI review is turned off, but the search keeps working without it.

To spend less, use specific keywords, ignored words and a price range: that way the AI only reviews listings that could really interest you. And choose **No photos** or **1** if that is enough.

How to get tokens (Pro, packs and the points shop) is explained in [Plans and AI tokens](/en/docs/guides/plans#ai-tokens).

## Advanced precision: regex (Pro only)

A **regex** is a way to search for more specific text patterns. You do not need it for normal searches, but it can help when keywords fall short: name variants, models or text formats.

- **Custom regex:** works as one more alternative to your keywords. The listing passes if it matches your keywords **or** the pattern. Example: `^(leica|hasselblad).*m[0-9]`
- **Ignore regex:** discards listings that match the pattern even if they match everything else. Example: `(replica|copy|inspired)`

Vallax compares the text **in lowercase and without accents**, so write your patterns in lowercase and without accents (or start them with `(?i)`).

For testing, **regex101** is a useful site. Use the **Rust** flavour.

Regex is a **Pro** feature. If you downgrade, searches with regex are paused until you edit them (more in [Plans](/en/docs/guides/plans#if-you-downgrade)).

## Test the search before saving it

While you fill in the form, at the bottom you will see roughly how many notifications per day you would get (**≈ N alerts a day**). Vallax works it out from the listings published in the **last 24 hours**.

Tap **See examples** to see some of those listings. They are already-published listings, not notifications: they will not appear in your list.

If there are too many, set a maximum price or add another word. If there are none, the usual cause is a keyword, or a price, area or category that is too strict.

With a saved search, you can do the same from its actions with **Test search**.

## Manage your searches

In the **Searches** tab you have all your searches and how many your plan allows.

- Tap a search to **edit it** and use the switch to **pause or resume it**.
- Swipe left to **delete it**. For a few seconds you can **Undo**.
- Long-press a search or tap **⋮** to see its actions: edit, test, share or delete.
- Each search shows roughly how many notifications per day it generates and when the last one arrived.

If a search goes **a month without notifications and without you editing it**, Vallax deletes it and lets you know. You can create it again whenever you want.

## Share and import searches

From a search's actions you can **Share search**: Vallax generates a code and copies it to the clipboard. Whoever receives it can use **Import search**, review it and save it. The code expires after **7 days**.

If the imported search uses Pro options (such as regex) and you are not on Pro, you will need to remove them to save it.

## Recommendation to get started

If this is your first search, the most practical approach is:

1. Type what you are looking for in the **Search for anything** bar, with the price if you already know it.
2. If you get listings that are not what you want, add words in **Without these words** or alternatives for synonyms.
3. Add an **area** if you want to buy nearby.
4. Check how many notifications per day you would get before saving.
5. Use **AI** when you need to relate text, photos and price, or apply conditions basic filters cannot express.

With that you can already build quite precise searches without overcomplicating things.
