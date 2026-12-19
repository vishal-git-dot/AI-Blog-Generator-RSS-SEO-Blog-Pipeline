---
title: "Dependency Doctor: my OpenClaw agent watches requirements.txt so I don't have to"
slug: "dependency-doctor-my-openclaw-agent-watches-requirementstxt-so-i-dont-have-to"
author: "Sai Teja"
source: "devto_python"
published: "Sat, 19 Dec 2026 04:33:42 +0000"
description: "This is a submission for the DEV OpenClaw Challenge — Workshop Wonders track. What it does Dependency Doctor is an OpenClaw skill that watches a Python requi..."
keywords: "openclaw, dependency, doctor, scan, skill, requirements, txt, state"
generated: "2026-12-19T04:39:44.688895"
---

# Dependency Doctor: my OpenClaw agent watches requirements.txt so I don't have to

## Overview

This is a submission for the DEV OpenClaw Challenge — Workshop Wonders track. What it does Dependency Doctor is an OpenClaw skill that watches a Python requirements.txt on a schedule and sends a ranked bump list before stale pins turn into incidents: Urgent — security-sensitive bumps to look at first Drop-in — upgrades that should be low-risk Breaking — migrations that need planning and testing It keeps scan state between runs, so the state diff means a repeat run surfaces what is new or changed instead of repeating the same report. And there is an approve gate: replying approve <package> only prepares a PR description and stops — nothing is posted publicly without my approval. In a real scan of the sample file, it found 14 packages: 1 urgent, 8 drop-in, and 5 breaking (14 / 1 / 8 / 5). Scan report: the ranked bump list from the real scan. On a later run, the saved state is diffed against the new scan, so only new or changed findings need attention: State diff: what changed since the previous scan. Demo video Watch the demo video https://github.com/sai-pixel1/openclaw-dependency-doctor/releases/download/v0.1.0/openclaw-dependency-doctor-demo.mp4 How it works A scheduled OpenClaw cron run invokes the skill weekly (Mondays at 09:00 in my setup). It is tools-first: deterministic local parsing and knowledge-base lookup in standard-library Python — offline, with no per-package model calls — produce the findings, and the agent makes one synthesis pass over those grounded results to write the ranked report. Unknown packages stay unknown rather than getting invented advisories. The approval gate is the final step. The agent prepares, I decide: Approval gate: nothing is prepared for posting until I approve it. Track Workshop Wonders — a small, practical OpenClaw skill for a recurring chore I would otherwise forget. Setup From a clone of the repo, copy the skill into your OpenClaw workspace and check that it is discovered: cp -r skills/dependency-doctor ~/.openclaw/workspace/skills/ openclaw skills list # dependency-doctor should appear Then schedule the weekly scan with cron: openclaw cron add --name "dependency-doctor weekly" \ --cron "0 9 * * 1" --session isolated \ --message "Use the dependency-doctor skill: scan <path>/requirements.txt, report only urgent/new findings in chat, prepare nothing without my approval." You can also run /dependency-doctor in chat or drop in a requirements.txt . Repo https://github.com/sai-pixel1/openclaw-dependency-doctor AI-assisted build, started 19 Dec 2026, reviewed and tested by me. Note: the bundled knowledge base is a curated demo set, not a full vulnerability database, and the skill suggests upgrade targets without editing your file or opening PRs itself.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sai-pixel1/dependency-doctor-my-openclaw-agent-watches-requirementstxt-so-i-dont-have-to-25hn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
