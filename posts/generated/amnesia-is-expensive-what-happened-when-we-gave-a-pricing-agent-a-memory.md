---
title: "Amnesia is expensive: what happened when we gave a pricing agent a memory"
slug: "amnesia-is-expensive-what-happened-when-we-gave-a-pricing-agent-a-memory"
author: "Sai Rishitha"
source: "devto_python"
published: "Sat, 19 Dec 2026 16:41:51 +0000"
description: "What happened when we gave a pricing agent a memory and handed it 34 pushbacks Say you raise a customer's price by 8% and they reply, "that's too much." A re..."
keywords: "memory, agent, what, exception, account, went, baseline, accounts"
generated: "2026-12-19T16:48:45.890987"
---

# Amnesia is expensive: what happened when we gave a pricing agent a memory

## Overview

What happened when we gave a pricing agent a memory and handed it 34 pushbacks Say you raise a customer's price by 8% and they reply, "that's too much." A rep with no notes gives them a discount. Next year, same email, same discount. By round three the customer isn't negotiating anymore. They're collecting. That rep is our baseline policy. On every pushback it hands over a 3.0-point exception, so an 8.0% increase becomes 5.0%. It never asks whether this customer has pushed back before, and it never asks whether they would have paid anyway. Enigroma is our attempt at a rep who keeps notes. Everything here runs on synthetic data: a simulator with 60 accounts (seed 1896) and an announced 8% increase rolled out in 3 waves. No real customers, no real revenue. We planted four behaviors in the accounts: quiet accepters, bluffers, flight risks and value responders. What the agent does For each pushback, the memory agent recalls the account's history and then picks one of three moves: hold the price, make a trade, or grant a time-limited exception. Any exception above 2.0 points needs a manager's approval. Every decision goes into an audit log and every concession into a ledger. It does not predict churn. Its resistance advice is qualitative, built from the account's last increase, and it never outputs a score. Wave 3 Waves 1 and 2 are baseline in both runs, with realization of 77.6% and 77.1%. Wave 3 is where the two policies split: 55 accounts, 34 pushbacks, seed 1896. Wave 3 Baseline Memory agent Realization 74.3% 88.4% Exception rate 61.8% 10.9% Average exception (points) 3.0 2.0 Trade rate 0% 41.8% Accounts lost 0 2 Revenue retained 105.9% (16,400,919) 105.5% (16,331,396) Look at the exception rows first. The baseline gave 34 exceptions above the 2.0-point limit. The memory agent gave one: account A004, 3.0 points, which went through manager approval. Across the 34 pushbacks it made 23 trades, 6 exceptions and 5 holds. The six exceptions were 3.0, 2.0, 2.0, 2.0, 1.0 and 2.0 points, which averages out to exactly 2.0. The learning curve is short but it's there. Baseline realization went 77.6, 77.1, 74.3. The memory agent went 77.6, 77.1, 88.4. Who it helped Bluffers moved the most, from 62.5% to 89.8%, with 3 holds, 10 trades and 2 exceptions. Value responders went from 62.5% to 80.5%. Quiet accepters were at 100% under both policies, so there was nothing to fix there. Flight risks are the uncomfortable row. They went from 62.5% to 65.0%. All 7 were offered a trade, and 2 of them left anyway. One account, in detail A003 is the account in our demo clip. In wave 2 the baseline policy gave it a 3.0-point exception: 5.0% instead of 8.0%, expiring 2027-01-15. The demo page for A003 shows real recalled memories and an account profile built from Hindsight, with 6 event lines parsed, 0 unparsed and 2 pushbacks. What ran on what This part matters, so here it is plainly. The wave 3 numbers above came from the local memory stand-in ( MEMORY_BACKEND=local , labeled "local fallback, not Hindsight"), with openai/gpt-oss-120b through Groq as the model. Real Hindsight 1.3.3, self-hosted on a laptop at localhost:8888, ran on a subset: 54 events for 10 of the 60 accounts. The full run had 267 events. On that live path the agent uses recall_account and account_profile . The reflect step failed under Groq's rate limits and isn't part of it. The free tier is why the subset is so small: 8,000 tokens per minute, about 200,000 per day, and about 3,900 tokens per retain. Hindsight Cloud wasn't an option because we had no credits, so the demo used the local server. If you want to look at the memory layer itself, start with the Hindsight repo , the Hindsight docs , or Vectorize's explainer on what agent memory is . What these numbers don't show Revenue retained is about 70,000 lower for the memory agent (16,331,396 against 16,400,919), because 2 accounts were lost. Realization went up and total revenue went slightly down. Both are true. Flight risks barely improved. This is one seed and 34 pushbacks, so it isn't a benchmark. The evaluation also ran before our resistance-advice change was merged. The biggest gap is that we don't have a control run: the same model with memory switched off. Until we do, we can't say how much of the jump from 74.3% to 88.4% comes from memory and how much comes from the model and the prompt. That run is the next thing we owe ourselves. Try it yourself The code is at github.com/sairishitha-2787/Enigroma . Rishitha built the simulator and evaluation, Vedha the memory layer, Karthik the agent loop and prompts, Samith approval, audit and backend, and Snehitha the frontend and demo. The test suite shows 229 passed and 1 skipped on origin/main . Amnesia is expensive. In our simulator, a policy that forgot every account handed out 34 exceptions above the limit, and one that remembered handed out 1. What we still can't say is how much of that gap is memory.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sai_rishitha/amnesia-is-expensive-what-happened-when-we-gave-a-pricing-agent-a-memory-187e

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
