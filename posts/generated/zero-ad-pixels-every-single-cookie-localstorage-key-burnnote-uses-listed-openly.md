---
title: "Zero ad pixels: every single cookie & localStorage key BurnNote uses, listed openly"
slug: "zero-ad-pixels-every-single-cookie-localstorage-key-burnnote-uses-listed-openly"
author: "Юра"
source: "devto_webdev"
published: "Tue, 08 Dec 2026 01:27:13 +0000"
description: "Building privacy-first tools means radical transparency. We’ve published a complete, plain-language inventory of every cookie and browser storage key BurnNot..."
keywords: "zero, burnnote, key, your, every, cookie, uses, privacy"
generated: "2026-12-08T01:40:51.915829"
---

# Zero ad pixels: every single cookie & localStorage key BurnNote uses, listed openly

## Overview

Building privacy-first tools means radical transparency. We’ve published a complete, plain-language inventory of every cookie and browser storage key BurnNote touches. No ad networks, no session replay, zero plaintext logs, and atomic SQL DELETE after read. BurnNote uses zero-knowledge AES-256-GCM to securely handle self-destructing notes and up to 50MB of encrypted files. Check out the full breakdown and see how we keep your sensitive data out of our database for good. How Zero-Knowledge Ephemeral Sharing Works Client-Side AES-256-GCM: The 256-bit key is generated inside your browser via Web Crypto API and placed in the URL #fragment (never transmitted to the server). Preview & Bot Shield: Link-preview bots (Slack, Telegram, Discord) cannot accidentally consume the secret before your recipient clicks. Atomic Deletion: Upon first read or file download (up to 50MB), the encrypted record is permanently erased from PostgreSQL. Try it free with no signup required: https://burnnote-vault.vercel.app/privacy?utm_source=devto

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/_e498b2d7ee4ac62198933/zero-ad-pixels-every-single-cookie-localstorage-key-burnnote-uses-listed-openly-1060

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
