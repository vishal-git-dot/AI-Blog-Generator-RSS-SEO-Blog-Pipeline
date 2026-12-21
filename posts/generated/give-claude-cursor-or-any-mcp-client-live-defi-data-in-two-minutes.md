---
title: "Give Claude, Cursor or any MCP client live DeFi data in two minutes"
slug: "give-claude-cursor-or-any-mcp-client-live-defi-data-in-two-minutes"
author: "helmet"
source: "devto_ai"
published: "Mon, 21 Dec 2026 04:45:04 +0000"
description: "AI assistants are good at reasoning about DeFi and bad at knowing what is true right now: which pool has liquidity today, what USDC earns this week, whether ..."
keywords: "mcp, btb, claude, what, tools, finance, cursor, https"
generated: "2026-12-21T04:54:33.429124"
---

# Give Claude, Cursor or any MCP client live DeFi data in two minutes

## Overview

AI assistants are good at reasoning about DeFi and bad at knowing what is true right now: which pool has liquidity today, what USDC earns this week, whether a token can be sold. The Model Context Protocol (MCP) fixes that by letting the assistant call live tools. This post connects the free BTB Finance MCP server to Claude Code, Claude, and Cursor. It needs no key and no install, just one URL: https://mcp.btb.finance/mcp Claude Code claude mcp add --transport http btb https://mcp.btb.finance/mcp Start a session and run /mcp to see it connected. Claude (web and desktop) Open Settings, then Connectors, then "Add custom connector", and paste the URL above. Turn it on in a chat from the tools menu. Cursor Add this to ~/.cursor/mcp.json (or .cursor/mcp.json in a project): { "mcpServers" : { "btb" : { "url" : "https://mcp.btb.finance/mcp" } } } Any other client It is a standard Streamable HTTP MCP server. You can check it by hand: curl -s -X POST https://mcp.btb.finance/mcp \ -H 'content-type: application/json' \ -H 'accept: application/json, text/event-stream' \ -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' The tools are grouped by subject: token , pool , yield , lend , wallet , perps , stocks , scan , market , contract , build , tx , plus find_tool to search for the right action. Things to ask Once connected, plain questions work. A few I use: "What are the safest USDC pools on Base with at least $1M TVL?" The assistant calls the pool tools, filters by risk grade and explains the grade. "Where does USDC earn the most right now, across lending and vaults?" It compares lending markets and vaults side by side. When I asked on December 21, 2026, the top results included a Morpho vault on Ethereum and Kamino markets on Solana around 8%. "Is this token safe to buy?" with an address or a Solana mint. It checks for a honeypot, sell tax, and mint and freeze authority. "What is this wallet holding, and how are its LP positions doing?" with an address. "Is any stablecoin off its peg right now?" What about transactions? The server can also prepare swaps, bridges, lending and LP deposits, but it never holds keys and never signs. It dry runs each transaction first and returns a sign link with a preview of what will change, and you sign in your own wallet. If a step would fail, no link is made. Limits Free: 20 calls a minute without a key, which is plenty for a person chatting. Agents running in loops can use a key or pay per call. Data answers are data, not financial advice. Check addresses and previews before you sign anything. The same tools are available over plain REST if you are not using MCP: https://mcp.btb.finance/developers

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/helmet/give-claude-cursor-or-any-mcp-client-live-defi-data-in-two-minutes-4210

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
