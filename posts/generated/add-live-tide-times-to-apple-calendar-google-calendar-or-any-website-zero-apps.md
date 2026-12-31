---
title: "Add Live Tide Times to Apple Calendar, Google Calendar, or Any Website (Zero Apps)"
slug: "add-live-tide-times-to-apple-calendar-google-calendar-or-any-website-zero-apps"
author: "Charles Lennon"
source: "devto_webdev"
published: "Thu, 31 Dec 2026 14:00:16 +0000"
description: "Most coastal weather and tide apps want an install, push notification permissions, and a monthly subscription just to tell you when high water hits on Saturd..."
keywords: "calendar, tide, fish, logged, you, webcal, cloud, live"
generated: "2026-12-31T14:10:06.464377"
---

# Add Live Tide Times to Apple Calendar, Google Calendar, or Any Website (Zero Apps)

## Overview

Most coastal weather and tide apps want an install, push notification permissions, and a monthly subscription just to tell you when high water hits on Saturday morning. If you prefer open web standards that work inside tools you already use every day, every single one of the 418 UK & US coastal stations on Fish Logged exposes four zero-auth formats: Calendar subscription ( .ics / webcal:// ) for Apple Calendar, Google Calendar, and Outlook RSS feed ( .rss ) for feed readers, Slack/Discord bots, and Glance/Homepage dashboards 1-Line Ad-Free <iframe> Embed for sailing clubs, marinas, charter sites, and coastal blogs Plain JSON ( .json ) for scripts, Home Assistant, and microcontrollers 1. Subscribe in Apple or Google Calendar Use webcal:// so your calendar refreshes dynamically instead of importing a stale static snapshot: UK example (Brighton): webcal://fish.logged.cloud/tide/brighton.ics US example (San Diego): webcal://fish.logged.cloud/tide/us/san-diego.ics In Google Calendar , go to Other calendars -> From URL and paste the https:// version of the .ics link. In Apple Calendar , open File -> New Calendar Subscription and paste the webcal:// URL. 2. Drop a Clean Live Tide Widget on Any Website No scripts, no cookies, no ad banners inside the embed: <iframe src = "https://fish.logged.cloud/embed/tide/hastings" title = "Hastings Live Tide Times" width = "100%" height = "340" style = "border:0;border-radius:14px;overflow:hidden;" loading = "lazy" > </iframe> Customize any UK or US port with the live preview builder at https://fish.logged.cloud/embed/builder or grab JSON/RSS/iCal snippets at https://fish.logged.cloud/developers . Keep Independent Open Coastal Data Ad-Free Everything is free and built by one developer with no pop-up ads or tracking pixels. If these feeds save you time or power your club website, you can chip in on Ko-fi or GitHub Sponsors .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/charles_lennon/add-live-tide-times-to-apple-calendar-google-calendar-or-any-website-zero-apps-hlg

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
