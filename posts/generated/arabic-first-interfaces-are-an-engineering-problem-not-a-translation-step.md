---
title: "Arabic-first interfaces are an engineering problem, not a translation step"
slug: "arabic-first-interfaces-are-an-engineering-problem-not-a-translation-step"
author: "Elsayed Mohamed Negm"
source: "devto_webdev"
published: "Tue, 15 Dec 2026 09:40:49 +0000"
description: "Right-to-left is not a stylesheet toggle. Direction, shaping, numerals and fonts each fail in a different layer, and each needs its own fix. Adding Arabic to..."
keywords: "arabic, not, one, them, text, language, first, translation"
generated: "2026-12-15T09:52:33.829822"
---

# Arabic-first interfaces are an engineering problem, not a translation step

## Overview

Right-to-left is not a stylesheet toggle. Direction, shaping, numerals and fonts each fail in a different layer, and each needs its own fix. Adding Arabic to a product is usually planned as translation: send the strings out, get them back, ship. The strings are the easy part. What breaks is everything that assumed a direction. Layout is the first layer. A flex row that reads well left to right does not mirror itself; margins, borders, icons and scroll positions all have an implied side. Logical properties (inline-start, inline-end) do most of the work if the stylesheet uses them from the beginning. If it does not, the fix is not a global transform but a pass over every component that placed something with left or right. Text is the second layer, and it is where people are surprised. Arabic letters change shape depending on their neighbours, so a string cannot be measured by counting characters, and a canvas or PDF library that draws glyph by glyph will produce disconnected letters. This is why generating an Arabic PDF or a share card needs a text stack that shapes the text (HarfBuzz-class), not a font plus a loop. I learned that one on a CV generator: the English file was fine and the Arabic file looked like a ransom note until the drawing path changed. Numerals are the third. Arabic text can carry Western digits (123) or Arabic-Indic digits (١٢٣), and mixing them inside one document is normal in some contexts and wrong in others. Dates, currency and phone numbers each have a convention. Picking one per context, and applying it in the formatter rather than by hand, is the difference between a page that reads naturally and one that looks machine-translated. Bilingual content is the fourth. Two languages are not two copies of the same paragraph; they are two pieces of writing that need the same structure. A content model that stores title and body per language, and falls back deliberately when one is missing, keeps them in step. A model that stores one body with a language flag tends to produce a page that is half translated, which reads worse than an honest single language. The test that catches most of this is not a translation review. It is opening the Arabic page first, on a phone, with real content, and asking whether anything on it looks like it was designed for a different language. If the answer is yes, the fix is usually structural, and it is cheaper the earlier it is found.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/elsayednegm13/arabic-first-interfaces-are-an-engineering-problem-not-a-translation-step-3ig3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
