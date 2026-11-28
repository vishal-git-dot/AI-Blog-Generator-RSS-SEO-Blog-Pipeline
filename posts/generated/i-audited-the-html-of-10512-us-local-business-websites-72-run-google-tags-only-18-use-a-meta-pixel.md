---
title: "I audited the HTML of 10,512 US local business websites — 72% run Google Tags, only 18% use a Meta Pixel"
slug: "i-audited-the-html-of-10512-us-local-business-websites-72-run-google-tags-only-18-use-a-meta-pixel"
author: "TriggerCSV"
source: "devto_python"
published: "Sat, 28 Nov 2026 19:35:58 +0000"
description: "Over the past two weeks, I built a lightweight FastAPI + SQLite scanner to inspect the public homepage source code of 10,512 unique US local businesses acros..."
keywords: "meta, local, booking, google, pixel, have, audited, tags"
generated: "2026-11-28T19:46:57.791271"
---

# I audited the HTML of 10,512 US local business websites — 72% run Google Tags, only 18% use a Meta Pixel

## Overview

Over the past two weeks, I built a lightweight FastAPI + SQLite scanner to inspect the public homepage source code of 10,512 unique US local businesses across high-ticket service niches (HVAC, roofers, medspas, dentists, plumbers, landscapers, plastic surgeons). Instead of guessing who needs digital marketing help, I wanted hard deterministic signals directly from the DOM. Here is what came out across the dataset: 72% have a Google Tag ( gtag.js / GTM) installed Only 18% fire a Meta / Facebook Pixel ( 82% have zero Meta retargeting) 92% have no detectable online booking widget (Calendly, Acuity, ServiceTitan, Housecall Pro, etc.) Even in competitive ad markets—like Las Vegas roofers missing a Meta Pixel or Scottsdale landscapers without Google Tags —dozens of established local companies are paying for traffic or referrals without basic retargeting or booking flows. Why I turned it into a pay-per-CSV micro-tool Most agencies and freelancers running cold outreach for Meta Ads, GHL setups, or web revamps don't want another $99–$295/mo subscription (like BuiltWith or Apollo) just to pull one local niche campaign. So I wrapped the database + live scanner into TriggerCSV : 873 pre-audited city/niche directories with a free 5-domain preview (no login required) One-time CSV exports ($19–$29) with scrubbed domains, phone numbers, and domain-verified company role emails Tech stack: Python, FastAPI, Uvicorn, SQLite (WAL mode) on a single Linux VPS, Stripe Checkout Curious if any agency founders or cold-email folks here filter prospects by missing pixels/booking widgets—are there specific booking/CRM scripts (e.g., Mindbody, Jobber, Zenoti) you'd want added to the detector next?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/slima/i-audited-the-html-of-10512-us-local-business-websites-72-run-google-tags-only-18-use-a-meta-16cg

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
