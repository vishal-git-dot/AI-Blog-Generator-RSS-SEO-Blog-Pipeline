---
title: "My Agent Ordered 999 Chilies. Sentry Traces Showed Me Why."
slug: "my-agent-ordered-999-chilies-sentry-traces-showed-me-why"
author: "Noer Renand"
source: "devto_python"
published: "Tue, 22 Dec 2026 13:31:39 +0000"
description: "The agent WarungOps is a tiny restocking agent for a small Indonesian food stall (warung). It checks stock with tools ( check_stock , reorder ) and decides w..."
keywords: "agent, model, tool, run, reorder, cap, step, sentry"
generated: "2026-12-22T13:45:23.011482"
---

# My Agent Ordered 999 Chilies. Sentry Traces Showed Me Why.

## Overview

The agent WarungOps is a tiny restocking agent for a small Indonesian food stall (warung). It checks stock with tools ( check_stock , reorder ) and decides what to reorder. I instrumented every model call and tool call with Sentry Agent Tracing: gen_ai.invoke_agent for the run, gen_ai.chat spans for model calls (token usage attached), and gen_ai.execute_tool spans for tools. To keep traces reproducible without an API key, the model is a deterministic mock that reports token usage like a real call; the tool layer is real Python with a real safety cap. Code: https://github.com/cahmbengkok/warungops-agent What the traces showed Six runs landed in Sentry's Agents view. Each run: 4 LLM calls, 4 tool calls, 1,088 tokens , about 600 ms end to end. Tokens grow every step: 212 → 252 → 292 → 332 per model call. The full tool history is resent each step, so input tokens climb even though the task doesn't get harder. That's the wasted-token pattern: trimming history (or summarizing tool results) would cut the last step back toward ~212. Latency is model-bound: model spans run ~120 ms, tool spans ~30 ms, so roughly 80% of the ~600 ms run is model time, not tools. The bug: step 3 called reorder(chili, 999) and hit my safety cap ( reorder cap exceeded ). In the waterfall it's just a normal-looking gen_ai.execute_tool — reorder span; the failure only appears in the span's Output/Attributes ( {"ok": false, "error": "reorder cap exceeded"} , status internal_error ). The Agents table still shows Errors: 0 — a good lesson that a handled tool failure won't surface as an error count unless you also capture it as an issue. The fix The agent now treats the cap as a hard instruction constraint and does a validated retry: after the failed 999, the next step reorders 20 and succeeds, all visible in the same trace. Broken calls are caught and repaired inside one run instead of silently corrupting stock. Demo Repo: https://github.com/cahmbengkok/warungops-agent Run it: pip install "sentry-sdk==2.19.2" , set SENTRY_DSN , run python agent.py — traces appear under Explore → Agents.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/cahmbengkok/my-agent-ordered-999-chilies-sentry-traces-showed-me-why-2fmb

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
