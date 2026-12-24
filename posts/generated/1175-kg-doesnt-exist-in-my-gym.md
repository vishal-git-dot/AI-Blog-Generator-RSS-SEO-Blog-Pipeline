---
title: "117.5 kg doesn't exist in my gym"
slug: "1175-kg-doesnt-exist-in-my-gym"
author: "Manjeet Ahuja"
source: "devto_webdev"
published: "Thu, 24 Dec 2026 13:29:39 +0000"
description: "I built a small training app for my own powerlifting. It worked out my working weights from percentages of my max, and on paper it looked smart. Then it told..."
keywords: "plates, not, real, app, bar, target, const, you"
generated: "2026-12-24T13:33:53.542320"
---

# 117.5 kg doesn't exist in my gym

## Overview

I built a small training app for my own powerlifting. It worked out my working weights from percentages of my max, and on paper it looked smart. Then it told me to load 117.5 kg. My gym has rubber plates: 20, 15, 10, 5 and 2.5 kg. No 25s, no 1.25s. A 20 kg bar plus plates on both sides can only move in 5 kg steps, because the smallest plate is 2.5 kg and you need one on each side. 115 kg exists. 120 kg exists. 117.5 kg does not. That sounds like a small thing until you are standing at the rack doing maths in your head, or worse, quietly loading the wrong weight and logging a set you did not actually do. The bug was not the maths The percentage maths was fine. The problem was that my code treated weight like any other number in an app. In most software, rounding to the nearest value is harmless. If a dashboard rounds 117.5 to 118, nobody gets hurt. Training is different. If the app says 117.5 and I load 115, my log is wrong. If I load 120, the set is harder than planned, and over a 16-week block those quiet jumps add up. Either way, the app made a decision for me without telling me. So I changed the rule: the app is never allowed to round silently. If a target cannot be loaded with the plates I actually have, it has to say so and offer the nearest real options. I pick. It does not. What the loader does now The core is small. Given a target and a bar weight, work out what goes on each side, then take plates biggest-first: const PLATES = [ 20 , 15 , 10 , 5 , 2.5 ] ; function loadBar ( target , bar = 20 ) { const perSide = ( target - bar ) / 2 ; if ( perSide < 0 ) return { ok : false , reason : 'below bar weight' } ; let left = perSide ; const plates = [ ] ; for ( const p of PLATES ) { while ( left >= p ) { plates . push ( p ) ; left = Math . round ( ( left - p ) * 100 ) / 100 ; } } if ( left > 0 ) { const step = PLATES [ PLATES . length - 1 ] * 2 ; // 5 kg const down = bar + Math . floor ( perSide / ( step / 2 ) ) * step ; return { ok : false , target , nearest : [ down , down + step ] } ; } return { ok : true , target , perSide , plates } ; } Real output from running it: loadBar(100) -> per side 40 kg: 20 + 20 loadBar(117.5) -> cannot load. Nearest: 115 or 120 loadBar(125) -> per side 52.5 kg: 20 + 20 + 10 + 2.5 That middle line is the whole point. Instead of pretending, it stops and asks. The same lesson shows up everywhere Once I saw it here, I started seeing it in normal client work too: A checkout that rounds a GST split and quietly eats a paise. A stock sync that rounds 0.6 units to 1 and sells something you do not have. A shipping form that accepts a PIN code your courier does not actually serve, then fails at dispatch. In each case the code is not wrong in an obvious way. It just smooths over a real-world limit instead of surfacing it. The user finds out later, when it is more expensive. My rule now, for my own tools and for client work: if the real world only allows certain values, model those values. Do not generate a clean-looking number and hope someone can make it real. And when there is a choice between two real options, show both and let the person decide. It is a tiny function. But my training log is honest now, and I am not doing plate maths at the rack anymore. Have you ever shipped something that looked correct in the app but was impossible in real life? What was it? I'm Manjeet Ahuja, a full-stack web developer in Rajkot, India, working across WordPress, Next.js, Shopify and technical SEO. More at manjeetahuja.online.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/manjeetahuja/1175-kg-doesnt-exist-in-my-gym-47k9

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
