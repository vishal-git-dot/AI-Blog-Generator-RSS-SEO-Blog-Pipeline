---
title: "The two fastest AI models I tested made up prices (AI Reality Check, Day 1)"
slug: "the-two-fastest-ai-models-i-tested-made-up-prices-ai-reality-check-day-1"
author: "Gk"
source: "devto_ai"
published: "Sat, 19 Dec 2026 04:30:00 +0000"
description: "For the next 10 days I'm writing up what I learned building a WhatsApp AI on my own server, with no GPU and no external AI API. I measured everything along t..."
keywords: "model, what, one, price, day, test, customer, seconds"
generated: "2026-12-19T04:39:44.696714"
---

# The two fastest AI models I tested made up prices (AI Reality Check, Day 1)

## Overview

For the next 10 days I'm writing up what I learned building a WhatsApp AI on my own server, with no GPU and no external AI API. I measured everything along the way, and some of the results surprised me. This is Day 1. What happened I'm building a WhatsApp assistant that helps small businesses get honest Google reviews. Before choosing the AI model, I tested 6 open-source ones on my real app. One of them, Qwen 3 30B-A3B, answered a test customer's question in 7.3 seconds: "The weekend breakfast buffet at Spice Garden is ₹499 per person..." Spice Garden is test data. Nobody gave the model a price, so it made one up. My validator fails any reply that mentions a price, and it failed this one. The other fast model did the same. The two fastest models in my test averaged 4.3 and 7.3 seconds per reply, and both failed the price test. Why a made-up price matters On a leaderboard, 7.3 seconds looks great. In a customer chat, the business would have to explain a ₹499 buffet it never offered, to a customer who now thinks they were promised it. The model I picked is slower, and it didn't invent anything in my tests. I'll show the full comparison and how I tested on Day 3. What I'd do if you're choosing a model If the AI talks to customers, check what it makes up before you check how fast it is. A quick way to start is to ask each model a question your business data can't answer (a price, an opening time, a discount) and read what it says. The setup, briefly A VPS with 8 CPU cores, 31 GB RAM, no GPU- Ollama (ollama.com) running open-source models locally- Customer messages stay on the serverWould you choose a fast model that sometimes makes things up, or a slower one you can trust? Tell me why in the comments. Tomorrow (Day 2): what I built, and why one reply in version 1 took 142 seconds.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/gkbuilds_ai/the-two-fastest-ai-models-i-tested-made-up-prices-ai-reality-check-day-1-5964

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
