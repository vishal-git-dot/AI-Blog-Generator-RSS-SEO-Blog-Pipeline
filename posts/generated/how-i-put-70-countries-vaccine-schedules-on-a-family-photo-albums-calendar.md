---
title: "How I put 70 countries' vaccine schedules on a family photo album's calendar"
slug: "how-i-put-70-countries-vaccine-schedules-on-a-family-photo-albums-calendar"
author: "Jason K"
source: "devto_webdev"
published: "Mon, 28 Dec 2026 15:48:21 +0000"
description: "My daughter is three months old. Between the photos, the paper immunization card, and a notes app where I logged her weight, the first year was already split..."
keywords: "countries, not, you, schedule, vaccine, calendar, one, album"
generated: "2026-12-28T15:59:50.588049"
---

# How I put 70 countries' vaccine schedules on a family photo album's calendar

## Overview

My daughter is three months old. Between the photos, the paper immunization card, and a notes app where I logged her weight, the first year was already split into three places. So I built a small family album called Pogeundal ( https://pogeundal.com ) — and the part I did not expect to spend weeks on was the vaccine schedule. Why the schedule is the hard part Photo features are straightforward: upload, compress to 1,600px, strip EXIF/GPS, put the photo on the day it was taken. Sharing is simple too if you accept one constraint — the people who need it most (grandparents) will not install an app. So they get an invite link and a 4-digit PIN, and that's it. The vaccine calendar is where every country differs. There isn't one schedule to hard-code; there are dozens, and even when you pick one, the names, the ages and the number of checkups don't line up. So I did not try to model every country separately. I modelled 12 schedule families and mapped 70 countries onto them: Korea (KDCA): 36 vaccine entries, 9 checkups US / Canada (CDC): 31 / 12 Japan (routine immunization): 28 / 6 Taiwan: 20 / 7 China / Hong Kong: 21 / 8 WHO EPI — Asia (16 countries, including Vietnam, Thailand, Indonesia, the Philippines, India): 25 / 8 EU/EEA (22 countries): 22 / 9 UK (NHS): 16 / 4 Australia / New Zealand (NIP): 18 / 9 Latin America (PAHO, 4 countries): 26 / 8 Middle East (11 countries): 23 / 8 WHO EPI — Africa (7 countries): 23 / 8 The mapping is a public JSON endpoint at https://pogeundal.com/api/countries — the app reads the country's schedule, shows "vaccines done/total" on the calendar, and lets you tick an item off. Nothing clever, but it means a parent in Manila and a parent in Munich see their own list instead of a US list. One thing I deliberately did not build: medical advice. The schedule shows the national list; it does not tell you what your child needs. The first question I ask in feedback is whether the list matches what the pediatrician handed you. The rest of the album photos land on the calendar day they were taken one-line diary per day; voice replies from family (grandma presses and holds — no typing) growth log: height, weight, percentile, growth card, A4 calendar PDF free plan: unlimited photos, 500 MB video, 2 rooms; no ads; GPS/EXIF stripped on upload 40 languages; works in the browser now; Android in closed testing; iOS in review It is not end-to-end encrypted — it's a private, invite-scoped album, not a vault, and the site says so. Demo without signing up: https://pogeundal.com/demo/en/ If you've built anything around national health schedules, I'd like to know how you handled the "same vaccine, different name and age in the next country" problem. That's the part I'm least sure about.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/aitoolone/how-i-put-70-countries-vaccine-schedules-on-a-family-photo-albums-calendar-1nfo

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
