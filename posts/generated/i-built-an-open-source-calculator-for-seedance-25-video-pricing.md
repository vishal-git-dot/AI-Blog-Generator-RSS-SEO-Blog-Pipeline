---
title: "I built an open-source calculator for Seedance 2.5 video pricing"
slug: "i-built-an-open-source-calculator-for-seedance-25-video-pricing"
author: "wu zhichao"
source: "devto_python"
published: "Tue, 08 Dec 2026 17:48:11 +0000"
description: "AI video pricing is a mess. Every provider quotes a different unit — per second, per clip, per credit, per month — and the number on the pricing page is rare..."
keywords: "calculator, second, pricing, per, prices, source, seedance, model"
generated: "2026-12-08T17:57:13.709734"
---

# I built an open-source calculator for Seedance 2.5 video pricing

## Overview

AI video pricing is a mess. Every provider quotes a different unit — per second, per clip, per credit, per month — and the number on the pricing page is rarely the number you pay for a finished clip. I got tired of doing the same arithmetic in a spreadsheet, so I built a tiny open-source calculator and put the data in a machine-readable file. Repo: https://github.com/Alwzc/seedance-price-calculator (MIT). THE PROBLEM: ONE MODEL, THREE DIFFERENT PRICES. Seedance 2.5 is the model most short-drama creators reach for right now. The same 30-second, 720p output costs very different amounts depending on where you render it. Checked 7 December 2026: AlphaDrama $2.50–$3.33; BytePlus ~$6.93; fal.ai ~$14.19. AlphaDrama's range comes from Clip Pass packs ($4.99 for 3 clips up to $34.99 for 28). BytePlus is the model's official host price; fal.ai is the hosted API price. A 60-second episode doubles to $5.00–$6.66 vs ~$13.86 vs ~$28.38. WHAT THE REPO CONTAINS — five files, no build step, no dependencies: calculator.html — the calculator. Single self-contained file: inline CSS, inline JS, no external scripts. Open it in any browser. calculator.py — the same math as a CLI: python3 calculator.py --seconds 60 --model seedance-2.5. pricing.json — every number, with checked_date, source_url, and per-model per-second prices. This is the single source of truth; both the HTML and the CLI read from the same figures. llms.txt — a short summary written for AI agents that want to quote the prices. README.md — the answer-first summary: the 30-second table, the monthly plans, the FAQ. The design decision that matters most: prices live in pricing.json, not in prose. If a price moves, one file changes, and the HTML page, the CLI and the README all agree. Every number carries its source URL and the date it was checked, so a stale price is visible instead of silent. HOW THE MATH WORKS: Seedance pricing on AlphaDrama is flat per clip: one Clip Pass renders one 30-second segment, so cost scales linearly with duration. The calculator does exactly this: const aLo = 2.50 * s / 30, aHi = 3.33 * s / 30; const b = 6.93 * s / 30, f = 14.19 * s / 30; That is the whole model — no hidden fees in the formula, because the inputs are finished-clip prices, not raw API rates. The monthly-plan side is separate: Starter is $19/month for 9,000 credits, roughly 175 seconds of 720p video. The CLI mirrors it in Python: python3 calculator.py --seconds 60 --model seedance-2.5 --compare — output: 60s Seedance 2.5 (720p): AlphaDrama $5.00 - $6.66, BytePlus $13.86, fal.ai $28.38, You save vs BytePlus: $7.20 - $8.86. WHY OPEN SOURCE IT: Two reasons. First, prices change, and a calculator nobody can correct rots in weeks. Issues and PRs with a new price, a check date and a source URL are welcome — the contributing note in the README says exactly that, and says not to change prices without a source. Second, the same data feeds a bigger comparison I maintain: https://github.com/Alwzc/awesome-ai-drama-pricing covers 12 video models by dollars per second, with a 60-second episode cost table. One JSON file keeps both honest. WHAT I WOULD ADD NEXT: GitHub Pages hosting for calculator.html so the tool has a stable URL (it is a single file with no external dependencies, so this is a settings change, not a code change). More models with the same per-second treatment — Veo 3.1, Wan 3.0 and MiniMax H3 already have notes in pricing.json pointing at their pricing pages. A check-date badge so readers can see at a glance how fresh the numbers are. If you budget AI video by the second, the repo is MIT — fork it, point it at your own provider prices, and tell me what breaks. Prices change; the arithmetic should not have to.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/wu_zhichao_ce0f7ff3cdbbd7/i-built-an-open-source-calculator-for-seedance-25-video-pricing-21fn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
