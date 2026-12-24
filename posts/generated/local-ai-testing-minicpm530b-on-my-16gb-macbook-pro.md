---
title: "Local AI: Testing MiniCPM5–30B on my 16GB MacBook Pro"
slug: "local-ai-testing-minicpm530b-on-my-16gb-macbook-pro"
author: "Dragos Roua"
source: "devto_ai"
published: "Thu, 24 Dec 2026 13:31:41 +0000"
description: "For the 21st test of my series in which I try local AI models that fit on a 16GB MacBook Pro, I chose OpenBMB’s MiniCPM5–30B. It’s a 15B-parameter Mixture of..."
keywords: "model, tests, coding, local, series, models, ran, task"
generated: "2026-12-24T13:33:53.542649"
---

# Local AI: Testing MiniCPM5–30B on my 16GB MacBook Pro

## Overview

For the 21st test of my series in which I try local AI models that fit on a 16GB MacBook Pro, I chose OpenBMB’s MiniCPM5–30B. It’s a 15B-parameter Mixture of Experts model with 2.5B active parameters. As usual, all videos in this series are not sped up or edited, so you get the exact experience as if running the model on your own machine. I ran a GGUF file this time, via MLX-Serve. Tests: the Dolphin Question and a Coding Task I ran my usual tests, a general knowledge question and a light coding task. For the general knowledge, generation finished in roughly 30 seconds at about 16 tokens/s. Output was solid and I didn’t note any basic category errors. For the coding thask, the prompt was to generate a small utility that counts words in files inside a folder. And this is where it gets interesting. The first run found a leftover shell script in the workspace from an earlier test. It evaluated the existing file and concluded it was already good enough to use. I find this very interesting, because it proves some limited environment awareness-nothing like a world model, but still unusual for a model of this size. The second run started from scratch and produced a Node.js utility. Most models in my tests default to Python or shell for this kind of task. This one handled edge cases and recursion, wrote tests, and ran them. Total time was about 8 minutes at roughly 12 tokens/s. The result was clean and complete. In the video, I show both recording as I found this both nice and interesting. Overall On 16 GB it is not particularly heavy. It is usable for general knowledge, summarization, and coding when the context stays modest. Among the roughly 20 models tested so far in this series, it sits in the top 3, maybe top 5. For a small solar-powered local setup with worker processes, it would be one of the first choices. If you like this kind of content, like, share and subscribe to my YouTube channel.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/dragos_roua/local-ai-testing-minicpm5-30b-on-my-16gb-macbook-pro-2fa2

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
