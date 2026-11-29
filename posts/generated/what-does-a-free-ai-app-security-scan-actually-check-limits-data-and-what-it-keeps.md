---
title: "What does a free AI app security scan actually check? Limits, data and what it keeps"
slug: "what-does-a-free-ai-app-security-scan-actually-check-limits-data-and-what-it-keeps"
author: "ProofForge | AI app security"
source: "devto_webdev"
published: "Sun, 29 Nov 2026 20:01:52 +0000"
description: "Before you paste your URL into a scanner, you should know what it will touch. Here is what the free ProofForge scan does, taken from its public methodology p..."
keywords: "what, free, your, does, scan, you, app, limits"
generated: "2026-11-29T20:13:43.840937"
---

# What does a free AI app security scan actually check? Limits, data and what it keeps

## Overview

Before you paste your URL into a scanner, you should know what it will touch. Here is what the free ProofForge scan does, taken from its public methodology page. What it checks It looks at the public side of your live app, the way a stranger would: Credential patterns in the JavaScript the browser downloads Exposed files and routes a visitor could request Missing or weak security headers Open database tables, using count-only probes that return no rows (when the owner is verified) What you get free A grade and score, every finding's severity, title and impact, the top fix in full, and a list of what was checked, including what passed. How it behaves Passive and read-only. It never signs in, writes data or guesses passwords. It never uses a secret key it finds. At most 40 HTTP requests, two at a time, up to 20 JavaScript files, 3 redirects and a 25 second budget. Private and loopback addresses are blocked. Findings are scored by severity. A Critical finding caps the score at 39. Inconclusive is never counted as a pass. What it does not do It does not read your repo or dependencies, and it cannot see anything behind a login. A clean result means nothing was found in the public assets checked, not that your app is secure. What it keeps The target URL, masked findings and a one-way hash of the requester's IP for rate limits. No database rows, no full secret values and no fetched file bodies. See the privacy page . I work on ProofForge. Full limits are on the methodology page . Run it on your live URL, free. Run the free ProofForge scan . No account needed. Only scan apps you own or have permission to test.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/proofforge_live/what-does-a-free-ai-app-security-scan-actually-check-limits-data-and-what-it-keeps-100d

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
