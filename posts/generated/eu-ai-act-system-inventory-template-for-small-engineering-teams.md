---
title: "EU AI Act System Inventory Template for Small Engineering Teams"
slug: "eu-ai-act-system-inventory-template-for-small-engineering-teams"
author: "KlaarKracht"
source: "devto_ai"
published: "Sun, 20 Dec 2026 11:44:49 +0000"
description: "If your team uses an LLM API, a coding copilot, or a few internal AI automations, the EU AI Act already applies to you in some form. You do not need a consul..."
keywords: "you, your, risk, system, one, what, team, review"
generated: "2026-12-20T11:52:00.540989"
---

# EU AI Act System Inventory Template for Small Engineering Teams

## Overview

If your team uses an LLM API, a coding copilot, or a few internal AI automations, the EU AI Act already applies to you in some form. You do not need a consulting firm to start. You need a list. This guide shows how a team of 5 to 50 engineers can build a lightweight AI system inventory in a spreadsheet in an afternoon. This is a practical overview, not legal advice. Why an inventory comes first Almost every obligation in the AI Act depends on knowing what you run: which risk tier a system falls in, who provides it, what data flows through it, and who is responsible. Without a register, you cannot answer a customer, an auditor, or your own CTO. With one, most questions take minutes. What counts as an AI system for your register Walk through these places and write down everything you find: LLM APIs called from your product (OpenAI, Anthropic, Mistral, Google, and so on) Coding copilots and IDE assistants used by developers Internal workflows : support triage, meeting summaries, document search, hiring or HR tooling Embedded vendor features : AI inside your CRM, helpdesk, or analytics tools Models you host yourself , including fine-tuned or open-weight ones Ask each team lead one question: "What AI do you use that I might not know about?" Shadow usage is the biggest gap in most small companies. The columns that matter Keep the sheet small. Ten columns is plenty: System name and a one-line purpose Owner (a named person, not a team) Provider and model or version Role : are you the provider, the deployer, or both? Risk tier : prohibited, high-risk, limited risk (transparency duties), or minimal risk Data flow : what goes in, what comes out, where it is processed, and whether personal data is involved Human oversight : who reviews outputs, and when can they override? Transparency notice : do users know they are talking to an AI or seeing generated content? Where is that stated? Contract and DPA status : signed, pending, or missing Last review date and next review date Export it as CSV if you want it in version control next to your code. Rough risk tiering without the jargon Most small teams will land in minimal or limited risk. Use this quick triage: Does the system make or strongly influence decisions about hiring, credit, education, or access to essential services? Treat it as potentially high-risk and get proper advice. Does it interact directly with people, or produce text, audio, or images they might mistake for human work? You likely need a transparency notice . Is it a spell checker, a code autocomplete, or an internal summarizer with human review? Usually minimal risk , but still list it. When in doubt, write the doubt in a notes column and revisit it. A one-afternoon process [ ] Block two hours with one engineer and one product person [ ] Scan code for AI provider SDKs and API keys in your secrets manager [ ] Check your expense and SaaS billing for AI subscriptions [ ] Send a three-question form to every team lead [ ] Fill in the ten columns for each system [ ] Mark the gaps: missing owner, missing DPA, missing transparency notice [ ] Assign each gap to a person with a date [ ] Put a recurring quarterly review in the calendar Keeping it alive An inventory goes stale fast. Add one line to your pull request template: "Does this change add or modify an AI system?" Add the register to your vendor onboarding checklist. Review it every quarter, and whenever a provider changes its terms or model. Useful next steps To see where your company stands, try the free quick-check at klaarkracht.nl/check/eu-ai-act-check . It takes a few minutes and points out the gaps worth fixing first. If you would rather start from ready-made Excel templates, you can find KlaarKracht's compliance toolkits at klaarkracht.nl . One-time purchase, no subscription. Start with the list. Everything else gets easier once you can see what you actually run.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/klaarkracht/eu-ai-act-system-inventory-template-for-small-engineering-teams-33n4

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
