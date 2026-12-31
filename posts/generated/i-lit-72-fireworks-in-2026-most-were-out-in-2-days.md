---
title: "I lit 72 fireworks in 2026. Most were out in 2 days."
slug: "i-lit-72-fireworks-in-2026-most-were-out-in-2-days"
author: "Rohit Purkait"
source: "devto_webdev"
published: "Thu, 31 Dec 2026 23:16:26 +0000"
description: "This is a submission for the DEV New Year Challenge: Build Your 2026 Archive What I Built I started 72 public projects in 2026. The typical one had commits o..."
keywords: "year, one, every, how, pot, spark, can, them"
generated: "2026-12-31T23:19:33.405452"
---

# I lit 72 fireworks in 2026. Most were out in 2 days.

## Overview

This is a submission for the DEV New Year Challenge: Build Your 2026 Archive What I Built I started 72 public projects in 2026. The typical one had commits on 2 days. I already wrote up the numbers this week, with a table and a dot plot. All true, and none of it looks like the year. The year looked like this: something goes up, it's bright, it's over, I light the next one. There's a Bengali firework that does exactly that. A tubri (তুবড়ি) is a clay pot packed with powder. You light the top and it throws up a fountain of sparks. Makardah, a village in Howrah, has held a contest for them , with judges on a rooftop scoring each one. So Tubri turns my year into that contest. Every project is a pot. Every commit is one spark. What the judges score What it means here How high it goes Commits How bright it burns GitHub stars How long it lasts Days I came back to it You scroll once around the ring, from January to December. Stop scrolling and the sparks stop in the air. Point at any one of them and you can read the commit. Who won Highest: smart-money-tape . 133 commits, 112 of them in four days. It has zero stars. Brightest: tastemaker , with 680. Longest: tastemaker again, with commits on 26 days. The other 71 have 4 stars between them. And then there's chithi , which reads bills and forwards aloud for my mom, who reads Bengali and not English. It's one commit. In the yard that's one small spark, in October, and then the pot is dark. One of the 72 is this site. Demo https://tubri.vercel.app Press Light the year and it plays by itself. Open The yard to sort the pots, open any of them, or drag through the year. Type your own GitHub name to light your 2026. No login, and nothing is stored. Code codeswithroh / tubri Every project I started in 2026 is a clay-pot firework. Every commit is one spark. Tubri Every project I started in 2026 is a clay-pot firework. Every commit is one spark. Open it · The year · The yard · Solana · Run it · Limits A tubri (তুবড়ি) is a Bengali firework: a clay pot packed with powder and lit from the top. Makardah village in Howrah has held a contest for them, scored from a rooftop. I used the same three scores on my own year. In the contest In my year How high it goes Commits in the project How bright it burns Stars on GitHub How long it lasts Days I came back to it Built for the DEV New Year Challenge . Contents The year The yard Where the year is kept How it works Run it Limits Credits The year Scroll walks you once around the ring, from January to December. A spark's position depends only on the date… View on GitHub How I Built It The data is my public git history: every public repo I created in 2026, minus forks. The sparks have no memory. Where a spark sits in the air depends on one number, the date you've scrolled to. The GPU works it out fresh on every frame and nothing is simulated. That's why you can scroll backwards and watch a fountain fall back into its pot. The whole year is 5,553 bytes. I wrote a small binary format for it. A spark is the minutes since the last one, whether it was mine, and the first four characters of its commit id. It's small enough to fit in a link too. Light your own year, copy the link, and the year is inside the link itself. One canvas does everything. The scroll and the yard are the same three.js scene with a different camera. The ring under the pots is drawn in a shader, loosely after alpona, the patterns people in Bengal paint on floors. What it can't do: Whether a pot was built for a contest is guessed from its README. I fixed a few by hand. GitHub allows 60 lookups an hour without a login, so for your year it shows up to 40 repos and the latest 100 commits in each. Prize Categories Best Use of Solana An archive its owner can edit later isn't much of an archive. Solana has a kind of account called an address lookup table. It holds up to 256 addresses of 32 bytes each, so that transactions can refer to them cheaply. It never checks that they're real addresses, so it will take 8,192 bytes of anything. It can also be frozen. A frozen table has no owner. Nobody can change it or close it, and that includes me. My whole year is in one: see it on the explorer There's no custom program and no server. The page asks Solana for that account, unpacks it, and draws every spark from the bytes that come back. It shows how long that took. If Solana doesn't answer, it falls back to a copy that ships with the page, and it says so. It's on devnet, Solana's test network, so it cost nothing. Devnet can be reset one day, which is what the copy is for.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/codeswithroh/i-lit-72-fireworks-in-2026-most-were-out-in-2-days-dje

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
