---
title: "I put a real Linux in a Chrome tab to manage my VPS Docker containers, with nothing to install on the server"
slug: "i-put-a-real-linux-in-a-chrome-tab-to-manage-my-vps-docker-containers-with-nothing-to-install-on-the-server"
author: "Aina"
source: "devto_python"
published: "Sun, 20 Dec 2026 21:03:12 +0000"
description: "What if you could check on your server's Docker containers from any Chrome browser, without installing anything on the server and without exposing a dashboar..."
keywords: "docker, you, server, your, tab, ssh, linux, what"
generated: "2026-12-20T21:20:13.263706"
---

# I put a real Linux in a Chrome tab to manage my VPS Docker containers, with nothing to install on the server

## Overview

What if you could check on your server's Docker containers from any Chrome browser, without installing anything on the server and without exposing a dashboard on a public port? That's what I built: a Chrome extension that opens a live view of your containers in a tab. Under the hood, it runs a real Alpine Linux, compiled to WebAssembly, directly inside the page . One click, three fields Click the extension icon Enter the SSH host, user and password A new tab opens with all your containers That's it. The password is never written to disk. What you see in the tab Overview: status, CPU, memory, ports and uptime of every container Live logs: with search, follow mode and copy Actions: start, restart, stop, kill and rm with a single keystroke, with a confirmation step for destructive actions No more juggling between docker ps , docker stats and docker logs -f in three terminal windows. Why not just use a web dashboard? Tools like Dozzle or Arcane are great, but they need to run on the server and expose a web UI on a port. I wanted the opposite: Nothing installed on the server: no agent, no container, not even the Docker CLI No extra open port: only SSH Works on any server you can SSH into, right away The extension connects over SSH to the server's Docker socket and talks to the Docker API directly. On the server side, an SSH account with access to the Docker socket is all you need. The fun part: a real Linux in a browser tab This project started as an excuse to experiment with unkernel , a real Linux compiled to WebAssembly that runs inside a web page. When the tab opens, you're not looking at a fake terminal emulator. You're looking at an actual Alpine Linux booted inside the page, running dsup , my open-source Docker TUI written in Python. The result is a full terminal tool that runs in a tab, with nothing to install on your machine besides the extension. Prefer your own terminal? The same tool works as a Python package: pip install dsup dsup admin@my-vps Same screen, same shortcuts, using your terminal's colors. Try it, break it GitHub: https://github.com/ainayves/docker-tui PyPI: https://pypi.org/project/dsup/ It's still early, so I'd really like your feedback: What's missing for your daily workflow? Would you trust a browser extension with SSH access? What would make you trust it more? Did something break? Open an issue or drop a comment below. And if you find it useful, a ⭐ on GitHub reall

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ainayves/i-put-a-real-linux-in-a-chrome-tab-to-manage-my-vps-docker-containers-with-nothing-to-install-on-3m05

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
