---
title: "One HTML file, 130 languages, no backend: notes from shipping five tiny offline games"
slug: "one-html-file-130-languages-no-backend-notes-from-shipping-five-tiny-offline-games"
author: "Daeil"
source: "devto_webdev"
published: "Thu, 31 Dec 2026 05:43:38 +0000"
description: "I'm a solo developer in Korea. Over the past months I've shipped five small, free, family-friendly games to the App Store and Google Play — and every one of ..."
keywords: "app, one, capacitor, game, key, store, language, never"
generated: "2026-12-31T05:46:26.747045"
---

# One HTML file, 130 languages, no backend: notes from shipping five tiny offline games

## Overview

I'm a solo developer in Korea. Over the past months I've shipped five small, free, family-friendly games to the App Store and Google Play — and every one of them is still a plain HTML/CSS/JS page wrapped with Capacitor. None of them is big: a quiet 3D room where you raise a kitten ( Our Home Cat ), a 2D physics sandbox ( Fun Physics Lab ), a one-minute fruit puzzle ( Fruit Drop! ), a calm 3D ring-toss game ( Bubble Water Ring Toss ), and a squishy sensory toy with a baby mode ( Mallang Friends ). This post is about the web-side choices that made them work offline, in 130 languages, with no backend — and the things that bit me. The game is just a static page No framework, no bundler, no server. Each game is one index.html with plain JavaScript and CSS plus local assets, and game state lives in localStorage . There is no account, no sign-in and nothing to sync. Everything runs in airplane mode. That constraint drove most of the other decisions. When there is no server, a missing translation can't be fetched on demand — it has to ship with the app. When there is no login, the language has to come from the device. 130 languages without a 130-language bundle The default is "follow the device language": read navigator.languages in order, match each tag against the supported set, fall back from a region tag (pt-BR) to its base (pt), and finally to English. Most players never touch the language picker. Only Korean and English strings are inlined in index.html . The other ~128 locales are lazy-loaded from locales/{code}.json , fetched once with cache: 'force-cache' . If fetch fails — for example on a file:// page in some shells — the loader injects locales/{code}.js instead, which calls a tiny global callback with the same data. If both fail, the UI silently stays in English. A blank label is worse than an English one. // simplified — the real one handles more region tags function t ( key ) { const d = I18N_DATA [ LANG ] ; return ( d && d [ key ] != null ) ? d [ key ] : ( I18N_DATA . en && I18N_DATA . en [ key ] != null ) ? I18N_DATA . en [ key ] : key ; } Two more things I had to get right: RTL : set document.documentElement.dir = 'rtl' for Arabic, Hebrew, Persian, Urdu… and check every layout that assumed left-to-right tabs, sliders and back buttons. Numbers and names : keep numbers as data and format them at render time; for Korean, particle selection (이/가, 을/를) depends on whether the last syllable has a final consonant — a tiny helper handles it instead of translating whole sentences per name. Wrapping it with Capacitor Each app is wrapped with Capacitor 8: @capacitor/core , @capacitor/ios , @capacitor/android , plus @capacitor-community/admob . The same www folder goes to both stores. Things that took real time to get right: Safe areas : the bottom banner sits inside a reserved strip; the game area shrinks so the playfield is never covered. iOS config : scrollEnabled: false (the game handles its own touch), contentInset: 'never' , and an explicit background colour so there is no white flash before first paint. Aspect ratios : build once for a resizable viewport and test it on both a phone and a tablet in portrait. Ads, but only the boring kind Every app is free with no in-app purchases, no gacha and no accounts. Ads are AdMob non-personalized only — general ads that are not based on a profile. A banner at the bottom, in a space reserved even when no ad is loaded (so the layout never jumps). An interstitial only after the first user interaction and at most once every 90 seconds, never on app open. The five games All free, no in-app purchases, no accounts, offline: Our Home Cat — App Store · Google Play Fun Physics Lab — App Store · Google Play Fruit Drop! — Google Play Bubble Water Ring Toss — App Store Mallang Friends — App Store If you try one and something feels off — or your language reads awkwardly — tell me in the comments. I'd rather fix it than leave it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/daeilsattic/one-html-file-130-languages-no-backend-notes-from-shipping-five-tiny-offline-games-f6p

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
