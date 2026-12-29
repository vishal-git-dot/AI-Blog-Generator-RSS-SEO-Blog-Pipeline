---
title: "I put a 22-lesson finance course inside a single HTML file"
slug: "i-put-a-22-lesson-finance-course-inside-a-single-html-file"
author: "Ashraf elkashef"
source: "devto_webdev"
published: "Tue, 29 Dec 2026 23:08:50 +0000"
description: "I put a 22-lesson finance course inside a single HTML file Most personal finance apps are dashboards. They show you last month as a chart and let you sort tr..."
keywords: "file, they, you, what, one, course, journal, right"
generated: "2026-12-29T23:18:10.906340"
---

# I put a 22-lesson finance course inside a single HTML file

## Overview

I put a 22-lesson finance course inside a single HTML file Most personal finance apps are dashboards. They show you last month as a chart and let you sort transactions. That is useful if you already know what you are doing. It does not teach anyone anything. I wanted something closer to a course you can actually finish, ten minutes at a time. So I built one, and I made one deliberate choice: it ships as a single HTML file. What is inside 22 short lessons, each ending with a question and an explanation of the answer A placement test that sets the level, and a final exam A trade journal that records risk, stop-loss and how the user felt at entry A stats screen with expectancy, win rate and a plain-language read of what the numbers mean Seven practice scenarios that walk through real money decisions step by step Text-to-speech, so lessons can be listened to instead of read Full Arabic and English, one-tap switch, proper right-to-left layout Why one file No build step, no node_modules, no server. A buyer unzips it, double-clicks, and it runs. If they want it on their own site, they upload one file. Rebranding is a colour block and the text at the top of the file. For something meant to be resold, that constraint is worth more than any framework. Every dependency is another thing that breaks in two years, and another thing the buyer has to learn before they can change anything. The parts that were actually hard Right-to-left. Every screen exists in both directions. The honest fix was to keep content and layout separate so a language switch never rebuilds the DOM twice. State. Progress lives in localStorage. Lesson progress, exam answers and journal entries all have to survive a refresh and a language switch without drifting. The journal. Logging risk and stop-loss is easy. Asking the user how they felt, then showing them the relationship between feelings and results, is what turns it into a teaching tool instead of a spreadsheet. What I would do differently I would build the bilingual layer first. Retrofitting right-to-left into screens written left-to-right took longer than writing them again from scratch. Try it Live demo: https://teacher201040.github.io/-money-demo/ https://www.sellanycode.com/images/badge/available-on-sellanycode-light.svg The demo runs the first part of the course. The full version has all 22 lessons, the exam, the journal, the stats and the scenarios.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ashrafelkashef10/i-put-a-22-lesson-finance-course-inside-a-single-html-file-3of3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
