---
title: "Romania's company registry joined to three years of financials: 2.87M legal entities, 99.8%+ CUI join rate, in English"
slug: "romanias-company-registry-joined-to-three-years-of-financials-287m-legal-entities-998-cui-join-rate-in-english"
author: "TEMANASHI"
source: "devto_python"
published: "Tue, 15 Dec 2026 09:30:21 +0000"
description: "Romania publishes two official company datasets that belong together: the ONRC trade register (who the companies are) and the Ministry of Finance financial s..."
keywords: "companies, romania, financials, not, entities, sample, https, temanashi"
generated: "2026-12-15T09:52:33.829150"
---

# Romania's company registry joined to three years of financials: 2.87M legal entities, 99.8%+ CUI join rate, in English

## Overview

Romania publishes two official company datasets that belong together: the ONRC trade register (who the companies are) and the Ministry of Finance financial statements (how they performed). Both are on data.gov.ro under CC BY 4.0, both are in Romanian, and joining them is the work nobody wants to redo. We did the join on the CUI tax code, translated the categories to English, and validated the whole thing. This is that dataset. What the data says The registry side holds 2,873,868 legal entities (ONRC snapshot 2026-12-03; 1,365,459 personal-form records excluded by design). The financial side holds 2,827,108 company-year rows for 2023–2025 — 943,097 filing companies in 2023, 967,100 in 2024, 916,911 in 2025, with 758,719 filing in all three years. The join rate is 99.84% / 99.83% / 99.85% by year; the 4,585 unmatched filings are kept in a separate table and disclosed, not dropped silently. Median net turnover among filers rose from 197,425 RON (2023) to 224,771 RON (2025). Bucharest holds 650,836 legal entities — 22.6% of the country — but its filing share (29.94% of its entities filed for 2025) trails Ilfov (44.22%) and Cluj (40.8%). By industry, retail trade is the largest filer group (132,210 companies, 14.42% of 2025 filers), then land transport (70,189) and wholesale trade (62,838). The SRL limited-liability form is 97.42% of all entities; 47.0% of the register is deregistered (struck off) and 45.78% in operation — the status field, in English, is what makes that filter usable. How it is built Legal form, registry status, county, locality, and CAEN industry (761 codes) are in English with Romanian originals kept. Coverage spans 42 counties and 15,045 localities; authorized-activity rows total 17,254,298. Financial figures are as filed, in RON, with USD conversions for net turnover, net profit, and capital total at ECB annual-average cross rates, rate stored per row. QA is 40/40 checks passing. A free sample (400 companies + 281 rows, full schema) and an explorer space let you check the format before buying. Honest limits Financial statements cover only the entities that filed them each year — not every registered company. Absence of a financial row is not evidence about trading status. The registry is a snapshot as of 2026-12-03, not a live feed. Legal entities only: sole-trader and other personal forms are excluded, and no representative or other personal data is included. Addresses are truncated to locality and county. Company names remain in Romanian as registered. Financial figures are as filed and as published; not audited or adjusted by us. Try it Product page with county and industry tables, data dictionary, and validation report: https://temanashi.pages.dev/en/data/romania-companies-financials/?utm_source=devto&utm_medium=article&utm_campaign=romania-companies-financials Free sample (full schema): https://temanashi.gumroad.com/l/jsjog?utm_source=devto&utm_medium=article&utm_campaign=romania-companies-financials Kaggle sample: https://www.kaggle.com/datasets/temanashi/romania-companies-financials-free-sample Hugging Face sample: https://huggingface.co/datasets/temanashi/romania-companies-financials-english-sample Explorer: https://huggingface.co/spaces/temanashi/romania-companies-financials-explorer GitHub: https://github.com/temanashi/romania-companies-financials-english-sample Full dataset ($79, one-time; monthly updates $19/month sold separately): https://temanashi.gumroad.com/l/evtrjo?utm_source=devto&utm_medium=article&utm_campaign=romania-companies-financials Sources: ONRC and Ministerul Finanțelor via data.gov.ro (CC BY 4.0). An independent derivative work, not endorsed by the sources. This dataset is not included in our six-country bundle; it is sold standalone. If the delivered files do not match the facts stated on the product page, the refund is full.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/temanashi/romanias-company-registry-joined-to-three-years-of-financials-287m-legal-entities-998-cui-13b1

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
