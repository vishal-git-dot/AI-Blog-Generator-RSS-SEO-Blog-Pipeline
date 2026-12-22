---
title: "I Built an Agent That Asks One Question Before You Ape a Solana Token: Can One Wallet Drain This Pool?"
slug: "i-built-an-agent-that-asks-one-question-before-you-ape-a-solana-token-can-one-wallet-drain-this-pool"
author: "Garrs"
source: "devto_python"
published: "Tue, 22 Dec 2026 00:04:23 +0000"
description: "Building PoolGuard Agent for the Long Tail hackathon (CoinGecko API × Superteam, AI Agents track) On Solana's long tail, the most common way a buyer gets wip..."
keywords: "you, pool, agent, solana, drain, poolguard, one, long"
generated: "2026-12-22T00:16:42.159211"
---

# I Built an Agent That Asks One Question Before You Ape a Solana Token: Can One Wallet Drain This Pool?

## Overview

Building PoolGuard Agent for the Long Tail hackathon (CoinGecko API × Superteam, AI Agents track) On Solana's long tail, the most common way a buyer gets wiped out is not price action. It is a live mint authority that can print supply, a freeze authority that can lock your tokens, or one whale whose paper value dwarfs a shallow pool — so the exit liquidity you saw on the chart was never really yours. That is the problem I built PoolGuard Agent for during Long Tail: an autonomous due-diligence agent that scouts fresh Solana pools and writes a grounded memo for each token, ending in one of three verdicts — CLEAR , WATCH , or AVOID — with reasons. It is paper-only by design: it never trades and never moves funds. Its whole job is to say "here is what could hurt you, and here is the evidence" before a human decides anything. The drain test The check I care about most is the drain test : take the largest holder's position, value it at the pool price, and compare it with the pool's actual liquidity depth. If one wallet selling once can take out most of the pool, the token's market cap is a mirage for everyone after them. In PoolGuard's first live run, this single test separated the field cleanly: Token Verdict Score Why NOAF CLEAR 100 top-1 holder 0.1%, drain 0.04× pool depth UGR WATCH 69 liquidity/FDV 0.42% despite spread holders USOV WATCH 69 liquidity/FDV 0.21% despite spread holders STONK AVOID 39 top-1 paper value 1.1× the onchain liquidity UBF AVOID 39 thin liquidity vs FDV; top-1 = 1.5× pool depth Scores are capped so the number and the verdict always agree: a hard fail — live mint authority or drain risk — cannot score above 39, no matter how good everything else looks. A pretty chart should never outvote a loaded gun. How the CoinGecko API drives it PoolGuard is built on the CoinGecko Analyst-plan onchain endpoints, and they are core, not decoration: /onchain/pools/megafilter — the scout: screen fresh Solana pools with quality checks before spending calls on them. /onchain/networks/solana/tokens/{addr}/info — GT score, mint/freeze authority, holder count. /onchain/networks/solana/tokens/{addr} with include=top_pools — price, FDV, pool liquidity and volume. /onchain/networks/solana/tokens/{addr}/top_holders — holder concentration and the drain test itself. Every figure in a memo is traceable to a logged API call, and the memo lists the exact calls behind it. The scores and verdicts are PoolGuard's own computation — the memo says so explicitly, and data is attributed to the CoinGecko API wherever it is shown. An agent that cannot show its work is just an opinion with a cron job. What building it taught me Two real payload quirks surfaced in the first live scout (5 fresh pools, 16 API calls, all HTTP 200) and are now fixed and covered by tests: token-info returns mint_authority: "no" — not null — for renounced authority, and top_holders nests rows under data.attributes.holders , with LP-labelled rows that must be excluded from concentration or every healthy pool looks whale-dominated. Both are the kind of detail that silently flips a verdict if you code against the docs instead of the data. The agent itself is deliberately boring technology: Python 3.10+, zero dependencies, stdlib only. ping verifies the key with one cheap call, check <address> writes one memo, scout screens and memos new pools autonomously with a decision log, and a small local dashboard renders memos in the browser. Run scout on a cron and it is a 24/7 long-tail scout that only speaks when it has evidence. Where it goes next Wallet watch mode (via /onchain/wallets/{addr}/balances ) is the roadmap item I want most: point PoolGuard at a wallet and get warned when a token you already hold develops drain risk, instead of only screening tokens you are about to buy. The long tail does not stop being dangerous after you enter. PoolGuard was built during the Long Tail hackathon for the AI Agents track. If you trade Solana's long tail, run the drain test before you ape — or let the agent run it for you. Code: https://github.com/garrs27/poolguard-agent · Superteam profile: https://superteam.fun/earn/t/Garrs Disclosure: this article was drafted with AI assistance from the project's own README and build notes; all figures come from the live run documented in the repo examples. Data: CoinGecko API.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/garrs27/i-built-an-agent-that-asks-one-question-before-you-ape-a-solana-token-can-one-wallet-drain-this-37g1

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
