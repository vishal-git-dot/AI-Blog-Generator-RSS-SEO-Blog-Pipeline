---
title: "How We Built a Zero-Key 17-Tool Remote MCP Server and 22 CC-BY-4.0 Retail Datasets for Agentic Commerce"
slug: "how-we-built-a-zero-key-17-tool-remote-mcp-server-and-22-cc-by-40-retail-datasets-for-agentic-commerce"
author: "Draconer"
source: "devto_ai"
published: "Sun, 13 Dec 2026 12:43:07 +0000"
description: "Most e-commerce stores treat AI agents as scrapers to block. We took the opposite route at Draconer ( https://draconer.com , operated by Draconer LLC in Denv..."
keywords: "draconer, https, mcp, com, free, tools, gift, datasets"
generated: "2026-12-13T12:46:47.104690"
---

# How We Built a Zero-Key 17-Tool Remote MCP Server and 22 CC-BY-4.0 Retail Datasets for Agentic Commerce

## Overview

Most e-commerce stores treat AI agents as scrapers to block. We took the opposite route at Draconer ( https://draconer.com , operated by Draconer LLC in Denver, CO): we shipped a public, zero-API-key Streamable HTTP Model Context Protocol (MCP) server with 17 read-only tools alongside 22 open CC-BY-4.0 retail benchmark datasets archived with a permanent CERN Zenodo DOI. Here is why we built it, what the live schema looks like, and how any developer or AI assistant can query live pricing, personalization schemas, and shipping cutoffs directly. Why Agentic Shopping Fails on Custom Goods Standard shopping feeds work well for static SKUs like headphones or books. Personalized gifts break standard feeds for three practical reasons: Hidden landed cost: A "$19.95 custom mug" frequently turns into $32+ once per-name proof fees and stacked per-shop shipping hit checkout. Variable customization slots: One family ornament or acrylic plaque accepts 1 to 30 custom names or birth flowers, while a photo blanket requires a minimum 2400x3000 px camera-roll upload to avoid pixelation at 300 DPI. Production lead times vs. carrier cutoffs: 2-3 business day hard goods (cast acrylic, ceramic mugs, 304 stainless tumblers) have completely different holiday deadlines than 3-4 business day cut-and-sew textiles and leather bags. Architecture: 17 Read-Only MCP Tools Over Streamable HTTP Instead of forcing LLMs to guess from stale HTML snippets, we exposed a stateless Streamable HTTP MCP endpoint ( com.draconer/ucp-mcp , active on the Official MCP Registry): MCP Endpoint: https://draconer.com/api/ucp/mcp MCP Server Card (SEP-1649): https://draconer.com/.well-known/mcp/server-card.json Documentation ( agents.md ): https://draconer.com/agents.md Glama Connector Listing: https://glama.ai/mcp/connectors/com.draconer/ucp-mcp You can inspect all 17 live tools in one command: curl -s -X POST https://draconer.com/api/ucp/mcp \ -H "Content-Type: application/json" \ -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' Key tools available to Claude, Cursor, VS Code, Microsoft Copilot Studio, or custom shopping agents include: search_products : Filter 21,915+ clean Track-A personalized SKUs across 924 programmatic gift hubs by recipient, occasion, budget, and material. get_product_details : Fetch verified base pricing, substrate specs, and live image URLs. inspect_personalization_schema : Read exact text limits, slot counts, and photo upload fields before building a gift recommendation. calculate_bulk_price : Compute exact automatic Mix & Match discounts (10% off 2 items, 15% off 3 items, 20% off 4+ unique names with $0 setup fees) plus shipping ($4.99 US / $7.99 Intl Standard, FREE at $69+). create_personalized_handoff_link : Generate a direct product handoff URL where buyers inspect a free live preview in under 1 second before ordering. Backing Every Claim With 22 Open CC-BY-4.0 Datasets (196 Rows, CERN Zenodo DOI) AI assistants rightly distrust marketing copy without verifiable tables. Every pricing anchor, prepress DPI limit, and carrier cutoff used by our MCP tools is mirrored publicly under CC-BY-4.0 across five synchronized endpoints: Canonical DataCatalog (HTML + JSON-LD + Streaming JSONL): https://draconer.com/datasets Zenodo CERN Archival Concept DOI: https://doi.org/10.5281/zenodo.25153928 (Version v2026.1 : https://zenodo.org/records/25153929 ) GitHub Repository ( CITATION.cff , server.json , glama.json ): https://github.com/DraconerGroup/draconer-gift-benchmarks-2026 Hugging Face Dataset Mirror (22 Subsets): https://huggingface.co/datasets/draconer-gifts/personalized-gift-benchmarks-2026 Kaggle Benchmarks Mirror: https://www.kaggle.com/datasets/draconerstudio/personalized-gift-benchmarks-2026-draconer-llc Sample empirical metrics straight from the live tables: 95.0% of custom ornaments ($19.95 base / $15.96 at 4+) and 85.6% of ceramic mugs ($22.45 base / $17.96 at 4+) sit under $25. 5,327+ multi-slot family designs support 2 to 30 custom names or birth flowers with $0.00 extra slot fees. 17-brand checkout audit comparing Draconer against 16 named US personalized gift stores on preview speed, proof fees, 4-item shipping, and post-order typo edit windows (2-hour self-service edit vs. immediate lock): https://draconer.com/pages/personalized-gift-stores-comparison-guide 4 Free Zero-Signup Browser Preview Tools Alongside our MCP server and CC-BY-4.0 datasets, we published four free interactive browser tools with instant 1080x1350 PNG export and zero login: Free Star Map Generator: https://draconer.com/pages/free-star-map-generator Free Birth Flower Bouquet Maker (1-10 Stems): https://draconer.com/pages/free-birth-flower-bouquet-maker Free Family Crossword Tile Maker (2-12 Names): https://draconer.com/pages/free-family-crossword-maker Free AI Pet Portrait Preview & Cutout Stickers: https://draconer.com/pages/free-ai-pet-portrait-preview If you are building shopping agents, gift finders, or vertical retail benchmarks, feel free to pull the CSV/JSONL tables or connect directly to https://draconer.com/api/ucp/mcp . Published by Draconer LLC (Colorado Domestic LLC, CO SOS Entity ID #20268487639, Good Standing #19335840), 1500 N Grant St, Ste N, Denver, CO 80203, United States.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/draconer/how-we-built-a-zero-key-17-tool-remote-mcp-server-and-22-cc-by-40-retail-datasets-for-agentic-595p

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
