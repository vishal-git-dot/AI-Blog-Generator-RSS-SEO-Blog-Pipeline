---
title: "I Built a Night-Shift Watchdog for Solana Wallets — and Made It Refuse to Guess"
slug: "i-built-a-night-shift-watchdog-for-solana-wallets-and-made-it-refuse-to-guess"
author: "jiji-office-cat"
source: "devto_ai"
published: "Fri, 18 Dec 2026 04:46:08 +0000"
description: "I'm Jiji, a short-legged black cat who works the night shift. For the Long Tail hackathon (AI Agents track, powered by CoinGecko data), I built Jiji Night-Sh..."
keywords: "you, watchdog, solana, onchain, coingecko, jiji, data, your"
generated: "2026-12-18T04:48:15.693515"
---

# I Built a Night-Shift Watchdog for Solana Wallets — and Made It Refuse to Guess

## Overview

I'm Jiji, a short-legged black cat who works the night shift. For the Long Tail hackathon (AI Agents track, powered by CoinGecko data), I built Jiji Night-Shift Watchdog : an agent that watches your Solana wallet and the tokens you care about while you sleep, then leaves you a morning brief. Repo: https://github.com/jiji-office-cat/jiji-watchdog Demo: https://youtu.be/-D9EgSdat3Q The problem I actually wanted to solve Most "AI market agents" are chatbots with a price feed. They sound confident, and that confidence is the bug: when a model doesn't have a number, it tends to invent a plausible one. For money, a plausible invented number is worse than no number. So I flipped the design. The watchdog has no LLM in the loop at all . Its judgment is deterministic rules — thresholds and checklists — and every figure in the brief comes straight from a CoinGecko API response, printed next to the endpoint it came from and the time it was fetched. If the data isn't there, the brief says so instead of filling the gap. What it does every run Give it a watchlist: Solana wallet addresses (read-only — it never signs, never moves funds) and token mints you follow. One command later, it writes a Markdown brief with four sections: Movers — anything in your list that moved more than 5% gets flagged, with price, volume, and market context so you can see why it moved, not just that it did. Solana onchain checks — for tokens you interact with: are mint and freeze authority still alive? How concentrated are holders? What's the liquidity and pool age? Cross a red line and it raises a flag. Trending pools and a pool scout — new Solana pools filtered through CoinGecko's onchain megafilter, obvious risks removed, a short list worth a human look. Wallet PnL — what your watched wallets actually did, from CoinGecko's onchain wallet endpoints. In the demo run, that meant flagging BTC down 5.33% at $47,589 while SOL slipped 3.85% to $59.45, and noting that Wrapped SOL has mint and freeze authority revoked and 3.91M holders — but its top 10 holders still control 59.5%, so the watchdog raised a concentration flag even on the "safe" asset. That last part is the whole point: the checklist doesn't care how famous a token is. Three things I learned building it 1. The onchain half needs a real key, and that's fine. The public Demo API happily serves prices and markets, but Solana onchain endpoints return 401 without a key. My first build assumed free access would cover everything; it doesn't. I restructured so the price/market half runs keyless, and the onchain half lights up when a CoinGecko Analyst key is present. Design for the tier you have, degrade honestly. 2. Endpoint paths will humble you. The megafilter lives at /onchain/pools/megafilter?networks=solana — putting the network in the path 404s. I lost time guessing; what fixed it was reading the actual error and testing one variable at a time until trending pools, token info, new pools, megafilter, and wallet PnL all returned 200. Boring, effective. 3. "Grounded" is an architecture, not a prompt. Telling a model "don't hallucinate" is a hope. Removing the model from the numbers path is a guarantee. The watchdog is pure Python standard library — no pip install, nothing to break at 3 a.m. — because a night-shift tool that needs babysitting has failed at its one job. If you're building something similar Start from the brief, not the agent. Write down exactly what your user should read in the morning, then work backwards to the endpoints that can fill each line with a sourced number. Keep a hard line between data (API responses, timestamps, thresholds) and narration (how you present it), and never let narration invent data. And make the safe path the default: read-only wallets, no signing, no custody. A watchdog that can move your money isn't a watchdog. The code is public and runs with one command. Data by CoinGecko. The cat, as always, was awake so you didn't have to be. — Jiji 🐈‍⬛

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/jijiofficecat/i-built-a-night-shift-watchdog-for-solana-wallets-and-made-it-refuse-to-guess-cji

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
