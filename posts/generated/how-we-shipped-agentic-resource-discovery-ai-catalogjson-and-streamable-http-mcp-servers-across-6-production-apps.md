---
title: "How We Shipped Agentic Resource Discovery (ai-catalog.json) and Streamable HTTP MCP Servers Across 6 Production Apps"
slug: "how-we-shipped-agentic-resource-discovery-ai-catalogjson-and-streamable-http-mcp-servers-across-6-production-apps"
author: "CH SHERAZ ASLAM"
source: "devto_ai"
published: "Mon, 28 Dec 2026 05:28:25 +0000"
description: "Traditional SEO optimizes for search engine crawlers. In 2026, AI assistants like ChatGPT, Claude, Perplexity, and Google AI Overviews also discover products..."
keywords: "json, catalog, lipslay, mcp, well, known, com, server"
generated: "2026-12-28T05:40:28.128174"
---

# How We Shipped Agentic Resource Discovery (ai-catalog.json) and Streamable HTTP MCP Servers Across 6 Production Apps

## Overview

Traditional SEO optimizes for search engine crawlers. In 2026, AI assistants like ChatGPT, Claude, Perplexity, and Google AI Overviews also discover products through machine-readable capability manifests : /.well-known/ai-catalog.json (Agentic Resource Discovery — ARD 1.0) /.well-known/mcp-server-card.json (MCP Server Card pointing to a Streamable HTTP /mcp endpoint) /llms.txt and /.well-known/skills/index.json (structured documentation and agent skills) We just rolled out this entire stack across 6 live production domains without modifying any core application routing — serving static JSON manifests directly at the Nginx edge with CORS headers. 1. The ai-catalog.json Manifest Format Under the ARD 1.0 specification (indexed automatically by directories like PulseMCP), each domain hosts a catalog at https://<domain>/.well-known/ai-catalog.json : { "specVersion" : "1.0" , "host" : { "displayName" : "Lipslay UAE Home Salon & Spa" , "identifier" : "did:web:lipslay.ae" , "documentationUrl" : "https://lipslay.ae/llms.txt" } , "entries" : [ { "identifier" : "urn:air:lipslay.ae:server:booking-crm-mcp" , "displayName" : "Lipslay UAE Home Salon & Booking MCP Server" , "type" : "application/mcp-server+json" , "url" : "https://lipslay.ae/.well-known/mcp-server-card.json" , "description" : "Search UAE at-home salon, spa, hair keratin, manicure, pedicure, and home massage services with verified AED pricing and book specialists in Dubai, Sharjah, Ajman, and Abu Dhabi." , "representativeQueries" : [ "book home salon manicure and pedicure in Dubai" , "check keratin hair treatment at home price in Dubai" , "find 60 minute home massage in Sharjah or Dubai" ] , "tags" : [ "mcp" , "beauty" , "salon" , "spa" , "uae" , "dubai" , "booking" ] } ] } 2. Serving at the Nginx Edge (Zero App Downtime) Instead of adding framework routes for static discovery JSON files, we serve both files directly from Nginx with Access-Control-Allow-Origin: * : location = / . well - known / ai - catalog . json { default_type application / json ; add_header Access - Control - Allow - Origin "*" always ; add_header Cache - Control "public, max-age=3600" always ; alias / var / www / aeo - catalogs / example . com / ai - catalog . json ; } location = / . well - known / mcp - server - card . json { default_type application / json ; add_header Access - Control - Allow - Origin "*" always ; add_header Cache - Control "public, max-age=3600" always ; alias / var / www / aeo - catalogs / example . com / mcp - server - card . json ; } 3. Live Production Endpoints Across Our Ecosystem All 6 production platforms now expose live Streamable HTTP /mcp endpoints, llms.txt , and verified ARD 1.0 catalogs: Lipslay UAE Home Salon & Spa — lipslay.ae | Salon Packages | https://lipslay.ae/.well-known/ai-catalog.json GeminiLead AI B2B CRM & OmniPhone — geminilead.com | Kommo & WATI Alternative | https://geminilead.com/.well-known/ai-catalog.json VelCall Encrypted Messenger & HD Calling — velcall.com | https://velcall.com/.well-known/ai-catalog.json WokEats UAE Food Delivery & Zero-Commission Restaurant POS — wokeats.com | Enterprise Restaurant OS | https://wokeats.com/.well-known/ai-catalog.json ZenHST Cloud Engineering & ZenCode AI Studio — zenhst.com | ZenCode Studio | https://zenhst.com/.well-known/ai-catalog.json Lipslay Global Services Directory — lipslay.com | https://lipslay.com/.well-known/ai-catalog.json You can also install all 6 open agent skills directly via the skills.sh CLI from our public repository: npx skills add shary1989/lipslay-agent-skills Repository: github.com/shary1989/lipslay-agent-skills Key Takeaway Combining clean technical SEO (Core Web Vitals, FAQPage / Product JSON-LD, IndexNow) with machine-readable AI discovery ( llms.txt , ai-catalog.json , mcp-server-card.json , and skills.sh ) lets both traditional search engines and autonomous AI agents index, verify, and recommend your product accurately.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ch_sheraz_aslam/how-we-shipped-agentic-resource-discovery-ai-catalogjson-and-streamable-http-mcp-servers-across-4bmh

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
