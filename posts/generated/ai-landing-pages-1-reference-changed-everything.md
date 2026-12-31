---
title: "AI Landing Pages: 1 Reference Changed Everything"
slug: "ai-landing-pages-1-reference-changed-everything"
author: "Zainul Mutaqin"
source: "devto_webdev"
published: "Thu, 31 Dec 2026 23:18:50 +0000"
description: "Yesterday morning I made an AI build the same landing page twice. Same brief, same model, back to back. One run got words only. The other got words plus a de..."
keywords: "reference, one, same, page, model, brief, got, hero"
generated: "2026-12-31T23:19:33.404210"
---

# AI Landing Pages: 1 Reference Changed Everything

## Overview

Yesterday morning I made an AI build the same landing page twice. Same brief, same model, back to back. One run got words only. The other got words plus a design reference. I expected a difference. I didn't expect a different class of page. The brief Northloop, a fictional AI meeting-notes tool. Records calls, writes summaries, pulls out decisions and action items, syncs them to Linear and Slack. Starter $12, Team $24. Hero, social proof, features, how it works, pricing, FAQ, final CTA, footer. One self-contained HTML file, responsive, no external images. Version A got exactly that and nothing else — that was the point, an honest control. Version B got the same brief plus one full-page HTML reference and a skill I wrote that makes the agent extract the reference's design DNA before building: type scale, spacing tokens, color roles, section rhythm, component anatomy, motion behavior. Then it builds. Then a script audits the output against that DNA and flags where it drifted. A: prompt only My first reaction was "huh, that's fine." Green, cream, clean. Nothing overlaps. Mobile works. The whole file is 18 KB. Look at it for ten more seconds, though. Centered hero. Pill badge. Three feature cards, same size, same radius, same everything. A pricing table that could belong to any SaaS on earth. This is what AI slop looks like in 2027 — not broken, not ugly. Default. The model reached for the average of everything it has seen, and the average is beige. B: with a reference Slate monochrome. Big light type stretched wide at weight 300. Panels layered on panels with thin bright rims. Sections that change density instead of marching down the page at one rhythm. A waveform in the hero that keeps reappearing, thinner each time, until it's just ruled lines under the decisions. It doesn't look like the reference, either. The reference sells file transfer; this sells meeting notes. Different composition, different content, no borrowed images. What carried over is the system underneath: a 1240px grid, section spacing from 96 to 176px, hero type from 40 to 76px, one color family where each shade has a job instead of a gradient picked because gradients read as "tech." The audit scored it 76 out of 100, all ten gates passing, no sideways scroll on a phone. I kept the 76 in the article on purpose. It isn't perfect, and now the imperfections are specific, which means they're fixable. "Make it more premium" is not an instruction. "Your H2 sits 4px under the reference scale" is. What actually changed The model was never the bottleneck. Same model both runs. The input changed and the output changed class. A reference works because it's a spec wearing a costume. "Premium, modern, clean" gives an agent nothing to hold on to. Numbers do. When it knows the spacing token, the type scale, which gray is text and which is border, it stops improvising and starts executing. One reference, not ten. I've tried mixing and got collages — hero from one site, cards from another, footer from a third, none of them speaking to each other. One coherent system in, one coherent page out. The audit mattered more than I expected. Agents drift. Halfway down a long page they start rounding corners differently, inventing a new gray, centering things that were left-aligned. A script comparing tokens catches that. Part of taste, it turns out, is just consistency enforced by something that doesn't get bored. One experiment, one reference, one model — I won't pretend this settles it for every brief. But it settled the question I actually had: the generic look wasn't the model's ceiling. It was my input. Try it The reference behind version B is in a free sample: one full-page reference plus the prompt I use with agents that don't support skills. https://zainulmutaqin.gumroad.com/l/qmpjj Disclosure, since this is also where I sell the thing: Tastefile is my product — 43 references plus the skill — and this article was drafted with AI help from my experiment notes. The screenshots are unedited. Same brief, same model. Judge the difference yourself. What do you give your AI before it builds — a prompt, or a reference?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/zainulmutaqin/ai-landing-pages-1-reference-changed-everything-79n

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
