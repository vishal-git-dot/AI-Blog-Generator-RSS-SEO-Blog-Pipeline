---
title: "I built sponge, a personal AI agent you can talk to from Telegram or your terminal"
slug: "i-built-sponge-a-personal-ai-agent-you-can-talk-to-from-telegram-or-your-terminal"
author: "Hyun-Tae Kim"
source: "devto_ai"
published: "Tue, 22 Dec 2026 13:38:41 +0000"
description: "sponge is an open-source (MIT) personal AI agent that works on your own computer. Talk to it from Telegram or the terminal: it is the same conversation. In t..."
keywords: "you, sponge, your, agent, can, project, telegram, terminal"
generated: "2026-12-22T13:45:23.014477"
---

# I built sponge, a personal AI agent you can talk to from Telegram or your terminal

## Overview

sponge is an open-source (MIT) personal AI agent that works on your own computer. Talk to it from Telegram or the terminal: it is the same conversation. In the demo, the agent reads a meeting notes file, turns the action items into a table, and writes them to a to-do list. One project for each line of work Make a project for your blog, your trip, or anything else you work on. Each one keeps its own files, memory, to-dos, conversation records, schedules, skills and browser logins, and projects can't see each other. Everything is stored in ~/.sponge on your computer. What it does Memory: carries a summary of yesterday into today and clears out stale memory weekly. Schedules: runs late jobs after sleep and tells you which repeating ones it missed. Telegram: pick up chats in the terminal, and approve requests or get files on the go. Browser: reads and clicks sites in a separate Chrome per project, asking before new ones. Skills: turns what you just did into a skill draft, which switches on only after you approve it. Models: cloud or local, with fallback when one fails, and you can see the tokens used. You stay in control It asks before going outside the project folder. You can allow something once, for the session, or permanently, and take it back any time. You type passwords into the browser yourself, and payments or posts on logged-in sites need your approval. Try it You need Node 22.12+ and an API key, a logged-in Claude Code CLI, or a local model server. npm i -g sponge-agent sponge setup sponge chat It's an early 0.x release and supports macOS only. Bug reports and ideas are welcome in GitHub issues.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kimhntae/i-built-sponge-a-personal-ai-agent-you-can-talk-to-from-telegram-or-your-terminal-1897

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
