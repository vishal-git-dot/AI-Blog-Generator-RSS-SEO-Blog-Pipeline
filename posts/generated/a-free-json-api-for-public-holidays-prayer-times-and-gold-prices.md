---
title: "A free JSON API for public holidays, prayer times and gold prices"
slug: "a-free-json-api-for-public-holidays-prayer-times-and-gold-prices"
author: "TodayTally.com"
source: "devto_webdev"
published: "Thu, 10 Dec 2026 13:54:27 +0000"
description: "I needed public holidays, prayer times and gold prices for a few side projects and kept hitting APIs that were paid, rate-limited to nothing, or only covered..."
keywords: "api, gold, get, holidays, todaytally, rates, free, public"
generated: "2026-12-10T13:57:11.580576"
---

# A free JSON API for public holidays, prayer times and gold prices

## Overview

I needed public holidays, prayer times and gold prices for a few side projects and kept hitting APIs that were paid, rate-limited to nothing, or only covered one country. So we put the data behind TodayTally.com into a small JSON API with a free plan. What it covers Endpoint Returns GET /v1/holidays/{country}/{year} Public holidays for a country and year GET /v1/prayer/{city}?date=YYYY-MM-DD Fajr, Dhuhr, Asr, Maghrib and Isha for a city GET /v1/cities/{city} Local time and UTC offset GET /v1/rates/gold/{country} Gold price per gram (18K, 22K, 24K) in the local currency GET /v1/rates/fx?base=USD Currency rates against any base GET /v1/rates/fuel/{bd,in,pk,us} Fuel prices Base URL: https://api.todaytally.com Quick start Get a free key on the API page (1,000 requests a day), then send it in the x-api-key header: curl -H "x-api-key: YOUR_KEY" https://api.todaytally.com/v1/holidays/us/2027 const res = await fetch ( "https://api.todaytally.com/v1/rates/gold/us" , { headers : { "x-api-key" : process . env . TODAYTALLY_KEY } , } ) ; const gold = await res . json ( ) ; console . log ( gold . perGram [ "22" ] , gold . currency ) ; Gold responses include updatedAt , a stale flag and the sources used, so you can show where the number came from. Not a developer? The same data is on the site as plain pages: public holidays , prayer times , world clock and time zones , and embeddable website widgets . The only ask on the free plan: show a link to TodayTally where you use the data. Feedback on missing countries or endpoints is welcome in the comments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/todaytally/a-free-json-api-for-public-holidays-prayer-times-and-gold-prices-32n2

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
