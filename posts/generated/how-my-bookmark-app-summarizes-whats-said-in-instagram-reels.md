---
title: "How my bookmark app summarizes what's said in Instagram reels"
slug: "how-my-bookmark-app-summarizes-whats-said-in-instagram-reels"
author: "Ajinath Ghodake"
source: "devto_python"
published: "Tue, 22 Dec 2026 13:36:07 +0000"
description: "I kept saving links and never reading them. So I built Linkvault , a self-hosted app that saves a link and gives you a summary and tags. Articles were the ea..."
keywords: "text, caption, model, what, reels, linkvault, instagram, you"
generated: "2026-12-22T13:45:23.010952"
---

# How my bookmark app summarizes what's said in Instagram reels

## Overview

I kept saving links and never reading them. So I built Linkvault , a self-hosted app that saves a link and gives you a summary and tags. Articles were the easy part. Reels were not: a server that fetches an Instagram page gets no useful text, so my summaries only said the page couldn't be read. Caption plus speech A caption is often just a headline. The content is in what the person says. So the pipeline is: yt-dlp gets the caption, the uploader and the audio, without logging in. faster-whisper turns the speech into text on my own server, on the CPU. The caption and transcript go to the AI model, which writes the summary and tags. The core of it: model = WhisperModel ( "small" , device = "cpu" , compute_type = "int8" ) segments , _ = model . transcribe ( path , vad_filter = True ) transcript = " " . join ( s . text . strip ( ) for s in segments ) The media goes into a temporary folder that is deleted after transcription. Reels longer than 15 minutes are not downloaded. What I learned Hindi works, roughly. The transcript of a Hindi reel had spelling and word errors, but the summary still got the story right. Silent reels are a gap. If a reel is only music and on-screen text, only the caption is left. It is fragile. Instagram's terms don't allow automated downloading, and it can stop working at any time. It is off by default. Page text is untrusted. Anything you feed a model can contain instructions, so give the model no tools. Try it docker run -d -p 3000:3000 -v linkvault:/data ghcr.io/ajinathghodake/linkvault:latest That image leaves reel support out to stay small. The README explains how to build it in. It's MIT licensed, and I built much of it with AI coding tools. There's no browser extension yet, and iOS is untested. What would you want it to do? https://github.com/AjinathGhodake/linkvault

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ajinath_ghodake_920a21504/how-my-bookmark-app-summarizes-whats-said-in-instagram-reels-4962

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
