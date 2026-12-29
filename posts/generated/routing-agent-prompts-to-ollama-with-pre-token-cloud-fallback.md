---
title: "Routing agent prompts to Ollama with pre-token cloud fallback"
slug: "routing-agent-prompts-to-ollama-with-pre-token-cloud-fallback"
author: "PerryLink"
source: "devto_ai"
published: "Tue, 29 Dec 2026 01:30:00 +0000"
description: "Automatic cloud fallback sounds convenient until a prompt tagged for local-only image offloading silently leaks to a remote API, or a 10-minute local context..."
keywords: "local, dsh, routing, openai, fallback, compaction, deepseek, harness"
generated: "2026-12-29T01:38:24.707946"
---

# Routing agent prompts to Ollama with pre-token cloud fallback

## Overview

Automatic cloud fallback sounds convenient until a prompt tagged for local-only image offloading silently leaks to a remote API, or a 10-minute local context compaction gets killed by the same 30-second timeout meant for interactive chat. dsh-local-ai connects DeepSeek Harness to local Ollama and OpenAI-compatible servers (LM Studio, vLLM, llama.cpp --server ) while drawing hard lines around fallback timing, compaction deadlines, concurrency queues, and approval-gated model mutations. This post is part of the **Building for DeepSeek Harness * series. DeepSeek Harness (DSH) is an open-source agent harness built on an everything-is-a-plugin architecture; it is in developer preview. dsh-local-ai is an unofficial community plugin, not affiliated with or endorsed by DeepSeek. I am its author and maintainer.* How it works First-class LlmAdapter registration plus reusable OpenAI-compat backends. The plugin registers ollama on ctx.llm.registerAdapter (streaming /api/chat NDJSON) and mounts any configured OpenAI-compatible local server under openai:<name> using one shared /v1/chat/completions SSE adapter. Non-short-circuiting llm/stream routing with a privacy exception. Listening on Cordis llm/stream , the plugin passes requests through next() whenever route is empty (the default) or no rule matches. The first matching rule—by purpose ( compaction , session-title ), case-insensitive keywords , or always: true —routes locally. If the local server fails before emitting the first token, the request falls back to the cloud via next() —except for IMAGE_OFFLOAD_REQUIRED , which is re-thrown so local-only image offload traffic never silently escapes to a cloud provider. Isolated compaction timeout and bounded concurrency queue. Interactive calls default to requestTimeoutMs: 30000 , while purpose: compaction gets its own compactionTimeoutMs: 1800000 (30 minutes) so large local context summaries do not abort early. Each local provider enforces maxConcurrentRequests: 2 with compaction queued ahead of chat and a queueTimeoutMs: 30000 fallback deadline ( cordis.patch.yml , lines 15–25). Approval-gated model management and output sanitization. ollama_pull and ollama_remove require host approval ( modelChangeApproval: true , failing closed if unavailable or not allowed-once ). Health checks, model listings, and errors strip URL userinfo, secret query parameters, and control characters before returning to the model. Here is the core routing and timeout section of cordis.patch.yml (lines 8–25, 63): - insert : - id : perrylink-local-ai name : dsh-local-ai config : baseURL : http://127.0.0.1:11434 requestTimeoutMs : 30000 compactionTimeoutMs : 1800000 maxConcurrentRequests : 2 queueTimeoutMs : 30000 route : [ ] Proof docs/assets/dsh-local-ai-tool-card-2026-12-13.png (captured 2026-12-13 on DSH dsh-v0.3.0-rc.1 Web UI from real ollama_list , ollama_show , and ollama_health output; repo-recorded claim) shows 3 local models totaling 6.6 GB ( llama3.2:3b running, 3.2B / Q4_K_M / context 131072 ) and a healthy local API ( v0.5.1 ). Source: docs/assets/dsh-local-ai-tool-card-2026-12-13.png (captured 2026-12-13 on DSH dsh-v0.3.0-rc.1 ). The repository also runs vitest with V8 coverage (enforcing a 90/80/90/90 coverage floor via .coverage-floor.json , repo-recorded claim), oxlint , dual tsc checks, and dsh-plugin-doctor K10–K13 checks, plus recorded failure-branch tests verifying that ollama_health returns api.ok: false ( connection refused ) and process.present: false when nothing is listening on 127.0.0.1:11434 . What it does not do No mid-stream fallback. Once a local backend emits its first token, subsequent stream errors pass through and cannot fall back to the cloud. No bundled models and no automatic routing by default. route starts as [] ; you must run Ollama or an OpenAI-compatible server yourself and either add routing rules or pick the local provider explicitly. Zero-dependency host-service reliance. ollama_pull and ollama_remove fail closed if no approval responder is present (unless modelChangeApproval: false is set), and OpenAI-compatible backends are documented as plain-text routing while non-vision Ollama models reject images with UNSUPPORTED_CONTENT . Not suitable when: You need zero-setup embedded inference weights, guaranteed mid-stream failover, or multimodal routing across OpenAI-compatible local servers. The transferable lesson: fallback logic is only safe when you specify both when it stops (first token emitted) and which errors must never fall back (privacy-bound local offload errors). Project links Install into a DeepSeek Harness profile: dsh plugin --profile web add dsh-local-ai Canonical repository: github.com/PerryLink/dsh-local-ai License: Apache-2.0. Compatibility from package.json ( v0.2.44 ): DeepSeek Harness >=0.3.0-rc.4 <0.4.0-0 , Node >=24.9.0 <25 . AI disclosure: this article was prepared with AI assistance.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/perrylink/routing-agent-prompts-to-ollama-with-pre-token-cloud-fallback-3na

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
