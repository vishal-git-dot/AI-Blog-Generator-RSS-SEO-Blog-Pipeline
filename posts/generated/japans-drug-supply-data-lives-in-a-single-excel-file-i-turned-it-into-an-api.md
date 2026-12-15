---
title: "Japan's Drug Supply Data Lives in a Single Excel File. I Turned It Into an API."
slug: "japans-drug-supply-data-lives-in-a-single-excel-file-i-turned-it-into-an-api"
author: "Shrinebook"
source: "devto_python"
published: "Tue, 15 Dec 2026 09:22:33 +0000"
description: "Every day, more than 60,000 pharmacies, wholesalers, and hospital systems in Japan check the same spreadsheet by eye: the Ministry of Health, Labour and Welf..."
keywords: "status, supply, api, japan, rapidapi, get, shipment, drug"
generated: "2026-12-15T09:52:33.829296"
---

# Japan's Drug Supply Data Lives in a Single Excel File. I Turned It Into an API.

## Overview

Every day, more than 60,000 pharmacies, wholesalers, and hospital systems in Japan check the same spreadsheet by eye: the Ministry of Health, Labour and Welfare (MHLW) publishes the supply status of prescription drugs — limited shipment, suspended supply — only as a single Excel file. If a drug your patient needs goes into limited shipment, you find out by opening that spreadsheet and scanning 16,000+ rows. There is no official API. There is no change notification. The file just overwrites itself. So I built one. What the API does Japan Pharma Supply Status API — on RapidAPI — turns that spreadsheet into clean, queryable JSON, refreshed from the official publication: 16,484 products keyed by YJ code 948 in limited shipment, 1,044 with supply suspended (as of 2026-12-15) Shipping status, shipment volume status, the reported reason, and the expected resolution outlook for every product Four endpoints: GET / v1 / summary — counts by status GET /v1/drugs?status = stopped — search by status , ingredient , manufacturer , keyword GET / v1 / drugs / { yj_code } — one product by YJ code GET /v1/changes?since = 2026 - 12 - 01 — what changed since a date ( Pro ) The last one is the point. The official publication is a snapshot that overwrites itself — it has no history. /v1/changes is a feed: ask "what changed since Monday?" and get exactly the products whose status moved. No re-scanning 16,000 rows. Who it's for Pharmacy system vendors — alert pharmacists when a drug they stock goes into limited shipment Drug wholesalers — watch the products you distribute Pharma supply-chain teams — track the Japanese market without a human opening Excel every morning Market researchers — a time series of supply disruptions, not a single snapshot Try it The free plan covers 500 requests a month — enough to search and check a product. The Pro plan ($29/mo) unlocks the change feed. import requests , os r = requests . get ( "https://japan-pharma-supply-status-api.p.rapidapi.com/v1/drugs" , headers = { "x-rapidapi-host" : "japan-pharma-supply-status-api.p.rapidapi.com" , "x-rapidapi-key" : os . environ [ "RAPIDAPI_KEY" ] , } , params = { "status" : "stopped" , "limit" : 5 } , ) for d in r . json ( ) [ "results" ] : print ( d [ "product_name" ] , "-" , d [ "reason" ] ) Full examples (Python + JavaScript) are shown on the RapidAPI page for each endpoint. Data note The source is MHLW's 医療用医薬品供給状況報告, redistributed under the Government of Japan Standard Terms of Use (v2.0) with attribution. The API is a read-only transformation of that public data — no scraping, no guessing.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/shrinebook/japans-drug-supply-data-lives-in-a-single-excel-file-i-turned-it-into-an-api-175c

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
