---
title: "I counted 28 banned company fees in China's new rule, and the only fine appears twice"
slug: "i-counted-28-banned-company-fees-in-chinas-new-rule-and-the-only-fine-appears-twice"
author: "hc_xshh · Field Notes"
source: "devto_python"
published: "Tue, 22 Dec 2026 22:40:17 +0000"
description: "On 4 December 2026 China's market regulator and finance ministry published Order 131, a 17-article rule that takes effect on 1 January 2027. The ministries c..."
keywords: "yuan, articles, rule, article, fine, list, not, one"
generated: "2026-12-22T22:52:52.267611"
---

# I counted 28 banned company fees in China's new rule, and the only fine appears twice

## Overview

On 4 December 2026 China's market regulator and finance ministry published Order 131, a 17-article rule that takes effect on 1 January 2027. The ministries call it the first departmental rule written specifically for illegal fees charged to companies. I wanted to know whether it has teeth, so I downloaded the text and counted things. The counts turned out to be the story: 28 banned practices across four actor lists, and exactly one fine figure in the whole document, repeated in two articles. My first parser found 28 articles. The rule has 17. I split the text on every Chinese article marker and got 28 segments. That was wrong. Articles 11 to 13 cite earlier articles by number, and my regex treated those citations as new articles. Anchoring only to article headings at the start of a line gave 17, which matches the ministries' own summary. This is the least glamorous bug in reading Chinese regulations with a script, and it nearly put a wrong number in my headline: 28 articles instead of 28 banned practices. Seven, eight, seven, six Each prohibition list uses the same marker: bracketed Chinese numerals in order. Counting those per article gives: Article Who is charging Items 4 administrative organs; public institutions managing public affairs 7 5 bodies handling an organ's business 8 6 industry associations and chambers of commerce 7 7 approval intermediaries; finance, utilities, telecom, rail, road, port and airport operators 6 That totals 28. Article 8 is a single sentence with no list: industry ministries may not charge outside their own consolidated fee list. Two more counts from the same script: the 16-item activity list (appraisals, training, certification and similar) appears verbatim in articles 4, 5 and 6, and the phrase for charging without providing the service appears in articles 5, 6 and 7. One number, twice I ran a regex for Chinese numerals followed by the word for yuan. It returned two hits, both 100,000 yuan, in articles 12 and 13, and nowhere else. That maps cleanly onto the remedy table: Breach Remedy article Fine in this rule Organ, or public institution with administrative functions 11 none: refund and an advice letter to a higher authority Body handling an organ's business 12 up to 100,000 yuan Association, intermediary, sector operator 13 up to 100,000 yuan Industry ministry charging outside its list 14 none: correction The actors with the most power to raise money face no fine under this rule at all. Articles 11 to 13 do open with the same escape clause: where another law or regulation provides a penalty, that one applies. So I checked whether another law already has a bigger penalty It does. A 2010 State Council regulation on price-violation penalties lists 11 behaviours for operators who ignore a government-set or government-guided price. The penalty is confiscation of the illegal gain plus a fine of up to five times it; where there is no gain, 50,000 to 500,000 yuan. Most of those behaviours overlap with the new list: self-created fee items, split or repeated charges, cancelled fees still collected, forced services, charging without serving. The difference is scope. The Price Law binds operators. The new rule also binds agencies and public institutions that set no price. So the sharper penalty applies where a government tariff exists, and the 100,000 yuan ceiling applies where it does not. Arithmetic: 50 companies overcharged 4,000 yuan each is 200,000 yuan. Under the price route the fine can reach 1,000,000 yuan; under Order 131 alone, 100,000. A factor of ten. Where I nearly wrote the wrong number For a while I had "eleven named fields" for the operator list in article 2. Counting the Chinese terms one by one (finance; water, electricity, gas and heating; telecom; rail; road; port; airport) gives ten. The phrase groups four utilities as four separate words, not one. I also wanted to check the "refunds dwarf fines" line against published numbers instead of assuming it. Per the regulator's own February 2026 press conference, 2025 brought 5,918 cases, 347 million yuan in fines and confiscation, and 1.35 billion yuan refunded to companies. Refunds were 3.89 times the fines, and about 228,000 yuan per case against about 58,600 yuan fined. What the text does not answer There is no official English text, so every English name here is my translation. The ministries say interpretations and guidance cases are coming. Until they land, "a fine of up to 100,000 yuan" is not defined per company, per charge or per case. The 2025 enforcement figures include internet platforms as a category. Article 2 of Order 131 does not name platforms. Whether a given administrative charge falls under the Price Law is not mapped in the rule; it just defers to laws and regulations. Nothing has been decided under the rule yet. It starts on 1 January 2027. The full write-up, with the tables and the ten source links, is on my site: China lists 28 illegal company fees; fines stop at 100,000 yuan . Drafted with an AI assistant from my own reading of the primary documents; every clause number and link here was checked against the source.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/hcxshh/i-counted-28-banned-company-fees-in-chinas-new-rule-and-the-only-fine-appears-twice-3n6a

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
