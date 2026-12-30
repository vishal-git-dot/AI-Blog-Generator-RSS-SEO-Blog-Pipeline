---
title: "New year, new invoice numbers: how do I restart without duplicates?"
slug: "new-year-new-invoice-numbers-how-do-i-restart-without-duplicates"
author: "PIT Toolkit"
source: "devto_python"
published: "Wed, 30 Dec 2026 05:40:07 +0000"
description: "Short answer: you can start a new series on 1 January if the year is part of the number, for example 2027-0001 . The number then stays unique even though the..."
keywords: "year, used, series, gaps, you, double, invoice, numbers"
generated: "2026-12-30T05:45:00.650667"
---

# New year, new invoice numbers: how do I restart without duplicates?

## Overview

Short answer: you can start a new series on 1 January if the year is part of the number, for example 2027-0001 . The number then stays unique even though the counter goes back to 1. In the EU, the VAT Directive (article 226) asks for "a sequential number, based on one or more series, which uniquely identifies the invoice". A series per year fits that wording. National rules can add to it, so check with your accountant or tax office before you change your format. Three rules that prevent trouble Put the year in front, and keep the counter the same width ( 0001 , not 1 ), so a plain sort puts them in order. Never reuse or renumber a sent invoice. Correct it with a credit note that has its own number. Before you close the year, look for doubles, gaps and typos. A short check in Python Paste your numbers into the list. The ones below are made up, with three mistakes on purpose. import re from collections import defaultdict numbers = [ "2026-0041" , "2026-0042" , "2026-0044" , "2026-0044" , "2027-0001" , "2027-003" ] series = defaultdict ( list ) for n in numbers : m = re . fullmatch ( r "(\d{4})-(\d{4})" , n ) if not m : print ( "wrong format:" , n ) continue series [ m [ 1 ] ] . append ( int ( m [ 2 ] ) ) for year , used in sorted ( series . items ( ) ) : double = sorted ( { x for x in used if used . count ( x ) > 1 } ) gaps = sorted ( set ( range ( min ( used ) , max ( used ) + 1 ) ) - set ( used ) ) print ( year , "double:" , double , "gaps:" , gaps , "next:" , f "{year}-{max(used) + 1:04d}" ) I ran it, and this is the output: wrong format: 2027-003 2026 double: [44] gaps: [43] next: 2026-0045 2027 double: [] gaps: [] next: 2027-0002 So in this sample 0044 was used twice, 0043 is missing, and 2027-003 has the wrong width. A gap is not always an error (a cancelled draft, for instance), but write down why it is there while you still remember. Disclosure: I work on PIT Toolkit. If the next job after numbering is chasing what has not been paid, we have a paid spreadsheet for that with three reminder emails: Invoice Follow-up Sheet . The code above is all you need for the numbering itself.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/pittoolkit/new-year-new-invoice-numbers-how-do-i-restart-without-duplicates-ab

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
