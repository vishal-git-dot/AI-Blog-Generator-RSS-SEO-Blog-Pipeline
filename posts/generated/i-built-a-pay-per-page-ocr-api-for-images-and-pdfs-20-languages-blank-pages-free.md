---
title: "I built a pay-per-page OCR API for images and PDFs (20 languages, blank pages free)"
slug: "i-built-a-pay-per-page-ocr-api-for-images-and-pdfs-20-languages-blank-pages-free"
author: "Droxox"
source: "devto_python"
published: "Tue, 29 Dec 2026 23:10:07 +0000"
description: "Most OCR tools charge you per run or per minute, even when a page is blank or a file fails. I wanted something simpler for batch jobs, so I built Image & PDF..."
keywords: "per, text, page, ocr, pages, you, image, pdf"
generated: "2026-12-29T23:18:10.905675"
---

# I built a pay-per-page OCR API for images and PDFs (20 languages, blank pages free)

## Overview

Most OCR tools charge you per run or per minute, even when a page is blank or a file fails. I wanted something simpler for batch jobs, so I built Image & PDF to Text OCR on Apify. What it does Paste image or PDF links (PNG, JPG, WebP, TIFF, HEIC, GIF, scanned or normal PDFs), or point it at a dataset of URLs. If a PDF already has a text layer, it reads it directly. That is fast and costs $0.50 per 1,000 pages. If the page is a scan or a photo, it runs OCR (Tesseract 5, LSTM) at $2.50 per 1,000 pages. Blank pages and files that fail to download are free. 20 languages, including English, Spanish, Portuguese, French, German, Chinese, Japanese, Korean, Arabic and Hindi. Output per file: full text, per-page text, word count and average confidence, ready as JSON, CSV or Excel. Why pay per page You only pay for pages that actually return text, so you can throw a messy folder of invoices, receipts or scanned contracts at it and not worry about the junk. Quick test Open the Actor, keep the sample image and press Start. On the sample it returns 66 words at 92% confidence in about 5 seconds. It also works from the Apify API, Make, Zapier, n8n and as a tool for AI agents through Apify's MCP server. Feedback is welcome: tell me which file types or languages you need next. Try it here: https://apify.com/droxox/image-pdf-to-text-ocr

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/droxox/i-built-a-pay-per-page-ocr-api-for-images-and-pdfs-20-languages-blank-pages-free-5e4h

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
