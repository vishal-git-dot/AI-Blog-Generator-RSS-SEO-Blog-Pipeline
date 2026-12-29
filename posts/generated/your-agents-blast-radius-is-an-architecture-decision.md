---
title: "Your agent's blast radius is an architecture decision"
slug: "your-agents-blast-radius-is-an-architecture-decision"
author: "Nadeem Waez"
source: "devto_ai"
published: "Tue, 29 Dec 2026 23:09:40 +0000"
description: "Two announcements on 29 December made the same point from opposite ends of the market: the interesting question about AI agents is no longer what they can an..."
keywords: "agent, not, can, where, you, what, record, same"
generated: "2026-12-29T23:18:10.908134"
---

# Your agent's blast radius is an architecture decision

## Overview

Two announcements on 29 December made the same point from opposite ends of the market: the interesting question about AI agents is no longer what they can answer, but where they are allowed to act. Coupa shipped a release that puts agents across procurement, finance, direct materials and supply chain, "inside guardrails customers set" ( Supply & Demand Chain Executive ). Its CTO, Ramana Lokanathan, framed the constraint plainly: leaders will only hand an agent real work when they trust it, which is why the guardrails sit inside the platform rather than in a policy document. The same day, Samsung Electronics began rolling out SPICA, its first workplace AI agent, to its DX division as a desktop app and a browser extension ( Seoul Economic Daily ). The distinction the report draws is the one that matters for anyone designing this: earlier generative AI answered questions, SPICA carries out assigned tasks. Both stories are about the same engineering problem. Once an agent acts, the system's blast radius is a design decision you either make deliberately or inherit by accident. What the shipped features actually guard Look at the specific agents in the Coupa release and a pattern appears. Each one is a place where a bad action is expensive: Policy at the cart page. A buying-policy agent turns policy into a real-time check at the point of purchase, warning the user on the cart page and routing them back before submission. The check moved to the moment the order becomes a commitment. 150-page document intake. Intelligent document processing now reads, splits and classifies invoices and complex documents up to 150 pages, up from 30, with no templates. More volume moves from a human's eyes to an exception queue. Payment batch approval. An agent approves, rejects or flags payment batches within limits the finance team sets; the vendor estimates an average of 100-plus working hours saved for AP teams. This is the highest-stakes of the set, because the error mode is money leaving to the wrong party. None of those are intelligence problems. They are control-flow problems: where does execution pause, who can resume it, and what evidence remains. Four patterns worth copying 1. Pre-commit checks, not post-hoc reports. A month-end report tells you what already happened. A guardrail at submission prevents the state change. If your agent's only check happens after the write, you have built an audit trail, not a control. 2. Reversibility as a first-class operation. Every action an agent can take should have a defined inverse, and the inverse should write its own record. If you cannot describe how to undo an action, it belongs behind an approval, not inside a loop. 3. Separation of detection and authorization. The system that finds an exception should not be the system that resolves it. This sounds like bureaucracy until you notice that a single agent that both finds and fixes a discrepancy has no moment where a human can disagree. 4. Exception queues sized for humans. If the agent pushes 2,000 decisions a day into a review queue, you have not automated the work, you have moved it. Design the queue around what one person can actually read, and let the agent auto-resolve the cases that are provably safe. Instrument the decisions, not just the actions The uncomfortable part of agent work is that the interesting data is not the output, it is the reason. Log the rule that fired, the record versions the agent read, the confidence band, and the identity it acted under. Samsung's approach of running an in-house model first and adding external models later suggests how enterprises will sequence this: the trust boundary is a product of the model choice and the surrounding permissions, not the model alone. Where this lands for smaller systems Most business software in the region is not a procurement suite. It is an ERP or a POS running a shop, a clinic, a small distributor, where the same invoice is the accounting record and the tax record. In that setting an agent that drafts a journal entry is fine; an agent that posts it without a named approver is not, because the audit trail is the product being sold. That is the constraint behind Miskora, the ERP/POS that Okazora builds for shops and clinics here: the invoice is not a printed page, it is a record that has to show who issued it, when, and at what price. Any agent writing into that record needs a defined stopping point, not a friendly disclaimer. The takeaway Agents moved from advising to acting in the same week on two continents. The teams that ship this well will not be the ones with the best model. They will be the ones who can answer three questions about every action their agent can take: where it stops, how it is undone, and who approved it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nwa3ez/your-agents-blast-radius-is-an-architecture-decision-14n2

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
