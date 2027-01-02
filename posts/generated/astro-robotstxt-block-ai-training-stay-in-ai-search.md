---
title: "Astro robots.txt: block AI training, stay in AI search"
slug: "astro-robotstxt-block-ai-training-stay-in-ai-search"
author: "Headlark"
source: "devto_webdev"
published: "Sat, 02 Jan 2027 13:03:12 +0000"
description: "Originally published on headlark.com . You can keep your writing out of AI training and still be found when someone asks ChatGPT, Claude or Perplexity. They ..."
keywords: "user, txt, robots, search, crawlers, astro, training, sitemap"
generated: "2027-01-02T13:20:26.653071"
---

# Astro robots.txt: block AI training, stay in AI search

## Overview

Originally published on headlark.com . You can keep your writing out of AI training and still be found when someone asks ChatGPT, Claude or Perplexity. They use separate crawlers for the two jobs, so it takes two rules in robots.txt . In Astro, one small file can write them and take the sitemap address from your config. Tested on Astro 7.5.3 with @astrojs/sitemap 3.7.8. What we saw on 2,608 Astro sites In our robots.txt study , 271 of the 2,608 Astro sites blocked an AI training crawler while letting Google in. Most of them got it right: 227 left all three AI search crawlers open. The other 44 (16%) blocked at least one, and every one of those 44 blocked Perplexity's. 25 of the 44 files name 20 crawlers or more, which usually means a copied block list. Some owners want exactly that, and it's a fair choice. If you only meant training, the list does more than you asked for. Is your own page open to AI search? The free AI readiness checker tells you, no sign-up. Which crawler does what Crawler What it's for GPTBot OpenAI, training OAI-SearchBot ChatGPT search ChatGPT-User ChatGPT, when a user asks ClaudeBot Anthropic, training Claude-SearchBot Claude search Claude-User Claude, when a user asks PerplexityBot Perplexity search Perplexity-User Perplexity, when a user asks OpenAI says sites that opt out of OAI-SearchBot " will not be shown in ChatGPT search answers , though can still appear as navigational links". Perplexity says its crawler " is not used to crawl content for AI foundation models ". Anthropic describes its three in its help center . 1. The endpoint Add src/pages/robots.txt.ts : import type { APIRoute } from "astro" ; const noTraining = [ "GPTBot" , "ClaudeBot" , "CCBot" ] ; export const GET : APIRoute = ( { site } ) => new Response ( `# AI training: no ${noTraining.map((bot) => ` User - agent : ${bot} `).join("\n")} Disallow: / # Everyone else, AI search included User-agent: * Disallow: Sitemap: ${new URL("sitemap-index.xml", site)} ` ) ; The result in dist/robots.txt , with site set to https://example.com : # AI training: no User-agent: GPTBot User-agent: ClaudeBot User-agent: CCBot Disallow: / # Everyone else, AI search included User-agent: * Disallow: Sitemap: https://example.com/sitemap-index.xml Delete public/robots.txt if you have one. When both exist, Astro uses the one in public/ and skips the endpoint. The build still succeeds, with only a warning in the log. The Sitemap line needs site in astro.config.mjs . Without it the build stops with "Invalid URL". The sitemap itself comes from @astrojs/sitemap . No sitemap? Drop the line. Do you use base , such as /docs ? Then write /docs/sitemap-index.xml in the code, because site doesn't include the base. Crawlers only read robots.txt at the root of the domain, so the file has to end up there. A crawler that finds its own name reads only that group. The search crawlers aren't named here, so they follow * . If your * group has rules already, keep them there. CCBot is Common Crawl, an open archive that is also used for training. 2. Already using a long block list? The community list ai.robots.txt is made to block both kinds: crawlers that train, and crawlers that AI assistants send out. On January 2, 2027 it named 217 crawlers, including all six search and user crawlers in the table above. To keep the list and leave those six open, save its robots.txt as ai-bots.txt in your project root and replace everything above export const GET with this: import type { APIRoute } from "astro" ; import list from "../../ai-bots.txt?raw" ; // These fetch a page to answer with it or link to it. Not training. const keepOpen = [ "OAI-SearchBot" , "ChatGPT-User" , "Claude-SearchBot" , "Claude-User" , "PerplexityBot" , "Perplexity-User" , ] ; const noTraining = [ . . . list . matchAll ( /^ user - agent : \ s * ( . +? ) \ s * $ / gim ) ] . map ( ( m ) => m [ 1 ] ) . filter ( ( name ) => ! keepOpen . includes ( name ) ) ; The rest of the file stays the same. With that day's list it wrote 211 names, and the six stayed open. The list has search crawlers from other companies too, such as Amzn-SearchBot . Add the ones you want to keepOpen . 3. Check the live file curl -s https://example.com/robots.txt Look at the live address, not only at dist : a CDN can add rules of its own in front of yours. Cloudflare does that when its managed robots.txt is on. The AI readiness checker tells you whether the AI search crawlers may read a page, and shows the first text an assistant finds there. The robots.txt tester shows which rule decides for each of them, and for the training crawlers GPTBot and ClaudeBot . OpenAI and Perplexity both say a change can take about 24 hours to count. What this can't do robots.txt is a request. It doesn't stop a crawler that ignores it, and it doesn't take back what was collected earlier. Being open to a search crawler doesn't mean an assistant will name you either. It means this file isn't what's in the way. What Headlark does here Headlark doesn't write your robots.txt . It writes the titles, descriptions, link previews, structured data and missing alt text into the HTML after each Astro build, where crawlers that don't run JavaScript can read them. How it works with Astro .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/headlark/astro-robotstxt-block-ai-training-stay-in-ai-search-5865

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
