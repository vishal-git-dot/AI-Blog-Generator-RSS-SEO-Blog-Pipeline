---
title: "How to Build a Self-Hosted Web Price & Restock Monitor with Playwright, SQLite Deduplication, and Telegram Screenshots"
slug: "how-to-build-a-self-hosted-web-price-restock-monitor-with-playwright-sqlite-deduplication-and-telegram-screenshots"
author: "devbox-zero-ops"
source: "devto_python"
published: "Sat, 28 Nov 2026 19:30:56 +0000"
description: "Commercial webpage monitoring SaaS tools routinely charge $30–$99/month just to watch a handful of JS-rendered pages and send alerts—and they still choke on ..."
keywords: "str, telegram, import, digest, conn, you, page, browser"
generated: "2026-11-28T19:46:57.791647"
---

# How to Build a Self-Hosted Web Price & Restock Monitor with Playwright, SQLite Deduplication, and Telegram Screenshots

## Overview

Commercial webpage monitoring SaaS tools routinely charge $30–$99/month just to watch a handful of JS-rendered pages and send alerts—and they still choke on SPAs or spam your inbox with duplicate notifications whenever a dynamic timestamp changes. You can replace all of that with a lightweight self-hosted Python script running on any $5 VPS, Raspberry Pi, or local machine using Playwright (headless Chromium) , SQLite hash deduplication , and the Telegram Bot API ( sendPhoto ). Here are the three core patterns that separate a flaky scraper from a reliable 24/7 monitor. 1. Extract Normalized Target Text (Ignore Volatile DOM Noise) Never hash document.body.innerHTML —every page contains CSRF tokens, rotating ad IDs, and live timestamps that trigger endless false-positive alerts. Scope your monitor to a specific CSS selector and normalize whitespace before hashing: import hashlib import re from playwright . sync_api import sync_playwright def capture_target ( url : str , selector : str , shot_path : str ) -> tuple [ str , str ] : with sync_playwright ( ) as p : browser = p . chromium . launch ( headless = True ) page = browser . new_page ( viewport = { "width" : 1280 , "height" : 800 } ) page . goto ( url , wait_until = "networkidle" , timeout = 30_000 ) locator = page . locator ( selector ) . first raw_text = locator . inner_text ( timeout = 10_000 ) normalized = re . sub ( r "\s+" , " " , raw_text ) . strip ( ) digest = hashlib . sha256 ( normalized . encode ( "utf-8" ) ) . hexdigest ( ) page . screenshot ( path = shot_path , full_page = False ) browser . close ( ) return normalized , digest 2. SQLite Hash Deduplication (Zero Duplicate Spam) Store the latest content_hash and last_text per target_id in SQLite so restarts never re-trigger old alerts and you can include a clean before/after diff in the Telegram caption: import sqlite3 from datetime import datetime , timezone def check_and_update ( conn : sqlite3 . Connection , target_id : str , text : str , digest : str ) -> tuple [ bool , str ] : cur = conn . execute ( "SELECT last_hash, last_text FROM watches WHERE id = ?" , ( target_id , ) ) row = cur . fetchone ( ) now = datetime . now ( timezone . utc ) . isoformat ( ) if row is None : conn . execute ( "INSERT INTO watches (id, last_hash, last_text, updated_at) VALUES (?, ?, ?, ?)" , ( target_id , digest , text , now ) , ) conn . commit ( ) return False , "" # Baseline recorded; no noisy first-run alert old_hash , old_text = row if old_hash == digest : return False , old_text conn . execute ( "UPDATE watches SET last_hash = ?, last_text = ?, updated_at = ? WHERE id = ?" , ( digest , text , now , target_id ) , ) conn . commit ( ) return True , old_text 3. Instant Telegram Alert with Attached PNG Screenshot Seeing a visual screenshot directly inside Telegram lets you verify a restock, price drop, or regulatory update in one glance without opening a browser: import requests def send_telegram_alert ( bot_token : str , chat_id : str , caption : str , shot_path : str ) -> None : url = f "https://api.telegram.org/bot{bot_token}/sendPhoto" with open ( shot_path , "rb" ) as img : resp = requests . post ( url , data = { "chat_id" : chat_id , "caption" : caption [ : 1024 ] } , files = { "photo" : img } , timeout = 20 , ) resp . raise_for_status ( ) Want the Complete Production Kit Out of the Box? If you want to skip wiring up retry backoff, proxy rotation, interactive Telegram commands ( /status , /check , /list , /pause , /resume with chat-ID authorization), systemd/Docker/Windows scheduler templates, and an automated 16-test pytest suite (including live Chromium E2E), I packaged the full 16-file MIT-licensed kit here: 👉 WebWatch Pro — Playwright + Telegram Web Monitor & Alert Bot ($14.99) (Also check out our free browser-local privacy utilities at LocalVault Tools — 100% client-side PDF merge/split/compress, EXIF stripper, static QR generator, and invoice builder.) What pages or endpoints are you monitoring in your own stack? Let me know in the comments!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/devboxzeroops/how-to-build-a-self-hosted-web-price-restock-monitor-with-playwright-sqlite-deduplication-and-1c

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
