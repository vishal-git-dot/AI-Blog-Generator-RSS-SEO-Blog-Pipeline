---
title: "We scored Claude, GPT and our own engine on houses that already sold"
slug: "we-scored-claude-gpt-and-our-own-engine-on-houses-that-already-sold"
author: "Trevor Rice"
source: "devto_ai"
published: "Fri, 01 Jan 2027 05:55:33 +0000"
description: "Disclosure: I'm the founder of Compr, one of the three systems in this benchmark. Pricing a house is a handy benchmark for an LLM with web search. The task i..."
keywords: "houses, claude, one, house, our, had, sale, when"
generated: "2027-01-01T06:07:51.975234"
---

# We scored Claude, GPT and our own engine on houses that already sold

## Overview

Disclosure: I'm the founder of Compr, one of the three systems in this benchmark. Pricing a house is a handy benchmark for an LLM with web search. The task is open-ended, and if the house later sells, the county records the right answer. We gave Claude Opus 5.5 the same houses our engine had priced. Each one had to be valued as of the original report date, using only sales that closed before it. The score was the median error against the recorded sale price. Round one: we lost On 20 sold houses, our old engine was off by a median 37%. Claude was off by 16% and was closer on 17 of the 20. Our misses had four causes: assuming average condition when there were no photos, trusting the seller's facts over county records, grading old listing photos as current, and holding back an offer when the square footage was unconfirmed. Round two: after the fixes Test set Compr Claude 29 houses with no unfair look for either side 13.5% 16.6% All 54 sold houses 16.0% 15.6% Each house in the 29-house set was scored with a calibration learned only from the other houses. The 54-house row includes houses where Claude found the sale online, and it is close to a tie. What the benchmark taught us Leakage is the whole game. GPT-6.2 Astra found the house's own later sale on 31 of 36 houses. If your eval answers are on the public web, a model with search can find them. Make it report when it does, and score those cases separately. Run it twice. On a second pass, Claude's value moved more than 10% on 18 of 36 houses. That run also had photos the first one lacked, so some of the change comes from the input. Check citations, not just answers. On one run, 52 of Claude's 198 comparable sales linked to a search results page instead of the sale. Throw out warm timings. A rerun that reuses earlier research looks much faster than it is. We only counted cold starts. The samples are small and we built one of the systems, so read it with that in mind. The full method, charts and our own bad misses are here: https://thecompr.ai/blog/can-ai-run-comps-case-study How do you handle leakage when your eval answers are searchable?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/trevor_rice/we-scored-claude-gpt-and-our-own-engine-on-houses-that-already-sold-1jdc

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
