---
title: "How to copy any UI component from a website into Tailwind v4 (without the DevTools pain)"
slug: "how-to-copy-any-ui-component-from-a-website-into-tailwind-v4-without-the-devtools-pain"
author: "Matt"
source: "devto_webdev"
published: "Tue, 15 Dec 2026 09:42:05 +0000"
description: "You're browsing, you see a pricing card that looks exactly right, and you think: "I want that in my project." Then you open DevTools and the fun stops. This ..."
keywords: "text, you, font, component, hover, class, tailwind, border"
generated: "2026-12-15T09:52:33.829494"
---

# How to copy any UI component from a website into Tailwind v4 (without the DevTools pain)

## Overview

You're browsing, you see a pricing card that looks exactly right, and you think: "I want that in my project." Then you open DevTools and the fun stops. This post shows a clean manual method to rebuild a component in Tailwind v4, the traps that make the result look "almost right", and a shortcut for when you do this often. The manual method (it works, it's just slow) 1. Select the real component root In DevTools, inspect the element and walk up the tree until the highlighted box covers the whole component. Most beginners copy the inner div and lose the border, the background or the padding that lives one level up. 2. Read computed styles, not the CSS rules The "Styles" panel shows rules from 6 stylesheets fighting each other. The Computed tab shows what actually renders. Use that. 3. Ignore what you don't need A typical element has 300+ computed properties. Most are browser defaults or inherited from the parent. Keep only: box: padding , margin , width , border , border-radius , box-shadow layout: display , flex-* , grid-* , gap , align-* , justify-* color: color , background-color , background-image (gradients!) text: font-size , font-weight , line-height , letter-spacing , text-transform And skip anything equal to the parent's value for inherited properties ( color , font-* , line-height ). 4. Map values to the Tailwind v4 scale Tailwind v4's spacing scale is based on 0.25rem steps, so with the default 16px root: CSS Tailwind padding: 24px p-6 padding: 28px p-7 gap: 16px gap-4 border-radius: 16px rounded-2xl font-size: 18px; line-height: 28px text-lg When a value doesn't match the scale, don't round it. Use an arbitrary value like text-[42px] or rounded-[10px] . Rounding 42px to text-4xl (36px) is exactly why rebuilt components look "off". 5. Don't forget the states Hover colors, shadows and transforms are not in the computed styles until you hover. In DevTools, use :hov → :hover to force the state, then turn the differences into hover: utilities: <button class = "bg-[#111827] hover:bg-[#374151] ..." > Choose </button> 6. Gradients in v4 Tailwind v4 renamed gradients to bg-linear-* and interpolates in oklab by default. If you want the exact same colors as a plain CSS linear-gradient , pin the color space: <div class = "bg-linear-to-b/srgb from-[#eef2ff] to-white" > 7. Repeat for every child …and this is where 15 to 30 minutes disappear for a single card. The fast way I got tired of step 7, so I built a small Chrome extension, Snipwise , that does steps 1 to 7 automatically: Press Alt+Shift+S (or click the icon) Hover the component, use ↑ / ↓ to pick the parent or child Click and copy: HTML + Tailwind v4, HTML + CSS, or a React component Here is the unedited output for the pricing card above: <div class = "p-7 font-['Arial','Helvetica',sans-serif] text-base leading-[normal] text-[#111827] bg-linear-to-b/srgb from-[#eef2ff] to-white border-2 border-[#6366f1] rounded-2xl shadow-[rgba(0,0,0,0.06)_0px_4px_12px_0px]" > <h3 class = "mb-2 text-lg leading-[normal] font-bold tracking-[1px] uppercase text-[#4b5563]" > Pro </h3> <p class = "text-[42px] leading-[normal] font-extrabold" > $29 <span class = "text-[15px] leading-[normal] font-normal text-[#6b7280]" > /mo </span></p> <ul class = "my-3.5 pl-4.5 text-sm leading-[26.6px] text-[#374151] list-disc" > <li> Unlimited projects </li> <li> Advanced analytics </li> <li> Priority support </li> </ul> <button class = "p-3 w-full font-['Arial'] text-[15px] leading-[normal] font-semibold text-center text-white bg-[#111827] rounded-[10px] cursor-pointer hover:bg-[#374151]" > Choose </button> </div> It follows the same rules as the manual method: named utilities when the value is on the scale ( p-7 , rounded-2xl , text-lg ), exact arbitrary values when it isn't, inherited and default values removed, and hover: states read from the page's stylesheets. It runs 100% locally (no account, no tracking) and the free plan gives you 5 copies a day. You can see the full demo video on this page . A word on copying Use this to learn, prototype and speed up your own work. Don't clone someone's whole site or their brand. The best use I've found is studying why a component looks good: seeing tracking-[1px] uppercase text-lg on a plan name teaches you more than any design article. What's the first component you'd want to rebuild? And if you try the extension, I'd love to hear where the output gets things wrong.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/matt_f567e4525fa87ea15931/how-to-copy-any-ui-component-from-a-website-into-tailwind-v4-without-the-devtools-pain-14o2

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
