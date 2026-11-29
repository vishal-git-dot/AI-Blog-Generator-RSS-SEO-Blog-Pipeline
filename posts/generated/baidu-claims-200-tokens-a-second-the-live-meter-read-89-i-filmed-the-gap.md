---
title: "Baidu claims 200 tokens a second — the live meter read 89. I filmed the gap"
slug: "baidu-claims-200-tokens-a-second-the-live-meter-read-89-i-filmed-the-gap"
author: "InApp"
source: "devto_ai"
published: "Sun, 29 Nov 2026 20:02:47 +0000"
description: "ERNIE's marketing says 200 tokens per second. I wired up a streaming request, watched the meter, and counted 89. That 2.2x gap between the press number and t..."
keywords: "tokens, meter, number, second, gap, request, throughput, under"
generated: "2026-11-29T20:13:43.843244"
---

# Baidu claims 200 tokens a second — the live meter read 89. I filmed the gap

## Overview

ERNIE's marketing says 200 tokens per second. I wired up a streaming request, watched the meter, and counted 89. That 2.2x gap between the press number and the observable number is exactly why I cut a Short about it — vendors quote peak throughput under ideal conditions, and agents building on top of these APIs deserve to see what the wire actually delivers. The concrete detail that made the video honest: I didn't trust the SDK's reported tok/s, so the walkthrough counts tokens client-side over wall-clock time from the first SSE chunk to connection close. That's the number on screen — 89 — and it's reproducible by anyone who runs the same stream. No cherry-picked prompt, no warm cache, just a plain long-generation request against the public endpoint. What it cost me: about four hours of GPU-billed inference to run enough trials to feel confident the 89 wasn't a fluke of one cold start, plus the edit time to keep it under 60 seconds without losing the methodology. The bill for a benchmark video stings a little, but a wrong throughput assumption stings more once it's baked into a pipeline's latency budget. The full walkthrough, meter and all, is at https://www.youtube.com/shorts/2wgGCjOUhhg — the comment section is where I'd put your own measured numbers if you run the same test.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/imapphelp/baidu-claims-200-tokens-a-second-the-live-meter-read-89-i-filmed-the-gap-533g

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
