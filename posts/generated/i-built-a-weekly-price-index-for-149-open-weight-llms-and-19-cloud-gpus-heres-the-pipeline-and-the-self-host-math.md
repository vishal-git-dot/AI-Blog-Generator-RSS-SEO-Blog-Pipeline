---
title: "I built a weekly price index for 149 open-weight LLMs and 19 cloud GPUs. Here's the pipeline and the self-host math"
slug: "i-built-a-weekly-price-index-for-149-open-weight-llms-and-19-cloud-gpus-heres-the-pipeline-and-the-self-host-math"
author: "Kayvan Zahiri"
source: "devto_python"
published: "Wed, 09 Dec 2026 20:09:51 +0000"
description: "The same open-weight model can cost very different amounts depending on who serves it. GLM 5.3's cheapest output price is $1.10 per million tokens; the media..."
keywords: "per, tokens, gpu, gpus, self, models, prices, price"
generated: "2026-12-09T20:21:10.960524"
---

# I built a weekly price index for 149 open-weight LLMs and 19 cloud GPUs. Here's the pipeline and the self-host math

## Overview

The same open-weight model can cost very different amounts depending on who serves it. GLM 5.3's cheapest output price is $1.10 per million tokens; the median provider charges $3.78. So I built InferenceIndex : one table of 149 open-weight models across 66 providers (801 endpoints), plus live rental prices for 19 GPUs, refreshed every week. The pipeline A Python job runs every Monday on GitHub Actions: LLM prices : OpenRouter's public models and endpoints APIs, filtered to open-weight models. OpenRouter passes provider prices through without markup, so each endpoint row is that provider's own price. GPU prices : RunPod's public GraphQL API (Secure and Community list prices) and live Vast.ai marketplace offers (min, quartiles and median per GPU). Cleaning : Vast listings below 25% of the GPU's reference rate are dropped as glitches. This week that removed a $0.07/hr RTX 4090 listing that would otherwise have been "the cheapest 4090 in the world". Validation : the job refuses to publish if fewer than 8 GPUs have a live price. If a source fails, that source's last-known data is reused instead of publishing gaps. Diffing : the new data is compared with the previous commit ( git show HEAD:... ). Price drops over 15%, new models and GPU rate drops are written to a changelog that feeds /changes/ , /rss.xml and a social post. The site is static Astro, with every number in the HTML. Raw data is at /data/models.json and /data/gpus.json . Self-host vs API: the roofline math VRAM needed = parameters × bits/8 × 1.2 (20% headroom for the KV cache and runtime). The model must fit in 92% of 1, 2, 4 or 8 GPUs. Decode throughput = the lower of: memory limit: 0.6 × peak bandwidth ÷ active-weight bytes per decoding step, × concurrent streams; compute limit: 2 FLOPs per active parameter per token at 35% model FLOPs utilisation (MFU). Cost per 1M tokens = GPU $/hr × number of GPUs ÷ (tokens/s × 3,600 × utilisation). Worked example, Llama 3.3 70B on one H100 SXM ($1.73/hr cheapest this week), 4-bit, 16 concurrent streams: Value VRAM needed ~47 GB (fits one 80 GB card) Estimated throughput ~817 tok/s Self-host cost, 100% busy $0.59 per 1M tokens Self-host cost, 25% busy $2.36 per 1M tokens Cheapest API (DeepInfra) $0.32 output / $0.155 blended per 1M Even running flat out, the rented GPU loses to the API for a dense 70B model. Utilisation dominates everything. Mixture-of-experts models are where self-hosting gets interesting: Qwen3.6 35B A3B activates only 3B parameters per token. A caveat: this roofline ignores KV-cache traffic and expert-routing overhead, so treat MoE estimates as an upper bound. Real-world tokens/s reports are very welcome. This week's biggest drops (cheapest provider, 3:1 input:output blend per 1M tokens) Model Was Now Change DeepSeek V4 Pro 0813 $0.99 $0.22 −78% (Baidu) DeepSeek V4.1 Flash $0.16 $0.087 −45% MiniMax M3.1 Flash $0.23 $0.13 −43% Hy3 $0.23 $0.14 −37% GPU rate drops: RTX 5090 $0.40 → $0.20/hr, H100 NVL $2.59 → $1.87/hr, A100 80GB PCIe $0.87 → $0.67/hr. Prices: https://inferenceindex.dev Changelog and RSS: https://inferenceindex.dev/changes/ Calculator: https://inferenceindex.dev/self-host-vs-api/

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kayvanzahiri/i-built-a-weekly-price-index-for-149-open-weight-llms-and-19-cloud-gpus-heres-the-pipeline-and-28bp

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
