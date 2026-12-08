---
title: "AI writes 300-file PRs now. Here's how to still read them"
slug: "ai-writes-300-file-prs-now-heres-how-to-still-read-them"
author: "Mykola Sedletskyi"
source: "devto_ai"
published: "Tue, 08 Dec 2026 17:51:05 +0000"
description: "AI coding agents made pull requests a lot bigger. The code is often fine, but reviewing it isn't: you open a 60-file PR, GitHub lists the files alphabeticall..."
keywords: "you, code, github, read, then, atlas, cli, file"
generated: "2026-12-08T17:57:13.712060"
---

# AI writes 300-file PRs now. Here's how to still read them

## Overview

AI coding agents made pull requests a lot bigger. The code is often fine, but reviewing it isn't: you open a 60-file PR, GitHub lists the files alphabetically, and you read api/ , then components/ , then utils/ with no idea which change caused which. Read by idea, not by file A big PR is almost never 60 independent changes. It's usually 3 to 5 ideas ("add rate limiting", "move config to env", "rename User to Account") plus a pile of mechanical noise. A review that follows that shape goes like this: Find the ideas first. Write down the 3 to 5 things the PR actually does. For each idea, follow the code in the order it runs. Entry point, then the handler, then the storage call, then the test. Not alphabetical. Skim the mechanical stuff as a group. Lockfiles, renames, generated code, the same one-line edit in 20 files. Know what to check in each file before you read it, so you're looking for something. This works, but steps 1 and 2 take a long time on a big PR. Automating the boring part PR Atlas is a free, open source Chrome extension I built that does steps 1 to 4 and then gets out of the way. It asks the AI coding CLI you already use (Claude Code; Codex and Copilot CLI in beta) to split the PR into 1 to 7 ideas, order each idea's files by code flow, and list the exact lines to check. Clicking a spot scrolls GitHub's own diff there, so you still comment and approve in GitHub. It works on GitLab merge requests too. It doesn't review for you or post comments. It tells you where to start and what to look for. Where the code goes There's no PR Atlas server and no analytics. A small local helper clones the PR into a private cache and runs your CLI read-only: no shell, no edits, no web, and hooks committed in the PR aren't loaded. The code goes to GitHub or GitLab and to your own AI provider, the same as running the CLI yourself. It's not a local model. For teams Not everyone wants to install an AI CLI. A GitHub Action or GitLab CI job can post the guide as one comment on every PR, so teammates only need the extension. The repo owner's API key pays for it. The latest release (3.15) adds opt-in settings for organizations: pin an install to a specific release, turn off self-update, or lock the helper to a single AI provider. Try it Demo, nothing to install: https://icevita.github.io/pr-atlas/demo/ Chrome Web Store: https://chromewebstore.google.com/detail/pr-atlas/dkhjlcnkihdmphcanbipoomphadcpilc Source (Apache-2.0): https://github.com/icevita/pr-atlas How do you read big PRs? I'd like to hear what works for you. This article was written with the help of AI.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/icevita/ai-writes-300-file-prs-now-heres-how-to-still-read-them-38ce

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
