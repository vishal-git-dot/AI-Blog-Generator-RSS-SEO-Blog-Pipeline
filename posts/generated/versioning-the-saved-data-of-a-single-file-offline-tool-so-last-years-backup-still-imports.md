---
title: "Versioning the saved data of a single-file offline tool (so last year's backup still imports)"
slug: "versioning-the-saved-data-of-a-single-file-offline-tool-so-last-years-backup-still-imports"
author: "Kanno Indie Tools"
source: "devto_webdev"
published: "Thu, 31 Dec 2026 05:42:35 +0000"
description: "I build small offline tools as single HTML files: open the file, type your records, and everything stays on your own device. No server, no account. The part ..."
keywords: "data, backup, version, payload, one, file, old, schema"
generated: "2026-12-31T05:46:26.747223"
---

# Versioning the saved data of a single-file offline tool (so last year's backup still imports)

## Overview

I build small offline tools as single HTML files: open the file, type your records, and everything stays on your own device. No server, no account. The part that surprised me most was not the UI. It was this question: what happens when someone imports a backup made by an older version of the file? With a SaaS you migrate the database once. With a downloaded file, every user can be on any version, and their backups can be years old. Here is the small pattern I settled on. 1. Put a version number inside every backup const SCHEMA_VERSION = 3 ; function exportBackup ( data ) { const payload = { schema : SCHEMA_VERSION , exportedAt : new Date ( ) . toISOString ( ) , data } ; return JSON . stringify ( payload , null , 2 ) ; } Old backups without a schema field are treated as version 1. That single rule saved me from guessing later. 2. Migrate step by step, never jump const migrations = { 1 : ( d ) => ( { . . . d , entries : d . entries . map ( e => ( { . . . e , currency : e . currency ?? "USD" } ) ) } ) , 2 : ( d ) => ( { . . . d , entries : d . entries . map ( e => ( { . . . e , paid : e . status === "paid" } ) ) } ) , } ; function upgrade ( payload ) { let v = payload . schema ?? 1 ; let data = payload . data ?? payload ; while ( v < SCHEMA_VERSION ) { data = migrations [ v ] ( data ) ; v ++ ; } return data ; } Each migration only knows how to go from N to N+1. A version-1 backup simply runs through every step. Writing "1 to 3" directly is where my bugs used to hide. 3. Refuse backups from the future If someone opens an old copy of the tool and imports a backup from a newer one, I stop and say so in plain words, instead of silently dropping fields: if ( ( payload . schema ?? 1 ) > SCHEMA_VERSION ) { alert ( "This backup was made with a newer version. Please open it with the latest file." ) ; return ; } 4. Keep one real old backup as a test fixture Every release, I import a real backup from the very first version and check that the totals match. It takes one minute and catches the dull mistakes (a renamed field, a missing default). What I learned A version field costs nothing on day one and is painful to add on day 300. Small, boring migrations beat one clever one. For local-first tools, "your old data still opens" is the feature. How do you handle schema changes in tools that never talk to a server? I'd love to hear other approaches. I post shorter build notes on Bluesky: https://bsky.app/profile/kannoindietools.bsky.social

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kannoindietools/versioning-the-saved-data-of-a-single-file-offline-tool-so-last-years-backup-still-imports-2a76

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
