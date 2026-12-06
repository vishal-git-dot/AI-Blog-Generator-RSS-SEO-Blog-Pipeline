---
title: "Why I Moved AI Agent Rules Out of the System Prompt — Samad Kiyani"
slug: "why-i-moved-ai-agent-rules-out-of-the-system-prompt-samad-kiyani"
author: "Samad Kiyani"
source: "devto_ai"
published: "Sun, 06 Dec 2026 20:04:36 +0000"
description: "When you first wire up AI agents for real businesses — booking appointments for clinics, updating restaurant CRMs, or kicking off video render queues — it is..."
keywords: "model, only, moved, agent, rules, system, prompt, samad"
generated: "2026-12-06T20:11:16.743402"
---

# Why I Moved AI Agent Rules Out of the System Prompt — Samad Kiyani

## Overview

When you first wire up AI agents for real businesses — booking appointments for clinics, updating restaurant CRMs, or kicking off video render queues — it is tempting to put every safety rule inside the system prompt. You write a few strict paragraphs telling the model not to overwrite confirmed records, not to double-send messages, and to ask first if a field looks weird. It holds up nicely in local testing. Then real users show up. A caller pauses halfway through a sentence, a webhook sends an empty field, or a staff member edits the same row manually while an agent step is in flight. Even good models misread edge cases once context fills up. What actually stopped bad writes I stopped relying on prompts to enforce business rules and moved every non-negotiable check into the tool and API layer itself: Explicit state contracts: Write endpoints reject null overrides or stale version IDs instead of trusting the model to send clean JSON. Read-only defaults: Any diagnostic or lookup helper only queries; separate locked endpoints handle updates or outbound calls. Per-thread rate limits: Outbound reply tools track how many times an automated thread has pinged the same recipient so two bots cannot loop with each other. The surprise was how much simpler the prompts got afterward. Once the backend refuses bad state, the model only has to focus on understanding what the person actually asked for. I'm Samad Kiyani — I build custom apps, clinic & restaurant CRMs, AI calling workflows, and commercial video pipelines.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/samadkiyani/why-i-moved-ai-agent-rules-out-of-the-system-prompt-samad-kiyani-2lef

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
