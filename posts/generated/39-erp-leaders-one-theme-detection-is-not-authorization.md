---
title: "39 ERP leaders, one theme: detection is not authorization"
slug: "39-erp-leaders-one-theme-detection-is-not-authorization"
author: "Nadeem Waez"
source: "devto_ai"
published: "Tue, 29 Dec 2026 23:10:27 +0000"
description: "ERP News asked 39 business software leaders what 2027 looks like. Their answers, published 29 December, converge on something less exciting than automation a..."
keywords: "agent, not, more, work, records, erp, detection, like"
generated: "2026-12-29T23:18:10.907250"
---

# 39 ERP leaders, one theme: detection is not authorization

## Overview

ERP News asked 39 business software leaders what 2027 looks like. Their answers, published 29 December, converge on something less exciting than automation and more useful: AI will expand the work rather than shrink it, and the hard part is the control layer around it. Read the whole piece ( ERP News ) and a consistent architecture argument falls out. Finance teams are about to get more cases, not fewer, and each case now needs a path from detection to payment that a human can audit. Cheaper processing pulls more work in John Corley of Spanish Point Technologies makes the cleanest version of the point: a small royalty discrepancy that nobody investigated because investigation cost more than the discrepancy is now worth investigating. Pedro Andrade of Talkdesk extends it to the customer side, where personal agents chase billing issues people used to abandon. Lower unit cost does not reduce volume. It raises it, because the marginal case becomes economic. If you are sizing a finance team around a fixed transaction count, that assumption is about to be wrong in the direction of more work. Completion beats speed Andy Dignan of Five9 suggests two concrete checks: does the customer repeat the same request across channels, and do promised refunds match payments. Kendall Warson of Monk expects buyers to test how software handles altered contracts, incomplete information, and records changed by an employee while the agent is working. The design consequence is blunt. An agent that completes 90% of a task and leaves 10% that requires re-entering everything is a net loss, because the human pays twice: once to read the agent's output, once to redo the work. Instrument completion rate per task type, not throughput. Detection, correction, approval, payment Vijay Vidiyala of PairSoft describes invoice differences that require reviewing agreements, messages and receiving records, and insists the investigating system stay separate from approval authority. Donna Wilczek of Basware expects repeated checks of supplier bank details, including before money is sent. Four steps, four services: detection, correction, approval, payment. Collapsing them into one agent is how a wrong number reaches a bank account before anyone reads it. Data quality is the gate, not the cleanup task Chris Fisher of Orderwise at Forterro expects inaccurate ERP data and integration gaps to block warehouse automation. Natalia Parmenova of BeNeering puts procurement checks at request time, before the commitment creates a liability. Jack Cherkas of Syntax asks for agent records that identify managers, duties and access; Michael Bevilacqua of Adeptia wants agent actions traceable to their authorization and source records. That last pair is the governance layer most teams skip: an agent needs an identity, a permission scope and a traceable lineage, exactly like a user. Without it, "the agent did it" is the only audit answer available, and that answer is worthless in a review. What to do before widening permissions Make reversibility a precondition. Any action without a defined inverse stays behind human approval. Separate finder from approver. Two identities, two scopes, two records. Gate on data quality. Run the agent only on records that pass validation, and log which version it read. Measure completion and rework. A fast agent that creates re-entry work is a slow agent with better marketing. Why this matters more outside large enterprises In markets where e-invoicing is the primary audit trail, like Jordan and the Gulf, the record is the compliance artifact. An agent that writes into the ledger without leaving a traceable decision is not an efficiency gain, it is an audit finding. That is the constraint systems like Miskora, the ERP/POS Okazora builds for shops and clinics here, are measured against: can the system prove who did what, and when, not how many features it advertises. Closing The 39 forecasts are not a warning about AI replacing accountants. They are a spec for the control layer: separate the steps, make actions reversible, give agents identity, and measure whether the work actually finished. Teams that build that layer will get the savings. Teams that skip it will get more work, faster.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nwa3ez/39-erp-leaders-one-theme-detection-is-not-authorization-3c6j

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
