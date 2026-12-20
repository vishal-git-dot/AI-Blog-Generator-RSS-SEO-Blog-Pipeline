---
title: "Net double bogey in two JS functions, and why a higher handicap gets capped less"
slug: "net-double-bogey-in-two-js-functions-and-why-a-higher-handicap-gets-capped-less"
author: "ricco020"
source: "devto_webdev"
published: "Sun, 20 Dec 2026 17:00:00 +0000"
description: "Every golfer who keeps a handicap has typed a score into an app and wondered why the number it uses is lower than the one on the card. The reason is the net ..."
keywords: "handicap, holes, cap, strokes, index, score, capped, one"
generated: "2026-12-20T17:04:51.039078"
---

# Net double bogey in two JS functions, and why a higher handicap gets capped less

## Overview

Every golfer who keeps a handicap has typed a score into an app and wondered why the number it uses is lower than the one on the card. The reason is the net double bogey cap: before a round becomes a score differential, each hole is capped at par + 2 + the handicap strokes you get on that hole. The rule fits in two small functions, and the interesting part is the stroke allocation, not the cap. I put the whole thing in a free page: Net double bogey calculator . Below is the logic and what it does to one real looking card. Strokes received, by stroke index A course handicap is spread over the 18 holes by stroke index (1 = hardest). With 18 you get one stroke everywhere. With 22 you get one everywhere and a second on index 1 to 4. A plus handicap gives strokes back, starting from index 18. function received ( hc , si , holes ) { if ( hc >= 0 ) return Math . floor ( hc / holes ) + ( si <= hc % holes ? 1 : 0 ) ; const b = - hc ; return - ( Math . floor ( b / holes ) + ( si > holes - b % holes ? 1 : 0 ) ) ; } A quick property check: for every handicap from -6 to 54, the 18 values add up to the handicap itself. I ran that grid (1,098 cases) in Node against the same rule in Python and the two matched on every case. The cap and the differential const cap = par + 2 + received ( hc , si , 18 ) ; const adjusted = Math . min ( score , cap ) ; // after 18 holes const differential = ( 113 / slope ) * ( adjustedGross - courseRating ) ; One card, four handicaps The example card on the page is a par 72, rating 71.4, slope 129, real score 101, with a 9 on the index 1 par 4 and an 8 on the index 5 par 4. The same card under four course handicaps: Course handicap Real score Adjusted gross Strokes removed Capped holes Differential +2 (plus) 101 95 6 2 (9 to 6), 8 (8 to 6), 11 (6 to 5) 20.7 10 101 97 4 2 (9 to 7), 8 (8 to 7), 11 (6 to 5) 22.4 18 101 98 3 2 (9 to 7), 8 (8 to 7) 23.3 22 101 99 2 2 (9 to 8), 8 (8 to 7) 24.2 Read from that table: At 18 the cap removes 3 strokes and the differential drops from 25.9 (raw score) to 23.3. At 22 the index 1 hole gets a second stroke, its cap moves to 8, and only 2 strokes come off: the higher handicap is capped less, because it already receives more. A plus 2 player gives strokes back on index 17 and 18, every cap is lower than at 18, and 6 strokes come off. What the page does not do It takes the course handicap you type. Federations also apply the playing conditions calculation of the day, and holes not played follow their own rules, so the result is an estimate for your own records, not an official posting. If you keep your cards in an app, Golf Score on Android uses the same allocation for net scores and Stableford. It is free with ads, and its Pro option adds stats and a handicap estimate from saved 18 hole rounds capped this way.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ricco020/net-double-bogey-in-two-js-functions-and-why-a-higher-handicap-gets-capped-less-4c5b

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
