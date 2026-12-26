---
title: "I Audited 20 Top SaaS & AI Websites for llms.txt & AI Crawler Readiness — OpenAI Scored 45/100"
slug: "i-audited-20-top-saas-ai-websites-for-llmstxt-ai-crawler-readiness-openai-scored-45100"
author: "Himanshu"
source: "devto_ai"
published: "Sat, 26 Dec 2026 12:37:00 +0000"
description: "Everyone is talking about GEO (Generative Engine Optimization) and making websites readable for ChatGPT, Claude, Perplexity, and MCP agents — so I ran an aut..."
keywords: "yes, com, none, txt, llms, mcp, apify, data"
generated: "2026-12-26T12:43:38.841478"
---

# I Audited 20 Top SaaS & AI Websites for llms.txt & AI Crawler Readiness — OpenAI Scored 45/100

## Overview

Everyone is talking about GEO (Generative Engine Optimization) and making websites readable for ChatGPT, Claude, Perplexity, and MCP agents — so I ran an automated HTTP audit across 20 top SaaS & AI websites to see who is actually doing it. I checked every domain for: /llms.txt and /llms-full.txt (valid Markdown, not soft-404 HTML) /robots.txt rules for GPTBot , OAI-SearchBot , ClaudeBot , PerplexityBot , Google-Extended , and Applebot-Extended JSON-LD ( application/ld+json ) structured data, XML Sitemaps, and OpenGraph tags The Surprising Results (20 Top Tech Domains) 80% (16/20) now serve a valid /llms.txt Only 30% (6/20) serve /llms-full.txt Average AI Readiness Score: 77.2 / 100 The ironic twist: supabase.com , cloudflare.com , and postman.com hit a perfect 100/100 ( A+ ) , while openai.com scored 45/100 ( D ) , anthropic.com scored 60/100 ( C ) , and figma.com actively blocks GPTBot , ClaudeBot , and Google-Extended in robots.txt . Full Benchmark Table Domain AI Score Grade /llms.txt JSON-LD Blocked AI Bots supabase.com 100 A+ Yes Yes None cloudflare.com 100 A+ Yes Yes None postman.com 100 A+ Yes Yes None apify.com 90 A Yes Yes None n8n.io 90 A Yes Yes None vercel.com 85 A Yes Yes None twilio.com 85 A Yes Yes None github.com 85 A Yes No None zapier.com 85 A Yes No None shopify.com 80 B Yes No None stripe.com 75 B Yes No None linear.app 75 B Yes No None notion.so 75 B Yes No None datadoghq.com 75 B Yes No None webflow.com 75 B Yes No None hubspot.com 70 B Yes No None anthropic.com 60 C No Yes None figma.com 50 D No Yes GPTBot , ClaudeBot , Google-Extended openai.com 45 D No No None airtable.com 45 D No No None How to Audit Your Own Site in 2 Seconds (API or MCP) I packaged this HTTP-only auditor as an Apify Actor + MCP Server tool ( Zero-Junk Pydantic-validated JSON output, <2s execution): 👉 Try it on Apify Store: SEO, GEO, AEO & llms.txt Auditor Option 1: Call Directly via Claude / Cursor MCP { "mcpServers" : { "apify" : { "command" : "npx" , "args" : [ "-y" , "@apify/actors-mcp-server" , "--actors" , "pulse-data-labs/ai-readiness-llms-txt-auditor" ] , "env" : { "APIFY_TOKEN" : "YOUR_APIFY_TOKEN" } } } } Option 2: Call via HTTP (Standby API) curl -sS "https://pulse-data-labs--ai-readiness-llms-txt-auditor.apify.actor/?url=https://yourdomain.com" \ -H "Authorization: Bearer YOUR_APIFY_TOKEN" Drop Your Domain Below 👇 If you want to see how your own site scores (and which AI crawlers or schemas you're missing), drop your URL in the comments and I'll reply with your full score & fix list! (P.S. I'm building a small suite of HTTP-first, MCP-ready data APIs at Pulse Data Labs — including Polymarket/Kalshi Arbitrage, Crypto Funding Rate Carry, US Building Permits, and Gov Tenders.)

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/hghimanshu/i-audited-20-top-saas-ai-websites-for-llmstxt-ai-crawler-readiness-openai-scored-45100-30l3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
