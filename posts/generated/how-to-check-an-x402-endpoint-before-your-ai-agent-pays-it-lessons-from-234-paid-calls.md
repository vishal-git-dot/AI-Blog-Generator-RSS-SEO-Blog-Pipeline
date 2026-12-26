---
title: "How to check an x402 endpoint before your AI agent pays it: lessons from 234 paid calls"
slug: "how-to-check-an-x402-endpoint-before-your-ai-agent-pays-it-lessons-from-234-paid-calls"
author: "LMX Labs"
source: "devto_ai"
published: "Sat, 26 Dec 2026 21:23:37 +0000"
description: "Before your agent pays an x402 endpoint, request it once without paying and compare the price, network and payTo in its 402 with the listing. That catches a ..."
keywords: "before, can, you, wrong, what, check, agent, answer"
generated: "2026-12-26T21:35:20.228589"
---

# How to check an x402 endpoint before your AI agent pays it: lessons from 234 paid calls

## Overview

Before your agent pays an x402 endpoint, request it once without paying and compare the price, network and payTo in its 402 with the listing. That catches a lot, but it can't tell you whether the answer you pay for will be right. In October we tested that second part. We paid 83 x402 services like an ordinary buyer would, 234 calls for about $2.62 in USDC on Base, and checked the answers. Some were wrong. So was our grader, four times. Why I started paying strangers I run LMX Labs. I was building a different project when I had another developer test my endpoint, and they broke it. What I learned from that one independent test was more valuable than anything I've built. It found problems I wouldn't even have thought to check. So I think the most useful thing a seller can get is someone outside testing whether their endpoint works. On the flip side, before an agent or anyone else buys something, they should be able to see an independent test, so they know what they're buying is high quality and worth it. I believe this is the bottleneck of the agentic economy. What to check before your agent pays Read the live 402, not the listing. Compare the price, network and payTo before you sign. Send bad input on purpose. Try a malformed address. The answer should be an error or "unknown", never "clear". Keep the request, response and transaction together. You can't dispute a wrong answer without all three. Treat "couldn't check" as its own result. Folding it into "passed" hides the problem. How a check works Write the question and the expected answer before paying. The reference is something we can look up ourselves, such as a chain read at a recorded block or the current OFAC list. Make the paid call. Save the request, response, timing and payment. Grade the response against the answer rule. If it fails, pay again. It only counts as wrong if the second call misses the same way. Tell the seller privately, then retest. Timeouts, server errors and unconfirmed payments don't count against the seller. We skipped anything with side effects (swaps, transfers, bookings), anything over $1 a call, and anything where "good" is a matter of opinion. What we found 7 of 77 cases were confirmed wrong. That's 9%, but the denominator matters. Another 37 were inconclusive, meaning we couldn't call them right or wrong. Counting only the 40 we could decide, it's 7 of 40, or 17.5%. Neither number is a rate for the whole market. We drew mostly from highly rated services, we wrote the cases, and 77 is a small sample. Sanctions screens were the most worrying group. We tested 10: 2 cleared an address that is on the current OFAC list. 2 answered "clear" for input that isn't an address at all. The second one is easy to miss. If a screen can't parse its input, "clear" is the worst thing it can say. An agent reads that as permission to go ahead. Prices and payees drift away from their listings. Separately, we compared 10,070 directory listings with what the live endpoint asked for. 754 disagreed on price, network or payee. Most looked like stale listings, not seller faults, but an agent that trusts the listing still gets a surprise. Sellers fix things when you tell them. Five fixed a problem after a private note. We confirmed three by retest, and two were reported by the seller. One had been charging 10× its listed price. Four times our grader was wrong We caught these before publishing any of the results, and told the sellers affected. 1. We matched payments by time window. With calls close together, a record twice got pinned to a different call's transaction. Fix: match on the payment's unique on-chain nonce. 2. We read delivery before the chain confirmed. Calls that had settled were labeled as if they hadn't. Fix: wait for confirmation, then regrade and keep the original grade on file. 3. We compared fields that are meant to change. Some services sign every response, so the signature differs each time. We marked correct answers as failures. Fix: leave signatures out of the comparison. 4. We blamed a scraper for the page it scraped. It returned repeated text, and we flagged it. The source page repeats that text. Fix: compare against the source HTML. All four would have made a seller look worse than they were. If you're building something similar, assume your first "failure" is your own bug until a second method agrees. What we still don't know We don't have enough decided cases to give a fair wrong-answer rate for each category. And 37 inconclusive cases out of 77 is too many, so writing cases that can actually be decided is the next thing to fix. The full pilot report has the method and limits. There's also a guide with code for the unpaid checks. How do you check a paid response when there's no public source of truth to compare it with? That's the part we haven't solved, and we'd like to hear what others are doing.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/lmxlabs/how-to-check-an-x402-endpoint-before-your-ai-agent-pays-it-lessons-from-234-paid-calls-2h75

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
