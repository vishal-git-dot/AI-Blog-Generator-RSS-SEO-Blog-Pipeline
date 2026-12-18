---
title: "Get new government tenders in a spreadsheet every morning (EU, UK, US, Canada, Australia)"
slug: "get-new-government-tenders-in-a-spreadsheet-every-morning-eu-uk-us-canada-australia"
author: "Tender Data"
source: "devto_python"
published: "Fri, 18 Dec 2026 12:04:43 +0000"
description: "If you sell to governments, you probably check a few tender portals every week. TED for the EU, Find a Tender and Contracts Finder for the UK, SAM.gov in the..."
keywords: "you, tenders, every, tender, find, gov, one, run"
generated: "2026-12-18T12:20:05.098228"
---

# Get new government tenders in a spreadsheet every morning (EU, UK, US, Canada, Australia)

## Overview

If you sell to governments, you probably check a few tender portals every week. TED for the EU, Find a Tender and Contracts Finder for the UK, SAM.gov in the US. Each one has its own search, its own export, and its own idea of what a date looks like. I got tired of that and wrote a few small scrapers that pull from the official APIs and put everything into the same columns. They run on Apify, so you can schedule them and get a fresh CSV or Google Sheet every morning without running anything yourself. What you get One row per notice, with the same fields no matter where it came from: { "source" : "UK Find a Tender" , "title" : "Provision of Hosted HR Management Software" , "buyer" : "..." , "country" : "GBR" , "cpv" : [ "48450000" ] , "publishedAt" : "2026-12-15" , "deadline" : "2027-01-15" , "value" : 250000 , "currency" : "GBP" , "url" : "https://www.find-tender.service.gov.uk/Notice/..." } By default it skips notices that are already closed, so the list is only things you can still bid on. The three scrapers EU and UK. TED, Find a Tender and Contracts Finder in one run. You can filter by keyword, country and CPV code prefix (72 for IT services, 90 for cleaning, and so on). https://apify.com/opentenderdata/eu-uk-public-tenders US federal. SAM.gov contract opportunities. One thing I found annoying about SAM.gov search is that it matches words inside attachments and boilerplate clauses, so searching "software" returns a lot of construction notices. There is an option (on by default) that only keeps notices where your keywords are in the title or description. https://apify.com/opentenderdata/sam-gov-opportunities Canada and Australia. Open tenders from CanadaBuys, and contract awards from AusTender. The Australian side is useful in a different way: you can see who won which contract and for how much, with the supplier ABN. https://apify.com/opentenderdata/canada-australia-tenders Setting up a daily alert Open one of the links above and press Try for free. Put in your keywords, for example software, data, analytics , and set "Published in the last N days" to 1. Run it once to check the results look right. Click Schedule and pick a time, say every weekday at 7:00. Add an integration to send the results to Google Sheets, Slack or email. If you'd rather pull the data into your own code, every run has a dataset you can fetch as JSON or CSV with the Apify API or the Python client. Cost You pay per notice saved, a fraction of a cent each. A daily run that finds 20 new tenders costs a few cents. Runs that find nothing cost almost nothing, because there is no browser involved, just API calls. Licensing Everything comes from official open data. TED reuse falls under the EU Commission reuse decision, UK data is under the Open Government Licence, Canadian data under the Open Government Licence Canada, and AusTender under CC BY 3.0 AU. If there is a country portal you'd like added, leave a comment. I'm looking at a few more and would rather build the ones people actually need.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tenderdata/get-new-government-tenders-in-a-spreadsheet-every-morning-eu-uk-us-canada-australia-944

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
