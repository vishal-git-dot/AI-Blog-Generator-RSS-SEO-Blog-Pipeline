---
title: "Zero-Upload Privacy by Design: Banning Even `.style` in JS for Strict CSP on Cloudflare Workers + D1"
slug: "zero-upload-privacy-by-design-banning-even-style-in-js-for-strict-csp-on-cloudflare-workers-d1"
author: "Ziggy"
source: "devto_webdev"
published: "Fri, 25 Dec 2026 05:24:18 +0000"
description: "When you build a browser utility that handles sensitive user files (in my case, trading account statements and risk calculators), users have two completely f..."
keywords: "style, file, zero, html, strict, you, test, browser"
generated: "2026-12-25T05:25:03.826002"
---

# Zero-Upload Privacy by Design: Banning Even `.style` in JS for Strict CSP on Cloudflare Workers + D1

## Overview

When you build a browser utility that handles sensitive user files (in my case, trading account statements and risk calculators), users have two completely fair questions before touching a single input: "Are you silently uploading my CSV/HTML file to your server?" "Are you dropping third-party tracking scripts onto the page?" Over the past few weeks I rebuilt my static tool stack on Cloudflare Workers + Static Assets + D1 around three hard constraints: zero file uploads, strict default-src 'self' CSP, and cookie-less aggregate telemetry . Here are the exact patterns (and one surprising analytics lesson) that made it actually pleasant to maintain. 1. Keep Sensitive File Parsing 100% in Browser Memory The easiest way to eliminate server-side data liability is to never accept the file on the server at all. Modern File.prototype.text() lets you parse HTML tables and CSV/TSV exports instantaneously in browser memory with zero external libraries: fileInput . addEventListener ( 'change' , async ( event ) => { const file = event . target . files ? . [ 0 ] ; if ( ! file ) return ; const raw = await file . text ( ) ; const rows = raw . includes ( '<tr' ) ? parseHtmlTableRows ( raw ) : parseCsvRows ( raw ) ; renderMetrics ( computeSummary ( rows ) ) ; } ) ; Users can open DevTools -> Network, drop a file in, and confirm 0 bytes leave the browser . 2. Enforce Strict CSP Automatically in node:test (Including Zero .style Mutations) Strict Content Security Policy ( default-src 'self' ) breaks the moment someone sneaks in style="display:none" or el.style.opacity = '0' . Rather than relying on memory during late-night edits, I added a tiny regex guard inside node:test that runs across every HTML page and JS bundle before deploy: import assert from 'node:assert/strict' ; import { readFile } from 'node:fs/promises' ; import { test } from 'node:test' ; test ( 'strict CSP hygiene: no inline style/script and no .style mutations' , async ( ) => { const js = await readFile ( 'public/tools.js' , 'utf8' ) ; assert . doesNotMatch ( js , / \ . style \ b | setAttribute \ ( \ s * [ '"]style[' "]/); const html = await readFile('public/tool.html', 'utf8'); assert.doesNotMatch(html, /\sstyle=" / i ) ; assert . doesNotMatch ( html , /< script ( ?! [ ^> ] * \ btype = "application\/ld\+json" ) ( ?! [ ^> ] * \ bsrc = ) [ ^> ] *>/ i , ) ; } ) ; Instead of .style.display , every UI state toggles either the native HTML hidden attribute, aria-pressed , or a semantic data-visible="true" | "false" attribute backed by one CSS rule: .tool-fx-field [ data-visible = "false" ] { display : none ; } Bonus: UI state becomes dramatically easier to test and inspect in DevTools because every state transition is visible directly in the DOM attributes. 3. Cookie-Less Daily Counters on Cloudflare D1 (And Why Edge PV Lies) Skipping GA4 and cookies creates a blind spot: is anyone actually using the tool? My compromise was a single D1 table that stores only daily integer counters — zero cookies, zero IP addresses, zero user IDs, zero sessions: INSERT INTO funnel_daily_metrics ( day , event_type , landing_path , locale , source_type , cta_slot , count , updated_at ) VALUES ( ? 1 , ? 2 , ? 3 , ? 4 , ? 5 , ? 6 , 1 , ? 7 ) ON CONFLICT ( day , event_type , landing_path , locale , source_type , cta_slot ) DO UPDATE SET count = count + 1 , updated_at = excluded . updated_at ; We separate passive landing events from real tool_use events (only fired when a user actually changes an input, switches a tab, or clicks a calculator action). The biggest surprise in production Cloudflare edge analytics routinely shows dozens of "mobile Chrome" visits hitting /pricing , /terms , /privacy , and /refund every single day. Almost none of them trigger a single tool_use row in D1 — they're headless scanners spoofing Android/Chrome user agents. Having a lightweight tool_use counter immediately separated real human engagement from crawler noise without invading anyone's privacy. Question for fellow indie builders ( #discuss ) If you ship free browser tools or side projects without GA4 / cookies, how do you separate real human usage from spoofed-UA scanners while keeping your privacy posture completely clean? Always curious to hear lighter patterns people use on Workers, Deno, or static hosts!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nico_jack/zero-upload-privacy-by-design-banning-even-style-in-js-for-strict-csp-on-cloudflare-workers-d1-2ala

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
