---
title: "List vs Set in Python: the 7,257x number is not a constant"
slug: "list-vs-set-in-python-the-7257x-number-is-not-a-constant"
author: "Ship Stack"
source: "devto_python"
published: "Tue, 08 Dec 2026 00:47:23 +0000"
description: "The Short says one lookup on a list took 758.2 microseconds, one lookup on a set took 0.10 microseconds, and that is 7,257x. Those numbers are real. But the ..."
keywords: "list, set, you, not, microseconds, lookup, ratio, key"
generated: "2026-12-08T01:40:51.914604"
---

# List vs Set in Python: the 7,257x number is not a constant

## Overview

The Short says one lookup on a list took 758.2 microseconds, one lookup on a set took 0.10 microseconds, and that is 7,257x. Those numbers are real. But the ratio is not a property of lists and sets. It is a property of that list, at that size, with that key. I re-ran the comparison at four sizes to show what the 7,257x actually depends on. The measurement Membership test, x in container , where x is not in the container (worst case: the list has to scan everything). Best of several thousand repetitions, Python 3.10: n list set ratio 100 0.476 us 0.053 us 9x 1,000 4.253 us 0.051 us 84x 10,000 42.061 us 0.050 us 836x 100,000 455.848 us 0.056 us 8,194x The set does not get slower. It stays around 0.05 microseconds at every size, which is what O(1) looks like on a real machine. The list gets slower in a straight line, which is what O(n) looks like. The headline ratio is just however far apart those two lines happen to be at your n. At 100 items it is 9x, and 9x on a 0.4 microsecond operation is not worth restructuring code for. The 7,257x in the video sits in the same neighborhood as my 8,194x at 100,000 items, which is a good sign that both runs are measuring the same thing. The case where the list wins A list scan stops at the first match. If your key is at the front of the list, you pay almost nothing: best case (present at index 0, n=100,000): list 0.048 us, set 0.051 us, 0.9x The list is slightly faster. That is not a rounding artifact: the set has to hash the key and probe a table, and a single pointer comparison is cheaper than that. So "use a set for lookups" is only true when the key is somewhere in the middle or absent. If you are checking the most recently added item, or the first item in a short list, the list is already the right structure. What the set costs Nothing is free: list of 100,000 ints: 800,056 bytes set of 100,000 ints: 4,194,520 bytes (5.24x) dict of 100,000: 5,242,968 bytes building the set once: 2.68 ms The set takes 5.24 times the memory of the list for the same 100,000 integers, because it is a hash table with spare slots. And you pay 2.68 ms to build it. That gives a break-even you can actually use. At n=10,000 the list costs about 42 microseconds per miss and the set about 0.05, so you save roughly 42 microseconds per lookup. Building the set costs 2.68 ms, so you break even after about 64 lookups. At n=100,000 the saving is about 456 microseconds per lookup, so it pays back in about 6 lookups. At n=100 the saving is 0.4 microseconds, so you need about 6,300 lookups before the build pays for itself, and at that point the total time saved is still under 3 milliseconds. How I decide now One pass over a collection: keep the list. A hot path that does membership tests, where n is in the thousands and the keys are not at the front: build the set once, outside the loop. A handful of items, or a loop that runs a few dozen times: leave it alone. You will spend more time reading the diff than the code spends running. If the collection is also ordered and you iterate it, keep the list and build a set beside it for the checks, rather than replacing the list with a set and losing the order. The number that matters is not the ratio at someone else's n. It is the ratio at your n, multiplied by how many times you actually do the lookup. Every number here is from my own run on this machine; the 758.2 us, 0.10 us and 7,257x are from the video's run and are labeled as such. The narration in the video is an AI-generated voice.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/shipstackai/list-vs-set-in-python-the-7257x-number-is-not-a-constant-2hjd

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
