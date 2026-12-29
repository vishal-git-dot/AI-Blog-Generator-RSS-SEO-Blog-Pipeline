---
title: "How to Calculate Business Days Between Two Dates (Excel vs. Online)"
slug: "how-to-calculate-business-days-between-two-dates-excel-vs-online"
author: "datebetween"
source: "devto_webdev"
published: "Tue, 29 Dec 2026 14:44:23 +0000"
description: ""How many business days are between these two dates?" sounds trivial until two tools give you answers that differ by one — or by a whole holiday week. Here a..."
keywords: "one, networkdays, days, dates, you, holiday, date, holidays"
generated: "2026-12-29T14:47:34.743591"
---

# How to Calculate Business Days Between Two Dates (Excel vs. Online)

## Overview

"How many business days are between these two dates?" sounds trivial until two tools give you answers that differ by one — or by a whole holiday week. Here are the three ways people actually do it, and where each one bites. 1. Excel: NETWORKDAYS =NETWORKDAYS(start_date, end_date) This counts Monday–Friday days, including both the start and end date if they fall on weekdays. That inclusive counting is the number one source of "off by one" disagreements. To exclude public holidays, pass a holiday list as the third argument: =NETWORKDAYS(A2, B2, holidays!A2:A20) Need a different weekend (for example Friday–Saturday)? Use NETWORKDAYS.INTL with a weekend code: =NETWORKDAYS.INTL(A2, B2, 7) # 7 = Friday + Saturday weekend 2. Google Sheets: same idea Sheets supports the same functions: =NETWORKDAYS(A2, B2, holidays!A2:A20) One difference to watch: Sheets and Excel can disagree on how they parse ambiguous date strings like 03/04/2026 . Enter dates as real date values, not text, or the formula may silently count the wrong range. 3. No spreadsheet handy: do it in the browser If you just need one answer — a delivery estimate, a notice period, a project deadline — opening a spreadsheet is overkill. I built a small free tool for exactly this: Business Days Between Dates calculator Pick the two dates and it shows the business-day count alongside calendar days, weeks, and nights, so you can sanity-check the result. It runs entirely in your browser, no sign-up, and the dates stay in the URL so you can share the exact calculation with someone else. The three traps Inclusive vs. exclusive. NETWORKDAYS includes both endpoints. Most "days between" calculators exclude the start date. Neither is wrong — but mixing them up is how deadlines slip by a day. Holidays are not automatic. Neither Excel nor Sheets knows your country's holidays. No holiday list, no holiday exclusion. Weekends differ by country. Saturday–Sunday is not universal. If your team spans regions, state the weekend definition explicitly. Which should you use? Recurring or auditable calculations (payroll, SLAs, contracts): spreadsheet with an explicit holiday table. One-off checks and sharing a result : the online calculator, with the URL as your receipt. Either way, write down whether your count includes the start date. That one sentence prevents most arguments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/datebetween/how-to-calculate-business-days-between-two-dates-excel-vs-online-448p

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
