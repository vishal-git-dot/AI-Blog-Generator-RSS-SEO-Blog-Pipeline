---
title: "3 things I learned making a small tool with Claude Code"
slug: "3-things-i-learned-making-a-small-tool-with-claude-code"
author: "Yuu𖤐"
source: "devto_ai"
published: "Wed, 23 Dec 2026 22:39:16 +0000"
description: "Hi! Yesterday, or maybe during the night (I don't remember anymore :) ), I showed you readme-verif , a small tool that tells you when your README or your CLA..."
keywords: "you, readme, your, tool, claude, project, new, things"
generated: "2026-12-23T22:43:58.273188"
---

# 3 things I learned making a small tool with Claude Code

## Overview

Hi! Yesterday, or maybe during the night (I don't remember anymore :) ), I showed you readme-verif , a small tool that tells you when your README or your CLAUDE.md mentions a command or a file that doesn't exist anymore. Claude wrote most of the code, and I chose the direction. But here are three things that helped a lot, and that you can do on your own projects too. 1. Test it on real projects We ran it on about 70 open source projects. Our tests were all green, but the real READMEs showed false alarms we hadn't thought of yet. For example, one README explains how to create a new project, then tells you to run npm run dev inside it. The tool was looking for that command in the wrong project, and complained for nothing. 2. Try to break it on purpose We gave it weird files, and one strange Makefile was enough to freeze it. A line full of comments also took it 6 seconds. It's fixed now. 3. Do a clean room test This is my favorite one. A new agent that knew nothing about the project followed the README to the letter and noted everything that made it hesitate. Nothing blocked it, but it found several unclear things, which I then fixed. For example, the first time, npx asks if you want to install the tool, and my README didn't mention it. You can try it on your own project, even without my tool. Open a new session in an empty folder, and ask: Follow the README of this project to the letter: [link] Don't read the source code. Note every step where you had to guess, and show me the exact command and its output. What now? readme-verif works with npm, pnpm, yarn and make. It only reads your files and never runs the commands. It's free, open source (MIT) and still young, so expect a few false alarms, and I wouldn't say no to some new ideas and opinions. Do you check your CLAUDE.md from time to time, or do you only notice when Claude gets something wrong? https://github.com/FrenchGuyy/readme-verif

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/frenchguyy/3-things-i-learned-making-a-small-tool-with-claude-code-511

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
