---
title: "Stop AI Coding Agents from Doing Half-Migrations (agent-migrations)"
slug: "stop-ai-coding-agents-from-doing-half-migrations-agent-migrations"
author: "Abhishek Jambla"
source: "devto_ai"
published: "Wed, 30 Dec 2026 05:43:49 +0000"
description: "Ask an AI coding agent to upgrade a repo from Pydantic v1 to v2 or React 18 to 19, and the same three things happen: It writes deprecated APIs from stale tra..."
keywords: "agent, migrations, skill, python, skills, pydantic, repo, detect"
generated: "2026-12-30T05:45:00.653377"
---

# Stop AI Coding Agents from Doing Half-Migrations (agent-migrations)

## Overview

Ask an AI coding agent to upgrade a repo from Pydantic v1 to v2 or React 18 to 19, and the same three things happen: It writes deprecated APIs from stale training data. It patches the first compiler error and leaves helper files and tests on old syntax. It misses silent runtime breakages and skips official codemods that already handle the mechanical work. To fix this, I built agent-migrations , an MIT-licensed library of executable SKILL.md playbooks following the open agentskills.io standard. What makes it different Standalone codemods skip semantic edge cases and leave no hard completion check. Plain markdown checklists can be ignored by agents. Every skill in agent-migrations enforces a 4-phase contract on a new Git branch ( chore/migrate-<pkg>-v<to> ): Phase What happens 1. Detect Read-only detect.py scans the repo and prints every affected file, line, and deprecated API ( --json or plain text). 2. Codemod Runs the official ecosystem codemod first ( bump-pydantic , react/19/migration-recipe ). 3. Semantic pass Reads references/breaking-changes.md and references/gotchas.md only for patterns that appear in findings. 4. Verify verify.py acts as a hard gate and exits 0 only when zero error -severity findings remain. Built to be safe and zero-dependency Every scanner script ( detect.py and verify.py ) is: Python 3.10+ stdlib only (zero third-party dependencies). Strictly read-only and offline (no file writes, no subprocess , urllib , http , socket , eval , exec , or shutil.rmtree ). Exit-code driven: detect.py returns 0 clean, 1 findings present, 2 invalid path. verify.py returns 0 pass (warnings allowed), 1 errors remain, 2 invalid path. Fixture-verified in CI: each skill ships with before/ and expected/ fixtures proving the scanners catch legacy code and pass once migrated. Available skills (v0.1) pydantic-v1-to-v2 (Python, 1.x to 2.x ) react-18-to-19 (JS/TS, 18.x to 19.x ) Planned next: tailwind-v3-to-v4 and langchain-to-langgraph . Try it in one command Works with Claude Code, Cursor, Codex CLI, Gemini CLI, GitHub Copilot, Windsurf, and Antigravity: # List available skills npx skills add AJambla/agent-migrations --list # Install a single skill npx skills add AJambla/agent-migrations --skill pydantic-v1-to-v2 npx skills add AJambla/agent-migrations --skill react-18-to-19 Or run the scanners directly: git clone https://github.com/AJambla/agent-migrations.git cd agent-migrations python skills/python/pydantic-v1-to-v2/scripts/detect.py /path/to/repo python skills/python/pydantic-v1-to-v2/scripts/verify.py /path/to/repo Contributing (PRs open against develop ) There are three easy ways to contribute: Tier 1 (2 mins): Add a real upgrade gotcha to references/gotchas.md with version range and official doc link. Tier 2: Scaffold a new skill with python scripts/new_skill.py --ecosystem js --name vite-v5-to-v6 --from 5.x --to 6.x . Tier 3: Add hand-verified before/ and expected/ fixture projects and tests. You can also point your AI coding agent to skills/contribute-migration/SKILL.md to package verified upgrade findings into a compliant PR. Before pushing, run: python -B scripts/ci_check.py --clean-tree Repo: https://github.com/AJambla/agent-migrations Which major version upgrade hurts you the most right now? Drop it in the comments and I will prioritize it or help review a PR.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ajambla/stop-ai-coding-agents-from-doing-half-migrations-agent-migrations-31p2

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
