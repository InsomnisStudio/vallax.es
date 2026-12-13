---
title: Comment créer votre première recherche
description: Apprenez à configurer une recherche utile sans vous compliquer la vie.
sidebar:
  order: 2
---

Créer une recherche dans Vallax est simple : vous lui dites ce que vous cherchez et combien vous voulez payer, et Vallax s'occupe du reste. Pour affiner davantage, le formulaire comporte plusieurs champs qu'il vaut mieux bien comprendre pour que les notifications soient vraiment utiles.

Inutile de tout utiliser dès le début. L'important est de savoir à quoi sert chaque partie et de n'utiliser que le nécessaire. Ce guide suit le même ordre que le formulaire.

## La méthode rapide : écrivez-le comme vous le diriez

Dans l'onglet **Búsquedas** (« Recherches »), touchez la barre **¿Qué buscas?** (« Que cherchez-vous ? ») et écrivez ce que vous voulez. C'est le moyen le plus rapide de créer une recherche :

- Avec **un ou deux mots** (`bugaboo`, `nintendo switch`), Vallax cherche exactement cela.
- Avec **une phrase**, comme `poussette bugaboo à Madrid pour moins de 200`, l'IA la transforme en recherche complète : mots-clés, prix, zone, plateformes et catégorie. Si vous précisez par exemple la taille, la couleur ou l'état, elle applique aussi les filtres de Wallapop et Vinted, et vous prévient si une plateforme ne permet pas ce filtre.

En dessous, vous verrez les annonces des **dernières 24 heures** qui auraient correspondu, le prix habituellement demandé pour cet article et un résumé de ce que l'IA a décidé : par exemple, d'autres façons de l'écrire qu'elle cherche aussi, ou les plateformes qu'elle écarte parce que l'article ne s'y vend pas. Vous pouvez ajuster le prix, la zone, la catégorie et les plateformes avec les boutons du haut puis, quand cela vous convient, appuyer sur **Guardar búsqueda** (« Enregistrer la recherche »).

Comprendre la phrase **ne consomme pas de tokens IA**. La phrase peut contenir jusqu'à 200 caractères, et si vous en faites beaucoup d'affilée (plus de 10 en une minute), il faudra attendre un peu.

Pour contrôler chaque détail, appuyez sur l'icône **Más filtros** (« Plus de filtres », celle des curseurs) à côté de la barre : le formulaire complet s'ouvre, expliqué champ par champ ci-dessous. Dans le formulaire, le bouton **?** en haut ouvre une aide rapide sur chaque champ.

### Modifier une recherche avec une phrase

