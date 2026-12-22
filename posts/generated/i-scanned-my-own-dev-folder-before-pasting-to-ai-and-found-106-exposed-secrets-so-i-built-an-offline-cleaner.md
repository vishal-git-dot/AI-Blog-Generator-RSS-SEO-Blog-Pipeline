---
title: "I Scanned My Own Dev Folder Before Pasting to AI and Found 106 Exposed Secrets (So I Built an Offline Cleaner)"
slug: "i-scanned-my-own-dev-folder-before-pasting-to-ai-and-found-106-exposed-secrets-so-i-built-an-offline-cleaner"
author: "Євген Шульженко"
source: "devto_python"
published: "Tue, 22 Dec 2026 13:32:45 +0000"
description: "Like most developers, I paste stack traces, .env snippets, and config files into ChatGPT, Claude, and Gemini every day. Twice I caught myself almost pasting ..."
keywords: "you, files, real, length, local, secretwipe, layer, entropy"
generated: "2026-12-22T13:45:23.011263"
---

# I Scanned My Own Dev Folder Before Pasting to AI and Found 106 Exposed Secrets (So I Built an Offline Cleaner)

## Overview

Like most developers, I paste stack traces, .env snippets, and config files into ChatGPT, Claude, and Gemini every day. Twice I caught myself almost pasting a live production .env and a Google Cloud service account JSON. Browser extensions help if you only use web tabs, but they don't cover Claude Desktop, Cursor, terminal outputs, or sharing a whole local folder. Worse, plain one-way [REDACTED] breaks the debugging context—the LLM can no longer tell if two log lines reference the same key or two different ones, and you have to manually fix the code it returns. So I built a 100% offline desktop utility in Python 3.11 + PySide6 ( SecretWipe ) that masks secrets locally into deterministic placeholders ( [OPENAI_KEY_1] , [DB_URL_1] , [EMAIL_1] ) and restores the real values locally after the AI replies. When I finally ran the folder scanner on my own local my_projects directory, it scanned 165 source/config files and caught 106 exposed secrets across 25 files (including forgotten GCP billing JSONs and cookies.json ) while skipping 3,189 binary and build files. Here is the 3-layer architecture that actually worked—and the annoying edge cases that bit me on real repositories. The 3-Layer Offline Engine (Zero Cloud, Stdlib Only) I wanted the core sanitization engine to have zero third-party dependencies and zero network calls. Everything runs locally in milliseconds using Python's re and math modules. Layer 1: Ordered Compiled Regexes Order matters a lot. If you run an email or generic token regex before a database URL regex, postgres://user:pass@host:5432/db gets mangled into broken fragments. The rule that worked cleanly: sort patterns from most specific / multi-line down to generic : Multi-line PEM private keys ( -----BEGIN ... PRIVATE KEY----- ) Connection strings ( postgres:// , mysql:// , mongodb+srv:// , redis:// ) JWT tokens ( eyJ... ) Provider-prefixed keys (Anthropic, OpenAI, GitHub ghp_ / github_pat_ , AWS AKIA , Stripe sk_live_ , Google API AIza , Slack xox* , Telegram bot tokens) Generic EMAIL and IPV4 Layer 2: Shannon Entropy + Context Triggers Regex alone misses custom passwords and undocumented API keys like MY_INTERNAL_KEY="x9K#mP2vL8qR4zT1" . For unknown secrets, I combined context trigger keywords ( password , secret , token , api_key , auth , credential ) with Shannon entropy : python import math from collections import Counter def shannon_entropy(data: str) -> float: if not data: return 0.0 counts = Counter(data) length = len(data) return -sum((c / length) * math.log2(c / length) for c in counts.values()) Triggering on values with length >= 8 and entropy >= 3.3 (or length >= 16 with entropy >= 3.0) near those keywords catches real random passwords while ignoring normal English words, booleans, and localhost. Layer 3: Deterministic RAM Vault & Safe Restore Every matched secret gets a deterministic placeholder in RAM (secret -> [CATEGORY_N] and [CATEGORY_N] -> secret). If the same API key appears 5 times across a stack trace, it always maps to [OPENAI_KEY_1]. One subtle bug to watch out for on the restore side: always sort placeholders by length descending before replacing. Otherwise, restoring [SECRET_1] before [SECRET_10] will corrupt [SECRET_10] into real_value_1 + 0 . 4 Real-World False Positives That Bit Me Unit tests with synthetic tokens are easy. Running the scanner on real local projects immediately exposed four real-world edge cases: Substring matches on auth: My entropy trigger for auth flagged "author": "xcode" inside iOS Contents.json and auth_url config fields. Explicitly excluding author, authors, authority, and *_url fixed it. Public SSH prefixes as emails: A standard email regex happily masks git@github.com and git@gitlab.com in configs and docs. Excluding known public git hosts keeps repo URLs intact. Version numbers as IPv4: Strings like v1.2.3.4 match naive IPv4 regexes unless you guard against a leading v. Binary .log files in browser profiles: Chromium/Electron profiles store binary LevelDB files named 000003.log. Checking for null bytes / UTF-8 decode errors and skipping standard build caches (.next, Pods, .gradle, coverage) prevents crashes and noise. Packaging & Result I wrapped the engine in a dark-themed PySide6 desktop app with: Global clipboard hotkeys + system tray menu Drag-and-drop for single files or entire project folders (writes a clean _cleaned copy without touching originals) RAM-only mode with an auto-clear timer (plus optional encrypted local project sessions with a Recovery Key) Native builds packaged via PyInstaller (SecretWipe.app for macOS and SecretWipe.exe via GitHub Actions for Windows) If you want to build your own local sanitizer, feel free to steal the pattern ordering and false-positive rules above. And if you'd rather just grab the ready-to-run offline desktop app (macOS .app + Windows .exe, one-time $19, no subscription), you can check out SecretWipe here: 👉 SecretWipe on Gumroad What other false positives or weird secret formats have you run into when sanitizing logs or repos for AI?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/julik1909/i-scanned-my-own-dev-folder-before-pasting-to-ai-and-found-106-exposed-secrets-so-i-built-an-55dl

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
