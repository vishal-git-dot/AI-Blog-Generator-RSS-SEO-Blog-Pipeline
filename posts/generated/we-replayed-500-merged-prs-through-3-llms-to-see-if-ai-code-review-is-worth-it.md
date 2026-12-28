---
title: "We Replayed 500 Merged PRs Through 3 LLMs to See If AI Code Review Is Worth It"
slug: "we-replayed-500-merged-prs-through-3-llms-to-see-if-ai-code-review-is-worth-it"
author: "Belinda Johnson"
source: "devto_ai"
published: "Mon, 28 Dec 2026 15:57:44 +0000"
description: "Every few months someone on our 14-person team asks why we don't put an LLM reviewer on GitHub PRs. The last two off-the-shelf bots we tried got muted inside..."
keywords: "prs, claude, sonnet, sol, our, haiku, two, comments"
generated: "2026-12-28T15:59:50.589368"
---

# We Replayed 500 Merged PRs Through 3 LLMs to See If AI Code Review Is Worth It

## Overview

Every few months someone on our 14-person team asks why we don't put an LLM reviewer on GitHub PRs. The last two off-the-shelf bots we tried got muted inside a week because they left six pedantic naming comments on a 40-line diff and missed an obvious race condition. Before building our own GitHub Action, I pulled 500 merged PRs from the last nine months across our Go API and Next.js app. Forty-three had caused a confirmed post-merge bug (nil derefs, bad SQL joins, stale React state, missing auth guards, broken webhook retries). I replayed all 500 through claude-haiku-5-5 , gpt-6.2-sol , and claude-sonnet-5-6 with the same prompt. Reviewing a bare git diff is pretty useless since the model can't see callers or struct types. Our replay script stripped lockfiles, generated protobufs, and snapshots, then bundled the diff with surrounding files for touched functions. Payloads averaged 2,000 cached rubric tokens ( 1.0M cache-read total), 12,000 diff/context tokens ( 6.0M uncached input), and 700 output tokens ( 0.35M output). We told every model to return findings: [] unless it spotted a real correctness, security, or data-loss bug: { "findings" : [ { "file" : "internal/billing/webhook.go" , "line" : 142 , "severity" : "high" , "issue" : "idempotency key check happens outside the DB transaction" , "fix" : "move SELECT ... FOR UPDATE inside tx before crediting balance" } ] } Two of us manually graded every comment. A bug only counted if the model nailed the file and root cause, not vague hand-waving nearby. Model Known Bugs Caught (of 43) Total Comments False Positives Official Cost (500 PRs) claude-haiku-5-5 17 (39.5%) 312 58% $0.79 gpt-6.2-sol 28 (65.1%) 164 34% $17.50 claude-sonnet-5-6 33 (76.7%) 129 22% $15.60 (Official math: Haiku $0.10/$0.50 + $0.01 cache read; Sonnet $2/$10 + $0.10 cache read; gpt-6.2-sol $2/$10 across 7.0M uncached input + 0.35M output.) Reading the failures told us more than the headline percentages. claude-haiku-5-5 spotted single-function missing error checks fine, yet fell apart whenever state crossed two files and dumped 181 noisy comments. Dirt cheap at 79 cents, way too loud to post on PRs. gpt-6.2-sol surprised me on backend Go, catching four SQL transaction and goroutine-leak bugs Sonnet walked right past. On frontend TypeScript it got annoying, inventing nullability edge cases Zod had already validated upstream. claude-sonnet-5-6 won mostly by shutting up. Leaving 129 comments across 500 PRs meant most clean diffs got zero bot noise, which is the only way devs keep reading automated reviews past week two. What We Shipped Our GitHub Action skips docs, lockfiles, and snapshots via path filters, runs a tiny claude-haiku-5-5 triage check on small PRs outside auth/ , billing/ , and migrations/ to see if stateful logic changed, and sends everything risky or flagged to claude-sonnet-5-6 . Live spend sits around $14/month . The sneaky bill was prompt tuning. Re-running 500 PRs twelve times on Sonnet plus six on Sol would've been ~$292 at list rates. We pointed offline replays (sanitized diffs only, live Action stays on Bedrock) at massivetokens.com , dropping a pass to $2.81 on Sonnet and ~$1.50 on Sol. It's been live a month and nobody has muted the bot yet, which honestly is the only metric I care about.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/belindaj8847/we-replayed-500-merged-prs-through-3-llms-to-see-if-ai-code-review-is-worth-it-1631

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
