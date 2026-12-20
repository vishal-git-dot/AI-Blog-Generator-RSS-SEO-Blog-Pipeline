---
title: "Catch broken {placeholders} in en.json, ko.json and ja.json before your users do"
slug: "catch-broken-placeholders-in-enjson-kojson-and-jajson-before-your-users-do"
author: "kneb"
source: "devto_webdev"
published: "Sun, 20 Dec 2026 04:22:13 +0000"
description: "Your app ships in three languages. en.json is fine. Then a toast in ko.json reads undefined , and one button says Přihlásit se where the price should be. Whe..."
keywords: "json, app, keys, key, html, csv, base, file"
generated: "2026-12-20T04:28:34.770088"
---

# Catch broken {placeholders} in en.json, ko.json and ja.json before your users do

## Overview

Your app ships in three languages. en.json is fine. Then a toast in ko.json reads undefined , and one button says Přihlásit se where the price should be. When that happens the cause is almost always structural, not a translation-quality problem: a key that is in en.json but missing from ko.json a placeholder someone "translated": {name} → {이름} an HTML tag renamed in the middle of a sentence ( <b> → <strong> ) an empty string, or a value that still holds the English source text Checking three JSON files by eye doesn't scale. The localization platforms I compared are priced for teams — Crowdin Pro starts at $75/mo billed annually (checked 2026-12-20). So I built LocaleGuard : drop en.json together with ko.json and ja.json — or one CSV with key,en,ko,ja columns — and it lists, per language: missing keys (present in the base, absent in a translation) extra keys (only in a translation) empty / whitespace-only values placeholder mismatch: {name} , {{count}} , %s , %d , %1$s , ${total} HTML tag mismatch: <b> , </b> , <br/> values left identical to the base (probably untranslated), plus leading/trailing spaces in strict mode One-click sample (20 keys, 17 planted issues): https://localeguard-app.vercel.app How the placeholder check works Each message's placeholders are compared as a multiset. The checker pulls every token out of the base string and out of the translation, then compares the counts. A token that disappears, appears out of nowhere or gets renamed is reported with the exact tokens: ko · auth.welcome {name} missing · {이름} extra en: Welcome back, {name}! ko: 다시 오신 걸 환영해요, {이름}! HTML tags get the same treatment: <b> , </b> and <br/> are normalised and counted, and placeholders inside attributes such as <a href="{url}"> are checked too. CSV works two ways — a multi-column key,en,ko,ja sheet, or a two-column key,value file whose filename carries the locale ( ko.csv ). The base language is picked automatically: English if it's there, otherwise the file with the most keys. No upload, by construction There is no upload endpoint. Files are read with the File API, parsed with JSON.parse (or a small CSV parser) and compared in the tab. Open the Network panel while you run the sample: the only requests are the HTML, the JS bundle, the CSS and the three sample files. That matters when the copy is for an unreleased product or an internal tool you would not paste into a web form. Fix inline, export fixed files Open Fix on any row, correct the value, and the key is re-checked instantly. Free covers one base language plus two translated languages and 100 keys. Pro is $9 once (not a subscription) and adds unlimited languages and keys, a ZIP of every fixed JSON/CSV file in its original structure, and an HTML + JSON QA report you can hand to a translator. Try it: https://localeguard-app.vercel.app · 한국어: https://localeguard-app.vercel.app/ko If you have a locale file that trips a check I haven't thought of — ICU plurals are the obvious gap — tell me in the comments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kneb3/catch-broken-placeholders-in-enjson-kojson-and-jajson-before-your-users-do-5f9l

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
