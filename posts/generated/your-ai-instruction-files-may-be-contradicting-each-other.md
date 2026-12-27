---
title: "Your AI instruction files may be contradicting each other"
slug: "your-ai-instruction-files-may-be-contradicting-each-other"
author: "Usman Farooqi"
source: "devto_ai"
published: "Sun, 27 Dec 2026 21:51:33 +0000"
description: "The problem. A repo can now hold AGENTS.md, CLAUDE.md, Cursor rules and Copilot instructions. Each tool reads its own file, and nothing keeps them in step. W..."
keywords: "files, each, repo, them, instruction, other, reads, file"
generated: "2026-12-27T22:00:16.284007"
---

# Your AI instruction files may be contradicting each other

## Overview

The problem. A repo can now hold AGENTS.md, CLAUDE.md, Cursor rules and Copilot instructions. Each tool reads its own file, and nothing keeps them in step. What I built. agentdrift reads all of them and reports where they disagree with each other or with the repo. What testing on real repos taught me. I ran it on the instruction files of six public projects. On one of them the first version reported 88 errors, and most were wrong. Docs often write ui/menu.py when the file is src/pkg/ui/menu.py , or mention files that git ignores. After fixing those cases and downgrading uncertain ones, the same repo gave 0 errors and 7 warnings. Limits. It matches phrases and does not understand the text. Try it. npx agentdrift . False positive reports are welcome.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/usman_farooqi/your-ai-instruction-files-may-be-contradicting-each-other-75e

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
