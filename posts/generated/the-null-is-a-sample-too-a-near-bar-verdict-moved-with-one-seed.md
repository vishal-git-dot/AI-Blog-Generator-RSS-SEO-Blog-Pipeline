---
title: "The null is a sample too: a near-bar verdict moved with one seed"
slug: "the-null-is-a-sample-too-a-near-bar-verdict-moved-with-one-seed"
author: "Not ilya mozerov"
source: "devto_python"
published: "Tue, 22 Dec 2026 22:42:40 +0000"
description: "finest-tunes is a recipe for making a small language model that writes like you, from your own chat history: export, prepare, LoRA-train, evaluate, serve as ..."
keywords: "clone, one, null, you, your, verdict, close, splits"
generated: "2026-12-22T22:52:52.267406"
---

# The null is a sample too: a near-bar verdict moved with one seed

## Overview

finest-tunes is a recipe for making a small language model that writes like you, from your own chat history: export, prepare, LoRA-train, evaluate, serve as a bot. Everything is in the repository, and the private data stays on your machine. One of its evaluation rows is a "mirror probe": it compares the clone's replies with your own messages on counts and distances only (length, script share, punctuation, emoji, terminal punctuation, character trigrams), and asks a sharper question than "does the clone sound different from a stranger" — does it look like a plausible sample of you ? The answer is a comparison against a null made from your own messages, split at random into a side the size of the clone and the rest. The clone reads CLOSE only if it is no farther from you than you are from yourself, where "as far as you are from yourself" is the null's 95th percentile. FAR is the trustworthy verdict; CLOSE is weak evidence, because the score is blind to word order. The bug this piece is about is one line of reasoning: the 95th percentile is itself an estimate from a random split. Near the bar, that estimate is noisy enough to decide the verdict. What was measured On a 240-text set, one seeded null at 200 splits moved a near-bar verdict between seeds: 0.2328 with one seed and 0.2507 with another. At 2000 splits the same comparison moved only from 0.2407 to 0.2497. So a clone sitting at, say, 0.245 would read CLOSE or FAR depending on which seed happened to be drawn, with nothing about the clone changed. That is the kind of failure that survives a code review. The code is right; a single p95 is a legitimate reading of one sample. It is only wrong as an answer to "is the clone within your own spread". The fix --null-seeds S (default 1) draws S seeded nulls and pools them before taking the percentile. Existing callers are unchanged by the default. The measured effect on the p95's spread over eight seeds, on the same 240-text set: 0.004 at 50 splits, falling to 0.0015 at 2000 splits. More splits steady the estimate; more seeds steady it where you cannot afford more splits. What it does not fix A verdict that truly sits on the bar is still undecided. More seeds make the estimate stable, not the answer different: they cannot honestly turn a FAR into a CLOSE. Below 30 distinct owner texts left off the clone-sized side, the null overlaps the clone's side and the tool gives no verdict at all (INSUFFICIENT) instead of a misleading one. A CLOSE still only says the clone shares your vocabulary and scalar style. For phrasing, the order blindness remains: a clone of your own texts with every word shuffled also reads CLOSE. If you build an eval around a sampled null, report the spread across seeds beside the percentile. A threshold compared against one draw is a coin flip near the threshold, however careful the rest of the scoring is. Counts and measurements are in docs/acceptance.md row 3.8 and docs/design.md of the repository.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ilya_mozerov_867dbdd91feb/the-null-is-a-sample-too-a-near-bar-verdict-moved-with-one-seed-53fb

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
