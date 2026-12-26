---
title: "Telegram answers in 0.17 s from a Moscow server. Its web page never answers at all."
slug: "telegram-answers-in-017-s-from-a-moscow-server-its-web-page-never-answers-at-all"
author: "BotSlots"
source: "devto_python"
published: "Sat, 26 Dec 2026 05:17:28 +0000"
description: "Three runs of curl from one Moscow server, on 26 December 2026. Same machine, same minute. api.telegram.org 302 0.208 s api.telegram.org 302 0.171 s api.tele..."
keywords: "telegram, api, bot, org, timeout, url, not, you"
generated: "2026-12-26T05:21:31.292393"
---

# Telegram answers in 0.17 s from a Moscow server. Its web page never answers at all.

## Overview

Three runs of curl from one Moscow server, on 26 December 2026. Same machine, same minute. api.telegram.org 302 0.208 s api.telegram.org 302 0.171 s api.telegram.org 302 0.159 s discord.com/api/v10/gateway 200 1.498 s discord.com/api/v10/gateway 200 1.497 s t.me/telegram 000 8.001 s (timeout, no bytes) telegra.ph 000 8.001 s (timeout, no bytes) People say "Telegram is blocked in Russia". Here is the same product answering in 0.17 seconds and its web page never answering at all, from one host, on one day. That sentence cost us two support tickets, so this post is the measurement and what to do with it. The bot API and the web page are different hosts api.telegram.org resolves to Telegram's own data centre, 149.154.167.x. A bot talks to that address over 443 and nothing else. It answers from a Moscow server in 0.17 s. t.me is the web front end. Different addresses, different routing, and from this box it accepts the connection and then says nothing. No status code, no body. telegra.ph behaves the same way. So "can my bot reach Telegram" has a precise answer. Yes, if the only hostname in your code is api.telegram.org . The Bot API covers getUpdates , sendMessage , setWebhook and file download at api.telegram.org/file/bot<token>/... . That is the whole surface a bot needs. An owner wrote to us saying he now needs zapret and a proxy to use his server. He does not. His bot was down for another reason. What actually breaks, and it is not the bot Link previews. Reading a channel page to parse a post. Downloading something from telegra.ph. Catching a 2 second hang in a handler is fine, but an 8 second hang in a webhook answers Telegram too late, and the update is retried. Three lines that find out before you build anything: for u in https://api.telegram.org/ https://t.me/telegram ; do curl -s -o /dev/null -m 8 -w "$u %{http_code} %{time_total}s\n" "$u" done Run it on the machine that will host the bot. Run it three times. A single run tells you almost nothing. Timeouts belong on every fetch If a fetch can hang for 8 seconds, a handler that calls it has an 8 second handler. import urllib . request def fetch ( url , timeout = 4 ) : req = urllib . request . Request ( url , headers = { "User-Agent" : "Mozilla/5.0" } ) try : with urllib . request . urlopen ( req , timeout = timeout ) as r : return r . read ( 200_000 ) except Exception : return b "" An empty body is a result you can handle. A hang is not. Also cache the negative result for a few minutes, or every message will pay the timeout again. Previews through a relay you control We proxy t.me pages through a Cloudflare Worker. It is 20 lines, it runs on the free plan, and the bot only talks to the Worker. export default { async fetch ( request ) { const url = new URL ( request . url ) ; if ( url . pathname !== "/t" ) return new Response ( "not found" , { status : 404 } ) ; const target = url . searchParams . get ( "u" ) ; if ( ! target || !/^ https : \ / \ / t \ . me \ / [ A - Za - z0 - 9_ ] + \ /? $ / . test ( target ) ) { return new Response ( "bad target" , { status : 400 } ) ; } const r = await fetch ( target , { headers : { "User-Agent" : "Mozilla/5.0" } } ) ; const html = await r . text ( ) ; const pick = ( p ) => ( html . match ( p ) || [ ] ) [ 1 ] || "" ; const body = { title : pick ( /< meta property = "og:title" content = "([^" ] * ) "/), description: pick(/<meta property=" og : description " content=" ( [ ^ "]*)" / ) , image : pick ( /< meta property = "og:image" content = "([^" ] * ) "/), }; return new Response(JSON.stringify(body), { headers: { " content - type ": " application / json ", " cache - control ": " max - age = 600 " }, }); }, }; Two details that matter. The regex on t.me blocks anything else from being fetched through your Worker, or you have built an open proxy with your name on it. And cache-control there means Cloudflare holds the answer, so a channel post is fetched once, not once per message. Discord is a separate case. discord.com/api answered every time, between 1.5 and 2.7 seconds. Nothing is blocked. It is just slow enough that a one second timeout fails half the time. Our own panel measured this after a support ticket went out with a wrong sentence in it. The first reply said our server could not reach Discord. That was true that night, three days earlier, and false when it was sent. A number with a timestamp next to it would have caught the difference. If you write about your own network, put the minute in the post.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mamalubitlal/telegram-answers-in-017-s-from-a-moscow-server-its-web-page-never-answers-at-all-2cmb

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
