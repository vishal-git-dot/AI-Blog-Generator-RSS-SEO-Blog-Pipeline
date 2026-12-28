---
title: "Remove duplicates from a CSV without losing the rows that have no key"
slug: "remove-duplicates-from-a-csv-without-losing-the-rows-that-have-no-key"
author: "mcpkit"
source: "devto_python"
published: "Mon, 28 Dec 2026 15:47:46 +0000"
description: "I built a tool that merges CSV, JSON and Excel files and removes duplicate rows. The first edge case that bit me wasn't fuzzy matching. It was empty keys. Th..."
keywords: "rows, currency, codes, row, active, run, csv, one"
generated: "2026-12-28T15:59:50.585666"
---

# Remove duplicates from a CSV without losing the rows that have no key

## Overview

I built a tool that merges CSV, JSON and Excel files and removes duplicate rows. The first edge case that bit me wasn't fuzzy matching. It was empty keys. The test file The ISO 4217 currency list from the datasets/currency-codes repository: one row per country or territory and currency, 449 rows. The goal is one row per currency that is still in use: Drop the rows with a WithdrawalDate : 169 withdrawn currencies, 280 rows left. Remove duplicates by AlphabeticCode . The same code repeats across countries: EUR appears 37 times, USD 19 times. There are 178 distinct codes. The catch Three active rows have no code at all: Antarctica, Palestine and South Georgia and the South Sandwich Islands. Their currency column says "No universal currency". Here is the obvious pandas version: import pandas as pd URL = "https://raw.githubusercontent.com/datasets/currency-codes/main/data/codes-all.csv" df = pd . read_csv ( URL ) active = df [ df [ "WithdrawalDate" ] . isna ( ) ] print ( len ( active ) ) # 280 print ( len ( active . drop_duplicates ( subset = [ "AlphabeticCode" ] ) ) ) # 179 178 codes plus one. drop_duplicates treats the three empty codes as the same value, keeps the first and drops the other two. No warning, and nothing in the output tells you two territories are gone. On a lead list the same thing happens to every company without an email when you dedupe by email: all of them collapse into one row. The fix is to decide explicitly what a row without a key means: has_key = active [ "AlphabeticCode" ] . notna ( ) result = pd . concat ( [ active [ has_key ] . drop_duplicates ( subset = [ "AlphabeticCode" ] ) , active [ ~ has_key ] , # no key: not a duplicate of anything ] ) print ( len ( result ) ) # 181 What my tool does In Merge CSV Files & Remove Duplicates (Excel, JSON) , a row whose key fields are all empty is never a duplicate of another row. It is kept by default, and "keepRowsWithoutKey": false drops such rows on purpose instead of by accident. The same file as a cloud run today ( public example task ): 449 rows read, 169 filtered out, 99 duplicates removed, 181 rows written. That is 178 currencies plus the three territories without a code. Two more cases from today's runs: Overlapping exports. Two JSON sources with 10 and 20 rows, 5 of them with the same id . Keeping the last copy gives 25 rows. Recurring exports. With "onlyNew": true and a memoryName , a run remembers which keys it already wrote. A dataset of 8 rows that had been exported before: 8 recognized, 0 written, no rows charged. For keys that differ only in form, "dedupNormalization": "smart" treats https://www.site.com/ and site.com/?utm_source=x as one website, emails case-insensitively and phone numbers by their digits. Run it curl -X POST "https://api.apify.com/v2/acts/mcpkit~merge-dedup-datasets/run-sync-get-dataset-items?maxTotalChargeUsd=0.02" \ -H "Authorization: Bearer $APIFY_TOKEN" \ -H "Content-Type: application/json" \ -d '{ "fileUrls": ["https://raw.githubusercontent.com/datasets/currency-codes/main/data/codes-all.csv"], "filters": [{"field": "WithdrawalDate", "op": "empty"}], "dedupFields": ["AlphabeticCode"], "fields": ["Entity", "AlphabeticCode", "Currency"] }' maxTotalChargeUsd caps the run. If the cap is reached, the run stops, keeps the rows it already wrote and reports "chargeLimitReached": true . Add "outputFile": "csv" or "xlsx" to also get a file. Cost $0.00005 per row written on the Apify Free plan, plus $0.00005 per run. This example writes 181 rows, about $0.009. Removed duplicates, filtered rows, rows already seen and dry runs are free. Limits No fuzzy matching of names. "Bean & Co" and "Bean and Co." are different keys. Dedupe on a stable identifier: website, email, place ID. Files by public link only, up to 100 MB each. Share private files on Google Drive, Dropbox or Google Sheets as "Anyone with the link". Excel: the first sheet only, no .xls . Sorting, keep-last and merge hold rows in memory: up to 1,000,000 rows after filtering. How does your dedupe step treat rows with an empty key: one row, all rows, or did you never check?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mcpkit/remove-duplicates-from-a-csv-without-losing-the-rows-that-have-no-key-34i5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
