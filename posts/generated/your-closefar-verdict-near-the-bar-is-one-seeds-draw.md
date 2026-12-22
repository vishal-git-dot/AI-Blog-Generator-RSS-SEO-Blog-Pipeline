---
title: "Your CLOSE/FAR verdict near the bar is one seed's draw"
slug: "your-closefar-verdict-near-the-bar-is-one-seeds-draw"
author: "Not ilya mozerov"
source: "devto_ai"
published: "Tue, 22 Dec 2026 13:39:50 +0000"
description: "A style-similarity check gave a verdict: this clone is CLOSE to the owner's writing, or FAR from it. The bar it compares against is a p95 drawn from a random..."
keywords: "bar, verdict, clone, close, far, seed, one, owner"
generated: "2026-12-22T13:45:23.013482"
---

# Your CLOSE/FAR verdict near the bar is one seed's draw

## Overview

A style-similarity check gave a verdict: this clone is CLOSE to the owner's writing, or FAR from it. The bar it compares against is a p95 drawn from a random null, and that null is generated from a seed. So the bar is a sample . Near it, your verdict is a coin flip dressed as a measurement. We measured that on synthetic text, and the flip is real. The setup The check compares a clone's text set against the owner's, and decides CLOSE or FAR by where the clone's distance sits relative to the p95 of a null spread. The null is built by drawing a random side from the owner's texts and measuring it against the rest, seeded. One seed, one p95. The probe: 240 owner texts over a 10-word vocabulary, a 30-text clone of which k texts come from a disjoint 8-word vocabulary (so k controls how off-style the clone is), 20 seeds each, 40 random trials. What it found Far from the bar, the verdict is stable: fully owner-style clone: CLOSE in 30 of 30 seeds; 6 of 30 texts off-style: FAR in 0 of 30 seeds. At k=3 every trial sat on the line, and the seed alone flipped the answer: CLOSE in 10, 3, 10, 14, 5 and 9 of 20 seeds depending on the trial, with clone distances 0.1708-0.1803 against a p95 that moved 0.1622-0.1821 across seeds. Same clone. Same data. Different seed. Opposite verdict. What to do about it Two things a reader can take: Treat a verdict within a few percent of the bar as undecided. Report the distance and the bar beside the verdict, so a reader can see the margin themselves. "CLOSE at 0.171 against a bar of 0.169" is honest; "CLOSE" alone hides that the next seed could say FAR. Pin the bar's rules with tests, not its stability. The tests here keep the bar's rules fixed (the p95 is below the null's maximum, the floor top-up is applied). They cannot make a sampled bar stable; that is a property of the design, not of one draw. The general lesson is old and still gets skipped: a threshold estimated from a sample inherits that sample's variance, and a binary verdict discards it. If your check prints a verdict without the margin, it is hiding the one number that tells you whether to believe it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ilya_mozerov_867dbdd91feb/your-closefar-verdict-near-the-bar-is-one-seeds-draw-4ln3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
