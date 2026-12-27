---
title: "My Harvest Agent Burned 53k Tokens to Sell Rice: Debugging PanenGuard with Sentry Agent Tracing"
slug: "my-harvest-agent-burned-53k-tokens-to-sell-rice-debugging-panenguard-with-sentry-agent-tracing"
author: "itsarceliara"
source: "devto_ai"
published: "Sun, 27 Dec 2026 12:52:38 +0000"
description: "This is a submission for the Sentry Agent Tracing Challenge What I Built PanenGuard is a small harvest-logistics agent for farmers in West Java, Indonesia. G..."
keywords: "tool, agent, tokens, fixed, calls, sentry, model, spans"
generated: "2026-12-27T12:55:13.460258"
---

# My Harvest Agent Burned 53k Tokens to Sell Rice: Debugging PanenGuard with Sentry Agent Tracing

## Overview

This is a submission for the Sentry Agent Tracing Challenge What I Built PanenGuard is a small harvest-logistics agent for farmers in West Java, Indonesia. Given a crop, a city, a distance, and a weight, it plans the sale: it looks up the market price, checks rain risk, prices the truck, and confirms warehouse space, then recommends whether to sell today or wait. It runs four tools ( price_lookup , weather_risk , transport_cost , storage_capacity ) across six scripted scenarios (rice, chili, corn, and coffee around Garut, Bandung, Cianjur, and Tasikmalaya). The planner is a deterministic offline harness standing in for an LLM, so the benchmark is free and reproducible with no API key; it emits exactly the span shape a real model integration would, including token usage on every model call. Token counts are estimated from prompt length, and latency includes a small token-proportional delay. Demo Demo video (36s, faceless screen recording of the buggy-vs-fixed run): Watch the demo Code Run it with pip install sentry-sdk , set your own SENTRY_DSN environment variable, then python agent.py --mode both . How I Traced My Agent with Sentry PanenGuard uses the official Python SDK ( sentry-sdk 3.1.0) with manual GenAI instrumentation on the free Developer plan: sentry_sdk . init ( dsn = os . environ [ "SENTRY_DSN" ] , traces_sample_rate = 1.0 , data_collection = { "gen_ai" : { "inputs" : True , "outputs" : True } } , ) Every run emits the three-layer hierarchy Sentry's Agents dashboard expects: gen_ai.invoke_agent — one root span per scenario, with gen_ai.agent.name and a conversation ID gen_ai.chat — one child per model call, with gen_ai.request.model and gen_ai.usage.input_tokens / output_tokens / total_tokens gen_ai.execute_tool — sibling spans per tool call, with tool name, JSON arguments, JSON result, and status = error plus error.type on failure Model and tool spans are siblings under the agent root, so model latency never includes tool execution time. What the Traces Showed 1. How the agent performs Metric (6 scenarios) Buggy v1 Fixed v2 Change LLM calls 42 12 -71% Tool calls 42 24 -43% Tool errors 18 0 -100% Total tokens 53,068 7,785 -85% Wall time 1.63s 0.57s -65% Est. cost @ $3/1M tokens $0.159 $0.023 -85% The answers did not change. A typical fixed run: "800kg rice in Garut: revenue Rp10,800,000, transport Rp177,000, net Rp10,623,000; sell today, rain risk high." 2. What went wrong Three bugs, all visible in the traces before they were visible in the output: Token explosion. The gen_ai.chat spans showed input tokens growing every turn: v1 resent the full season history plus a long system prompt on every call, and re-summarised after every tool call. Six scenarios cost 53k tokens to answer questions whose real content fits in a paragraph. A broken tool call, retried blindly. v1 asked price_lookup for rice_per_ton from a per-kilogram tool. The gen_ai.execute_tool spans showed 18 error spans — the same ValueError , retried three times per scenario, guaranteed to fail identically. Latency hiding in re-summaries. The invoke_agent root span showed most of the wall time was not tools or planning, but the interim summary calls between them. 3. How I fixed it Summary memory: send a 400-character rolling summary instead of the full history. Unit normalisation: convert kg/ton in the agent, never ask the tool for units it does not have. Cache + no blind retries: identical tool calls are served from cache; a deterministic error fails once, not three times. Two model calls per run: plan once, answer once. No interim summaries. Result: same decisions, 85% fewer tokens, zero tool errors. Traces and Screenshots All 12 runs (6 buggy + 6 fixed) landed in Sentry Explore > Agents as one trace: 12 agent runs, 54 LLM calls, 66 tool calls, 18 errors, 60,853 total tokens (53,068 buggy + 7,785 fixed). Buggy runs took ~270ms each; fixed runs ~95ms. The Agent Activity timeline shows the bug directly: three identical failing price_lookup crop: "rice_per_ton" tool spans in a row, each preceded by a 1.2K-token chat span re-sending the full history. The tool dashboard confirms it in aggregate: price_lookup had 30 requests and 18 errors — every error was the same unit mismatch, and the fixed version contributed zero of them. Bonus Broken tool calls and wasted tokens were the whole story here: 18 identical error spans from one unit mismatch, and 45k tokens spent re-reading history the agent had already summarised. Both were invisible from the final answers — the output looked fine while the traces were screaming.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/itsarceliara/my-harvest-agent-burned-53k-tokens-to-sell-rice-debugging-panenguard-with-sentry-agent-tracing-caf

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
