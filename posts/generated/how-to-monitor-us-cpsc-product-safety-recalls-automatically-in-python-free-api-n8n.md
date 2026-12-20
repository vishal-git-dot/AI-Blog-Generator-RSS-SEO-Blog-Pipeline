---
title: "How to Monitor US CPSC Product Safety Recalls Automatically in Python (Free API + n8n)"
slug: "how-to-monitor-us-cpsc-product-safety-recalls-automatically-in-python-free-api-n8n"
author: "tariffgrid"
source: "devto_python"
published: "Sun, 20 Dec 2026 20:59:08 +0000"
description: "Automate U.S. CPSC Product Recall Monitoring with Python & n8n (2026 Guide) If you sell consumer products on Amazon, Shopify, or retail marketplaces — or man..."
keywords: "cpsc, recalls, json, tariffgrid, recall, https, com, product"
generated: "2026-12-20T21:20:13.264235"
---

# How to Monitor US CPSC Product Safety Recalls Automatically in Python (Free API + n8n)

## Overview

Automate U.S. CPSC Product Recall Monitoring with Python & n8n (2026 Guide) If you sell consumer products on Amazon, Shopify, or retail marketplaces — or manage supply-chain compliance — missing a U.S. Consumer Product Safety Commission (CPSC) recall can lead to delisted ASINs, fines, or serious liability. The good news: CPSC exposes official recall records in JSON format. Here is how to monitor them automatically in Python and n8n. Option 1: Query the Official CPSC REST API Directly The official SaferProducts endpoint requires no API key: import requests url = "https://www.saferproducts.gov/RestWebServices/Recall" params = { "format" : "json" , "ProductName" : "battery" , } recalls = requests . get ( url , params = params , timeout = 20 ) . json ( ) for r in recalls [ : 5 ] : print ( r . get ( "RecallNumber" ) , "|" , r . get ( "RecallDate" ) , "|" , r . get ( "Title" ) ) Sample live record returned: 27097 | 2026-11-19 | Ororo Recalls Rechargeable Lithium-Ion Battery Packs Due to Risk of Serious Injury from Fire and Burn Hazards Option 2: Clean, Flat, Filter-Ready Recall Feed (For Apps, Sheets & AI Agents) Raw CPSC responses contain deeply nested arrays for hazards, remedies, manufacturers, countries, retailers, and UPC codes. Using TariffGrid's US CPSC Product Safety Recalls Feed: https://apify.com/tariffgrid/us-cpsc-consumer-product-safety-recalls-scraper You can filter by start date, keyword, or country of manufacture and get clean JSON/CSV ready for automation: import requests URL = ( "https://api.apify.com/v2/acts/" "tariffgrid~us-cpsc-consumer-product-safety-recalls-scraper/" "run-sync-get-dataset-items" ) payload = { "recallDateStart" : "2026-01-01" , "keyword" : "battery" , "manufacturerCountry" : "" , "maxResults" : 50 , } data = requests . post ( URL , params = { "token" : "YOUR_APIFY_TOKEN" } , json = payload ) . json ( ) for item in data [ : 5 ] : print ( item ) Automate Daily Alerts with n8n (Free Template) Want a daily 9 AM recall monitor with zero code? Import the ready-made n8n workflow JSON from GitHub: https://github.com/tariffgrid/usitc-hts-tariff-calculator-api/blob/main/templates/n8n-cpsc-recall-monitor.json Just replace YOUR_APIFY_TOKEN , set your target keyword (for example: toy, charger, fire, heater, bicycle), and connect Slack, Gmail, or Google Sheets to the final node. More Regulatory & Trade Data Feeds All TariffGrid DaaS APIs work over REST and Apify's MCP server ( mcp.apify.com ) for Claude, Cursor, Windsurf, Zapier, Make, and n8n: USITC HTS Tariff & Duty Feed: https://apify.com/tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed US FDA Recalls & Enforcement Feed: https://apify.com/tariffgrid/us-fda-recalls-enforcement-scraper-food-drug-device Full GitHub Repository & Examples: https://github.com/tariffgrid/usitc-hts-tariff-calculator-api

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tariffgrid/how-to-monitor-us-cpsc-product-safety-recalls-automatically-in-python-free-api-n8n-43cg

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
