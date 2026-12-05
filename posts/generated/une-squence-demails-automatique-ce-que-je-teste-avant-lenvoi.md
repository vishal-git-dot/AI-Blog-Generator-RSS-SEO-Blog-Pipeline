---
title: "Une séquence d'emails automatique : ce que je teste avant l'envoi"
slug: "une-squence-demails-automatique-ce-que-je-teste-avant-lenvoi"
author: "Amine Affif"
source: "devto_webdev"
published: "Sat, 05 Dec 2026 07:00:00 +0000"
description: "Sur une plateforme de réservation, j'ai mis en place une séquence d'emails automatique. Un email qui part tout seul a un défaut : on ne le relit plus. S'il e..."
keywords: "une, email, avant, envoi, part, les, avec, automatique"
generated: "2026-12-05T07:00:30.574415"
---

# Une séquence d'emails automatique : ce que je teste avant l'envoi

## Overview

Sur une plateforme de réservation, j'ai mis en place une séquence d'emails automatique. Un email qui part tout seul a un défaut : on ne le relit plus. S'il est faux, il part chez tous les clients avant que quelqu'un le voie. Voici ce que je vérifie avant d'activer un envoi. 1. Un mode à blanc. Le code fait tout, sauf envoyer : il écrit dans les logs ce qu'il aurait envoyé, à qui, et quand. Je lis le résultat avant de mettre le vrai envoi. 2. L'envoi à moi-même, avec de vraies données. Un email de test avec « Jean Dupont » ne montre rien. Avec une vraie réservation, on voit tout de suite la date mal formatée ou le montant qui manque. 3. Un même email ne part qu'une fois. Le piège classique : la tâche tourne deux fois, le client reçoit deux rappels. Je réserve une clé d'envoi avant d'envoyer, avec une contrainte d'unicité : const cle = ` ${ reservation . id } :rappel-veille` ; const reservee = await reserverEnvoi ( cle ); // échoue si la clé existe déjà if ( ! reservee ) return ; await envoyer ( email ); 4. L'heure. Un rappel « demain à 9 h » ne veut rien dire sans fuseau horaire. Je vérifie à quel moment l'email part réellement, pas seulement quand il est programmé. 5. Les liens. Ils doivent être absolus, et pointer vers le vrai site, pas vers un environnement de test. 6. La délivrabilité. Le domaine d'envoi doit avoir ses enregistrements SPF et DKIM, et idéalement DMARC. Sans eux, l'email arrive dans les indésirables, et personne ne le lit. Un email automatique fait partie du produit. Je le teste comme le reste, avant qu'un client le reçoive. Amine Affif, développeur full-stack à Paris. amineaffif.com

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/amineaffif/une-sequence-demails-automatique-ce-que-je-teste-avant-lenvoi-2318

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
