---
title: "We put three AI models in the browser, with no server. Here is what broke"
slug: "we-put-three-ai-models-in-the-browser-with-no-server-here-is-what-broke"
author: "Muthasif Khan"
source: "devto_webdev"
published: "Wed, 30 Dec 2026 23:19:15 +0000"
description: "Most "free" AI tools stop being free after a few uses, because every use costs the owner server time. We wanted small tools on our site without accounts and ..."
keywords: "voice, model, voices, background, seconds, text, webgpu, not"
generated: "2026-12-30T23:26:39.421190"
---

# We put three AI models in the browser, with no server. Here is what broke

## Overview

Most "free" AI tools stop being free after a few uses, because every use costs the owner server time. We wanted small tools on our site without accounts and without monthly limits. The only honest way to do that was to let the visitor's own device do the work. So we built three of them: speech to text, text to speech, and a background remover. This is what we learned, with the numbers from our own test laptop (a processor from 2019). What we used Job Model Runtime Audio to text Whisper transformers.js Text to voice Piper voices onnxruntime-web Background removal ormbg onnxruntime-web, WebGPU with a WebAssembly fallback 1. The better voice model was the wrong one We started with Kokoro for the voices. On our laptop it needed 73 seconds to make 9 seconds of speech . Nobody waits for that. Piper is smaller and sounds plainer, but it made 65 seconds of speech in 42 seconds . We took Piper, and the page says openly that the big paid voices sound better. 2. A runtime update fixed WebGPU The background remover failed on WebGPU with onnxruntime-web 1.20.1: a MaxPool layer with ceil rounding was not supported there. Version 1.31.1 runs it. If your model works in WebAssembly and fails on WebGPU, try a newer runtime before you change the model. The difference is worth it: 3 to 5 seconds per picture with WebGPU, 10 to 14 seconds without . 3. 90 MB is a lot to ask before the first sound The first time, the voice tool loads about 90 MB. We asked people to accept that before they had heard a single voice. That was a mistake in the design, not in the model. The fix was simple: we made one short sample of each voice with the tool itself and saved it as an MP3 of 24 to 40 KB. Now a visitor can listen to all eleven voices right away, and loads the big file only for the voice they want. 4. Check the licence of every voice, not of the project An open project can contain voices with very different licences, and some of them do not allow commercial use. We read the page of each voice and kept eleven: public domain, CC0 or MIT. 5. What still does not work well Loose hair, glass, and dark objects on a dark background are hard for the background remover. The voices cannot copy your own voice, and they sound plainer than large paid ones. The first visit needs Wi-Fi. Try them Background remover , up to 30 pictures at once AI voice generator , with samples of all eleven voices Audio to text There is no account. Your pictures, texts and recordings stay on your device; the model files come from public hosts. If you have run a better small voice model in the browser at a usable speed, please tell us in the comments. The tests were run with the help of an AI assistant, which also helped to write this article.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/muthasif_khan_76c5a316563/we-put-three-ai-models-in-the-browser-with-no-server-here-is-what-broke-4p44

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
