---
title: "Stop picking one model for every request: Weave Router routes per call (Apache-2.0)"
slug: "stop-picking-one-model-for-every-request-weave-router-routes-per-call-apache-20"
author: "ryan2027"
source: "devto_ai"
published: "Sun, 13 Dec 2026 12:41:02 +0000"
description: "Most coding-agent setups make one decision up front — which model — and then pay that model's price for every trivial and every hard request alike. Weave Rou..."
keywords: "model, your, you, router, request, per, weave, can"
generated: "2026-12-13T12:46:47.105306"
---

# Stop picking one model for every request: Weave Router routes per call (Apache-2.0)

## Overview

Most coding-agent setups make one decision up front — which model — and then pay that model's price for every trivial and every hard request alike. Weave Router, an Apache-2.0 project trending on GitHub today, moves that decision to per-request: it is a proxy that sits in front of your tool and selects a model for each API call. How it works, per the official repo: It speaks the Anthropic, OpenAI and Gemini APIs, so existing tools can point at it without a rewrite. Streaming, tool calls and vision are supported. An HMM classifier policy chooses among the models you enable. There is also a POST /v1/route endpoint that returns the routing decision only, without sending anything to a model — handy for inspecting what it would pick before you trust it with real traffic. Two ways to run it: the hosted router, or self-hosted with your own provider keys. The installer ( npx @weave-os/router , Node 18+) can configure Claude Code, Codex, Copilot, opencode or pi for you, and can switch a tool back to its previous provider. The honest caveats are right there in the README, which I appreciate: Self-hosting needs Docker, Go 1.26+ and a provider API key, and runs the router plus Postgres with a local dashboard. The one-command local stack uses a stub classifier and fixed credentials. The maintainers say it plainly: try it on your machine, don't deploy it. Production self-hosting has its own guide. The self-hosted HMM is a barebones, frozen version of the policy — no training, no online learning, no registry. The managed service is where the learning version lives. Note what the repo does not claim: no savings percentage in the README. Whether per-request routing actually cuts your bill depends on your workload mix, and the project ships a session cost guide so you can measure it on your own usage instead of trusting a headline number. OpenTelemetry tracing is built in if you want the routing decisions in your own observability stack. Repo: https://github.com/weave-os/router Question for builders: would you let a classifier pick the model per request, or do you want a human-set rule for which tasks get the expensive model?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ryan2027/stop-picking-one-model-for-every-request-weave-router-routes-per-call-apache-20-29fl

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
