---
title: "Structuring and Auditing a Public Contract-Terms Dataset: Schema, Sources and Gaps"
slug: "structuring-and-auditing-a-public-contract-terms-dataset-schema-sources-and-gaps"
author: "OFAgency"
source: "devto_webdev"
published: "Fri, 18 Dec 2026 12:18:21 +0000"
description: "Public comparison datasets look simple. The hard part is deciding what a cell may say, where that statement came from, and what to record when the source say..."
keywords: "public, terms, one, term, cell, source, own, not"
generated: "2026-12-18T12:20:05.099719"
---

# Structuring and Auditing a Public Contract-Terms Dataset: Schema, Sources and Gaps

## Overview

Public comparison datasets look simple. The hard part is deciding what a cell may say, where that statement came from, and what to record when the source says nothing. This post walks through the schema and audit rules behind the public contract-terms dataset published by OFAgency . Start with the unit of record The OFAgency contract terms dataset records what 48 agencies state on their own websites about 14 contract terms, checked on 2026-11-21, with one row per agency. That keeps the grain simple: one entity, one row, one checked date. The JSON and CSV downloads carry all 14 terms, including minimum term, exit fee, platforms managed and reporting cadence, which the table leaves out for width. Give every term its own source field The most important schema decision is not a visible column but the source field attached to every term, holding the exact page that was read. The downloadable files include the source page for every cell. Each value becomes a claim anyone can re-check. If a reader disputes a cell, the audit path is one click long. Record absence explicitly Missing data is where comparison datasets quietly go wrong, whether by leaving a cell blank or filling it from a review. A stricter rule records absence as a value. Here, "Not listed on public website" means the agency's own site did not state the term when checked. The files keep one field order and contain no empty values, so a gap is always deliberate. Across all 672 cells, 42% read "Not listed on public website". A term written nowhere public cannot be checked before signing. The collection rules match. A term counts only when the agency states it on its own domain. Reviews, directories, forum posts and sales calls never count, and sites that could not be read were left out rather than marked silent. Keep related terms apart Basis. Whether a commission is calculated on gross or on net changes what the same percentage costs. Store "commission published" and "basis" separately, so a published rate with no stated basis shows up as exactly that. Termination. Notice period, minimum term and exit fee answer different questions. Collapsing them into one "can I leave?" column hides the differences that matter. Publish the audit process Dated releases. File names carry the year and month, so older releases stay available. Source-based corrections. A row changes only when the agency shows a public page on its own site that changes a cell. Private messages, calls and screenshots do not count. Disclosed conflicts. The publisher appears in its own dataset and says so on the page. A clear license. The data is CC BY 4.0, with a suggested credit line that keeps the checked date attached. Takeaway Good public data design is mostly discipline: a clear row grain, a source for every cell, explicit values for missing information, separate fields for terms that are easy to conflate, and published correction rules.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ofagency/structuring-and-auditing-a-public-contract-terms-dataset-schema-sources-and-gaps-44jb

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
