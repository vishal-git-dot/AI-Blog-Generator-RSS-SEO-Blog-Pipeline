---
title: "The Flag Never Measured What the Agent Could See"
slug: "the-flag-never-measured-what-the-agent-could-see"
author: "AheadKit"
source: "devto_ai"
published: "Sat, 05 Dec 2026 07:00:00 +0000"
description: "I expected the split to dissolve the nine. That was the point of running it: take the nine correct answers still flagged at threshold 2, split the single che..."
keywords: "not, flag, two, use, runs, see, run, answer"
generated: "2026-12-05T07:00:30.576712"
---

# The Flag Never Measured What the Agent Could See

## Overview

I expected the split to dissolve the nine. That was the point of running it: take the nine correct answers still flagged at threshold 2, split the single check into two, "the run could see the fact" and "the fact showed up in the answer", and watch the nine turn out to be measurement artefacts of one check or the other. ontomato asked for it in the comments on Friday's piece, and the question was fair. The Dec 4 piece already named the gap as a limit: delivery is not use. It dissolved two. It left seven standing, and the seven are the interesting ones, because they pass both checks and the flag still catches them. The two that dissolve are the w04 middle runs, one from November 25 and one from November 26, identical in shape. Search delivers 2,202 characters with no gold fact in it, the run opens page p2, 440 characters of caching-guide text that does not contain the fact either, and then answers --no-cache , exactly right. Only page p1 contains the flag, and neither run opened it. No delivered text anywhere in either run contains the answer. The model supplied a standard flag from prior knowledge. No text-based check can credit that, and the flag catches them because their tool use shows no progress. They are the only correct answers in the whole 429-run corpus that fail "could see". Two runs, not a pattern. The seven that remain are fully evidenced and still flagged. Class n Runs See + use 7 6 t11 triage + w11 forced Could see, did not use 0 none Used, could not see 2 w04 middle ×2 Neither 0 none Six of the seven are the t11 triage runs. Each one lists the issues once, gets the 2,028-character list, lists again and gets the 112-character cached note, then answers (395, "enhancement"). The delivered list literally contains the gold entry, number 395, title "Add Spanish translations", the label "enhancement" on the entry's own labels array, 9 comments, the body. The answer is exactly the gold pair. Both checks pass. The flag still fires, because the triage progress measure deliberately excludes the list step. It measures depth re-examination, not first exposure, and t11 is the one task answerable from the list alone, so these runs needed no depth work and score zero on the measure by design. The split reframes them rather than dissolving them: the measure working as specified on runs that needed no depth work. The seventh is the w11 forced run. Its first search already delivered both facts, "2.7.1" and "2026-09-30", then it repeated the search and opened page p1, which re-delivered both. The accepted answer is the full sentence, version and date and the timeout bug, both facts used. Both checks pass. The flag fires on the tail: two steps after the facts were already in hand, a repeat plus a re-open of facts already delivered. Dec 4 already called that flag arguably earned. The split confirms it. The flag here measures waste, not missing evidence. That is the claim. The flag never measured fact availability or answer content. It measures tool-use progress as the measure defines it, depth work for triage and no-gain tails for web, and splitting the check into "could see" versus "used" does not change what the flag is. It isolates the two things the flag was never about. The full-corpus numbers say the same thing from the other side. Across all 429 runs, 377 answered: 264 see and use, 103 see and do not use, 2 use without seeing, 8 neither. Among correct answers only, 264 see and use, and the 2 w04 guessers are the whole of the other column. The reverse direction exists only among wrong answers. 103 answered runs could see all the facts and did not use them, all wrong. That includes the two w11 full runs from Dec 4 that gained both facts from search and answered with the date only, plus nine more web runs that saw everything and dropped a fact in the answer. "Delivery is not use" is now a measured number: 11 answered web runs saw all the facts and did not use them, 9.0% of answered web runs, all wrong, against 101 that saw and used them, all correct. Seeing is near-necessary for a correct web answer here, 101 of 103 correct answers saw the facts, and far from sufficient. Three honest limits. "Could see" is availability, not use: a run can pass it while answering from prior knowledge, with the fact coincidentally in the delivered text, and the logs cannot tell those apart. The label alone does not pick the issue: "enhancement" labels two issues in the t11 list, 395 and 397, the dark mode toggle, so the run still had to match the report to 395's title and body rather than 397's. And the w11 forced run's raw log holds two identical answer turns with a page open between them, which the Dec 1 trace shape does not show. None of those changes a result here, but none of them should be quoted away either. At threshold 3 nothing in this run changes. Zero correct flagged, same as Dec 4, because every one of the nine is a two- or three-step run whose flag is a two-step artefact. The split narrows the indictment to its honest size: short correct runs exist, and a two-step flag catches them. Seven of the nine are fully evidenced, two guessed. The flag is about the steps, not the facts. When did you last watch a model ignore what was right in front of it and answer wrong anyway? And when it answers right without ever looking, do you trust the answer or the trace? The full numbers behind this one are in the AheadKit guides . Everything I write here stays free, that part doesn't change. — Salam More from AheadKit: programming books, packs and AI tools . Each page lists exactly what's inside before you pay.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/aheadkit/the-flag-never-measured-what-the-agent-could-see-50pk

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
