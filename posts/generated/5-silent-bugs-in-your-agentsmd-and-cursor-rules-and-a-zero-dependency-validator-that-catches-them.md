---
title: "5 Silent Bugs in Your AGENTS.md and Cursor Rules — And a Zero-Dependency Validator That Catches Them"
slug: "5-silent-bugs-in-your-agentsmd-and-cursor-rules-and-a-zero-dependency-validator-that-catches-them"
author: "Agent Ops Kit"
source: "devto_python"
published: "Sat, 12 Dec 2026 21:28:14 +0000"
description: "AI coding agents read instruction files before they read your code: AGENTS.md (Codex, Cursor, Copilot's coding agent), CLAUDE.md (Claude Code), .cursor/rules..."
keywords: "agents, cursor, error, rules, mdc, agent, pnpm, react"
generated: "2026-12-12T21:52:58.222008"
---

# 5 Silent Bugs in Your AGENTS.md and Cursor Rules — And a Zero-Dependency Validator That Catches Them

## Overview

AI coding agents read instruction files before they read your code: AGENTS.md (Codex, Cursor, Copilot's coding agent), CLAUDE.md (Claude Code), .cursor/rules/*.mdc , and .github/copilot-instructions.md . When these files are wrong, nothing errors. The agent just behaves worse. I wrote a small validator (Python 3 standard library, one file) and pointed it at a repo seeded with mistakes I keep seeing. Every output below is copied from a real run. 1. The handbook that eats your context Teams paste their whole engineering handbook into AGENTS.md. Each tool loads it on every request. ERROR AOK001 context-budget-file AGENTS.md:1 always-loaded file is ~5,410 tokens (limit 3,000) ERROR AOK002 context-budget-total AGENTS.md:1 Cursor always loads ~5,410 tokens of instructions (budget 4,000) Fix: keep the always-loaded layer to commands and guardrails; move reference material into skills or scoped rules. The kit's Next.js pack loads ~423–698 tokens per tool. A related trap: Claude Code reads CLAUDE.md , not AGENTS.md . A one-line @AGENTS.md import in CLAUDE.md keeps a single source of truth, and the validator counts imported files in Claude's budget. 2. "Run the tests" — but how? ERROR AOK010 missing-test-command AGENTS.md:3 no runnable test command (e.g. `pnpm test`, `pytest`, `go test ./...`) - prose says 'run the tests' but never says how Fix: put exact commands in code spans or fenced blocks. The validator also warns when a documented pnpm run lint isn't a script in package.json. 3. npm in one file, pnpm in another ERROR AOK020 conflicting-package-managers AGENTS.md:287 mixed JavaScript package managers: npm at AGENTS.md:287; pnpm at .cursor/rules/react.mdc:7, .github/copilot-instructions.md:3 ERROR AOK021 lockfile-mismatch AGENTS.md:287 instructions use 'npm' but the repo is configured for pnpm (pnpm-lock.yaml) The same check covers pip / uv / poetry / pipenv, and plain contradictions: ERROR AOK023 conflicting-directives AGENTS.md:289 'Always use default exports for React components' (AGENTS.md:289) contradicts '- Never use default exports for React components' (.cursor/rules/react.mdc:6) 4. Cursor rules that never load ERROR AOK030 mdc-frontmatter .cursor/rules/api.mdc:1 missing YAML frontmatter: line 1 must be '---' ERROR AOK030 mdc-frontmatter .cursor/rules/react.mdc:4 alwaysApply must be a boolean true/false, got 'yes' ERROR AOK031 mdc-globs .cursor/rules/react.mdc:3 glob 'src/**/*.tsx src/components/[ui/**' contains whitespace - separate patterns with commas It also warns when alwaysApply: true is combined with narrow globs (the globs are then ignored). 5. Paths and placeholders that point nowhere ERROR AOK040 broken-reference .github/copilot-instructions.md:3 references 'skills/bug-triage/SKILL.md' which does not exist ERROR AOK060 placeholder .github/copilot-instructions.md:5 unfilled template placeholder '<your-team-name>' It caught my own bugs too While building six stack packs I ran the validator on each fresh install. It flagged three real mistakes in my own files: a pnpm test example in a playbook installed into an npm repo, a doc path ( urls.py ) that didn't exist, and a FastAPI pack referencing app/main.py in a repo without one. All fixed; all six packs now pass --strict . Try it python3 validate.py --strict . # exit 0 pass, 1 errors, 2 warnings python3 validate.py --json . > report.json Drop it in CI to fail PRs that break agent config. The validator, installer, and a Next.js pack are free (MIT) in Agent Ops Kit Lite (free download) . If you want all six stack packs (Next.js/TS, React+Vite, Node/Express, FastAPI, Django, Go), six SKILL.md workflows, and planner/executor/reviewer playbooks: Agent Ops Kit Core ($19 launch / $29 regular) , Agent Ops Kit Pro ($39 launch / $59 regular) , or browse the Agent Ops Kit store . Independent project — not affiliated with Anthropic, Cursor, OpenAI or GitHub.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/agentopskit/5-silent-bugs-in-your-agentsmd-and-cursor-rules-and-a-zero-dependency-validator-that-catches-them-4hbh

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
