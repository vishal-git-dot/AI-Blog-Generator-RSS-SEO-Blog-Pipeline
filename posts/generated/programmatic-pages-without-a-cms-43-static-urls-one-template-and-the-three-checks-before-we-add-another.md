---
title: "Programmatic pages without a CMS: 43 static URLs, one template, and the three checks before we add another"
slug: "programmatic-pages-without-a-cms-43-static-urls-one-template-and-the-three-checks-before-we-add-another"
author: "Ninefold Notes"
source: "devto_webdev"
published: "Sat, 12 Dec 2026 05:24:03 +0000"
description: "We run a small tool that turns a Google Maps listing into a one-page site for a shop — barber, café, taco truck, phone repair. The customers are shops that w..."
keywords: "page, pages, trade, not, does, link, one, three"
generated: "2026-12-12T05:35:41.042267"
---

# Programmatic pages without a CMS: 43 static URLs, one template, and the three checks before we add another

## Overview

We run a small tool that turns a Google Maps listing into a one-page site for a shop — barber, café, taco truck, phone repair. The customers are shops that will never pay $30/month for a website builder, so the marketing budget is zero and everything has to be organic. Almost all of our organic surface is programmatic: a few templates multiplied across trades. The sitemap currently holds 43 URLs: /for/{trade} — 4 landing pages (restaurants, cafés, barbershops, food trucks) /vs/{product} — 4 comparison pages (Linktree, Beacons, Wix, Squarespace) /blog/{topic} — ~22 long-tail posts of the "price list / QR page for X trade" shape /s/{slug} — user pages, generated on demand from a Maps URL and cached at the edge No CMS. The static routes are HTML built at deploy time; the sitemap is generated from the same manifest that produces the routes, so a page cannot exist without being listed and cannot be listed after it is deleted. The three checks before adding a template Programmatic pages fail in a specific way: they are cheap to produce, so you produce too many, and eventually you are publishing doorway pages with a trade name swapped into the paragraph. We run three checks before adding a route family, and any one of them failing stops it. 1. Does an existing page already answer this query? We list the query we are targeting and the URL that would rank for it. If two of our pages could both be the answer, we merge them instead of adding a third. Keyword cannibalization is invisible in Search Console until it has already cost you a month. 2. Does the page carry at least three facts that are only true for this page? A trade page has to contain something a generic template cannot fake: an example page in that trade that actually loads, the specific line items that trade quotes, and the operational detail that people in that trade argue about (turnaround, deposit, licence, size limits). Three real facts, or it does not ship. This is also the check that keeps us out of doorway-page territory: the difference between a landing page and a doorway is whether the page itself is worth arriving on. 3. Does every internal link return 200 at build time? This one bit us. Our publisher converts bare paths in a post into UTM-tagged links automatically, and an example path we wrote as an illustration — /s/your-shop — got converted into a link to a page that does not exist. The post taught a reader to click into a 404. We added a skip list for illustrative paths and a build step that crawls every internal href in the generated output and fails the build on anything that is not 200. Rendering choices that were mostly about avoiding work No client-side routing, no framework bundle. Each route is one HTML document, ~42–48KB including inline CSS. The price table and hours are in the first response, because the visitor is standing in a shop doorway on bad mobile data. On-demand pages, not generated ones. A /s/{slug} page is rendered from a row on first request and cached at the edge. Shops edit their page maybe twice a year; pre-rendering thousands of them would be a queue for no reason. A hard cap of 12 rows in the price table. We tried more and readability fell apart on a phone. The editor refuses to add a 13th row rather than letting the page become a spreadsheet. The badge is a link, not an image. Free pages carry a small "Free page by MapToSite" line that points at the upgrade page. It is a text link, so it survives an email client, a print stylesheet and a screenshot-compression pass. The measurement we actually trust We tag every outbound link we control: ?utm_source={channel}&utm_medium={kind}&utm_campaign={product}&utm_content={post-slug} . A directory submission, a blog post, a comparison page — separate utm_content . Without that, "traffic went up this week" is unverifiable, and on a small site it is also unfalsifiable in the direction you want it to be true. The honest number: our own posts on this site have been under 25 views in their first day. Programmatic pages are a compounding bet on the long tail, not a launch. The correct expectation for the first month of a page family is a handful of impressions and zero revenue, and the correct response is to check whether the page is indexed and whether the internal links are alive — not to rewrite it weekly. If you want to see what the output looks like before reading more about how it is built, that is what the tool does: paste a Maps link, confirm the name and hours, add the price lines. There is a free tier and the badge comes off for $6.99/month if it ever earns it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ninefoldnotes/programmatic-pages-without-a-cms-43-static-urls-one-template-and-the-three-checks-before-we-add-3e17

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
