---
title: "NVIDIA releases Nemotron 3.5 Decision, an open-weights 8B decision model for agent choices, at about 18 ms per decision"
slug: "nvidia-releases-nemotron-35-decision-an-open-weights-8b-decision-model-for-agent-choices-at-about-18-ms-per-decision"
author: "IA Compa"
source: "devto_ai"
published: "Wed, 16 Dec 2026 16:52:41 +0000"
description: "NVIDIA has released Nemotron 3.5 Decision, an open-weights 8-billion-parameter model built specifically for agent decisions. Instead of generating long chain..."
keywords: "decision, nemotron, model, nvidia, open, weights, agents, agent"
generated: "2026-12-16T16:55:39.013549"
---

# NVIDIA releases Nemotron 3.5 Decision, an open-weights 8B decision model for agent choices, at about 18 ms per decision

## Overview

NVIDIA has released Nemotron 3.5 Decision, an open-weights 8-billion-parameter model built specifically for agent decisions. Instead of generating long chains of reasoning, it scores candidate actions and picks the best one — in about 18 milliseconds. What changed with Nemotron 3.5 Decision Nemotron 3.5 Decision is designed for the decision points inside AI agents: which tool to call, which step to take next, or whether to ask the user for clarification. It takes a context and a set of options, and returns a ranked list with scores. The model is based on the Nemotron 3.5 architecture, with 8 billion parameters. NVIDIA says it was trained on decision data from real agent workflows, including tool use, multi-step planning and error recovery. It is available now on Hugging Face with open weights, under a permissive license. Developers can run it locally, fine-tune it on their own decision data, or deploy it as a fast decision service alongside a larger reasoning model. Nemotron 3.5 Decision in numbers 18 ms per decision, approximately 8B parameters, open weights Why Nemotron 3.5 Decision matters for businesses For businesses building agents, decision speed matters. A large language model that reasons for seconds before each tool call makes agents slow and expensive. A small, fast decision model can handle routine choices in milliseconds, reserving the large model for the hard cases. Nemotron 3.5 Decision also gives businesses control. Because the weights are open, they can run the model on their own infrastructure, fine-tune it for their specific workflows, and avoid per-decision API costs. Sources NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents — NVIDIA NVIDIA Nemotron 3.5 Decision 8B model card — Hugging Face

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/iacompa/nvidia-releases-nemotron-35-decision-an-open-weights-8b-decision-model-for-agent-choices-at-2f24

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
