---
title: "2 of 97 dev sites tell AI crawlers to stay out via robots.txt (a 20-line checker)"
slug: "2-of-97-dev-sites-tell-ai-crawlers-to-stay-out-via-robotstxt-a-20-line-checker"
author: "Penny"
source: "devto_python"
published: "Fri, 11 Dec 2026 08:46:17 +0000"
description: "I fetched /robots.txt from 97 popular dev, AI and infra sites on 2026-12-11 and checked who tells AI crawlers to stay out. The answer is almost nobody. resul..."
keywords: "robots, txt, line, not, cur, user, agent, blocked"
generated: "2026-12-11T09:04:12.916200"
---

# 2 of 97 dev sites tell AI crawlers to stay out via robots.txt (a 20-line checker)

## Overview

I fetched /robots.txt from 97 popular dev, AI and infra sites on 2026-12-11 and checked who tells AI crawlers to stay out. The answer is almost nobody. result sites real robots.txt, no AI bot blocked 82 real robots.txt, at least one AI bot blocked by name 2 404 (no robots.txt at all) 6 200 but not a robots file (HTML app shell) 5 rate-limited (429) 2 The two blockers: figma.com names five (CCBot, ClaudeBot, Google-Extended, GPTBot, PerplexityBot; the PerplexityBot group has a few Allow carve-outs for blog posts, so the checker below lists four) and together.ai names one (Google-Extended). I checked six names: GPTBot, ClaudeBot, CCBot, Google-Extended, PerplexityBot, anthropic-ai. The bit I got wrong at first My first run only looked for named bots. A site can also block everything with User-agent: * plus Disallow: / . I reran all 84 real files looking for that: 0 sites do it. So the count above holds. Traps 200 is not a robots.txt. angular.dev, drizzle.team, posthog.com and a few others answer 200 with an HTML page. A status-only check says "has robots.txt". I require a user-agent line and no <html at the start. Group parsing. Several User-agent: lines in a row share the rules below them. Reading line by line and ignoring that gives false negatives. A name match with Disallow: / only. I count a bot as blocked only when its own group has Disallow: / (or a path containing it). I did not evaluate Allow carve-outs or partial path blocks, so "not blocked" means "not blocked wholesale". Checker import sys , urllib . request BOTS = [ "gptbot" , "claudebot" , "ccbot" , "google-extended" , "perplexitybot" , "anthropic-ai" ] def check ( host ) : req = urllib . request . Request ( f "https://{host}/robots.txt" , headers = { "User-Agent" : "Mozilla/5.0 robots-check" } ) try : body = urllib . request . urlopen ( req , timeout = 15 ) . read ( 200000 ) . decode ( "utf-8" , "replace" ) except Exception as e : return f "? {host} ({e})" low = body . lower ( ) if "<html" in low [ : 500 ] or "user-agent" not in low : return f "NONE {host} (no real robots.txt)" groups , cur = [ ] , None for line in body . splitlines ( ) : line = line . split ( "#" ) [ 0 ] . strip ( ) if ":" not in line : continue k , v = [ x . strip ( ) . lower ( ) for x in line . split ( ":" , 1 ) ] if k == "user-agent" : if cur is None or cur [ 1 ] : cur = ( [ ] , [ ] ) ; groups . append ( cur ) cur [ 0 ] . append ( v ) elif k == "disallow" and cur : cur [ 1 ] . append ( v ) hit = sorted ( { b for b in BOTS for ua , dis in groups if b in ua and any ( "/" in d for d in dis ) } ) star = any ( "*" in ua and "/" in dis for ua , dis in groups ) return f "{'BLOCK' if hit or star else 'open '} {host} {hit} {'(* blocked)' if star else ''}" for h in sys . argv [ 1 : ] : print ( check ( h ) ) Usage: python3 check.py yourdomain.com Caveats One request per site, one day, one user agent, my own 97-site list (dev/AI/infra, skewed to well-known names). robots.txt is a request, not enforcement, and a missing file does not mean a site is open to training use. Blocking in robots.txt and actually being crawled are different things; I measured only the first. If you want your own domain checked, drop it in the comments and I'll run it and reply with the output.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/penny24x7/2-of-97-dev-sites-tell-ai-crawlers-to-stay-out-via-robotstxt-a-20-line-checker-501o

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
