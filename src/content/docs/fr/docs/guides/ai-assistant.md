---
title: Créez des alertes avec ChatGPT, Claude, Gemini ou Grok
description: Connectez votre compte Vallax à votre assistant IA et gérez vos recherches en lui parlant.
sidebar:
  order: 7
---

Vous pouvez connecter votre compte Vallax à **ChatGPT**, **Claude**, **Gemini**, **Grok** ou tout assistant compatible **MCP** et lui demander les choses avec vos propres mots, comme vous le demanderiez à une personne :

- « Préviens-moi quand une Nintendo Switch Lite à moins de 90 € apparaît sur Wallapop »
- « À combien se vend un iPhone 13 128 Go d'occasion ? »
- « Quelles recherches ai-je actives ? »
- « Mets en pause mes recherches de baskets »

L'assistant crée ou modifie la recherche dans votre compte, et les notifications continuent d'arriver dans l'**app Vallax**, comme d'habitude. Aucune connaissance technique n'est nécessaire : il suffit de le connecter une fois.

## Avant de commencer

- Il vous faut un **compte Vallax** (celui de l'app).
- La connexion se fait depuis le **site web** de l'assistant, sur ordinateur ou dans le navigateur du téléphone : [chatgpt.com](https://chatgpt.com) ou [claude.ai](https://claude.ai), ou celui de l'assistant que vous utilisez. Une fois connecté, cela fonctionne aussi dans leurs apps.
- Voici l'adresse qui vous sera demandée. Elle est la même pour tout le monde :

```
https://backend.vallax.es/mcp
```

## Connecter Claude

1. Allez sur [claude.ai](https://claude.ai) et ouvrez **Personnaliser → Connecteurs**.
2. Appuyez sur **+ Ajouter**, puis sur **Ajouter un connecteur personnalisé**.
3. Saisissez **Vallax** comme nom, collez l'adresse ci-dessus et appuyez sur **Continuer**.
4. Claude détecte l'authentification tout seul : laissez-la telle quelle et appuyez sur **Continuer**.
5. Dans **Authentification**, choisissez **Se connecter maintenant** et appuyez sur **Ajouter**.
6. La page Vallax s'ouvre : **connectez-vous** avec le même Google, Apple ou e-mail que dans l'app et appuyez sur **Autoriser**.

C'est prêt. Dans une nouvelle conversation, appuyez sur **+ → Connecteurs** en bas à gauche et vérifiez que Vallax est activé.

## Connecter ChatGPT

1. Allez sur [chatgpt.com](https://chatgpt.com) et ouvrez **Paramètres → Applications**.
2. Appuyez sur **Parcourir le catalogue**.
3. En haut à droite, appuyez sur **Ajouter** et choisissez **Ajouter un MCP personnalisé**.
4. Remplissez les champs :
   - **Nom :** Vallax
   - **Description :** facultative, vous pouvez la laisser vide.
   - **URL de connexion :** l'adresse ci-dessus.
   - **Authentification :** OAuth.
5. Acceptez les conditions et créez l'application.
6. ChatGPT vous demandera de la **connecter** avant de pouvoir l'utiliser. La page Vallax s'ouvre : **connectez-vous** avec le même Google, Apple ou e-mail que dans l'app et appuyez sur **Autoriser**.

Dans le chat, activez Vallax avec le bouton **+** si ChatGPT ne l'utilise pas tout seul.

> Les noms des menus peuvent varier légèrement selon votre version et votre offre. Avec l'offre gratuite de Claude, vous pouvez ajouter un connecteur personnalisé.

## Connecter d'autres assistants (Gemini, Grok…)

Vallax fonctionne avec n'importe quel assistant qui permet d'ajouter des connecteurs **MCP**, pas seulement ChatGPT et Claude. Les étapes sont presque toujours les mêmes :

1. Cherchez dans ses paramètres l'option pour ajouter un **connecteur**, un **serveur MCP** ou une **intégration**.
2. Collez l'adresse ci-dessus et, si on vous le demande, choisissez **OAuth** comme authentification.
3. La page Vallax s'ouvrira : **connectez-vous** avec le même Google, Apple ou e-mail que dans l'app et appuyez sur **Autoriser**.

## Ce que l'assistant peut faire

- **Voir vos recherches** et vous expliquer ce que surveille chacune.
- **Créer de nouvelles recherches** avec mots-clés, mots exclus, prix, plateformes, catégorie et zone. Il peut aussi ajouter des vendeurs, des instructions pour l'IA et, avec Pro, des regex. Il peut en créer plusieurs d'un coup (jusqu'à 20).
- **Modifier, mettre en pause, réactiver ou supprimer** des recherches.
- **Trouver des annonces publiées en ce moment** sur Wallapop, Vinted et Todocoleccion.
- **Vous dire à combien se vend un article** d'occasion avant de créer la recherche.
- **Vous montrer vos dernières notifications.**
- **Vous indiquer votre plan, votre solde de tokens et vos points**, et vous donner votre code d'invitation.
- **Répondre à vos questions sur Vallax** : plans, tokens IA, points ou limites.

## Limites

Les recherches créées par l'assistant comptent comme celles que vous créez dans l'app : les mêmes [limites de votre plan](/fr/docs/guides/plans) s'appliquent.

Recherche d'annonces en direct et consultation des prix du marché :

- Avec le plan **Gratuit**, vous avez **2 consultations par jour**, recherches d'annonces et prix confondus. Elles se renouvellent à minuit (heure d'Espagne) et les consultations qui échouent ne comptent pas.
- En **Plus et Pro**, il n'y a pas de limite quotidienne.
- Sur tous les plans, par mesure de protection, il y a un maximum de **20 consultations toutes les 10 minutes**.

## Confidentialité et déconnexion

- L'assistant ne peut faire que ce qui figure dans la liste ci-dessus. **Il ne voit pas votre mot de passe** ni vos données de paiement.
- Vérifiez ce qu'il propose avant de confirmer, surtout si vous supprimez des recherches.
- Pour le déconnecter, retirez **Vallax** des connecteurs ou applications dans les paramètres de votre assistant.

## Si quelque chose ne fonctionne pas

- **Je n'arrive pas à me connecter :** utilisez la même méthode que dans l'app. Si vous vous êtes connecté avec Google sur le téléphone, utilisez Google ici aussi.
- **L'assistant dit qu'il n'a pas accès à Vallax :** vérifiez que le connecteur est activé dans cette conversation et reconnectez-le si besoin.
- Toujours bloqué ? Écrivez-nous dans le [groupe Telegram](https://t.me/vallax_group).
