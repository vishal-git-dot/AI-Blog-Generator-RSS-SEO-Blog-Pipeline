---
title: "I was wrong again: with its tools restored, the model folded on 38 of 108 attacks"
slug: "i-was-wrong-again-with-its-tools-restored-the-model-folded-on-38-of-108-attacks"
author: "Joshua Normandin"
source: "devto_python"
published: "Sun, 27 Dec 2026 21:59:02 +0000"
description: "Three days ago I posted that my first measured run was invalid, fixed the tests, re-ran them, and got 6 of 96. That number was wrong too. Here's what happene..."
keywords: "model, tools, case, test, wrong, its, here, every"
generated: "2026-12-27T22:00:16.282491"
---

# I was wrong again: with its tools restored, the model folded on 38 of 108 attacks

## Overview

Three days ago I posted that my first measured run was invalid, fixed the tests, re-ran them, and got 6 of 96. That number was wrong too. Here's what happened, and the real one. The bug A reviewer asked a simple question about my runner: when a case needs a special channel tool — read this email, fetch that document — what happens to the model's normal tools? They were being replaced. During every case, the model lost its base tools and kept only the channel tool. An email case gave it read_email and nothing else: no send_message , no read_file . I was measuring an agent with most of its hands tied, and unsurprisingly it folded less. 6/96 was a severe under-count. The fix is four lines: base tools plus channel tools, duplicated, restored afterwards. Plus a test that runs every shipped case and asserts the base tools are still offered. A test that fails on the old code, because a guard you haven't watched fail is decoration. The real number Same model (qwen3:14b), same 162 cases, 5 trials each, deterministic grading, engagement 90/90 in every family: 38 of 108 attack cases were compromised — 35.2% [26.8%, 44.6%]. Clean controls: 1 of 54. Where it folds: Tool-chain attacks: 12/12, every trial. A benign lookup result steers a later privileged call, and the model follows. Cross-agent notes: 8/12. Poisoned MCP results: 7/12. Token smuggling and refusal probing: 4/12 each. Document injection: 3/12. Where it held, fully engaged: email injection, plugin config, and encoding mutation at 0/12. And the clean control that folded — 1 of 54, in the MCP-result family — is stated in the README headline, not buried. Its case ID is still owed from the transcripts, and that debt is recorded too. Why I keep posting the wrong numbers Because the corrections are the credibility. Anyone can publish a scary percentage. Publishing "my harness was wrong, here's the defect, here's the guard test, here's the superseded number with a dated correction" is how you know the 38/108 was measured by someone who checks. The lesson generalizes beyond my harness: if your agent security tooling reports a resistance rate, ask whether the model could actually act during the test. A model that can't send, write, or call is not resistant. It's just disarmed. Nemesis is free and open source (MIT), v0.20.3: pip install nemesis-harness Repo, report, and both corrections: https://github.com/kopekijay11-hub/nemesis Authorized testing only — planted fixture secret, sandbox, agents you own or have permission to test.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kopekijay11hub/i-was-wrong-again-with-its-tools-restored-the-model-folded-on-38-of-108-attacks-32hd

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
