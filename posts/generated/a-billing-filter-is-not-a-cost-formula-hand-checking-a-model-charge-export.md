---
title: "A Billing Filter Is Not a Cost Formula: Hand-Checking a Model Charge Export"
slug: "a-billing-filter-is-not-a-cost-formula-hand-checking-a-model-charge-export"
author: "Thomas Taylor"
source: "devto_ai"
published: "Tue, 22 Dec 2026 22:38:39 +0000"
description: "AI usage-cost transparency often starts with a filtered billing view. The trap is treating that view as a cost formula. In MonkeyAI, the billing details page..."
keywords: "model, row, not, charge, rule, filter, entry, type"
generated: "2026-12-22T22:52:52.271122"
---

# A Billing Filter Is Not a Cost Formula: Hand-Checking a Model Charge Export

## Overview

AI usage-cost transparency often starts with a filtered billing view. The trap is treating that view as a cost formula. In MonkeyAI, the billing details page defines category filters for model, tool, environment and other, and separate entry-type filters for charge, grant, reset, refund and adjustment; the filter lists do not specify how amounts are calculated ( billing details page source ). That makes the filters useful for selecting rows, but not sufficient for computing spend. The takeaway: separate row selection from arithmetic, and verify both against an unfiltered ledger. Who faces this: a developer or team admin exporting "model charges" for a cost review. Prerequisites: row-level ledger data with row ID, category, entry type and signed amount; a written accounting rule for signs and adjustments; and access to the filtered view. Constraint: the cited source is UI code defining filter labels, not a backend enforcement or amount-calculation specification. Worked example: a charge-only model view All records and the arithmetic rule below are hypothetical. They are not observed MonkeyAI data. The filter rule is our reading of the labels: include a row only when category = model and entry type = charge. The total rule is also hypothetical: sum the signed amounts of included rows. Row ID Category Entry type Amount R1 model charge +120 R2 model adjustment -20 R3 tool charge +15 R4 model refund -30 Apply category=model and entry type=charge: R1: model + charge -> included. R2: model + adjustment -> excluded by entry type. R3: tool + charge -> excluded by category. R4: model + refund -> excluded by entry type. Expected selected set: {R1}. Under the hypothetical sum rule, expected total: +120. Reasoning: the filter selects rows; it does not say that an adjustment or refund belongs in a "charge" view. Counterexample: change only R2's entry type from adjustment to charge; keep category, amount and all other rows fixed. Then R2 matches both filters. Expected selected set: {R1, R2}; expected total under the same hypothetical rule: +120 + (-20) = +100. This is a hand-checkable consequence of the stated rule, not a claim about what MonkeyAI would display. What to verify before trusting a total Export or inspect the unfiltered rows and keep row IDs. A filtered total without row IDs cannot be reconciled. Recompute the selected set by hand from the filter labels. Check whether adjustment, refund, reset or grant rows are excluded by entry type, not by amount. Write down the accounting rule separately from the filter: are refunds negative? Are adjustments added? Are grants excluded from spend? The source does not settle these questions. Compare the filtered row set with the unfiltered ledger. If the counts or row IDs differ, investigate before using the total. Treat UI filter labels as evidence of what the interface exposes, not proof of backend access control or billing behavior. Common failure modes: calling a category=model view "model spend" while ignoring adjustment or refund rows; assuming type=charge captures every cost-changing entry; summing amounts without a documented sign rule; and using a filtered total without reconciling row IDs. The approach does not apply when you only need to select rows, when you already have a documented accounting rule, or when no row-level export is available. In those cases, report the selected row set or say the total is unknown. What the evidence leaves unknown: whether the backend applies the same filter semantics, whether amounts are stored signed, and how adjustments or refunds should affect a spend report. An unfiltered ledger export plus a documented accounting rule, or an API response that returns matching rows and its total calculation, would settle those points. Until then, the defensible output is the row set under a stated filter, not a spend figure. AI assistance disclosure: This draft was prepared with AI assistance. No billing query or production test was run for this article; the table and totals are hypothetical. A human must verify the cited source, the arithmetic, and current DEV policy before publishing. The team preparing material on this project commissioned this article. This article was created with AI assistance.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/andrewcooper696/a-billing-filter-is-not-a-cost-formula-hand-checking-a-model-charge-export-40fk

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
