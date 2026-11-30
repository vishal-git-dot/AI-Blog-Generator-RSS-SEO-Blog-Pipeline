---
title: "Chiffrer des fichiers d'utilisateurs et les supprimer tout seuls"
slug: "chiffrer-des-fichiers-dutilisateurs-et-les-supprimer-tout-seuls"
author: "Amine Affif"
source: "devto_python"
published: "Mon, 30 Nov 2026 07:00:00 +0000"
description: "Sur un SaaS d'analyse audio que j'ai conçu seul, les fichiers des utilisateurs sont chiffrés, puis supprimés automatiquement. Le meilleur moyen de protéger c..."
keywords: "fichiers, les, fernet, des, que, pour, une, deux"
generated: "2026-11-30T07:26:58.496330"
---

# Chiffrer des fichiers d'utilisateurs et les supprimer tout seuls

## Overview

Sur un SaaS d'analyse audio que j'ai conçu seul, les fichiers des utilisateurs sont chiffrés, puis supprimés automatiquement. Le meilleur moyen de protéger ces fichiers : les garder chiffrés tant qu'ils existent, et le moins longtemps possible. Voici les principes pour un service de ce type. Chiffrer avec une méthode authentifiée. Elle garantit deux choses : personne ne lit sans la clé, et personne ne modifie sans que ça se voie. En Python, Fernet (bibliothèque cryptography ) le fait avec AES 128 et HMAC SHA256 : from cryptography.fernet import Fernet f = Fernet ( KEY ) # clé lue dans l'environnement, jamais dans le code token = f . encrypt ( data ) data = f . decrypt ( token ) Deux précisions. La clé doit rester secrète : celui qui l'a peut créer et lire des messages. Et Fernet est fait pour des données qui tiennent en mémoire : la documentation le dit inadapté aux très gros fichiers. Pour de gros fichiers audio, il faut chiffrer par blocs. Supprimer avec une tâche planifiée. Une tâche régulière efface tout fichier plus vieux que la durée de conservation. Deux règles pour qu'elle soit fiable : def cleanup ( now ): for rec in expired_records ( now ): storage . delete ( rec . path ) # d'abord le fichier db . delete ( rec ) # ensuite la ligne Le fichier avant la ligne. Si la tâche s'arrête entre les deux, l'enregistrement est retrouvé au prochain passage et le travail reprend. Dans l'autre ordre, un fichier orphelin resterait sans que personne le sache. Pouvoir la relancer sans risque. Rejouer la tâche ne doit rien casser. Un dernier point : la durée de conservation est une promesse faite à l'utilisateur. Autant l'écrire sur la page, et la tenir. Amine Affif, développeur full-stack à Paris. amineaffif.com

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/amineaffif/chiffrer-des-fichiers-dutilisateurs-et-les-supprimer-tout-seuls-20l5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
