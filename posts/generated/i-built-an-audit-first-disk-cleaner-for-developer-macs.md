---
title: "I built an audit-first disk cleaner for developer Macs"
slug: "i-built-an-audit-first-disk-cleaner-for-developer-macs"
author: "FURKAN VIJAPURA"
source: "devto_ai"
published: "Wed, 09 Dec 2026 20:15:31 +0000"
description: "One Xcode project on my Mac had 53 GB of build data sitting in DerivedData. That's one folder. Add Gradle caches, node_modules in old projects, stray Python ..."
keywords: "disk, one, cache, you, folder, your, dev, cleanup"
generated: "2026-12-09T20:21:10.964305"
---

# I built an audit-first disk cleaner for developer Macs

## Overview

One Xcode project on my Mac had 53 GB of build data sitting in DerivedData. That's one folder. Add Gradle caches, node_modules in old projects, stray Python virtualenvs, simulator runtimes and Docker, and a 512 GB disk fills up fast. Why not just rm -rf ? Because some of those folders aren't junk. A vendor/ folder can be committed on purpose. ~/.ivy2 can hold your Sonatype credentials next to its cache. An Xcode archive holds the dSYMs for a build you shipped. Delete the wrong one and you lose something you can't rebuild. What I built dev-disk-cleanup-pro is a free, MIT-licensed agent skill. You ask your coding agent (Claude Code, Codex, Cursor, Gemini CLI, Antigravity or Copilot) to clean up your disk, and it works in two steps: Audit. Read-only. Every item comes back with its size, a risk tier, why it looks stale, and what it costs to rebuild. Apply. Only the exact items you approve. Each one is re-checked first (same file? anything holding it open?) and moved to the Trash, not deleted. It covers Xcode, Android, Flutter, React Native, Node, Python and Conda, Ruby, PHP, Elixir, Scala, Rust, Go, the JVM, Docker, Terraform and more. The rules it never breaks Anything git tracks is never offered. A generic folder like build or vendor needs proof a tool made it: git ignores it, or it carries a CACHEDIR.TAG . Credentials and settings next to a cache stay put; only the cache folder is offered. Docker volumes, AI tool history and downloaded models are listed but never cleaned. Where a tool has its own clean command ( conda clean , go clean -cache ), it uses that. Try it, or help In Claude Code: /plugin marketplace add furkanvijapura/dev-disk-cleanup-pro /plugin install dev-disk-cleanup-pro@dev-disk-cleanup-pro Other agents: clone the repo and run ./install.sh . It's macOS only for now, and it's plain Python with no dependencies. If it misses a cache on your machine, open an issue or a PR. Most new areas are one line in a rules table.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/furkanvijapura/i-built-an-audit-first-disk-cleaner-for-developer-macs-50f1

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
