---
title: "I built a free API that flags memecoins that are about to rug"
slug: "i-built-a-free-api-that-flags-memecoins-that-are-about-to-rug"
author: "LASIIMOV"
source: "devto_webdev"
published: "Tue, 22 Dec 2026 13:41:30 +0000"
description: "Most new memecoins never reach an exchange. They live in one DEX pool, and a lot of them are gone within days: the pool is pulled, the price drops 90% in a f..."
keywords: "coin, api, pool, com, free, lasiimov, can, contract"
generated: "2026-12-22T13:45:23.012913"
---

# I built a free API that flags memecoins that are about to rug

## Overview

Most new memecoins never reach an exchange. They live in one DEX pool, and a lot of them are gone within days: the pool is pulled, the price drops 90% in a few minutes, and only the people who launched them walk away with money. I wanted a quick way to see the warning signs before that happens, so I built a small rug check and opened it as a free API. No key, no sign-up, CORS enabled. One call curl "https://lasiimov.com/api/check?q=https://dexscreener.com/solana/<pair>" q can be a DexScreener link, a contract address or a coin name. For a link or a contract you get one coin back: { "coin" : { "chain" : "solana" , "symbol" : "$NAME" , "score" : 62 , "level" : 2 , "headline" : "Someone is tugging the rug" , "trap" : false , "signs" : [ { "points" : 24 , "text" : "Less than a day old" } ] , "contract" : [ { "state" : "ok" , "text" : "No new coins can be made." } ] , "change24h" : -41.2 , "pool" : "$41K" } } For a name you get a list called options , because many coins share a name. What goes into the score The score is a sum of warning signs, from 0 to 100. More is worse: Age : a pool that is hours old has no history at all. Pool size against market value : a thin pool under a big market value can be emptied fast. Sells against buys : when sells pile up, someone is leaving. Falls : how much it already dropped in the last hours. Contract traps : free contract checks for things like new coins being minted or a coin that cannot be sold freely ( trap: true ). It is all public pool data plus free contract checks, so it can be late or wrong. A low number does not mean a coin is safe. In the browser Because CORS is open, it works straight from a page: const r = await fetch ( 'https://lasiimov.com/api/check?q=' + encodeURIComponent ( link ) ) ; const { coin } = await r . json ( ) ; console . log ( coin . symbol , coin . score , coin . headline ) ; There is also a live badge you can drop in a README or a page: https://lasiimov.com/badge/<chain>/<pair>.svg And GET https://lasiimov.com/api/today tells you how many of about 30 well known memecoins are up or down in the last 24 hours, next to Bitcoin and Solana. The daily list of coins that crashed is also there as a CSV and an RSS feed. Limits The limit is shared with the visitors of the site, so please cache answers for a minute and do not call it in a loop. On 429 or busy , wait a minute. Why I built it Full disclosure: the API is part of lasiimov.com , a site where you can also short these memecoins with USDC. The idea is simple: if a coin that is not on any exchange looks like it is about to rug, a short gains if it rugs and loses if it rises. That is high risk, nothing is promised, and it is 18+. The rug check and the API are free and stay free without an account. Docs: lasiimov.com/developers I would like to hear which coins the check gets wrong, and what other signs you would add.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/lasiimovapp/i-built-a-free-api-that-flags-memecoins-that-are-about-to-rug-53ln

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
