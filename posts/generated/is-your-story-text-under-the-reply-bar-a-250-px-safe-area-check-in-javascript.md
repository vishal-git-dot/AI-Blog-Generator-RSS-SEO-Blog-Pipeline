---
title: "Is your Story text under the reply bar? A 250 px safe-area check in JavaScript"
slug: "is-your-story-text-under-the-reply-bar-a-250-px-safe-area-check-in-javascript"
author: "ProfileScan"
source: "devto_webdev"
published: "Mon, 28 Dec 2026 05:38:02 +0000"
description: "If you build Story templates in code, say a script that stamps a date and a price onto menu images, nothing warns you when the price lands under the reply ba..."
keywords: "bottom, top, const, height, band, name, text, guide"
generated: "2026-12-28T05:40:28.126220"
---

# Is your Story text under the reply bar? A 250 px safe-area check in JavaScript

## Overview

If you build Story templates in code, say a script that stamps a date and a price onto menu images, nothing warns you when the price lands under the reply bar. The ProfileScan Story size guide (ProfileScan is our own team's tool) gives the numbers to check against, and a small JavaScript function can do the check for you. What the guide says A Story is 1080 pixels wide and 1920 tall, a 9:16 shape. Keep text and stickers about 250 pixels away from the top and the bottom of the frame. The top carries the progress bar, profile picture, name and time posted. The bottom carries the reply bar. The code const FRAME = { width : 1080 , height : 1920 } ; const SAFE_MARGIN = 250 ; // about 250 px kept clear at the top and the bottom function checkLayout ( items ) { const top = SAFE_MARGIN ; const bottom = FRAME . height - SAFE_MARGIN ; return items . map ( ( { name , y , height } ) => { const end = y + height ; const topOverlap = Math . max ( 0 , Math . min ( end , top ) - y ) ; const bottomOverlap = Math . max ( 0 , end - Math . max ( y , bottom ) ) ; const notes = [ ] ; if ( topOverlap ) notes . push ( `${topOverlap} px in the top band` ) ; if ( bottomOverlap ) notes . push ( `${bottomOverlap} px in the bottom band` ) ; return `${name}: ${notes.join(", ") || "inside the middle band"}` ; } ) ; } const layout = [ { name : "date line" , y : 120 , height : 80 } , { name : "offer text" , y : 700 , height : 300 } , { name : "price tag" , y : 1700 , height : 120 } , { name : "poll sticker" , y : 1550 , height : 150 } , ] ; console . log ( checkLayout ( layout ) . join ( "\n" ) ) ; Output: date line: 80 px in the top band offer text: inside the middle band price tag: 120 px in the bottom band poll sticker: 30 px in the bottom band The four boxes are an example layout, not a real template. Each item needs its top edge y and its height on the 1080 × 1920 canvas. The function counts how many pixels of a box fall inside each band. Cautions The guide says the edges are tap areas for back and next, so keep small text away from them. This script checks only the top and bottom. Your own phone is the final test. The guide's resizer has a guides switch, and the picture stays on your device. Reels share the 1080 × 1920 size but have their own caption area at the bottom, so check the Reel size guide before reusing the margin. More tools are on the ProfileScan home page . A related script: Convert a posting window between time zones in JavaScript Drafted with AI help and fact-checked against profilescan.net.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/profilescan/is-your-story-text-under-the-reply-bar-a-250-px-safe-area-check-in-javascript-2e79

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
