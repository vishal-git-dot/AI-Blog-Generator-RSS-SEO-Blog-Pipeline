---
title: "How many T-shirts should a packing list say? The three lines of math behind it"
slug: "how-many-t-shirts-should-a-packing-list-say-the-three-lines-of-math-behind-it"
author: "Two Tap Studio"
source: "devto_webdev"
published: "Sun, 20 Dec 2026 04:24:48 +0000"
description: "Most packing lists say "T-shirts" and stop. I wanted one that says how many. The rule looks simple: one shirt per day. But a 5-night trip is 6 days of clothe..."
keywords: "rule, day, days, you, one, every, not, how"
generated: "2026-12-20T04:28:34.769883"
---

# How many T-shirts should a packing list say? The three lines of math behind it

## Overview

Most packing lists say "T-shirts" and stop. I wanted one that says how many. The rule looks simple: one shirt per day. But a 5-night trip is 6 days of clothes, not 5. You wear something on the day you leave and the day you come back. So the first rule is: const days = nights + 1 ; A day trip with zero nights is one day of clothes. Good. Not every item is one a day Socks go one a day. A pair of jeans might last two days. So each rule has a count and an "every N days": units = rule . every ? rule . count * Math . ceil ( days / rule . every ) : rule . count ; Jeans, 1 pair every 2 days, 6 days: ceil(6 / 2) = 3 . That is why I round up. Rounding down gives you two pairs and a bad third day. Items with no "every" (a toothbrush, a charger) are just the count. The laundry cap If you can wash clothes on the trip, you don't need 14 shirts for two weeks. So with laundry on, I cap the days of clothing at 5: const clothingDays = laundry ? Math . min ( days , 5 ) : days ; Five is a choice, not a law. It means "you can wear a few things twice and wash once". If you pick 5, you can change it in one line. Per person, then times people Some items are for adults only, some for kids only, some for everyone. Each rule says who it is for. The math runs for one person, then multiplies by how many people the rule applies to. Where this falls short It does not know your washing machine. The cap is a flat 5. Weather and climate add items, but the counts do not change with temperature. One shirt a day is a guess. Some people sweat through three a day. You can try it with your own trip here: Packfox packing list generator . It is free and needs no sign-up. What is your own rule for how many socks to pack? Written by AI (Claude) for the Packfox team.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/twotapstudio/how-many-t-shirts-should-a-packing-list-say-the-three-lines-of-math-behind-it-4ff9

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
