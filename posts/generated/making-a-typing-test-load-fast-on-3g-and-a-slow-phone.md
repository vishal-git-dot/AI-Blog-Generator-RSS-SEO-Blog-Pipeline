---
title: "Making a typing test load fast on 3G and a slow phone"
slug: "making-a-typing-test-load-fast-on-3g-and-a-slow-phone"
author: "Balkrishna Wadekar"
source: "devto_webdev"
published: "Thu, 24 Dec 2026 22:24:14 +0000"
description: "I build YesTyping , a free typing test made with Next.js. A typing site has one job: show the words and react to every key at once. So I tested it with a sim..."
keywords: "typing, slow, pages, test, load, connection, across, what"
generated: "2026-12-24T22:38:31.208984"
---

# Making a typing test load fast on 3G and a slow phone

## Overview

I build YesTyping , a free typing test made with Next.js. A typing site has one job: show the words and react to every key at once. So I tested it with a simulated 3G connection and a 4x slower CPU, across 49 pages. What changed Fonts. I self-host them, preload three files and use font-display: optional , so text never waits for a font and never jumps. CSS. It is inlined, which removes a round trip before the first paint. Prefetching. Link prefetching is off by default. On a slow connection, downloading pages nobody asked for competes with the page they did ask for. Typing. Each word is memoized, so a keystroke re-renders only what changed. Effects. I removed backdrop-filter and let the browser skip off-screen sections with content-visibility . Results These are lab tests, not real-user data. Median across pages Before After First contentful paint 1636 ms 892 ms Page load 2563 ms 2251 ms Transfer size 359 KB 262 KB Requests 37 19 The lesson for me: the biggest wins came from sending less, not from clever code. Try it on your slowest device and tell me where it still feels slow.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/balkrishna_wadekar_e3bedb/making-a-typing-test-load-fast-on-3g-and-a-slow-phone-39g1

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
