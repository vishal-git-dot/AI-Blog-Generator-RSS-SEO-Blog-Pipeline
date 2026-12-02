---
title: "Part 43: A reusable blueprint for multi-platform agents, and what I would do differently"
slug: "part-43-a-reusable-blueprint-for-multi-platform-agents-and-what-i-would-do-differently"
author: "Shakar Bisetty"
source: "devto_ai"
published: "Wed, 02 Dec 2026 01:42:03 +0000"
description: "Part 43 · One Agent, Five Platforms This is the last part of the series. Forty-two parts in, here's the checklist I'd reuse, five things that worked, five I'..."
keywords: "part, one, platform, series, build, five, parts, first"
generated: "2026-12-02T01:49:19.508940"
---

# Part 43: A reusable blueprint for multi-platform agents, and what I would do differently

## Overview

Part 43 · One Agent, Five Platforms This is the last part of the series. Forty-two parts in, here's the checklist I'd reuse, five things that worked, five I'd change, and where I'd start on Monday. Read this first: the series was documentation-only. No hands-on build was run, so the scores are provisional and the numbers in Parts 35, 36, 40 and 41 were illustrative. That's the first of the things I'd change. 1. The blueprint checklist Eight stages, in order. Each points to the parts that cover it. Pick the use case. Choose work with clear rules, real exceptions and a person who can approve ( Part 2 ). Draw the architecture once. Five layers, platform-neutral, so the platform is a choice and not a starting point ( Part 3 , Part 4 ). Decide the human gates. Where the agent stops and asks, and what happens when nobody answers ( Part 6 , Part 34 ). Design the tools once. One tool contract, named errors, read-only first, and no write without an approval_id ( Part 7 , Part 8 , Part 9 ). Write the golden set before you build. Thirty cases, including the boundary, the false positive and the embedded instruction ( Part 10 ). Build, and score with evidence. Same contract, same set, same rubric on every platform ( Part 5 , Parts 11 to 25). Govern it. Identity per agent, gateway policies, data residency and versioning ( Part 30 , Part 31 , Part 32 , Part 33 ). Run it. Evaluation, cost per invoice, one case ID across traces, alerts, a tested kill switch and a manual fallback ( Part 35 to Part 39 , Part 41 ). Then choose the platform by context, not by average ( Part 42 ). 2. Five things that worked The tool contract. Designing the tools once made five platforms comparable. Every build was designed around the same tools, so the differences were in the platforms, not the tools. The golden set first. Writing the 30 cases before any build meant "correct" was defined before anyone could argue about it. The approval check in the tool, not the prompt. APPROVAL_MISSING holds on every platform, whatever the model does. It's the line I'd keep if I kept only one. Blanks instead of guesses. Capping documentation-only scores at 4 and leaving blanks where there was no evidence kept the scorecard honest, even when it made SAP's column look thin. Saying what I couldn't find. "Not found in the docs I read" appears a lot in this series. It's more useful to a reader than a confident guess. 3. Five things I'd change Run one hands-on build early. Even one platform, end to end, by Part 12. Every score is capped, and the numbers in Parts 35, 36, 40 and 41 are illustrative, because I didn't. Get access before writing. The SAP Help Portal couldn't be read by my research tools, and that cost SAP two scores. A trial tenant and the right documentation access would have filled them. Measure, don't illustrate. Parts 35, 36, 40 and 41 had to use made-up numbers, clearly labelled. Real token counts and latencies would have made them far more useful. Run it earlier. Observability, failure modes and kill switches came in Parts 37 to 39. They belong next to the architecture, because they shape it. Date every score. Part 39 had to correct Part 37 about Foundry's stop action. A date and source on every score and claim would make corrections easier to see and trust. 4. Where to start on Monday If you're building your first agent across, or on, any of these platforms: Pick one exception type, with an approver who will work with you. Write the tool contract, read-only first, with named errors. Write 30 golden-set cases, including one that tries to talk the agent into posting. Put the approval check in the tool, and test it. Choose the platform by your context ( Part 42 ), and build it once, end to end. From day one: a case ID on every trace, and a pause-intake flag you've tried. Then measure, and write down what you find. That's the part this series couldn't do. 5. Thanks, and what's next Thanks to everyone who read, commented and voted along the way. This series built on Series 1 , which ended with a blueprint for agentic approval flows on one platform; this one tried to make that blueprint work on five. I haven't decided the next series yet. The obvious candidate is the hands-on builds this one couldn't do, but I'd rather hear from you first. What should the next series cover? This series described a reference build on a fictional company. It was documentation-only; no hands-on build was run, and the numbers in Parts 35, 36, 40 and 41 were illustrative. Views are my own.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/thasha/part-43-a-reusable-blueprint-for-multi-platform-agents-and-what-i-would-do-differently-1e0l

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
