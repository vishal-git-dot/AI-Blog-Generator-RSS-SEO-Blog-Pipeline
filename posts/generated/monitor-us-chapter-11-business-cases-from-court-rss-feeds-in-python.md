---
title: "Monitor US Chapter 11 business cases from court RSS feeds in Python"
slug: "monitor-us-chapter-11-business-cases-from-court-rss-feeds-in-python"
author: "DataForge"
source: "devto_python"
published: "Sun, 06 Dec 2026 19:55:52 +0000"
description: "If you extend credit, ship on open terms or sell to distressed companies, you want to know when a customer or supplier shows up in a bankruptcy case. PACER c..."
keywords: "petition, new, returned, cases, per, false, mail, court"
generated: "2026-12-06T20:11:16.738481"
---

# Monitor US Chapter 11 business cases from court RSS feeds in Python

## Overview

If you extend credit, ship on open terms or sell to distressed companies, you want to know when a customer or supplier shows up in a bankruptcy case. PACER charges per page, but each US bankruptcy court also publishes its own public RSS feed of recent docket activity. It is free and needs no account. The catch is that there are dozens of courts, each with its own feed, and the entries are raw docket lines. Disclosure: I built the Actor used below. It reads those public feeds, keeps the Chapter 11 cases with company-like debtor names, and returns one row per case. It is a monitoring helper, not legal advice, and a case appearing in a feed says nothing about the debtor's ability to pay. Run it from apify_client import ApifyClient client = ApifyClient ( "<YOUR_APIFY_TOKEN>" ) run = client . actor ( "dataforge_api/us-chapter11-commercial-filings-ppe" ) . call ( run_input = { "chapters" : [ "11" ] , "onlyBusinessDebtors" : True , # skip individuals, keep LLC / Inc / LP style names "maxResults" : 6 , # most recently active first } ) for r in client . dataset ( run [ "defaultDatasetId" ] ) . iterate_items ( ) : print ( r [ "court" ] , r [ "case_number" ] , r [ "chapter" ] , "|" , r [ "latest_docket_entry" ] , "|" , r [ "last_activity" ] [ : 10 ] , "| new petition:" , r [ "is_new_petition" ] ) Real output from this run (debtor names left out here; the Actor returns them in debtor_name ): GANB 26-66165 11 | 06-Motion to Extend Time | 2026-12-06 | new petition: False COB 26-16423 11 | BNC Returned Mail Notice | 2026-12-06 | new petition: False COB 26-14399 11 | BNC Returned Mail Notice | 2026-12-06 | new petition: False COB 26-12490 11 | BNC Returned Mail Notice | 2026-12-06 | new petition: False COB 25-13720 11 | BNC Returned Mail Notice | 2026-12-06 | new petition: False COB 24-14377 11 | BNC Returned Mail Notice | 2026-12-06 | new petition: False This sample shows the main limitation, so I am showing it as it is. The feeds list the latest docket activity, and on the day I ran it that was mostly clerical entries (returned mail notices) on cases that were filed months ago. Setting onlyNewPetitions to True keeps only cases whose latest entry is the voluntary petition itself, and when I ran that on a weekend it returned nothing, because the feeds only hold the last day or two. Other fields per record: debtor_name , court , division_office , judge_initials , trustee (when listed), docket_url , and looks_like_business . Filters: courts (for example nysb , deb , txsb ), debtorKeywords (for example logistics, foods) and chapters . Where this is useful Credit and collections teams who check their customer or supplier names against new business cases. Restructuring and legal-services prospecting, using onlyNewPetitions on weekday runs. Journalists and analysts counting business cases by court and day. Limits Feeds hold only the last day or two of docket entries, so run it daily if you want to catch petitions. No assets, liabilities, creditor lists or lease data. Those are in the petition PDFs, which are paid on PACER. The business filter is a name heuristic (LLC, Inc, LP and similar), so it can miss some businesses and include some individuals. An entry in a feed is a docket event, not a ruling. Pricing Pay per record: $0.0055 per saved case (about $5.50 per 1,000). If a search matches nothing, you are not charged. Actor page: https://apify.com/dataforge_api/us-chapter11-commercial-filings-ppe

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/dataforge_api/monitor-us-chapter-11-business-cases-from-court-rss-feeds-in-python-4e8f

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
