---
title: "What's new in Gitify 2.1.0"
slug: "whats-new-in-gitify-210"
author: "Eric Nwaogwugwu"
source: "devto_ai"
published: "Sat, 19 Dec 2026 11:43:14 +0000"
description: "Gitify 2.1.0 is out. Gitify is a local-first desktop Git client for Windows, macOS and Linux. This release adds two things for people who work with coding ag..."
keywords: "gitify, you, agent, session, scrapbook, chat, terminal, its"
generated: "2026-12-19T11:44:42.728017"
---

# What's new in Gitify 2.1.0

## Overview

Gitify 2.1.0 is out. Gitify is a local-first desktop Git client for Windows, macOS and Linux. This release adds two things for people who work with coding agents: a browser in every Parallel session, and scrapbook checkpoints for Claude Code and Codex conversations. Website: https://gitify-desktop.ericnwaogwugwu.chatgpt.site Session browser Each Parallel session now has a Browser panel for checking the app you're building, beside the chat and terminal. Every session keeps its own tabs, cookies and storage, so sessions stay signed in separately. Local servers: addresses printed by the session's terminals are offered as local development servers. DevTools: dock them below or to the right, or detach them. Memory and data: suspend the browser to give back its memory, or clear its cache, cookies or site data, or reset it. Screenshots: capture the visible page, the full page, a region or an element, or use the element picker. Problems: a list of console messages and failed requests, with credentials redacted. Zoom: page zoom from 50% to 300%. Nothing goes to an agent until you preview it and choose Send to agent , or add it to the scrapbook. Agents can use a session's browser at a level you choose: Disabled (the default on every launch), Read only or Interactive (for Claude Code, Codex and Grok chats). Credential redaction in console and request details is best-effort, and screenshots are not redacted. Scrapbook checkpoints In a Claude Code or Codex terminal or agent chat, Summarise to Scrapbook saves a titled Markdown handover and a local transcript in the session scrapbook. The wide reader shows headings, tables, code blocks and text diagrams, and you can edit the Markdown or attach files. From a checkpoint, you can carry on with a smaller context: From a terminal: Summarise & start fresh opens a new conversation, and Paste handover puts the summary in the prompt for you to review before sending. From an agent chat: Continue opens a new chat with the handover in its draft. The original chat is still available from the card. Auto-summarise is opt-in for a running agent terminal. It saves a checkpoint after a completed turn has been idle for ten minutes, reuses the previous summary when it can, and skips conversations that haven't changed. It leaves the original conversation open. In Parallel, Open agent terminal… launches Claude Code or Codex directly, and you can enter an existing conversation ID to resume it. Scrapbook notes are stored locally, outside your checkout, and aren't committed or synced automatically. Sidebar and other changes Parallel repository headers use more prominent names, count badges and tree lines for nested sessions and agents. Worktrees you've opened are listed under their repository in Recents. Agent chat has message avatars and a foldable usage section with allowance meters, and it scrolls to new entries. Agent Office includes activity from a chat's own checkout. Gitify now runs on Electron 45, with a hardened main window. Azure DevOps personal access token errors say what to check. Fixes A terminal reattached in Parallel or the agent sidebar no longer shows its saved output scrambled until the window is resized. The selected repository row stays readable in dark and light themes. Sessions are renamed one at a time, and only for turns that finish while Gitify is open. An AI action you ask for takes priority over a rename. The add-repo menu closes on Escape and on a press outside it, and the scrapbook drawer resizes reliably from its left edge. Download Gitify is free. It runs on Windows (x64), macOS (Apple Silicon and Intel) and Linux (x64 AppImage and .deb). Download: https://github.com/nwaoga/gitify-downloads/releases/tag/v2.1.0 On macOS, you can also install with Homebrew: brew install --cask nwaoga/tap/gitify-desktop The builds are unsigned. On Windows, if SmartScreen warns, choose More info , then Run anyway . On macOS, right-click Gitify.app and choose Open . If it's still blocked, go to System Settings > Privacy & Security and choose Open Anyway . Bug reports and feedback are welcome on GitHub Issues .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nwaoga/whats-new-in-gitify-210-13b5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
