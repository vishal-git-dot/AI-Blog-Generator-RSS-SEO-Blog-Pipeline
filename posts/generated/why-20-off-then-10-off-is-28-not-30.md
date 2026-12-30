---
title: "Why 20% off then 10% off is 28%, not 30%"
slug: "why-20-off-then-10-off-is-28-not-30"
author: "Adawati"
source: "devto_webdev"
published: "Wed, 30 Dec 2026 05:39:23 +0000"
description: "Every sale season someone asks: "I get 20% off, then a coupon takes another 10% off. So 30% off, right?" No. It is 28%. Here is why, and two more percentage ..."
keywords: "off, you, not, price, get, percentage, then, buy"
generated: "2026-12-30T05:45:00.651846"
---

# Why 20% off then 10% off is 28%, not 30%

## Overview

Every sale season someone asks: "I get 20% off, then a coupon takes another 10% off. So 30% off, right?" No. It is 28%. Here is why, and two more percentage traps that catch people (and programmers) regularly. Percentages apply to the current price, not the original A discount is a multiplier. 20% off means you pay 80% of the price, so you multiply by 0.80. 10% off means multiply by 0.90. Start with 100: After 20% off: 100 x 0.80 = 80 After a further 10% off: 80 x 0.90 = 72 You pay 72, so the total saving is 28, not 30. The second discount is taken from 80, not from 100, so it is worth 8 instead of 10. The general formula for two discounts a and b (as fractions): const finalPrice = price * ( 1 - a ) * ( 1 - b ) ; const totalDiscount = 1 - ( 1 - a ) * ( 1 - b ) ; // 0.28 for 0.20 and 0.10 Order does not matter. 0.8 x 0.9 equals 0.9 x 0.8. +25% then -25% is not zero The same logic explains why gaining and losing the same percentage leaves you behind. Price 100, up 25%: 100 x 1.25 = 125 Then down 25%: 125 x 0.75 = 93.75 Net change: 1.25 x 0.75 = 0.9375, which is -6.25%. The second step works on a bigger base, so the same percentage removes more money. To get back from 125 to 100 you need -20%, not -25%. "Buy 1 get 1 free" versus "20% off" Which is better depends on quantity. Say an item costs 10 and you want 2: Buy 1 get 1 free: you pay for one, so 10 20% off each: 2 x 10 x 0.80 = 16 BOGO wins here, because it is effectively 50% off when you take both. But if you only want 1, BOGO saves you nothing (you pay 10, and 20% off would give 8). If you want 3, BOGO charges for 2 items (20, if the offer applies once per pair) while 20% off gives 24, and so on. Always compute your actual quantity. const pct = price * qty * ( 1 - d / 100 ) ; const bogo = price * Math . ceil ( qty / 2 ) ; // buy 1 get 1, items paired Checking it without doing math I run a free site called Adawati, an Arabic-first set of calculators with versions in several languages. Its discount calculator shows the sale price for a percentage, explains stacked discounts, and has a small comparison box for "buy X get Y" against a percentage off, with a highlighted winner. Honest limit: it takes one discount at a time, so for stacked discounts you run it twice, feeding the first result into the second. There is no signup. If you prefer a phone app, Adawati is also on Google Play and the App Store . Takeaways Combine discounts by multiplying the remaining fractions, never by adding percentages. Gains and losses of equal percentage do not cancel; +25% then -25% is -6.25%. BOGO versus percent off depends on quantity: compute total cost for the number you actually buy. If you spot an edge case I missed, tell me in the comments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/adawati_43/why-20-off-then-10-off-is-28-not-30-33li

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
