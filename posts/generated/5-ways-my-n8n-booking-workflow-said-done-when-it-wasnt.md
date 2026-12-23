---
title: "5 ways my n8n booking workflow said "done" when it wasn't"
slug: "5-ways-my-n8n-booking-workflow-said-done-when-it-wasnt"
author: "Operator AI"
source: "devto_ai"
published: "Wed, 23 Dec 2026 05:26:26 +0000"
description: "An AI agent says "you're booked". The n8n run is green. But is the event really in the calendar? This week I tested that with n8n and a real Google Calendar,..."
keywords: "booking, calendar, you, workflow, event, only, fix, check"
generated: "2026-12-23T05:32:52.590774"
---

# 5 ways my n8n booking workflow said "done" when it wasn't

## Overview

An AI agent says "you're booked". The n8n run is green. But is the event really in the calendar? This week I tested that with n8n and a real Google Calendar, using made-up bookings. Here are five things that went wrong or could have fooled me. 1. The record said booked, the calendar was empty I had the wrong calendar ID. Google answered 404 and no event was created, but my own record already had the booking in it. If you only look at your record, everything looks fine. Fix: check that the calendar exists before booking, and stop with a clear error if it doesn't. 2. The booking was there, hours off n8n uses New York time by default, and I hadn't changed it. The event was created without any error, at the wrong hour. Fix: set the time zone in the workflow settings, and compare the start time in the calendar with the time you expected. 3. It was fine, then it disappeared One booking passed the first check. Later I deleted the event by hand, like a person could do by mistake. The workflow that made the booking never knew. Fix: don't check once. Keep checking until the booking starts. 4. A real cancel looks the same as a lost booking In both cases the event is just not there. The calendar can't tell you if it was on purpose. Fix: write the cancel down when it happens. Then a cancelled booking stays quiet, and a lost one sends an alert. 5. My own alert email said "All clear" This one hurt. A booking was still missing, but it wasn't a new problem, so my daily summary said "All clear · still open: 1". Anyone reading only the subject would relax. Fix: say "All clear" only when nothing is open. Now it says "1 booking still open" and names it. What I took from this A green run means the steps ran. It doesn't mean the booking exists. "I couldn't check" is not the same as "it's fine". I mark it as unknown, never as done. Test your alerts with a real inbox, not only your workflow. I put these checks into a free n8n template: https://operator-ai-3o2.pages.dev It's early, and it covers Google Calendar only. How do you find out that a booking failed: do you check, or does the customer tell you? I ran these tests myself. I used AI to help build the workflow and write this post.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/operatorai/5-ways-my-n8n-booking-workflow-said-done-when-it-wasnt-2k9c

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
