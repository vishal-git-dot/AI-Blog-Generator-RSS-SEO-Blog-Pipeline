---
title: "How to turn a PDF into clean Markdown, tables included"
slug: "how-to-turn-a-pdf-into-clean-markdown-tables-included"
author: "Denys"
source: "devto_python"
published: "Wed, 30 Dec 2026 13:52:23 +0000"
description: "PDF is made for printing. For notes, a wiki, a search index or a docs site you want Markdown: headings as headings, lists as lists and tables as real tables...."
keywords: "tables, markdown, pages, pdf, you, page, document, open"
generated: "2026-12-30T13:55:42.712429"
---

# How to turn a PDF into clean Markdown, tables included

## Overview

PDF is made for printing. For notes, a wiki, a search index or a docs site you want Markdown: headings as headings, lists as lists and tables as real tables. Copy and paste gives you none of that, and a page with two columns comes out as scrambled lines. I publish a tool on Apify called PDF Table Extractor . Besides Excel and CSV, it returns the whole document as Markdown. Apify's free plan includes $5 of usage a month with no credit card, which is about 1,000 pages at the current price. The short way Open the PDF to Markdown example . Upload your PDF or scan, or paste links to several, and leave Markdown turned on. Click Start and open Whole document as Markdown on the Output tab. The result looks like this: ## Quarterly results Sales grew in all three regions. | Region | Q1 | Q2 | | --- | --- | --- | | North | 1,204 | 1,377 | | South | 980 | 1,015 | What it gets right Tables stay tables, with or without drawn lines. The right reading order. Pages with two columns are read column by column, not straight across. Scans work too. Pages without text are read as pictures, in 39 languages, and their tables also become Markdown tables. Only the pages you want. Fill in Only these pages , for example 1-3, 8, 10- . You only pay for the pages that are read. From Python from apify_client import ApifyClient client = ApifyClient ( 'YOUR_APIFY_TOKEN' ) run = client . actor ( 'jdsaprivat/pdf-and-image-tables-to-excel-with-ocr' ) . call ( run_input = { 'files' : [ 'https://raw.githubusercontent.com/camelot-dev/camelot/master/tests/files/foo.pdf' ] } ) pages = client . dataset ( run [ 'defaultDatasetId' ] ) . iterate_items ( ) document = '\n\n' . join ( page . get ( 'markdown' , '' ) for page in pages ) with open ( 'document.md' , 'w' , encoding = 'utf-8' ) as f : f . write ( document ) Each item is one page, with its Markdown, its plain text and its tables as rows and cells. The link in the sample is a public test file, so you can run this as it is. What it costs $0.005 per page until 2027/02/27, then $0.01. A 50-page report costs $0.25 at the current price. Blank pages and files that cannot be read are not charged. Limits worth knowing Headings are recognized by the size and weight of the letters, so check them in documents with an unusual design. Tables with merged cells may come out wrong. Scans in Arabic, Hebrew, Chinese, Japanese and Korean are not supported in this tool. On scans, text recognition makes mistakes. Check the numbers that matter against the original. If it gets one of your documents wrong, open an issue on the tool's page with a sample you are allowed to share. I would rather fix it than have you work around it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/jdsaprivat/how-to-turn-a-pdf-into-clean-markdown-tables-included-181j

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
