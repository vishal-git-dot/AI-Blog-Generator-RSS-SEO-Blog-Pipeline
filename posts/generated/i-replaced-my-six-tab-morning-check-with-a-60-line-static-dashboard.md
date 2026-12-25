---
title: "I Replaced My Six-Tab Morning Check With a 60-Line Static Dashboard"
slug: "i-replaced-my-six-tab-morning-check-with-a-60-line-static-dashboard"
author: "Growth Marketing"
source: "devto_python"
published: "Fri, 25 Dec 2026 05:02:24 +0000"
description: "Every morning I used to open six tabs: one per storefront, each one inside its own cloud phone, just to answer three questions. Is the store still logged in?..."
keywords: "phone, store, html, one, timezone, not, six, check"
generated: "2026-12-25T05:25:03.825742"
---

# I Replaced My Six-Tab Morning Check With a 60-Line Static Dashboard

## Overview

Every morning I used to open six tabs: one per storefront, each one inside its own cloud phone, just to answer three questions. Is the store still logged in? When did I last verify its settings? Is anything overdue? Six tabs, six logins, about twelve minutes, and I still forgot one store roughly once a week. So I replaced the routine with a single static HTML page generated from small JSON files, one per store. No framework, no database, no server: just Python's standard library and a python3 render.py I run before coffee. What each store file holds { "store" : "kitchen" , "phone" : "cp-kitchen-02" , "region" : "eu-west" , "timezone" : "Europe/Lisbon" , "browser_lang" : "pt-PT" , "last_verified" : "2026-12-21" , "notes" : "holiday cutoff Dec 18" } Six files, one per shop, kept in a private git repo. I do not store passwords, card numbers or API keys in them. When I check a store's settings inside its cloud phone, I update the date in that one file and commit. The renderer # render.py — build dashboard.html from stores/*.json using only the stdlib import json , pathlib , datetime , html TODAY = datetime . date . today ( ) STALE_DAYS = 14 ZONES = [ "Europe/Lisbon" , "Europe/Warsaw" , "America/Chicago" , "America/Denver" , "Asia/Singapore" , "Asia/Tokyo" ] rows = [ ] for path in sorted ( pathlib . Path ( "stores" ) . glob ( "*.json" ) ) : s = json . loads ( path . read_text ( ) ) last = datetime . date . fromisoformat ( s [ "last_verified" ] ) age = ( TODAY - last ) . days flag = "stale" if age >= STALE_DAYS else "ok" z = s [ "timezone" ] if z not in ZONES : flag = "check-zone" rows . append ( f "<tr class='{flag}'><td>{html.escape(s['store'])}</td>" f "<td>{html.escape(s['phone'])}</td><td>{html.escape(s['region'])}</td>" f "<td>{html.escape(z)}</td><td>{html.escape(s['browser_lang'])}</td>" f "<td>{last.isoformat()} ({age}d)</td>" f "<td>{flag}</td>" f "<td>{html.escape(s.get('notes',''))}</td></tr>" ) page = f """<!doctype html><meta charset="utf-8"> <title>Shops - {TODAY}</title> <style> body{{font:14px system-ui;margin:24px}} table{{border-collapse:collapse;width:100%}} td,th{{border-bottom:1px solid #ddd;padding:6px 10px;text-align:left}} tr.stale,tr.check-zone{{background:#fff3cd}} tr.check-zone td:last-child::after{{content:" <-- timezone"}} </style> <h1>Store check - {TODAY.isoformat()}</h1> <table><tr><th>store</th><th>phone</th><th>region</th><th>timezone</th> <th>lang</th><th>verified</th><th>flag</th><th>notes</th></tr> {''.join(rows)}</table>""" pathlib . Path ( "dashboard.html" ) . write_text ( page , encoding = "utf-8" ) print ( f "wrote dashboard.html with {len(rows)} stores" ) That is the whole thing. Sixty lines, including the CSS. I run it, open the file, and I see all six shops in one glance: which one has not been verified in two weeks, which one has a timezone that does not match the list I expect, and any short note I left for myself. Why "verified date" and not "last login" A login only tells you someone was in the account. A verification tells you that the device, region, timezone and browser language still match what you wrote down for that shop. Those are the things that drift quietly. A provider rebuilds a phone after maintenance and resets the language. I edit a timezone while testing and forget to change it back. A shared phone gets reused for a new shop and still has the old browser language. So the number that matters on this dashboard is the age of the last verification. Anything past 14 days turns yellow. That is my entire alerting system, and it works because I actually look at the page every morning. The two things it does not do It does not touch the platforms. It cannot tell me an order came in or a message is waiting; the seller apps inside each cloud phone do that. And it does not automate the check itself. I tried scripting a settings readout from the cloud phone console once, and the API returned a subset of fields while the panel showed more. Rather than trust a partial answer, I open each phone for two minutes on Mondays and Fridays, glance at the four values, and update the JSON. The dashboard exists to point me at the one store I should check today, not to replace looking. Before, every store looked equally urgent or equally forgotten. Now the yellow row chooses for me. What I would tell someone starting Start with the JSON files even if you skip the HTML. Six small files that say, in plain text, what each store's phone, region, timezone and language are supposed to be. It takes twenty minutes to create, and the first time a phone misbehaves you will be glad you can look up what normal was. Then add the renderer when you get tired of opening six of them. The phone-to-store mapping this dashboard describes is the same one I use for every shop: one cloud phone per storefront with a fixed region, timezone and language, set up like this: https://www.duoplus.net/share/market

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/growthmktg/i-replaced-my-six-tab-morning-check-with-a-60-line-static-dashboard-5515

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
