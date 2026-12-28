---
title: "Split an Agent Workflow into Search, Decision, and Action"
slug: "split-an-agent-workflow-into-search-decision-and-action"
author: "Ethan Zhou"
source: "devto_python"
published: "Mon, 28 Dec 2026 15:45:01 +0000"
description: "Stage What belongs here? What should it return? Search Finding possible matches Candidates and their attributes Decision Applying constraints and preferences..."
keywords: "hotel, rate, agent, search, email, before, what, here"
generated: "2026-12-28T15:59:50.586258"
---

# Split an Agent Workflow into Search, Decision, and Action

## Overview

Stage What belongs here? What should it return? Search Finding possible matches Candidates and their attributes Decision Applying constraints and preferences A selection or a reason to stop Action Executing an authorized request An outcome the application can verify Here's a perfectly reasonable request for an AI agent: Find me a refundable hotel under $200 and send the best option to my manager. Here's a slightly less reasonable way to implement it: agent . run ( user_request , tools = all_available_tools ) Somewhere inside that call, three very different jobs need to happen. And only one of them should have access to your email account. Search: What did you find? Suppose we give the agent this simulated input: one night in Chicago, one adult, a $200 budget including taxes, and free cancellation until noon the day before arrival. Our simulated search returns three hotels: Hotel Starting price A $145 B $168 C $182 Which one should we recommend? We have absolutely no idea. We know which hotel has the lowest starting price. We haven't established whether that price buys anything the traveler actually wants. This is where a surprisingly consequential shortcut creeps into agent code: best_option = results [ 0 ] Congratulations. Your search provider just inherited your company's travel policy. What a hotel search leaves unanswered Luluway illustrates why the distinction matters. Its hotel search finds candidates using criteria such as destination, dates, occupancy, and budget. It returns starting prices that help narrow the field. For a shortlisted hotel, Luluway provides room and rate-plan details. Filters help surface the relevant terms, including cancellation conditions. Verification of a selected rate checks current availability and the tax-inclusive total. In our example, the application needs that information before it can defend a recommendation. Sending the recommendation belongs to a separate email integration. Decision: Which option qualifies? Let's give those same three hotels some simulated rate details : Hotel A costs $159 including taxes. The rate is nonrefundable. Hotel B costs $194 including taxes. Free cancellation ends at 6 p.m. the day before arrival. Hotel C costs $211 including taxes. Free cancellation extends through check-in. Hotel B qualifies. How much reasoning does the model need to do here? eligible = [ rate for rate in verified_rates if rate . available and rate . total_usd < 200 and rate . free_cancel_until is not None and rate . free_cancel_until >= required_deadline ] Assume the timestamps have already been normalized to the same time zone. The interesting part is what happens when eligible is empty. Does the agent quietly increase the budget? Relax the cancellation requirement? Pick the cheapest room anyway? Give the decision stage an explicit outcome for that situation: NO_MATCH . Now the application can ask which constraint the traveler is willing to change. Action: Did the email go out? Imagine the email service accepts our recommendation for Hotel B. Then the connection drops before the response reaches us. The agent sees a timeout. The manager might already be reading the email. This is a particularly bad time to rerun the entire workflow. Prices could change. Another hotel could qualify. Your manager could receive two different recommendations for the same trip. Persist the approved message and recipient before sending. Give the operation a stable identifier. Where the provider supports idempotency, reuse the same key on retries. Otherwise, reconcile an uncertain outcome before attempting another send. The architecture question You can implement all three stages in one process. Three agents are optional. Here's the question I'd ask during code review: Can we investigate a bad recommendation without sending another email? If answering that requires disconnecting the mail server, you've found a pretty good place to split the workflow. References Anthropic: Building effective agents AWS Builders' Library: Making retries safe with idempotent APIs Resend: Idempotency keys

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ethanzhou/split-an-agent-workflow-into-search-decision-and-action-1o9m

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
