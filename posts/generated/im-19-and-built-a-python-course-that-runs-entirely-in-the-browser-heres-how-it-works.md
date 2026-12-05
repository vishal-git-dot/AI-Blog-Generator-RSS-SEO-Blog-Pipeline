---
title: "I'm 19 and built a Python course that runs entirely in the browser. Here's how it works"
slug: "im-19-and-built-a-python-course-that-runs-entirely-in-the-browser-heres-how-it-works"
author: "Paul Nercessian"
source: "devto_python"
published: "Sat, 05 Dec 2026 06:56:52 +0000"
description: "I'm an IB student in Dubai. A few months ago I started teaching a small weekly Python class to friends, and the same thing kept happening every week. Someone..."
keywords: "you, python, few, first, run, people, each, page"
generated: "2026-12-05T07:00:30.572814"
---

# I'm 19 and built a Python course that runs entirely in the browser. Here's how it works

## Overview

I'm an IB student in Dubai. A few months ago I started teaching a small weekly Python class to friends, and the same thing kept happening every week. Someone would get stuck installing Python, or they'd learn print() and loops and then have no idea what to build next. So I built a learning site in my own style! Paul's Python Course , a free course that runs in the browser and goes from your first print() to writing a neural network from scratch and training a tiny GPT. This post is about how it works under the hood, what I got wrong, and what I'd do differently. The Clocktower The course is set in an old clocktower with nine floors. Each floor teaches you something new Floor What you learn Ground floor, the Workshop Foundations 1 to 3 Fluent Python, real-world programs, algorithms 4 to 6 Data science, machine learning, deep learning 7 Reinforcement learning (you train a crab to race) Roof Capstones and a portfolio There are 116 projects planned. Each one has the same five steps: a short brief from one of the characters, a few small lessons, fixing a bug in someone else's code, building it yourself against tests, and "shipping" it to your shelf, where you can download it or push it to GitHub. The characters are my real friends, drawn in pixel art. It was honestly pretty wholesome seeing them so happy from having their own characters. Running Python in the browser The first floor needs no install and no account, you literally open the page and press Run. I did this with Pyodide. A few things I learned Load Python only when someone presses Run. The runtime is a big download. Loading it for every visitor made the home page slow for the many people who just look around and leave. Now it only starts on the first Run, and by the time you open Project 1 it's already ready. Tests run client side. Each Build step has tests that run against your code in the browser, with a hint ladder that gets more specific each time you're stuck. The site itself React front end, exported as static HTML , so every public page is fast and readable by search engines without running JavaScript. Supabase for accounts and saved progress. Guests keep progress in their own browser until they sign up. Hosted on Cloudflare and rebuilt on every push. Its own cookie-free analytics : no trackers and no consent banner on the free path. The stats page counts real people only (nothing is counted until the page sees a mouse move, tap or key press), which removed about 600 bot visits from my numbers in a single morning. What the numbers taught me I launched on Reddit and Hacker News and got a few hundred visits a day for three days. Then it dropped to a few dozen. A few things the data showed: 96% of visitors left without running any code. The home page talked about the course instead of letting you try it. I put a small editor with a Run button right under the headline, and the share of people starting Project 1 went from about 3% to 16%. People who get past the first few minutes stay. In Project 1, almost everyone who reached step 3 finished. Most drop-offs happened in the first two minutes, before people ever pressed Run, so I shortened the start. Search visitors are the best visitors. Visitors from Google signed up and shipped projects at many times the rate of Reddit or Hacker News visitors. Shorts on autopilot The site has a Daily Bug which is a small broken program you fix each day (kind of like Wordle but for code). I wanted to turn those into YouTube Shorts without editing videos every day, so now A GitHub Action runs every morning, picks yesterday's bug, and runs the buggy and fixed code to get the real output, and renders a vertical video with Python (Pillow for frames, ffmpeg for encoding, and a soundtrack generated in code so there are no licence issues). The video goes onto the site, with an RSS feed entry. A Zapier workflow watches the feed and uploads each new Short to YouTube. It only ever uses bugs whose day has passed, so it never spoils the daily puzzle. The first five Shorts got 1.2k views each in their first few days. What I'd do differently Measure from day one. I had no analytics at launch and guessed wrong about where people were dropping off. Let people try before you explain. A Run button is wayyyy better than paragraphs. Build the boring trust pages early. Privacy, terms and a working contact page matter more than I expected. Try it out! The course: paulspythoncourse.com (the whole site is fully free, and the first floor needs no account) Today's bug: paulspythoncourse.com/bug I'd really like feedback, especially from people who teach beginners. Thank you!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/bouwles/im-19-and-built-a-python-course-that-runs-entirely-in-the-browser-heres-how-it-works-2fij

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
