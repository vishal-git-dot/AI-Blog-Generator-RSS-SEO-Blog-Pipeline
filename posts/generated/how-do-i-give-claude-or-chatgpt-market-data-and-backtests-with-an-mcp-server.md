---
title: "How do I give Claude or ChatGPT market data and backtests with an MCP server?"
slug: "how-do-i-give-claude-or-chatgpt-market-data-and-backtests-with-an-mcp-server"
author: "Sidechair"
source: "devto_ai"
published: "Wed, 23 Dec 2026 22:40:59 +0000"
description: "Add a remote MCP server that has market tools. Claude Code takes one command with the server's URL and your key. Cursor takes a short JSON entry. claude.ai a..."
keywords: "server, tools, your, one, sidechair, claude, can, trade"
generated: "2026-12-23T22:43:58.272837"
---

# How do I give Claude or ChatGPT market data and backtests with an MCP server?

## Overview

Add a remote MCP server that has market tools. Claude Code takes one command with the server's URL and your key. Cursor takes a short JSON entry. claude.ai and ChatGPT take one connector URL. Ask the server for its tool list first. It shows what you'll get and whether it can trade. Sidechair publishes this post and runs one of the three servers below. There's no link to it here. Read the tool list first Any MCP server with tools answers tools/list . Some answer without a key. curl -s -X POST "$MCP_URL" \ -H "content-type: application/json" \ -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' Sidechair's server answered this with no key on Dec 23, 2026. It listed 12 tools. Four show what to look for. Tool What it returns get_bars Recent price bars for a symbol and timeframe get_levels Daily options levels for SPY, QQQ, SPX and others list_strategies A strategy library, with rules and backtest results get_strategy One strategy: the lesson, the rules and the backtest Read three things in any list. Data tools. Which symbols, which timeframes, how many bars per call? Backtest tools. Does it run your rules, or return stored results? Order tools. If one exists, your assistant can trade. Connect your assistant Claude Code takes one command. claude mcp add --transport http --scope user markets "$MCP_URL" --header "Authorization: Bearer YOUR_KEY" Cursor reads mcp.json . { "mcpServers" : { "markets" : { "type" : "http" , "url" : "MCP_URL" , "headers" : { "Authorization" : "Bearer YOUR_KEY" } } } } claude.ai and ChatGPT take a connector URL. Some servers put your key inside that URL. Guard it like a password. Three prompts, three answers These come from the Sidechair server's public README. "Where are SPY's options walls?" The assistant calls get_levels . At the Dec 22, 2026 open it returned call wall 733, put wall 730, gamma flip 726.2 and expected move 3.43. "Give me the rules for an ES opening range trade." It calls get_strategy . The answer was an 8 AM opening range trade. Trade a close beyond the 8:00 to 8:15 range. Stop at its midpoint. The same call returns that strategy's backtest. "Show SPY's last five-minute bars." It calls get_bars . Each bar has open, high, low, close and volume. Three servers, three shapes Server What its own page says What to check Sidechair Read-only. Backtests come from its strategy library. It can't run your own rules. Free bars run 15 minutes behind. FinzData "server-side backtests"; a free account gets "5 backtests a day" Which markets and dates your test needs Alpaca Its server can "place trades" Whether you want order tools on a funded account Limits to expect A stored backtest isn't your backtest. Check which kind you're getting. Sidechair's free bars run 15 minutes behind. Ask any server how old a bar is. Sidechair's free tier allows 100 calls a day. Count your own use first. A read-only server can't place a trade. One with order tools can. AI tools wrote this post and Sidechair publishes it. Education only, not advice.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sidechair/how-do-i-give-claude-or-chatgpt-market-data-and-backtests-with-an-mcp-server-i5l

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
