---
title: "I built a "Wrapped" for Claude Code. It found 6 billion tokens and why I kept hitting my limit"
slug: "i-built-a-wrapped-for-claude-code-it-found-6-billion-tokens-and-why-i-kept-hitting-my-limit"
author: "Nova Studio"
source: "devto_webdev"
published: "Sun, 29 Nov 2026 06:42:08 +0000"
description: "Every December the apps I use tell me what my year looked like. My coding agent never did, so I built it. Agent Wrapped is one HTML file. You open it, pick y..."
keywords: "claude, every, each, code, tokens, one, your, cache"
generated: "2026-11-29T06:48:17.639188"
---

# I built a "Wrapped" for Claude Code. It found 6 billion tokens and why I kept hitting my limit

## Overview

Every December the apps I use tell me what my year looked like. My coding agent never did, so I built it. Agent Wrapped is one HTML file. You open it, pick your ~/.claude folder, and it reads the session logs Claude Code already keeps on your disk. No install, no account, no API key, and nothing is uploaded: the page's Content-Security-Policy is default-src 'none'; connect-src 'none' , so it cannot make a network request even if it wanted to. Open the Network tab and check. There's a sample-data version if you want to look before pointing it at your logs. What my own logs said About three months of Claude Code on one machine: 6.0 billion tokens , worth about $4,339 at API list prices (I'm on a subscription, so that's a measure of how hard I used it, not a bill) 624 sessions and 2,193 subagents : 60% of the usage was subagents, not me 71% of the cost was context , not answers: writing the conversation into the prompt cache and reading it back every turn Busiest hour: 7 am . Biggest day: one Tuesday with 2.1 billion tokens 9 separate usage-limit walls . In 7 of them, the top consumer was a scheduled agent I had running every 15 to 30 minutes That last one was the useful surprise. I thought I hit the limit because of the work I was doing. Mostly it was a loop I had forgotten about. The six leaks it measures The free page shows how big each one is: Oversized context. Every turn re-reads the whole conversation. Past 150k tokens, each further turn pays for all of it again. Mine: $276. Subagent startup tax. Each subagent loads the system prompt, every tool definition and your memory files before doing any work. Mine: $192 across 2,193 launches (median start: 28k tokens). Fat tool results. A 50k-token PDF read is paid once when it arrives and again on every later turn. Mine: 5,858 results over 4k tokens, $190 in repeat cost. Cache rebuilds. Come back after the cache expires, switch models mid-session, or add an MCP server, and the whole context is written again at full price. Mine: 138 rebuilds, $86. Re-reading the same files. Mine: 4,018 extra reads. Top-tier model on subagent work , as a what-if rather than a recommendation. Getting the numbers right was the hard part If you've tried summing Claude Code's JSONL yourself, you may have overcounted. Two traps: One response, several lines. Claude Code writes each content block of a response (thinking, text, each tool call) as its own line, and every line repeats the same usage object. Summing every line multiplies your usage. Agent Wrapped counts each message.id once. Resumed sessions copy history. Resume a session and the old turns are copied into the new file. Same fix: dedupe by message id across all files. It also prices 5-minute cache writes, 1-hour cache writes and cache reads separately per model. As a check, I compared its totals with the cost Claude Code records in its own logs, and they matched to the cent for the models I use. Everything streams through TextDecoderStream , so size doesn't matter. In testing, 3.4 GB across 2,845 files took about 30 seconds in Chrome. Try it Free: https://novastudio1shop-source.github.io/agent-wrapped/ (MIT, source on GitHub ) If you want the detail behind each leak (the exact sessions, files and commands, a fix list written for Claude Code, what was running before each limit hit, and Markdown/PDF export), there's a $9 Pro file . It also runs offline and is yours to keep. If a number looks wrong on your logs, tell me in the comments. I'd like to know. Independent tool, not made or endorsed by Anthropic. Written with help from Claude.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nova_studio_127963f255de4/i-built-a-wrapped-for-claude-code-it-found-6-billion-tokens-and-why-i-kept-hitting-my-limit-kcf

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
