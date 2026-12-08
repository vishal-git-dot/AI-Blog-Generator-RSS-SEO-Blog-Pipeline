---
title: "I built an anti-sycophancy AI skill and black-box audited Cursor, Bolt.new, and Linear with hard HTTP/DOM proof"
slug: "i-built-an-anti-sycophancy-ai-skill-and-black-box-audited-cursor-boltnew-and-linear-with-hard-httpdom-proof"
author: "ropzislaw"
source: "devto_ai"
published: "Tue, 08 Dec 2026 17:54:43 +0000"
description: "Every time you ask an AI assistant to review your new landing page, SaaS, or PR, it gives you the exact same polite lie: "Overall great work! Clean UI, solid..."
keywords: "cursor, new, http, code, live, skill, zero, mobile"
generated: "2026-12-08T17:57:13.710941"
---

# I built an anti-sycophancy AI skill and black-box audited Cursor, Bolt.new, and Linear with hard HTTP/DOM proof

## Overview

Every time you ask an AI assistant to review your new landing page, SaaS, or PR, it gives you the exact same polite lie: "Overall great work! Clean UI, solid architecture, lots of potential." Then real strangers hit your page and leave in 8 seconds. So I built and open-sourced heizi-shuohua (Chinese developer slang for "Speak up, hater!" ) — an Agent Skill ( SKILL.md + zero-dependency Node.js >= 18 probes) compatible with Claude Code, Cursor, Codex CLI, and Antigravity . It bans flattering filler phrases by rule and forces every critique to cite verifiable numbers (HTTP headers, status codes, file:line paths, empty catch {} counts, mobile Lighthouse failures). Real Black-Box Audits Against Big-Name AI & Dev Tools Instead of showing toy demos, we ran strict guest-only, unauthenticated black-box audits on three sites developers know well—and published the receipts on our open-source Cloudflare Hall of Shame : 1. Cursor ( cursor.com ) — 5.5 / 10 ( Live Report ) 15,261-byte Content-Security-Policy header : lists internal staging / govcloud bucket origins publicly and literally exceeds Node.js fetch() 's default 16KB HTTP header limit ( fetch failed ), while still triggering browser console CSP errors blocking Cursor's own scripts. Soft-404 returning HTTP 200 OK on non-existent routes ( The page you're looking for has wandered off ), alongside duplicated legacy <title> tags. 17 / 17 hero/SSR images missing alt attributes , Lighthouse Best Practices 73/100 , Agentic Browsing 50/100 . 2. Bolt.new ( bolt.new ) — 5.2 / 10 ( Live Report ) Lighthouse Agentic Browsing: 33 / 100 ( aria-hidden="true" on #mobile-preview-overlay wraps focusable Back to chat controls, breaking agent-accessibility-tree ; homepage also omits <main> and fails llms-txt ). Cold guest errors & bloat : loading bolt.new with zero clicks fires console HTTP 401 + [GSI_LOGGER] FedCM NetworkError , sets 31 cookies (17 third-party), transfers 3,544 KB , and leaves 18 / 28 DOM images without alt ( 971ms TTFB, private, no-store ). 3. Linear ( linear.app ) — 5.7 / 10 ( Live Report ) Lighthouse Accessibility: 85 / 100 ( button-name fails because the mobile menu button lacks an accessible name; 11 interactive mock-sidebar targets are 14px tall with 2px–6px spacing). 390×844 Mobile Clipping : the hero UI widget clips body text mid-word at the right edge ( "minimum required sta" , "look like the car di" ). Soft-404 returning HTTP 200 OK , 1.27 MB raw SSR HTML with duplicated <h1> text, 250 initial network requests, and 27 / 39 (69%) images missing alt . How heizi-shuohua Works Drop any input into Claude Code, Cursor, Codex, or Antigravity and it routes automatically to 1 of 4 zero-dependency Node.js probes: Mode Trigger Input Script What It Audits web Live URL probe-web.mjs Guest UX, TTFB, Soft-404 / canonical loops, broken og:image , AI-slop tells, mobile overflow & Lighthouse repo github.com/owner/repo probe-repo.mjs README hype vs actual tests/CI, low-effort commits, missing LICENSE , dead links, live competitors code Local dir / diff probe-code.mjs Exact file:line god files, empty catch {} , TODO / console.log debt, masked secret alerts, zero-test blind spots idea PRD / Pitch probe-idea.mjs Buzzword inflation score, 6 missing business pillars, real existing & dead competitors Two Features People Actually Use Interactive "Appeals Court" : Push back with "it's just an MVP" or "it's a single-file script" and the skill runs deeper round-2 checks to clap back with new proof—only switching back to helpful engineer mode once you explicitly ask to fix a numbered item (e.g. fix P0-1 ). Privacy & Zero-Upload Gate (Verified in CI) : Nobody wants a skill leaking local code. publish-report.mjs hard-blocks ( exit 3 , tested in CI) any code or idea upload unless --confirm-upload is passed, redacts token strings pre-flight, and supports HEIZI_OFFLINE=1 . Install in 10 Seconds npx skills add buttercannfly/heizi-shuohua GitHub (MIT, includes self-hostable Cloudflare Pages + D1 + R2 Hall of Shame in worker/ ): 👉 https://github.com/buttercannfly/heizi-shuohua Want to see your own landing page, side project, or public GitHub repo roasted live with receipts? Drop the link in the comments below (or open a Roast Me Issue ) and I'll reply with the verdict card!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/buttercannfly/i-built-an-anti-sycophancy-ai-skill-and-black-box-audited-cursor-boltnew-and-linear-with-hard-2jp8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
