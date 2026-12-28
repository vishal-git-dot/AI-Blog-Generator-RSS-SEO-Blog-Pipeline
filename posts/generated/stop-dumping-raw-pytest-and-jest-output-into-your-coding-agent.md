---
title: "Stop Dumping Raw pytest and Jest Output Into Your Coding Agent"
slug: "stop-dumping-raw-pytest-and-jest-output-into-your-coding-agent"
author: "Aaron Johnson"
source: "devto_python"
published: "Mon, 28 Dec 2026 15:44:53 +0000"
description: "One failing jest run shoved 54,300 tokens of React Testing Library HTML and ANSI codes into Claude Code's tool output during a 4-day auth refactor. The agent..."
keywords: "agent, log, jest, test, claude, code, lines, pay"
generated: "2026-12-28T15:59:50.586430"
---

# Stop Dumping Raw pytest and Jest Output Into Your Coding Agent

## Overview

One failing jest run shoved 54,300 tokens of React Testing Library HTML and ANSI codes into Claude Code's tool output during a 4-day auth refactor. The agent ran jest seven times chasing the bug, turning what should've been an $11 sprint into $46.20 on claude-sonnet-5-6 . Once that junk sits in history, you pay to ingest it, pay cache reads on every turn after, and re-pay full cache-write rates if you take a six-minute break. Worse, the model missed an obvious useEffect bug twice because the real assertion sat buried at line 1,690. Telling an agent to pass quiet flags fails as soon as it runs npm test out of habit. Putting scripts/agent-test.sh in the repo and pointing CLAUDE.md at it actually stuck: #!/usr/bin/env bash set -uo pipefail LOG = "/tmp/agent-test-last.log" case "${1:-}" in py ) shift ; pytest -q --tb=short --maxfail=3 --no-header "$@" > "$LOG" 2 >& 1 ; ; js ) shift ; CI = true NO_COLOR = 1 npx jest --bail=3 --no-coverage --silent "$@" > "$LOG" 2 >& 1 ; ; * ) echo "Usage: ./scripts/agent-test.sh [py|js] [args...]" >& 2 ; exit 2 ; ; esac CODE = $? sed -E 's/\x1b\[[0-9;]*[mK]//g' "$LOG" | tail -n 100 LINES = $( wc -l < "$LOG" | tr -d ' ' ) [ [ "$LINES" -gt 100 ] ] && echo "... truncated ($LINES lines). rg $LOG if needed." exit "$CODE" If the tail misses something, the agent can grep /tmp/agent-test-last.log . Also set DEBUG_PRINT_LIMIT=1200 for React Testing Library. That one env var cut my failing Jest turns from ~48k tokens to under 2k and dropped my next sprint back to $10.80 . On noisy personal suites I point Claude Code at massivetokens.com (~80% cheaper, CLI/SDK only). Still, fixing stdout did almost all the work.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/aarons9066/stop-dumping-raw-pytest-and-jest-output-into-your-coding-agent-lff

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
