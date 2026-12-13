---
title: Limites et pauses de sécurité
description: Comprenez pourquoi une recherche peut cesser de vous avertir ou disparaître.
sidebar:
  order: 6
---

Il y a un point important à bien comprendre : Vallax applique des limites de sécurité pour éviter que votre compte génère trop de notifications en très peu de temps.

Ce n'est pas un bug. C'est une protection pour éviter les comportements anormaux et garder le système stable. Ces limites sont **les mêmes pour tous les plans**.

## Limite globale de notifications

Votre compte a une limite globale de **240 annonces trouvées par minute**, entre toutes vos recherches. Toutes les annonces qui correspondent à vos filtres comptent, y compris celles que l'IA écarte ensuite.

Si elles dépassent cette limite ensemble, Vallax **désactive toutes vos recherches** et vous envoie une notification. Ensuite :

- Les recherches **ne se réactivent pas seules** : vous devez les réactiver vous-même depuis l'onglet **Búsquedas** (« Recherches »).
- Pendant **1 minute** après la coupure, vous ne recevrez pas de notifications, même si vous les réactivez.

## Limite des recherches avec IA

Les recherches qui utilisent l'IA ont une limite globale plus stricte : **20 analyses par minute** entre toutes.

Si l'IA doit examiner plus de 20 annonces en une minute, Vallax **désactive toutes vos recherches qui utilisent l'IA**. Les autres recherches continuent de fonctionner. Pour les utiliser à nouveau, réactivez-les, de préférence après les avoir affinées pour que l'IA examine moins d'annonces.

## En pause parce que les notifications n'arrivent pas

Si Vallax n'arrive à envoyer les notifications à aucun téléphone de votre compte (par exemple parce que vous avez désinstallé l'application ou désactivé les notifications), il **met en pause toutes vos recherches** et vous en avertit. Rouvrez l'application, vérifiez que les notifications sont autorisées et réactivez vos recherches.

## En pause à cause de votre plan

C'est différent des pauses de sécurité. Si une recherche est marquée **Pausada por tu plan** (« En pause à cause de votre plan »), votre plan actuel ne la couvre pas : vous avez plus de recherches actives que permis, ou elle utilise des regex, des mots-clés ou des plateformes au-delà de la limite.

Vous pouvez la modifier pour qu'elle rentre dans le plan ou passer à un plan supérieur. Voir [Si vous changez pour un plan inférieur](/fr/docs/guides/plans#si-vous-changez-pour-un-plan-inférieur).

## Recherches sans notification pendant un mois

Si une recherche passe **30 jours sans trouver aucune annonce et sans que vous la modifiiez**, Vallax la supprime et vous envoie une notification. Cela inclut les recherches en pause, y compris celles **en pause à cause de votre plan**, car tant qu'elles sont en pause elles ne trouvent rien.

Pour conserver une recherche qui ne génère plus de notifications depuis un moment, modifiez-la : toute modification remet le compteur du mois à zéro. Et si elle est supprimée, vous pouvez la recréer quand vous voulez.

## Vos notifications durent 24 heures

Les notifications sont supprimées de l'onglet **Avisos** (« Notifications ») au bout de 24 heures. Pour en garder une, marquez-la avec le **cœur** et vous la retrouverez dans **Favoritos** (« Favoris »).

## Ce que cela signifie en pratique

Si une recherche se déclenche trop souvent, elle est généralement trop large. Par exemple :

- Des mots-clés très génériques.
- Peu de filtres.
- L'IA utilisée sur des recherches qui laissent encore passer trop d'annonces.

## Recommandation

Si une recherche se désactive souvent, rendez-la plus précise :

- Affinez les **mots-clés**.
- Ajoutez des **mots à ignorer** et un **prix maximum** pour réduire le bruit.
- Regardez combien de **notifications par jour** le formulaire vous indique avant de l'enregistrer, ou utilisez **Probar búsqueda** (« Tester la recherche ») sur une recherche déjà enregistrée.
- N'utilisez l'**IA** que quand c'est vraiment nécessaire.

Plus une recherche est affinée, plus les notifications sont utiles et moins vous risquez d'atteindre ces limites.
