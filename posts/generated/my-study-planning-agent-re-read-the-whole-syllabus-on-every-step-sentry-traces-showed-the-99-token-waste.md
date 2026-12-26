---
title: "My study-planning agent re-read the whole syllabus on every step. Sentry traces showed the 99% token waste."
slug: "my-study-planning-agent-re-read-the-whole-syllabus-on-every-step-sentry-traces-showed-the-99-token-waste"
author: "Pikerty Lvery"
source: "devto_python"
published: "Sat, 26 Dec 2026 12:40:22 +0000"
description: "This is a submission for the Sentry Agent Tracing Challenge AI disclosure: I used AI tools to help build this agent, run measurements, and draft this post. T..."
keywords: "calls, tokens, tool, agent, sentry, buggy, deadline, fixed"
generated: "2026-12-26T12:43:38.836936"
---

# My study-planning agent re-read the whole syllabus on every step. Sentry traces showed the 99% token waste.

## Overview

This is a submission for the Sentry Agent Tracing Challenge AI disclosure: I used AI tools to help build this agent, run measurements, and draft this post. Traces verified in Sentry 2026-12-26: Explore Agents 2 runs, buggy deadline-scout-buggy-d00422e4 (6 LLM calls, 20K tokens), fixed deadline-scout-fixed-10d3d500 (3 calls, 179 tokens). What I Built Deadline Scout plans one week of coursework: lists six assignments, estimates effort, checks deadline conflicts, ranks by grade-weight per hour, writes a study plan. Plain Python loop, four tools, two modes same task same plan: --mode buggy v1, --mode fixed v2. Model is deterministic local simulation for zero-key demo; tool calls, token accounting from actual prompt text, latency, and every Sentry span are real. Optional real OpenAI-compatible endpoint via env vars. Demo Run: pip install "sentry-sdk==3.1.0"; python3 agent.py --mode both. Set SENTRY_DSN env to send traces. metric buggy fixed LLM calls 6 3 total tokens 20K 179 tool calls 43 14 tool errors 3 0 input tokens 20,098 113 wall 1.48s 0.07s Input tokens down 99.4%, plan unchanged. How I Traced My Agent with Sentry Manual Agent Tracing, sentry-sdk 3.1.0, DSN from environment only, traces_sample_rate=1.0, data_collection gen_ai inputs/outputs. Model calls gen_ai.chat spans with token usage; tool calls gen_ai.execute_tool spans; root gen_ai.invoke_agent; set_conversation_id per run so v1/v2 sit side by side in Explore Agents / Conversations. What the Traces Showed Prompt re-read whole syllabus every step (~3,300 input tokens per chat span). Re-ran every tool three times (estimate_effort x18, check_conflicts x18, no cache). Invented book_study_room tool, retried failure three times. Fixes: compact JSON state instead of raw context; cache tool results; validate tool names against allowlist. Regression test: identical plan, fraction of tokens, zero errors. Traces and Screenshots Buggy deadline-scout-buggy-d00422e4 — 6 LLM calls, 20K tokens, 1.48s Fixed deadline-scout-fixed-10d3d500 — 3 LLM calls, 179 tokens Bonus Wasted tokens, broken tool calls, and Conversations all showed up in one agent. A correct final answer is not evidence of a healthy agent; the trace tree is where cost becomes visible.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/pikerty_lvery/my-study-planning-agent-re-read-the-whole-syllabus-on-every-step-sentry-traces-showed-the-99-5e2l

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
