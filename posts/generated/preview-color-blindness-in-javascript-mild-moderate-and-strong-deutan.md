---
title: "Preview color blindness in JavaScript: mild, moderate and strong deutan"
slug: "preview-color-blindness-in-javascript-mild-moderate-and-strong-deutan"
author: "Brain Test Labs"
source: "devto_webdev"
published: "Mon, 28 Dec 2026 05:36:50 +0000"
description: "A color vision test can hand you a result like "moderate deutan" and leave you guessing what that looks like on a real screen. If you build interfaces, the g..."
keywords: "deutan, strong, mild, your, you, color, moderate, two"
generated: "2026-12-28T05:40:28.127535"
---

# Preview color blindness in JavaScript: mild, moderate and strong deutan

## Overview

A color vision test can hand you a result like "moderate deutan" and leave you guessing what that looks like on a real screen. If you build interfaces, the guess matters: it decides whether your red and green chart lines still read as two lines. Here is a small function that shows you. It takes an RGB color and returns roughly how it looks with mild, moderate or strong deutan vision. The code const DEUTAN = { mild : [ 0.675425 , 0.433850 , - 0.109275 , 0.125303 , 0.847755 , 0.026942 , - 0.007950 , 0.018572 , 0.989378 ] , moderate : [ 0.498864 , 0.674741 , - 0.173604 , 0.205199 , 0.754872 , 0.039929 , - 0.011131 , 0.030969 , 0.980162 ] , strong : [ 0.367322 , 0.860646 , - 0.227968 , 0.280085 , 0.672501 , 0.047413 , - 0.011820 , 0.042940 , 0.968881 ] , } ; const toLinear = v => ( v /= 255 ) <= 0.04045 ? v / 12.92 : ( ( v + 0.055 ) / 1.055 ) ** 2.4 ; const toSrgb = v => { v = Math . min ( 1 , Math . max ( 0 , v ) ) ; return Math . round ( 255 * ( v <= 0.0031308 ? v * 12.92 : 1.055 * v ** ( 1 / 2.4 ) - 0.055 ) ) ; } ; function deutan ( [ r , g , b ] , level = "strong" ) { const m = DEUTAN [ level ] , [ R , G , B ] = [ r , g , b ] . map ( toLinear ) ; return [ 0 , 3 , 6 ] . map ( i => toSrgb ( m [ i ] * R + m [ i + 1 ] * G + m [ i + 2 ] * B ) ) ; } Try it on a common error red and success green. The function returns RGB arrays; the hex values are in the comments: deutan ( [ 229 , 57 , 53 ] , "mild" ) ; // #c36630 orange-brown deutan ( [ 67 , 160 , 71 ] , "mild" ) ; // #77964a dull green deutan ( [ 229 , 57 , 53 ] , "strong" ) ; // #98892e olive deutan ( [ 67 , 160 , 71 ] , "strong" ) ; // #978a4e also olive At the mild level the two are still easy to separate. At the strong level they land almost on the same olive. That is your status badge, unreadable without its label. Where the numbers come from The three matrices are published values from a 2009 model by Machado, Oliveira and Fernandes. The model has severity steps from 0 to 1. We picked 0.3 for mild, 0.6 for moderate and 1.0 for strong. Those labels are our mapping, not part of the paper, so slide them if your use case needs it. Two mistakes to avoid Skipping the linear step. The matrices expect linear light. Multiply raw sRGB values and the result comes out shifted, and it still looks believable, which is the annoying part. Checking only pure red and green. Pale and dark shades fail first. Test your pastel backgrounds, your muted chart colors and your disabled states, not just the brand red. What to do with the result Run your chart palette through all three levels. If two colors merge, change lightness before you change hue. A dark line and a light line survive every level. Add a second signal: a label, an icon, a dash pattern. A simulation is an average, not a person. Two people with the same test grade can see quite different things, and many of them have learned tricks no matrix can show. Use it to catch bad palettes early, then ask real users. If you want the non-code side, including which color pairs blend and what the grades mean, we have a plain guide to deutan color blindness . Disclosure: I run Brain Test Labs. The guide is general information, not medical advice.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/braintestlabs/preview-color-blindness-in-javascript-mild-moderate-and-strong-deutan-10j4

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
