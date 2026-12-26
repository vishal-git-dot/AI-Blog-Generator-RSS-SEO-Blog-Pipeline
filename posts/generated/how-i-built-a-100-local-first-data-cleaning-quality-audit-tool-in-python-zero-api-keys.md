---
title: "How I Built a 100% Local-First Data Cleaning & Quality Audit Tool in Python (Zero API Keys)"
slug: "how-i-built-a-100-local-first-data-cleaning-quality-audit-tool-in-python-zero-api-keys"
author: "Cristóbal Jesús Pulido Venegas"
source: "devto_python"
published: "Sat, 26 Dec 2026 21:26:46 +0000"
description: "In data analytics, risk control, and management reporting, we rarely get clean, well-behaved tables. Most real-world work starts with messy Excel workbooks a..."
keywords: "wolfkatharsis, data, cleaning, python, rows, built, audit, you"
generated: "2026-12-26T21:35:20.225454"
---

# How I Built a 100% Local-First Data Cleaning & Quality Audit Tool in Python (Zero API Keys)

## Overview

In data analytics, risk control, and management reporting, we rarely get clean, well-behaved tables. Most real-world work starts with messy Excel workbooks and CSV exports full of broken encodings, mixed currencies, shifted headers, and hidden summary rows. And when you handle sensitive business or customer records, uploading those spreadsheets to cloud tools or external LLM APIs is often a non-starter. That is why I built and open-sourced WolfKatharsis — a 100% local-first, free, and open-source data cleaning and quality auditing platform built with Python (FastAPI, Pandas) and React/TypeScript. • No accounts • No API keys • No telemetry or third-party cloud uploads Why Another Data Cleaning Tool? Most scripts break the moment a column header changes from order_date to Fec_Emision, or silently overwrite corrupted values with NaN, destroying the audit trail needed to investigate why a record failed. WolfKatharsis solves this through three core design principles: Offline Multilingual Schema Inference (local_schema_mapper) Instead of rigid column-name matching, WolfKatharsis combines lexical/semantic evidence with statistical profiling of actual cell values to map English, Spanish, and Portuguese headers to canonical business fields—completely offline. It also scans past title/banner rows in Excel sheets and automatically filters out TOTAL / SUBTOTAL rows containing =SUM() or =SUMA() formulas. Evidence-Based Causal Cleaning Plans Before mutating a single cell, the engine profiles the dataset and proposes an ordered, causal plan (Encoding → Whitespace → Case → Types → Missingness → Business Rules → Deduplication) backed by real sample evidence: Encoding repair (ftfy): Fixes mojibake (PerÃº → Perú) before whitespace normalization. Non-destructive quarantine (_raw_invalid): Converts valid dates to ISO 8601 (YYYY-MM-DD) and multi-locale currencies (CLP 150.000, 12.450,80 USD, 4.200.000 COP) to floats while preserving invalid raw strings in dedicated audit columns. Telecom-grade contact checks (phonenumbers): Validates international phone numbers and verifies whether the number's region matches the row's declared country. Fuzzy entity resolution (RapidFuzz): Flags likely same-country duplicate organizations (normalizing corporate suffixes like SpA, Ltda., S.A. while blocking distinct branch numbers) without silently merging rows. Cross-column & multivariate audits: Detects inverted date chronology (order_date < created_at), country/currency mismatches, paid non-positive orders, and implicit unit price anomalies (unit_price_outlier). 1:1 Reproducible Python Export Every cleaning plan executed in the web interface can be exported as a standalone .py script with exact parity—so analysts can explore visually and engineers can plug the exact same logic into automated pipelines. Quick Start Clone the repository and launch it locally: bash git clone https://github.com/cristopv-dev/WolfKatharsis.git cd WolfKatharsis • Windows (One-Click): Double-click Iniciar_WolfKatharsis.bat — it automatically sets up .venv, builds the React frontend, and opens the app in your browser. • Linux / macOS:bash uv sync --extra web npm --prefix frontend ci npm --prefix frontend run build uv run python launch_dqt.py Try It Out & Feedback WolfKatharsis v1.0.0 is live under the MIT License: 👉 https://github.com/cristopv-dev/WolfKatharsis If you work with messy tabular data, ETL pipelines, or data governance, give it a spin and let me know what edge cases or rules you would like to see in v1.1!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/cristopvdev/how-i-built-a-100-local-first-data-cleaning-quality-audit-tool-in-python-zero-api-keys-368b

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
