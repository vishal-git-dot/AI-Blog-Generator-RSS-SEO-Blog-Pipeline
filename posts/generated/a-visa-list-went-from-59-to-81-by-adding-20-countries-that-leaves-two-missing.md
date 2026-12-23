---
title: "A visa list went from 59 to 81 by adding 20 countries. That leaves two missing"
slug: "a-visa-list-went-from-59-to-81-by-adding-20-countries-that-leaves-two-missing"
author: "hc_xshh · Field Notes"
source: "devto_python"
published: "Wed, 23 Dec 2026 22:40:23 +0000"
description: "A Chinese immigration notice landed on 17 December 2026 with a sentence that does not add up. It says 20 countries are being added to Hainan's visa-free entr..."
keywords: "hainan, list, countries, visa, december, two, not, free"
generated: "2026-12-23T22:43:58.269552"
---

# A visa list went from 59 to 81 by adding 20 countries. That leaves two missing

## Overview

A Chinese immigration notice landed on 17 December 2026 with a sentence that does not add up. It says 20 countries are being added to Hainan's visa-free entry list, and that the list "rose to 81". The old list had 59 countries. 59 plus 20 is 79. I wanted to see whether the gap was a typo or something I had missed. It turned out to be the second, and following it through three official lists produced a number I did not expect to land exactly. The two missing countries The list of 59 was still 59 in February 2025, when the immigration administration published its page on regional visa-free policies. It moved once in 2026 before December. On 20 August 2026, immigration announcement No. 4 of 2026 added Kyrgyzstan and Vietnam to two schemes at once: the 240-hour visa-free transit policy (57 countries now) and the 30-day Hainan policy (61 countries now). The December notice never mentions the August one. It lists 20 names and the total of 81, with no starting point. A reader who last looked at the list in 2024 or 2025 still has 59 in their head and gets 79. 61 plus 20 gives 81. Put the two announcements side by side and the list is consistent. Read the December one alone and the starting point is missing. Where the 108 comes from The December notice does not contain the number 108. That figure appears in the immigration administration's press release and in a Hainan government briefing two days later: 81 countries on Hainan's own list, and 108 "adding the national visa-free policies". Two national lists can supply the rest, and both are published apart from anything Hainan-related: The unilateral visa-free list , 50 countries, stay up to 30 days. The immigration administration's FAQ is dated 1 December 2026. The mutual visa exemption list , covering ordinary passports with 29 countries. The foreign ministry's consular table was last updated 29 May 2026. Neither list is a subset of Hainan's. I intersected them in Python: hainan = set ( h81 ) # the 81 names in the December annex unilateral = set ( uni50 ) # NIA FAQ, 1 December 2026 mutual = set ( mut29 ) # MFA consular table, 29 May 2026 len ( unilateral & hainan ) , len ( unilateral - hainan ) # 42, 8 len ( mutual & hainan ) , len ( mutual - hainan ) # 10, 19 81 + 8 + 19 That last line gives 108, which is exactly the figure the Hainan briefing quoted. The eight holdouts on the unilateral list are Andorra, Bahrain, Kuwait, Liechtenstein, Oman, Peru, Saudi Arabia and Uruguay. The 19 on the mutual side run from Armenia and Azerbaijan to Tonga and Uzbekistan, and include Ecuador, which the consular table footnotes: Chinese ordinary-passport holders currently need a visa to go the other way. I did not find any official page that explains the 108. Two published lists plus the 81 annex, subtracted and added, land on the same number, so a reconstruction seems to be the only route available to a reader. Three things that tripped the count A page that never got updated. The immigration administration's own page on regional visa-free policies still describes the Hainan policy as covering 59 countries. It was published in February 2025 and has not been revised for the August or December additions. It is the first result for several queries, and it is the reason 59 keeps showing up. A footnote inside the mutual list. The foreign ministry's table lists passport categories, not just countries. Saudi Arabia has a line in it, dated the same day the table was updated, but the line covers diplomatic and service passports only. Several other countries appear there only for diplomatic passports. Counting any row in the table, rather than rows with an ordinary-passport entry, would turn 29 into 160. I counted only rows with an ordinary-passport entry. A port count that disagrees with itself. The 240-hour transit page I used for context says 65 ports in its opening line and 60 ports in the paragraph on how to apply. Its port list runs to 65, so I used 65. Both numbers are on the same official page. What the arithmetic does not tell you The 30-day Hainan policy and the 50-country unilateral list are not interchangeable, even for a country on both. A unilateral entry allows 30 days with no published cap on entries or total days. A mutual exemption grants 30 days per entry but 90 days in any 180. The Hainan entry allows 30 days inside the province only; work, study and news reporting need a visa obtained before travel. The notice also carries five other measures, four starting on 18 December 2026 and two on 1 February 2027. From February, a traveller on Hainan's list can enter at Guangzhou Baiyun airport and take a domestic flight to Hainan within 24 hours. There is a 180-day stay permit for medical treatment at the Boao Lecheng pilot zone and designated hospitals, with up to two caregivers. None of that changes the country count, but it changes what the list is worth to a traveller who cannot fly to Hainan directly. The full write-up, with the tables and the source links for every number, is on my site: Hainan's 81-country visa-free list, and the 108 it becomes . Drafted with an AI assistant from my own reading of the primary documents; every clause number and link here was checked against the source.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/hcxshh/a-visa-list-went-from-59-to-81-by-adding-20-countries-that-leaves-two-missing-51nn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
