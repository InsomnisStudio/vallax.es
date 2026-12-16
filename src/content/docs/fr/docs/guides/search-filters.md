---
title: Affinez votre recherche
description: Tous les filtres d'une recherche, expliqués un par un avec des exemples.
sidebar:
  order: 3
---

Ouvrez **Plus de filtres** en créant une recherche, ou modifiez une recherche enregistrée, pour voir le formulaire complet. Inutile de tout utiliser : commencez par l'essentiel et n'ajoutez des filtres que si vous recevez des alertes qui ne vous intéressent pas.

## Que cherchez-vous ? (mots-clés)

L'annonce doit contenir **tous** les mots, dans n'importe quel ordre.

- Majuscules et accents n'ont pas d'importance.
- Pour une expression exacte, utilisez des guillemets : `"play station 2"`.
- Attention : `tracteur` trouve aussi « ex**tracteur** ».

Avec **Ajouter une alternative (OU)**, vous ajoutez d'autres façons de dire la même chose. Il suffit qu'une seule corresponde :

| Option 1 | Option 2 | Vous alerte si l'annonce contient… |
|---|---|---|
| `nintendo switch` | `console nintendo` | *nintendo* et *switch*, ou *console* et *nintendo* |

Vous pouvez utiliser **5 mots en Gratuit, 15 en Plus et un nombre illimité en Pro**.

## Sans ces mots

Écarte les annonces qui contiennent l'un de ces mots. C'est le filtre qui enlève le plus de bruit :

`cassé`, `réplique`, `pour pièces`, `coque`, `boîte vide`, `ne marche pas`

## Où chercher

Choisissez les plateformes : **Wallapop**, **Vinted**, **Milanuncios** et **Todocoleccion**. Les quatre sont disponibles dans tous les forfaits.

Sur chaque plateforme, vous pouvez choisir une **catégorie**. C'est facultatif : utilisez-la seulement si vous recevez des produits d'un autre type.

### Filtres Wallapop et Vinted

Pour filtrer par **km, année, marque, état, taille, couleur, matière**… utilisez les filtres de la plateforme elle-même :

1. Faites la recherche sur Wallapop ou Vinted avec ses filtres.
2. Copiez le lien de la recherche.
3. Dans Vallax, touchez **Filtres de Wallapop** ou **Filtres de Vinted**, collez le lien et touchez **Importer les filtres**.

On ne vous alertera que pour les annonces qui **indiquent ces informations** : si vous demandez la taille M et que l'annonce ne précise pas la taille, vous ne la recevrez pas.

## Prix et zone

- **Prix :** un maximum, ou une fourchette min–max.
- **Zone :** un lieu et un rayon, par exemple « Alicante, 50 km ». Utile si vous voulez récupérer l'article en main propre.

Sur **Vinted**, la zone ne s'applique pas, car la plateforme ne donne pas de localisation précise.

## Vendeurs

- **Uniquement de ces vendeurs :** vous alerte seulement pour leurs annonces.
- **Jamais de ces vendeurs :** écarte leurs annonces.

[Comment trouver l'identifiant d'un vendeur](/fr/guides/get-seller-identifier).

## Où regarder dans l'annonce

Choisissez si chaque filtre de texte vérifie le **titre**, la **description** ou **les deux**. Vinted n'a pas de description : on vérifie le titre et la marque.

## Filtre IA

Activez **Vérifier chaque annonce avec l'IA** et dites-lui ce que l'annonce doit remplir, comme vous le diriez à quelqu'un :

- `Je veux une PS4 complète, pas une manette ni un accessoire.`
- `Seulement si elle inclut la boîte d'origine.`
- `Jusqu'à 40 € si elle est vendue avec des jeux ; sinon, jusqu'à 20 €.`

L'IA est un **deuxième filtre** : elle ne vérifie que les annonces qui ont déjà passé vos autres filtres et écarte celles qui ne respectent pas votre consigne. **Elle n'ajoute jamais d'annonces.**

Dans **Photos que l'IA regarde**, vous choisissez combien de photos elle vérifie : aucune, de 1 à 10, ou toutes. Plus de photos, c'est plus fiable, mais ça consomme plus.

Chaque annonce vérifiée consomme des [jetons IA](/fr/docs/guides/ai-tokens), qu'elle corresponde ou non. Il faut au moins **3 jetons** pour l'activer. Si vous n'avez plus de jetons, la recherche continue de fonctionner sans IA.

:::tip[Consommez moins de jetons]
Affinez d'abord les mots, le prix et les mots à exclure. Ainsi, l'IA ne vérifie que les annonces qui peuvent vraiment vous intéresser.
:::

## Regex (Pro uniquement)

Pour des motifs de texte avancés, quand les mots ne suffisent pas :

- **Regex personnalisée :** l'annonce passe si elle correspond à vos mots **ou** au motif. Ex. : `(leica|hasselblad).*m[0-9]`
- **Regex à ignorer :** écarte ce qui correspond au motif. Ex. : `(replica|copia|inspirad[oa])`

Écrivez les motifs en minuscules et sans accents. Vous pouvez les tester sur [regex101](https://regex101.com) avec le moteur **Rust**.

## Avant d'enregistrer

En bas du formulaire, vous verrez combien d'alertes par jour vous recevriez à peu près (**≈ N alertes par jour**). Touchez **Voir des exemples** pour voir des annonces des dernières 24 heures qui auraient correspondu.

- **Trop :** fixez un prix maximum ou ajoutez des mots.
- **Aucune :** retirez des mots ou assouplissez le prix, la zone ou la catégorie.
