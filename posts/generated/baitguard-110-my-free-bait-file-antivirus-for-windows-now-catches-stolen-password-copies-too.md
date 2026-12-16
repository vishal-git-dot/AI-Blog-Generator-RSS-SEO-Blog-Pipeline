---
title: "BaitGuard 1.1.0: my free bait-file antivirus for Windows now catches stolen password copies too"
slug: "baitguard-110-my-free-bait-file-antivirus-for-windows-now-catches-stolen-password-copies-too"
author: "socialtommy"
source: "devto_python"
published: "Wed, 16 Dec 2026 16:54:21 +0000"
description: "Two weeks ago I posted BaitGuard , a free, open-source tool that plants fake wallets and password files where info-stealers look and freezes any program that..."
keywords: "baitguard, free, copies, password, files, can, copy, file"
generated: "2026-12-16T16:55:39.009197"
---

# BaitGuard 1.1.0: my free bait-file antivirus for Windows now catches stolen password copies too

## Overview

Two weeks ago I posted BaitGuard , a free, open-source tool that plants fake wallets and password files where info-stealers look and freezes any program that touches them. Version 1.1.0 is out. It went through many rounds of independent testing (including people actively trying to bypass it), and a lot changed: Self-protection: without admin rights BaitGuard can no longer be closed. A small watch service restarts it, usually within about a second. Real password stores guarded: programs that read or copy the real browser, Discord, Firefox or Steam login files are frozen and cut off from the internet, also through hardlinks, renamed tools and scripts. Stolen copies go to quarantine: copies made with cp , dd , robocopy , shell redirects ( > , | tee ), PowerShell ( Copy-Item , [IO.File]::Copy ) or with faked timestamps. Only byte-identical copies are moved, never your other files, and quarantine can be undone. Ransomware: a program that deletes or recreates many documents in a short time is frozen (with Sysmon). Editing photos no longer causes false alarms. Fewer false alarms, a Windows confirmation for anything that weakens protection, 10 languages. Honest limits: the setup is not code-signed yet (SmartScreen warns once), and an attacker with admin rights can still stop it. A kernel driver is out of reach for a free project. Free, MIT licensed, no account, no cloud, no telemetry. Download: https://github.com/socialtommy/BaitGuard/releases/latest Feedback and bypass attempts very welcome.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/socialtommy/baitguard-110-my-free-bait-file-antivirus-for-windows-now-catches-stolen-password-copies-too-jgj

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
