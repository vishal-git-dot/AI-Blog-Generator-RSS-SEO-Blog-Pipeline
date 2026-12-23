---
title: "Step 21: Your codebase decides what you did not say"
slug: "step-21-your-codebase-decides-what-you-did-not-say"
author: "Remy Loubradou"
source: "devto_ai"
published: "Wed, 23 Dec 2026 22:36:00 +0000"
description: "I don't read the code my agents write. Step 21 of what makes that hold: My docs got harder to read with every edit, and no instruction of mine had asked for ..."
keywords: "code, your, one, what, nobody, you, not, read"
generated: "2026-12-23T22:43:58.274622"
---

# Step 21: Your codebase decides what you did not say

## Overview

I don't read the code my agents write. Step 21 of what makes that hold: My docs got harder to read with every edit, and no instruction of mine had asked for that. An instruction covers one subject, and the agent takes every other choice from your code. Nobody decides those choices, so read them and keep only the ones you want copied. In Birgitta Böckeler's grid of guides and sensors, a guide is what the agent reads before it acts, and an inferential guide is one that a model interprets. Your instructions are one, and so is your codebase. The series' map: https://lesecretairedefernand.co/en/tech/mapping-your-attention-to-free-it/ How it happens. Agents follow the code around them. In a study from ETH Zurich, Claude Code and Codex were asked why they had written vulnerable code. In 76.5% of their answers, they named a similar piece of code that was already in the repository. https://arxiv.org/abs/2611.11455 Where the code has no precedent, the agent writes what the model usually writes. That choice then stays in the code, and the next change copies it. Nobody chose it, and nobody checked it. I measured it on my own docs. Across 25 pages that were edited again and again, inserted clauses rose from 62 to 98 per 100 sentences. An inserted clause packs a second idea into a sentence. Nobody chose that density, and it built up one edit at a time. OpenAI saw the same where Codex wrote every line. In their words, Codex "replicates patterns that already exist in the repository", "even uneven or suboptimal ones". Their team used to spend every Friday on the cleanup, which was 20% of their week. https://openai.com/index/harness-engineering/ In practice: read the choices in each change that no instruction of yours named keep the ones you want as an example that the agent will find turn what must hold into a check in your AGENTS.md, name an old pattern that is still everywhere as one not to copy There is a limit. The copying is measured, but two steps of my reasoning are not. Nobody has measured how much of a change no instruction covers, or how far the model's habits are from good practice. At best, your code ends up consistent with itself. Consistent is not the same as good practice, and you never decided either. One step a day of the harness I put around my agents, in the order I added them.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/lbdremy/step-21-your-codebase-decides-what-you-did-not-say-5ca9

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
