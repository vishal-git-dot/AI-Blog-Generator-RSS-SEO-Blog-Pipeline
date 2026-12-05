---
title: "List this week's new SEC Form D filings by state in Python"
slug: "list-this-weeks-new-sec-form-d-filings-by-state-in-python"
author: "DataForge"
source: "devto_python"
published: "Sat, 05 Dec 2026 19:54:05 +0000"
description: "When a private company or fund raises money under an exemption such as Rule 506(b), it files a Form D with the SEC within 15 days of the first sale. The fili..."
keywords: "form, inc, rule, edgar, not, sec, per, fund"
generated: "2026-12-05T20:10:47.900418"
---

# List this week's new SEC Form D filings by state in Python

## Overview

When a private company or fund raises money under an exemption such as Rule 506(b), it files a Form D with the SEC within 15 days of the first sale. The filings are public on EDGAR. For sales, recruiting or service-provider teams, a new Form D is a signal that a company has just started raising capital. The EDGAR full-text search index is open, but you have to query it, filter by form type and state, and drop amendments yourself. Disclosure: I built the Actor used below. It reads the official EDGAR search index and returns one row per filing. It is a research helper, not investment advice. A Form D only says an offering was notified, not that it succeeded. Run it from apify_client import ApifyClient client = ApifyClient ( "<YOUR_APIFY_TOKEN>" ) run = client . actor ( "dataforge_api/sec-edgar-form-d-fundings-ppe" ) . call ( run_input = { "forms" : [ "D" ] , "businessStates" : [ "TX" ] , "onlyNewFilings" : True , # skip D/A amendments "lastDays" : 7 , "maxResults" : 6 , } ) for r in client . dataset ( run [ "defaultDatasetId" ] ) . iterate_items ( ) : print ( r [ "filing_date" ] , r [ "company_name" ] , "|" , r [ "business_location" ] , "| inc." , r [ "incorporation_state" ] , "|" , r [ "exemptions" ] ) Real output from this run: 2026-12-04 Plexera Networks, Inc Frisco, TX inc. TX ['Rule 506(b)'] 2026-12-04 Three Sticks Fund I, LP Houston, TX inc. DE ['Rule 506(b)'] 2026-12-04 High Country Crane & Rigging GP, LLC Cisco, TX inc. DE ['Rule 506(b)'] 2026-12-04 Zephyros London Market Fund, LP Austin, TX inc. DE ['Rule 506(b)', 'Section 3(c)(7)'] 2026-12-04 JCP Investment Partnership IV, LP Houston, TX inc. TX ['Rule 506(b)', 'Section 3(c)(1)'] 2026-12-04 Woodford Partnership 92, LP Dallas, TX inc. TX ['Rule 506(b)'] Each record also has the CIK, accession number, SEC file number, filing_url and company_url so you can open the original filing on EDGAR. A quick read of the sample: most of these are funds and partnerships (LP, GP, "Fund") rather than operating startups. If you want operating companies, filter on keywords or review the entity name. Other filters: companyKeywords , locationKeywords , filedFrom / filedTo , and forms ( D or D/A ). Limits No offering amount, amount sold, industry or related persons. Those fields are only in each filing's primary XML document, which the SEC serves only to clients that identify themselves with a contact in the User-Agent. The Actor does not return them, so open filing_url for the amounts. Many Form D filers are investment funds, not startups. Treat the list as leads to review, not a list of startups. The EDGAR search returns at most 10,000 results per query. It does not say whether the raise closed. Pricing Pay per record: $0.005 per saved filing (about $5 per 1,000). If a search matches nothing, you are not charged. Actor page: https://apify.com/dataforge_api/sec-edgar-form-d-fundings-ppe

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/dataforge_api/list-this-weeks-new-sec-form-d-filings-by-state-in-python-1mmn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
