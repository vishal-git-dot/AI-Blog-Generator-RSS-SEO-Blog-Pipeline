---
title: "I made an MCP that audits trackers and cookie consent before you ship"
slug: "i-made-an-mcp-that-audits-trackers-and-cookie-consent-before-you-ship"
author: "KSH"
source: "devto_webdev"
published: "Sat, 26 Dec 2026 05:10:14 +0000"
description: "Trackers have a way of sneaking into a site long before anyone writes them down in a privacy policy. A tag manager here, an analytics snippet there — and sud..."
keywords: "cookie, audit, what, consent, privacy, your, policy, mcp"
generated: "2026-12-26T05:21:31.293848"
---

# I made an MCP that audits trackers and cookie consent before you ship

## Overview

Trackers have a way of sneaking into a site long before anyone writes them down in a privacy policy. A tag manager here, an analytics snippet there — and suddenly your cookie banner, your policy pages, and what your site actually loads are telling three different stories. So I built privacy-cookie-audit-mcp : an MCP server that audits trackers and cookie consent before you ship, then turns what it finds into a score and a concrete fix plan. What it audits Category What it checks Trackers 18 known tracker types detected on the page Consent tools 9 known cookie-consent tools Cookie flags Cookie attributes and flags Policy links Privacy policy and cookie policy links Every audit produces a score from 0 to 100 plus a remediation plan , so instead of a raw list of findings you get a prioritized sense of what to fix first. The five tools Tool What it does Live audit Audits a live URL Offline HTML audit Audits saved HTML without fetching the site Cookie classification Classifies cookies by purpose URL comparison Compares two URLs to spot what changed Consent checklist Walks through a cookie-consent checklist Install /plugin marketplace add kshnice7-hue/privacy-cookie-audit-mcp /plugin install privacy-cookie-audit@privacy-cookie-audit-marketplace Notes Zero dependencies — nothing extra to install or keep updated. No API key required — it runs as-is. Not a legal compliance certification — this is an engineering audit aid. It helps you find gaps between what your site loads and what your consent flow and policies say, but it does not certify compliance with any law or regulation. Source GitHub: https://github.com/kshnice7-hue/privacy-cookie-audit-mcp If you ship websites with analytics, ads, or third-party embeds, run an audit before your next release and see whether your trackers, consent tool, and policy links actually agree with each other. Feedback and issues are welcome on GitHub.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ksh_96/i-made-an-mcp-that-audits-trackers-and-cookie-consent-before-you-ship-15c5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
