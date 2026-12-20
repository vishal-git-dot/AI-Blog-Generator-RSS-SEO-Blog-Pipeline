---
title: "Diagnosing Prompt Cache Breaks Across Anthropic, OpenAI, and Gemini (At Byte 82)"
slug: "diagnosing-prompt-cache-breaks-across-anthropic-openai-and-gemini-at-byte-82"
author: "Sina Estavi"
source: "devto_ai"
published: "Sun, 20 Dec 2026 04:19:03 +0000"
description: "Open the Prompt Cache Diff (100% offline in your browser, zero uploads) and compare the first pair. The weather tool defines two properties, city and date . ..."
keywords: "tools, cache, gemini, prompt, openai, tool, two, request"
generated: "2026-12-20T04:28:34.771149"
---

# Diagnosing Prompt Cache Breaks Across Anthropic, OpenAI, and Gemini (At Byte 82)

## Overview

Open the Prompt Cache Diff (100% offline in your browser, zero uploads) and compare the first pair. The weather tool defines two properties, city and date . The next request places date first. A comparison of parsed objects says the values agree. A comparison of the projected byte streams stops at byte 82 . Sorting the two inputs before investigating would erase the evidence. kvbreak (MIT, zero runtime dependencies, Node >=22.13 ) keeps their original object order for the comparison and checks semantic equality separately. The distinction produces KV-KEY-ORDER at $.tools[0].parameters.properties . A provider may normalise keys internally; the finding identifies a concrete hypothesis to test. One ordered projection, five request shapes For each request, the projection selects three tiers, serialises each as compact JSON and joins them with a line feed. Offsets start at zero in those UTF-8 bytes. Whitespace between the fields of the pasted JSON does not count. API First Second Third Anthropic Messages tools system messages OpenAI Chat tools leading system and developer messages remaining messages OpenAI Responses tools instructions input Gemini Interactions tools system_instruction input Gemini generateContent tools systemInstruction contents A break in tools puts all three tiers at risk. A history edit can leave the two earlier tiers intact. An append at the end of history changes the bytes while preserving the earlier turn. This is why the byte offset and the invalidation bar answer different questions. The 17 rules also consider settings outside the projection, including changes to model and routing. Accounting for the lost discount The demo's two requests each project to 1,441 input tokens. The shared prefix is about 21 tokens. The estimator assigns one token to four ASCII bytes or three non-ASCII bytes and backs up to a UTF-8 boundary when a difference falls inside a character. For this GPT-4.1 example the estimated minimum is 1,024 tokens, with 128-token increments. The previous eligible amount is floor(1441 / 128) × 128 = 1408 . The new shared prefix falls below the floor. At the bundled rates , standard input costs $2.00 per million tokens and reads cost $0.50. The potential lost discount is 1,408 × ($2.00 − $0.50) / 1,000,000 = $0.002112 . Its basis is estimated . Unknown rates stay unknown. Three contracts to check These are the 19 December 2026 planning assumptions used by the engine: Anthropic counts automatic control towards four breakpoints. Place one-hour lifetimes before five-minute lifetimes. A gap beyond 20 blocks prompts a lookback warning. Floors depend on the model. Without a cache mark the tool leaves read loss unknown. OpenAI uses matching prefixes. kvbreak applies the demo's floor and increment across Chat and Responses as an approximation. A changed routing key, retention setting or tool choice warrants a separate check. Gemini has a 4,096-token projected floor for the supported Gemini 4 models. A visible append of fewer than 2,050 tokens can cause the previous 2,050-token tail to be processed again at the standard rate. Outputs, thinking and tool results may change the real turn size. A request containing previous_response_id , previous_interaction_id or cachedContent can represent a delta against server-held state. kvbreak skips the per-turn history comparison in that case. It leaves loss unknown unless visible static content breaks. A rotating chain ID is expected; changing a durable cache resource deserves review. Test the hypothesis against observed usage Supply two records containing request and response . Anthropic reports usage.cache_read_input_tokens . OpenAI exposes cached_tokens inside usage.prompt_tokens_details or usage.input_tokens_details . Gemini uses usage.total_cached_tokens or usageMetadata.cachedContentTokenCount . Missing counters stay unknown. A drop of at least half from a positive baseline on an otherwise stable prefix raises KV-OBSERVED-DROP . That observation alone cannot distinguish expiry, eviction or routing. Privacy-first defaults & bounded streaming Diagnostics omit prompt text and mask custom field names ( [*] ) by default. The CLI offers explicit context previews ( --show-context ), which can disclose content—keep them disabled for sensitive traces. The browser tool accepts 128 KiB per pane and at most 64 JSON levels, running under strict connect-src 'none' . The CLI's streaming test processed 2,500 records with backpressure under a 32 MiB V8 old-space cap . It discarded an unterminated 16 MiB line beyond the 10 MiB record limit. Invalid records reset the comparison baseline. The v0.1.0 suite passed 66/66 tests on Node 22 and Node 24. Interactive Zero-Backend Simulator: sinaestavi.com/lab/tools/cache-diff/ MIT Open-Source Repository: github.com/SinaEstavi/kvbreak 7-Asset Learning Kit (16-slide deck, video explainer, quiz & flashcards): sinaestavi.com/lab/kvbreak/ Deep-Dive Podcast Episode #6: sinaestavi.com/podcast/cross-provider-prompt-cache-diagnostics/ Originally published at sinaestavi.com/lab/research/cross-provider-prompt-cache-diagnostics/ .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sinaestavi/diagnosing-prompt-cache-breaks-across-anthropic-openai-and-gemini-at-byte-82-3632

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