Quand vous modifiez une recherche, l'encadré **¿Qué quieres cambiar?** (« Que voulez-vous changer ? ») se trouve en haut. Écrivez le changement avec vos mots, par exemple `je reçois beaucoup de coques` ou `monte jusqu'à 150 €`, et Vallax l'applique au formulaire et vous indique ce qui a changé. Cela ne consomme pas de tokens non plus. Le changement n'est enregistré que lorsque vous enregistrez la recherche, et vous pouvez l'annuler avec **Deshacer** (« Annuler »).

## Mots-clés (« ¿Qué buscas? »)

C'est le champ le plus important. Il indique à Vallax quel type d'annonce vous voulez trouver.

Écrivez les mots comme dans un moteur de recherche. Chaque mot devient une étiquette et **l'annonce doit tous les contenir, dans n'importe quel ordre**. En dessous, Vallax résume la recherche : « Te avisaremos si el anuncio contiene… » (« Nous vous avertirons si l'annonce contient… »).

Pour une expression exacte, mettez-la **entre guillemets** : `"play station 2"`.

### Alternatives : plusieurs façons de dire la même chose

Avec **Añadir alternativa (O)** (« Ajouter une alternative (OU) »), vous pouvez ajouter plusieurs **options**. Chaque option est vérifiée séparément et il suffit qu'**une seule** soit remplie pour que l'annonce passe le filtre.

Par exemple :

- Option 1 : `nintendo switch` → l'annonce doit contenir *nintendo* **et** *switch*.
- Option 2 : `console nintendo`
- Option 3 : `"switch oled"`

Les alternatives servent pour les synonymes et les différentes façons d'écrire la même chose (`PS4`, `PlayStation 4`…).

Plus vous mettez de mots dans une même option, moins d'annonces correspondront.

### Comment le texte est comparé

- Les mots-clés **ne tiennent compte ni des majuscules ni des accents** : `noel` trouve « Noël » et `cafe` trouve « café ».
- La correspondance **n'est pas stricte au mot entier**. Si vous cherchez `tractor`, `extractor` peut aussi correspondre.
- En plus du titre et de la description, Vallax tient aussi compte de la **marque** de l'annonce quand la plateforme l'indique.

Pour quelque chose de plus strict, utilisez les guillemets ou, avec Pro, une **regex**.

### Limite de mots-clés

Le nombre de mots-clés par recherche dépend de votre plan : **5 en Gratuit, 15 en Plus et illimités en Pro**. La même limite s'applique à **Sin estas palabras** (« Sans ces mots »).

## Sans ces mots

Le champ **Sin estas palabras** fait l'inverse des mots-clés : il écarte les annonces qui contiennent certains mots.

Cas typique : chercher une console sans les annonces qui mentionnent `manette`, `cassé`, `pour pièces` ou `boîte vide`. Sous le champ, des suggestions vous permettent de les ajouter d'un geste. C'est un excellent moyen de réduire le bruit sans toucher au reste de la recherche.

## Où chercher : plateformes et catégorie

Choisissez où Vallax doit chercher : Wallapop, Vinted, Milanuncios et Todocoleccion. Vous pouvez choisir les quatre avec n'importe quel plan, y compris **Gratuit**.

Chaque plateforme a son propre bloc, avec sa **Categoría** (« Catégorie ») et, pour Wallapop et Vinted, ses filtres propres.

La **catégorie** est facultative. Chaque plateforme a sa propre arborescence de catégories. Utilisez-la seulement si la recherche vous ramène d'autres types de produits.

### Filtres de Wallapop et Vinted

Wallapop et Vinted ont leurs propres filtres, absents du formulaire : **kilométrage, année, marque, état, taille, couleur, matière**… Pour les utiliser dans Vallax :

1. Faites la recherche sur Wallapop ou Vinted avec ces filtres.
2. Copiez le lien de la recherche.
3. Dans le bloc de cette plateforme, touchez **Filtros de Wallapop** ou **Filtros de Vinted** (« Filtres de Wallapop / de Vinted ») et collez le lien. Les filtres sont importés immédiatement et apparaissent sous forme d'étiquettes que vous pouvez retirer une par une.

Vallax ne garde que ces filtres propres à la plateforme : le prix, la catégorie et les mots-clés se règlent dans le formulaire. Si le lien correspond à une catégorie précise (voitures, vêtements, logements…), Vallax vous propose de l'utiliser comme **Categoría**, car ces filtres n'ont de sens que dans celle-ci. Si vous changez ensuite de catégorie, ils sont retirés.

Attention : **vous ne serez averti que des annonces qui indiquent ces informations**. Si vous demandez une taille et que l'annonce ne la précise pas, vous ne la recevrez pas. Si un filtre du lien n'est pas encore pris en charge, Vallax vous le signale et applique les autres.

## Délimiter les résultats : prix et zone

Les deux sont facultatifs. Laissez-les vides pour ne rien écarter.

- **Precio máximo o rango (€)** (« Prix maximum ou fourchette ») : indiquez un maximum ou une fourchette minimum–maximum.
- **Zona** (« Zone ») : choisissez un lieu et un rayon maximum, par exemple Alicante à 50 km. Utile pour acheter près de chez vous, voir l'article en personne ou éviter les longs trajets.

Un prix maximum ou un rayon très serrés signifient moins de notifications.

### Important : Vinted

Sur **Vinted**, la zone ne s'applique pas, car la plateforme ne fournit pas une position assez précise pour travailler avec des distances. Vous recevrez des annonces hors de votre zone même si vous la configurez.

## Nom (facultatif)

Il sert uniquement à reconnaître la recherche dans votre liste. Il n'influence pas les résultats. Si vous le laissez vide, Vallax utilise vos mots-clés.

## Plus de filtres

### Vendeurs

- **Solo de estos vendedores** (« Seulement ces vendeurs ») : la recherche se concentre sur ces utilisateurs.
- **Nunca de estos vendedores** (« Jamais ces vendeurs ») : leurs annonces sont écartées.

Pratique si vous connaissez déjà des vendeurs intéressants ou, au contraire, si vous voulez éviter certains comptes. Pour trouver l'identifiant d'un vendeur, consultez [ce guide](/fr/guides/get-seller-identifier).

### Où regarder dans l'annonce

Pour chaque filtre de texte (mots, mots à ignorer, regex et regex à ignorer), vous pouvez choisir s'il s'applique au **titre**, à la **description** ou aux **deux**.

**Vinted** n'a pas de description : les filtres s'appliquent donc au **titre** et à la **marque**.

## Intelligence artificielle

Avec **Revisar cada anuncio con IA** (« Vérifier chaque annonce avec l'IA »), vous pouvez donner une instruction supplémentaire à l'intelligence artificielle de Vallax dans **Instrucciones para la IA** (« Instructions pour l'IA », jusqu'à 1 000 caractères).

L'IA est un **second filtre** : elle ne s'applique pas à toutes les annonces. Vos mots, prix, zone et autres filtres passent d'abord, puis l'IA examine les annonces déjà retenues et écarte celles qui ne respectent pas votre instruction. Elle **n'ajoute jamais d'annonces** que vos filtres n'auraient pas trouvées.

### Ce qu'elle analyse

L'IA peut examiner :

- Les **photos** de l'annonce : vous choisissez entre **Sin fotos** (« Sans photos »), **1**, **3** ou **Todas** (« Toutes »). Sans photos, elle ne lit que le texte.
- Le **titre**.
- La **description**, quand la plateforme la fournit.
- Le **prix**.
- Sur **Vinted**, aussi la **marque**.

### À quoi elle sert

L'IA est utile pour confirmer quelque chose que les mots-clés seuls ne permettent pas de garantir.

Exemple : votre recherche peut détecter `PS4`, mais cela ne veut pas dire que l'annonce est une console. Ce pourrait être une manette, une boîte vide ou un accessoire. Vous pouvez alors ajouter une instruction comme :

`Je veux une console PlayStation 4 complète, pas une manette ni un accessoire.`

L'IA utilise alors le texte et les images pour vérifier si l'annonce correspond vraiment à ce que vous cherchez.

### Utiliser le prix avec du contexte

L'IA peut aussi relier le prix au contenu de l'annonce, ce qu'un prix minimum ou maximum ne peut pas exprimer :

`Accepte les annonces jusqu'à 40 € si elles incluent des jeux ; sinon, accepte seulement jusqu'à 20 €.`

### Tokens IA

Chaque annonce examinée par l'IA consomme des **tokens IA**, qu'elle corresponde ou non. La consommation dépend surtout du nombre de photos analysées et de la longueur de l'annonce.

- Tous les plans, y compris **Gratuit**, peuvent utiliser l'IA s'ils ont des tokens.
- Pour l'activer dans une recherche, il faut avoir un solde de tokens.
- Si votre solde tombe à 0, la vérification par IA se désactive, mais la recherche continue de fonctionner sans elle.

Pour consommer moins, utilisez des mots-clés précis, des mots à ignorer et une fourchette de prix : l'IA n'examinera que les annonces vraiment susceptibles de vous intéresser. Et choisissez **Sin fotos** ou **1** si cela suffit.

Comment obtenir des tokens (Pro, packs et boutique de points) : [Plans et tokens IA](/fr/docs/guides/plans#tokens-ia).

## Précision avancée : regex (Pro uniquement)

Une **regex** permet de chercher des motifs de texte plus précis. Inutile pour les recherches courantes, elle peut aider quand les mots-clés ne suffisent pas : variantes de noms, modèles ou formats de texte.

- **Regex personalizado** (« Regex personnalisée ») : fonctionne comme une alternative de plus aux mots-clés. L'annonce passe si elle correspond à vos mots-clés **ou** au motif. Exemple : `^(leica|hasselblad).*m[0-9]`
- **Regex a ignorar** (« Regex à ignorer ») : écarte les annonces qui correspondent au motif, même si elles remplissent le reste. Exemple : `(replique|copie|inspire)`

Vallax compare le texte **en minuscules et sans accents** : écrivez donc vos motifs en minuscules et sans accents (ou commencez par `(?i)`).

Pour tester, **regex101** est un site utile. Utilisez le moteur **Rust**.

Les regex sont une fonction du plan **Pro**. Si vous passez à un plan inférieur, les recherches avec regex sont mises en pause jusqu'à ce que vous les modifiiez (voir [Plans](/fr/docs/guides/plans#si-vous-changez-pour-un-plan-inférieur)).

## Tester la recherche avant de l'enregistrer

Pendant que vous remplissez le formulaire, vous voyez en bas combien de notifications par jour vous recevriez, environ (**≈ N avisos al día**, « ≈ N notifications par jour »). Vallax le calcule à partir des annonces publiées au cours des **dernières 24 heures**.

Appuyez sur **Ver ejemplos** (« Voir des exemples ») pour voir certaines de ces annonces. Ce sont des annonces déjà publiées, pas des notifications : elles n'apparaîtront pas dans votre liste.

S'il y en a trop, fixez un prix maximum ou ajoutez un mot. S'il n'y en a aucune, le plus souvent un mot-clé pose problème, ou le prix, la zone ou la catégorie sont trop stricts.

Pour une recherche déjà enregistrée, vous pouvez faire la même chose depuis ses actions avec **Probar búsqueda** (« Tester la recherche »).

## Gérer vos recherches

L'onglet **Búsquedas** regroupe toutes vos recherches et indique combien votre plan en permet.

- Touchez une recherche pour la **modifier** et utilisez l'interrupteur pour la **mettre en pause ou l'activer**.
- Faites glisser vers la gauche pour la **supprimer**. Pendant quelques secondes, vous pouvez annuler avec **Deshacer**.
- Appuyez longuement sur une recherche ou touchez **⋮** pour voir ses actions : modifier, tester, partager ou supprimer.
- Chaque recherche indique combien de notifications par jour elle génère, environ, et quand la dernière est arrivée.

Si une recherche passe **un mois sans notification et sans que vous la modifiiez**, Vallax la supprime et vous en avertit. Vous pouvez la recréer quand vous voulez.

## Partager et importer des recherches

Depuis les actions d'une recherche, vous pouvez utiliser **Compartir búsqueda** (« Partager la recherche ») : Vallax génère un code et le copie dans le presse-papiers. La personne qui le reçoit peut utiliser **Importar búsqueda** (« Importer une recherche »), la vérifier et l'enregistrer. Le code expire au bout de **7 jours**.

Si la recherche importée utilise des options Pro (comme les regex) et que vous n'avez pas Pro, vous devrez les retirer pour l'enregistrer.

## Recommandation pour commencer

Pour votre première recherche, le plus pratique est :

1. Écrire ce que vous cherchez dans la barre **¿Qué buscas?**, avec le prix si vous le connaissez.
2. Si des annonces hors sujet apparaissent, ajouter des mots dans **Sin estas palabras** ou des alternatives pour les synonymes.
3. Ajouter une **zone** si vous voulez acheter près de chez vous.
4. Regarder combien de notifications par jour vous recevriez avant d'enregistrer.
5. Utiliser l'**IA** quand il faut relier texte, photos et prix ou appliquer des conditions que les filtres de base ne peuvent pas exprimer.

Avec cela, vous pouvez déjà créer des recherches très précises sans trop vous compliquer.
