---
title: "Let Claude Code or Cursor make AI videos: a remote MCP server in 2 minutes"
slug: "let-claude-code-or-cursor-make-ai-videos-a-remote-mcp-server-in-2-minutes"
author: "Rakim"
source: "devto_ai"
published: "Tue, 08 Dec 2026 01:33:50 +0000"
description: "If you already live in an AI coding tool, switching to a web studio to make a demo clip, a landing-page loop or a product teaser breaks your flow. With a rem..."
keywords: "mcp, video, you, server, your, add, url, client"
generated: "2026-12-08T01:40:51.919074"
---

# Let Claude Code or Cursor make AI videos: a remote MCP server in 2 minutes

## Overview

If you already live in an AI coding tool, switching to a web studio to make a demo clip, a landing-page loop or a product teaser breaks your flow. With a remote MCP server you can ask your assistant for the video and get a download link back in the same chat. This walkthrough uses the AI Video GT MCP server . It is a remote server (Streamable HTTP, no sessions), so there is nothing to install: you add a URL to your client. What the server exposes Tool Needs a key What it does list_models No Every video and image model, its aspect ratios, resolutions, clip lengths, whether it is taking jobs, and the exact credits per option estimate_cost No Exact credits for a model at a given resolution and length find_video_tool No Free in-browser tools for editing a file you already have (trim, compress, convert, GIF, captions...) generate_video Yes Text-to-video with native sound; waits until the clip is ready and returns its URL generate_image Yes Text-to-image, returns the URL get_generation / list_generations Yes Check a job or find recent ones (useful if your client timed out) get_account Yes Plan and credit balance The first three work with no account at all, which is handy just to ask "what would a 10-second 1080p clip cost?". Claude Code claude mcp add --transport http ai-video-gt https://aivideogt.com/mcp \ --header "Authorization: Bearer vgt_your_key" The key comes from Account → Developer API on aivideogt.com (generating needs credits from a plan). Leave the header off if you only want lookups. Claude (web and desktop) Customize → Connectors → + Add → Add custom connector . Name it AI Video GT, paste https://aivideogt.com/mcp , choose no sign-in, and add a request header Authorization: Bearer vgt_your_key if you want to generate. ChatGPT On chatgpt.com add a custom MCP server with the same URL and choose OAuth . ChatGPT finds the sign-in page by itself; sign in, choose Allow, and you're connected. (Custom MCP servers depend on your ChatGPT plan.) Cursor, VS Code and others Any client that can send a header works the same way: the URL plus the Authorization header. Keep the key in the client's settings, never in a prompt. Prompts that work well Once connected, plain requests are enough. The tool descriptions tell the model to quote a price before spending credits: "What would a 5-second vertical video cost on each video model?" → calls list_models / estimate_cost . "Make a 5-second 9:16 clip: macro shot of coffee pouring into a glass cup, steam rising. Use the cheapest option." → quotes the cost, then generate_video , then returns the MP4 URL. "I have a 40 MB screen recording, make it small enough for Slack." → find_video_tool returns a free in-browser compressor; the file never leaves your machine. Things to know Same credits and limits as the REST API: 60 requests a minute, 4 generations running at once. Failed generations are refunded automatically. Video can take 10 seconds to 3 minutes. If your client gives up first, the job still finishes; list_generations finds it. A job that never finishes is refunded after 12 minutes. Text only, for now. Through MCP it makes videos and images from text. Image-to-video, photo editing and upscaling are in the studio and the REST API . Cheap drafts: on Genesis Flash a 5-second 360p draft is 4 credits, and Smart HD (a 360p take upscaled by AI to 720p, 1080p or 4K) costs the same at 24 fps, so you can ask for "Smart HD 1080p" for social posts without paying native 1080p prices. Full setup for every client: aivideogt.com/mcp-server .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/aivideogt/let-claude-code-or-cursor-make-ai-videos-a-remote-mcp-server-in-2-minutes-5589

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
