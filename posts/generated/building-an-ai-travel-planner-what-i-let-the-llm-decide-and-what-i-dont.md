---
title: "Building an AI travel planner: what I let the LLM decide, and what I don't"
slug: "building-an-ai-travel-planner-what-i-let-the-llm-decide-and-what-i-dont"
author: "Emir Eid"
source: "devto_webdev"
published: "Sun, 20 Dec 2026 21:16:47 +0000"
description: "This replaces my June post, which overstated how much of a plan comes from verified data. The model does choose the places; Google Places is used to match th..."
keywords: "model, data, places, what, where, you, llm, map"
generated: "2026-12-20T21:20:13.264779"
---

# Building an AI travel planner: what I let the LLM decide, and what I don't

## Overview

This replaces my June post, which overstated how much of a plan comes from verified data. The model does choose the places; Google Places is used to match them to map locations. This post was drafted with AI assistance and reviewed by me. I'm Emir, a software engineer, and for the past few months I've been building Rotavi , an AI travel planner — solo. I want to share the one architectural decision the whole product is built around, because it's the thing most "AI trip planner" demos get wrong: where the model's job ends and data takes over. ## The problem Every AI travel tool I tried did two things badly: It hallucinated — confidently recommending restaurants that don't exist, hotels at the wrong address, or flights that aren't real. It ignored visas — especially transit visas, where a cheap layover can leave you stuck at the airport because you needed a visa you didn't know about. Both come from the same root cause: letting a language model act as a source of facts. ## The core idea: separate reasoning from facts The fix is boring but effective. The LLM builds the plan, including which places to visit; data sources check and complete what they can. The model decides the shape of the trip — how many days, the rhythm, what kind of place fits each slot, the narrative flow. Map locations, flight options and hotel results come from live APIs , not the model's memory. Entry fees and daily cost figures are the model's estimates. So the model does pick the places. Each suggested place is then matched against Google Places for its map location. That's a matching step, not a guarantee: a place that can't be matched still stays in the plan. ## The pipeline, concretely A short survey: traveler count, profile, preferences (food, history, nature, nightlife, pace). The LLM produces a structured day-by-day plan (JSON), including the places. A matching layer looks each place up in Google Places for its map location; flights and hotels come from live search results. Visa information comes from curated data, not the model. Render: day-by-day itinerary, one-tap map links, a PDF, currency notes. The mental model that helped me: treat the LLM like a creative director, not an encyclopedia. ## Keeping API cost sane Two things did most of the work: Cache aggressively. The same city/query resolves to the same real data for many users — cache it instead of re-hitting the API. It kept the monthly bill tiny. Use a small/cheap model where it's enough. The structuring task doesn't need a frontier model; a fast, cheap one (I use Gemini Flash) handles it well. ## Visas: the same philosophy, taken further Transit-visa rules are multi-conditional: your passport, the layover country, whether you leave airside, what other visas you already hold. That's exactly the kind of thing LLMs state confidently and get wrong. So it's a structured rule set over curated data , not the model guessing. Honest scope: the visa/transit engine currently covers the ordinary (maroon) Turkish passport — that's my own reality and where I could verify the rules. Broadening it is on the roadmap. ## Stack & solo notes For the curious: Next.js + Supabase, a fast LLM (Gemini Flash) for structuring, plus search/places APIs for the real data. Being solo, the meta-lesson is the usual one: ruthlessly narrow scope, one priority per week, and lean on AI for code and content speed — while never trusting it for facts. ## Try it / tell me where it breaks It's live and free, as of December 2026, 40 countries and 400+ cities: https://rotavi.app/en?utm_source=devto&utm_medium=referral&utm_campaign=backlink I'd genuinely love feedback from this crowd — especially on where you'd draw the line between what the model decides and what comes from data. Happy to go deeper on any part in the comments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/decreeid/building-an-ai-travel-planner-what-i-let-the-llm-decide-and-what-i-dont-1mjh

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
