---
title: "ShiftProof: The van is back at North. Would you accept the old QR?"
slug: "shiftproof-the-van-is-back-at-north-would-you-accept-the-old-qr"
author: "吉冠鼎"
source: "devto_ai"
published: "Wed, 23 Dec 2026 05:22:59 +0000"
description: "This is a submission for the OpenClaw Challenge: Round 2 . What it does OpenClaw has already issued a handoff slip that someone can act on. Then the instruct..."
keywords: "north, test, message, sender, maya, check, two, openclaw"
generated: "2026-12-23T05:32:52.592137"
---

# ShiftProof: The van is back at North. Would you accept the old QR?

## Overview

This is a submission for the OpenClaw Challenge: Round 2 . What it does OpenClaw has already issued a handoff slip that someone can act on. Then the instructions change. How do you invalidate the old slip, update only the affected tasks and keep someone without permission from reassigning the work? I chose a food pantry for this test. A driver has a QR code for the North gate. I kept the message identical and changed just the sender. Switch the pickup to South. North is canceled. Who sent it? Qwen suggests What happens to the original North QR? Sofia, a volunteer South Still valid Maya, the dispatch lead South Replaced The result I care about is that Qwen suggests South both times . Only Maya has permission to reroute the pickup. I kept an unrelated task in the test, too. Dev must still have the storage key, whoever sent the message. Watch the 42-second demo · Check the two codes yourself How it works I separated the job of understanding a message from the authority to act on it. Local Qwen reads the message without seeing the sender’s role. OpenClaw runs a fixed sequence of MCP tools to inspect the update, read the relevant tasks, apply the proposal and verify the slips. ShiftProof checks the sender’s role and the instruction revision. The recorded shift gets its sender from a local Matrix room. My next test was to take the first slip back to the gate after every change. If the van moves from North to South and then back to North, should the first screenshot work again? The trickiest message came later. Maya wanted the gate from the last time something blocked the road. Qwen picked the farmers market. With the list reversed, it picked the market again. There was also a charity bike ride. Checking each reason separately showed that both fit. ShiftProof left the route alone. Maya clarified that she meant the ride. This time OpenClaw made an extra call, read_assignment , for approval E005 . It returned North and the original code’s status, REPLACED . Maya approved a fresh North slip. The driver’s first screenshot still failed. Demo Watch the sandbox run (MP4, 42 seconds) or choose Watch 42s in the interactive replay . Watch the number under North gate . The first screenshot says van-9 . The new one says van-15 . Try switching between them before and after cancellation. The clip combines a recorded Matrix shift, a separate live two-sender run and a worker browser check. The accounts are fictional, the clicks are scripted and waiting time is cut. The replay shows recorded responses. It does not run a model or check a live pass. Track Workshop Wonders. When a job changes, the next person needs to know which instruction still applies. That comes up in dispatch, shift handoffs and approval queues. I wanted to know where a model earned its place over fixed rules. I chose to count mistakes in both directions. Opening the wrong approval can expose an unrelated assignment. Missing the right one sends the dispatcher back to the chat. The test paired each of 144 questions with two approval histories. Both searches had to find the right source and value, or stop if no source fit. The workflow got 108 pairs right. Fixed rules on the same Gateway got 39. The best of 28 offline rule variants got 42. There’s a tradeoff. The model workflow opened seven unsupported assignments and missed 41 valid ones. For short orders the best fixed method even edged it out, 123 complete forms to 122 out of 168. These were developer-written English cases. I haven’t measured staff time savings. Setup Open the recorded shift . No account or installation is needed. In Switch senders , choose Maya, then Sofia. Open 4 tool calls to compare the proposal and the permission check. In Find approval , choose Charity cycling event , then See extra call . Look for read_assignment and E005 . In Check slips , compare the two North codes and select See cancellation . See worker check shows the lookup from the driver's side. The live sandbox runs on an Apple Silicon Mac with Node.js 24 and Docker. The recording includes a separate test where the same edited message runs on two fresh shifts. The replay exposes the tool receipts under Receipts . The local ledger uses one writer and searches the six most recent approved reasons per task. Credits I wrote the original project brief in Chinese, defined the handoff rules and designed the two-sender experiment. I set the acceptance criteria for stale slips, unrelated tasks and historical lookups. I used OpenAI Codex for repetitive coding tasks such as automating test runs and checking tool receipts. The ledger and reviewer were built during this challenge. OpenClaw runs the tools. Model responses come from Qwen3-4B-Instruct-2507 via Unsloth’s GGUF and llama.cpp . The sandbox uses Synapse , Kazuhiko Arase’s QR generator and jsQR . Playwright, Chrome, Python and FFmpeg produced the recording. No paid model service is required.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/jzewsidamxgq/shiftproof-the-van-is-back-at-north-would-you-accept-the-old-qr-4e0b

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
