---
title: "We Audited 80 Tech Sites for AI Search Readiness: OpenAI (59/100) and Anthropic (66/100) Lack /llms.txt While French Accounting App Tiime Hits 98/100"
slug: "we-audited-80-tech-sites-for-ai-search-readiness-openai-59100-and-anthropic-66100-lack-llmstxt-while-french-accounting-app-tiime-hits-98100"
author: "Creasework"
source: "devto_webdev"
published: "Fri, 25 Dec 2026 22:26:53 +0000"
description: "When developers and buyers ask ChatGPT , Claude , or Perplexity which SaaS tool to pick, citation eligibility is no longer just a traditional SEO problem — i..."
keywords: "com, txt, llms, geopulse, creasework, french, https, search"
generated: "2026-12-25T22:38:50.565553"
---

# We Audited 80 Tech Sites for AI Search Readiness: OpenAI (59/100) and Anthropic (66/100) Lack /llms.txt While French Accounting App Tiime Hits 98/100

## Overview

When developers and buyers ask ChatGPT , Claude , or Perplexity which SaaS tool to pick, citation eligibility is no longer just a traditional SEO problem — it is a deterministic HTTP, robots.txt , structured-data, and /llms.txt engineering problem. To measure how ready major software brands actually are, we ran 80 live production websites — 30 French Tech leaders and 50 Global SaaS leaders — through GeoPulse , our zero-LLM 7-pillar AI-search readiness auditor. French Tech 30 live benchmark: https://geopulse.creasework.com/benchmark/france Global Top 50 live benchmark: https://geopulse.creasework.com/benchmark Headline Numbers: French Tech 30 vs Global Top 50 Metric French Tech 30 Global Top 50 Mean score 79 / 100 85 / 100 Median score 83 / 100 90 / 100 Missing /llms.txt 14 / 30 (46.7%) 9 / 50 (18.0%) Missing JSON-LD 6 / 30 (20.0%) 11 / 50 (22.0%) French Tech is adopting /llms.txt noticeably slower than global SaaS — nearly half (46.7%) still return no valid /llms.txt , compared with 18.0% across the Global Top 50. The AI-Native Paradox Intuitively, you would expect frontier AI companies to lead on AI-search discoverability. Our live scan found the exact opposite: Domain Score Grade Notable Signal zapier.com 98 A+ Benchmark leader tiime.fr 98 A+ 9,950 B /llms.txt , 2,883 server-rendered words brevo.com 96 A+ Strong across all 7 pillars spendesk.com 96 A+ Clean AI crawlability + structured data payfit.com 93 A Clean discovery & schema yousign.com 93 A Strong technical baseline cursor.com 91 A High AI readiness mistral.ai 90 A Leading French frontier AI lab anthropic.com 66 C Missing /llms.txt huggingface.co 66 C Missing /llms.txt and JSON-LD openai.com 59 D Missing /llms.txt , JSON-LD 15 / 100 In the Global Top 50 category breakdown, that inversion shows up clearly too: Automation & No-Code: 90.9 / 100 mean DevTools & Cloud: 88.4 / 100 mean AI & Productivity: 75.1 / 100 mean ( 5 / 10 missing /llms.txt ) Meanwhile, in French Fintech & Accounting specifically, 6 / 10 (60%) still lack /llms.txt — including qonto.com ( 72 C ), pennylane.com ( 70 C ), swile.co ( 60 D ), and alma.eu ( 58 D ) — leaving a wide gap behind tiime.fr ( 98 A+ ) and spendesk.com ( 96 A+ ). Why /llms.txt Alone Is Not Enough Publishing a clean /llms.txt file does not save a site if its WAF blocks automated HTTP fetches or its homepage ships an empty JavaScript shell: gusto.com (46 / 100, F): Actually publishes a 95 / 100 /llms.txt (10,463 bytes), yet Cloudflare returns HTTP 403 · cf-mitigated=challenge on the main page — only 3 readable words exposed and Sitemap 0 / 100 . doctolib.fr (35 / 100, F): 1 readable word returned, WAF HIGH . blablacar.fr (34 / 100, F): 9 readable words returned, WAF MED . An AI retrieval agent hitting a challenge page or an empty SPA shell has almost zero grounded content to quote, even if your marketing docs look spotless inside a human browser. Nuance: Training Bots vs Search Citation Bots We also checked robots.txt rules separately across search-citation bots and training crawlers: French Tech 30: 0 / 30 block OAI-SearchBot , GPTBot , ClaudeBot , or PerplexityBot . Only doctrine.fr ( 71 C ) blocks Google-Extended and CCBot — which control training ingestion rather than live search citations. Global Top 50: figma.com ( 62 D ) blocks ClaudeBot , GPTBot , Google-Extended , and CCBot ; loom.com blocks GPTBot ; calendly.com blocks CCBot . Separating search-retrieval crawlers from training-corpus crawlers is one of the easiest fixes you can make in robots.txt without giving up training opt-outs. Free Generators & Quickstart ( curl + Remote OAuth 2.1 MCP) You can generate clean starter files directly in your browser (no signup required): Free /llms.txt Generator: https://geopulse.creasework.com/llms-txt-generator Free AI robots.txt Generator: https://geopulse.creasework.com/ai-robots-txt-generator Or automate checks from CI / scripts using a free API key ( 15 audits/mo + 1 daily monitored domain , no card required): # 1. Provision a free API key curl -s -X POST https://geopulse.creasework.com/v1/keys/free # 2. Run a deterministic 7-pillar AI-search / GEO audit (returns JSON + generated_llms_txt) curl -s -X POST https://geopulse.creasework.com/v1/audit \ -H "X-API-Key: gp_live_YOUR_KEY" \ -H "Content-Type: application/json" \ -d '{"url":"https://your-site.com","save_report":true}' If you use an MCP-compatible assistant, GeoPulse also exposes a remote OAuth 2.1 MCP server at: https://geopulse.creasework.com/mcp All checks run deterministically with zero third-party LLM calls on OVHcloud Canada infrastructure. Pricing Summary Founding offer: FOUNDING20 (-20% for 3 months) is auto-applied at checkout. Plan Founding Price (3 mo) Regular Highlights Free €0 €0 15 audits/mo + 1 daily domain (no card) Solo €7.20/mo (€72/yr Year 1) €9/mo 2 daily domains + 150 audits/mo + webhooks Starter €23.20/mo €29/mo 5 hourly domains + 500 audits/mo Pro €63.20/mo €79/mo Compare API + higher audit/domain limits Agency €159.20/mo €199/mo White-label PDF reports for client sites Compare plans or run your own audit: https://geopulse.creasework.com/pricing?ref=devto Built by Creasework ( hello@creasework.com ). Have a domain or category you want included in the next benchmark refresh? Drop it in the comments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/creasework/we-audited-80-tech-sites-for-ai-search-readiness-openai-59100-and-anthropic-66100-lack-hfe

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
