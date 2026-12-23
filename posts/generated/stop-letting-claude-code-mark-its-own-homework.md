---
title: "Stop letting Claude Code mark its own homework"
slug: "stop-letting-claude-code-mark-its-own-homework"
author: "Gatehouse Studio"
source: "devto_ai"
published: "Wed, 23 Dec 2026 05:23:49 +0000"
description: "For most of this year we've run Claude Code as a small team of sub-agents instead of one assistant. Plenty changed along the way, but one rule did more than ..."
keywords: "one, agent, code, can, you, git, env, rule"
generated: "2026-12-23T05:32:52.591740"
---

# Stop letting Claude Code mark its own homework

## Overview

For most of this year we've run Claude Code as a small team of sub-agents instead of one assistant. Plenty changed along the way, but one rule did more than all the others: The agent that writes the code is never the one that decides it's done. Here's the setup, what it caught, and the parts you can copy today. The problem with one agent Ask a single agent to build a feature and it will build it, run what it thinks are the right checks, and tell you it's finished. It isn't lying. It just has every reason to believe its own work: it wrote the tests, it chose what to look at, and it already "knows" the code is right. Human teams solved this long ago. The person who wrote the change doesn't approve it. So we gave the agents the same rule. The team A lead that never writes code. It reads the request, writes a short plan, splits the work and routes it. Keeping it out of the code keeps it honest about the plan. Builders by area. One for frontend, one for backend. A narrow area means a narrow prompt, which means fewer surprises. Gates in a fixed order: review, security, tests, git. Each one is a separate agent with its own instructions. The builder can't skip a gate or approve itself. A retry cap. Each gate can send work back at most twice. After that it escalates to the lead instead of looping. Guards for the scary stuff. Hooks that refuse to read .env and key files, and refuse pushes to protected branches. A small memory file per agent , capped at about 30 KB. What surprised us Gates found real problems in most rounds , even when the builder had reported everything green. Not style nits: a check that "failed safe" but silently hid a dead feature, a fix that introduced a new lock-up, a function that reached the same answer from two conditions that needed different handling. A builder can't see these in its own work, because it reads the code the way it meant it. The retry cap mattered more than prompt wording. Without it, review and fix can bounce for a long time, each round costing tokens and getting a little worse. Two rounds, then a different agent (the lead) looks at it with fresh eyes. That one rule saved more than any prompt tweak we tried. Memory files grow silently. The file each agent reads on startup is paid for again on every single spawn. One of ours had grown to about 380 KB before we noticed, roughly 100k tokens burned before the agent did anything. A size cap, with older entries moved to an archive the agent only reads when a project name matches, fixed it. Guards you can copy today The cheapest upgrade in the whole setup is a couple of hooks: No secret reads. A PreToolUse hook that refuses to read .env , .env.* , private keys and keystores, whether through Read, a Grep or Glob aimed at them, or a Bash command like cat .env or grep -r TOKEN . . (One gap worth knowing: Claude Code's Grep tool searching a whole folder will still look inside a .env that git doesn't ignore. Keep .env* in .gitignore .) No pushes to protected branches. A hook that refuses git push to main, master, staging or production, including the sneaky forms: git push origin HEAD:main , a push in the same command as git checkout main , or a branch name built at run time. One honest warning: these are guardrails for an agent's ordinary slips, not a security boundary. A determined process can get around any pattern check, and hooks fail open if they crash. Keep branch protection switched on at your Git host too. We've open-sourced both guards, plus a third that stops an agent killing every node process on your machine (MIT, with tests and a one-command installer): → https://github.com/gatehousestudio1226/gatehouse-guards If you want the whole team The guards are the free part. The full setup (lead, builders, the four gates, the retry rule and the memory files) is packaged as a kit you install in one command, or we can set it up and tune it in your repo in 48 hours: Kit: https://gatehousestudio.gumroad.com/l/kit Done-for-you setup: https://gatehouse-studio.pages.dev/claude-code-setup Either way, try the one rule first. Split "built" from "done", and watch what the second agent finds.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/gatehousestudio1226/stop-letting-claude-code-mark-its-own-homework-2cpn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
