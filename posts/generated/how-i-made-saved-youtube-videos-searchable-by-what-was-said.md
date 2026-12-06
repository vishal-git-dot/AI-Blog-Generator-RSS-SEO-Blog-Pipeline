---
title: "How I made saved YouTube videos searchable by what was said"
slug: "how-i-made-saved-youtube-videos-searchable-by-what-was-said"
author: "Shripathy 🚀"
source: "devto_webdev"
published: "Sun, 06 Dec 2026 20:02:37 +0000"
description: "You remember a video said something useful. You don't remember which video, or where in it. YouTube's search covers titles and descriptions, not what people ..."
keywords: "captions, youtube, videos, video, note, search, what, you"
generated: "2026-12-06T20:11:16.740828"
---

# How I made saved YouTube videos searchable by what was said

## Overview

You remember a video said something useful. You don't remember which video, or where in it. YouTube's search covers titles and descriptions, not what people actually say, so the usual fix is rewatching. I build a notes app, and this was the feature I wanted for myself: import a YouTube playlist, then search across everything said in every video, and jump to the exact moment. Here's how it works, including the parts that didn't go the way I expected. 1. Getting the videos The user connects YouTube with Google sign-in and picks playlists. The YouTube Data API lists each playlist's videos, and each video becomes a note with its title, channel and description. First surprise: apps can't read Watch Later or Liked videos. YouTube doesn't share them. Users have to move those videos into a normal playlist first, so the app says that up front instead of showing an empty list. 2. Getting the captions Second surprise: the official captions API won't help. captions.download only works for videos you own. For everyone else's videos the captions are fetched another way, from a server function, so no keys ever reach the app. Each result is handled separately, because a big playlist always hits all of them: Result What the import does Captions found Save them on the note The video has no captions Remember that, so it's never fetched again Busy or down Try again on the next sync Videos are fetched in pages of 10, in parallel, so one run stays well inside the function's time limit. 3. Turning captions into paragraphs Raw captions are hundreds of two-second fragments. They're useless to read and noisy to search. I group them into paragraphs: // A paragraph closes at a sentence end once it spans 30s, and always at 60s. const joins = current && ! ( span >= 60 || ( span >= 30 && / [ . ?! ] [ "')\]]*$/.test(current.text))); Each paragraph starts with its timestamp as a link, youtube.com/watch?v=ID&t=754s , so a search hit opens the video at that moment. Two details that mattered later: It's deterministic. The same captions always give the same paragraphs, so the note's content hash doesn't change between syncs and a re-sync doesn't rewrite every note. The captions are stored with the note. A later sync rebuilds the note from what's stored and doesn't fetch the captions again. Transcripts are capped at 100,000 characters, which covers a few hours of talk, and marked as truncated beyond that. 4. Searching it The notes live in Postgres (Supabase), and search runs two ways at once: Keywords: Postgres full-text search on a tsvector column with a GIN index. Good for exact names and terms. Meaning: each note is split into chunks of about 400 tokens, embedded, and searched with pgvector's HNSW index. Good for "the video about compound interest with a chessboard" when the speaker never said "compound interest". The two result lists are merged with reciprocal rank fusion (k = 60). A side benefit: a note that was just imported and isn't embedded yet is still found by the keyword search. What I'd tell someone building this Check the official API's limits first. Captions and Watch Later were both dead ends I only found by trying. Plan for videos with no captions. Many have none, and you don't want to keep asking to find that out. Make processing deterministic early. It's what makes re-syncing cheap. If you just need one video, you don't need any of this: open the description, click Show transcript , and press Ctrl+F. This is how Unforget.it imports YouTube playlists. I build it. YouTube imports are on paid plans, from $2.99 for two weeks. More on the user side: how to find a moment in your saved YouTube videos .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/shripathy/how-i-made-saved-youtube-videos-searchable-by-what-was-said-21hn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
