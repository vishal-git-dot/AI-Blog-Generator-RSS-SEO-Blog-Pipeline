---
title: "ToolScope: catch the MCP tool change that breaks old calls and new results"
slug: "toolscope-catch-the-mcp-tool-change-that-breaks-old-calls-and-new-results"
author: "Nazeeh Abdul-Hadi"
source: "devto_ai"
published: "Sat, 26 Dec 2026 12:37:25 +0000"
description: "ToolScope shows you exactly which calls and results break when an MCP server changes one of its tools. MCP servers hand AI agents a list of tools, and each t..."
keywords: "you, toolscope, accepts, server, npm, input, tool, old"
generated: "2026-12-26T12:43:38.840645"
---

# ToolScope: catch the MCP tool change that breaks old calls and new results

## Overview

ToolScope shows you exactly which calls and results break when an MCP server changes one of its tools. MCP servers hand AI agents a list of tools, and each tool comes with a schema that says what it accepts and what it sends back. Change a unit, rename a field, or add a new status, and an agent or an older client can start failing in ways that are hard to spot from a changelog. ToolScope is a local workspace, adapted from MCP Inspector, that saves a tool definition as a baseline and compares it with the current one. It also checks real example calls and results against both versions, so you see the break instead of guessing at it. Try the bundled example The repo ships a small synthetic voltage tool. In the old version, read_voltage accepted both V and mV . In the revised version, mV was dropped from the input list, and the result can now come back with a warming status that the old consumer never expected. You need Node.js 24. From a source checkout: git clone https://github.com/nazeeh111/ToolScope.git cd ToolScope INSPECTOR_SKIP_CLIENT_INSTALL = 1 npm ci node scripts/probe-tool-baselines.mjs docs/presentation/before.json docs/presentation/after.json docs/presentation/probes.json The last command exits with code 1, because it finds two regressions among the four supplied examples: Supplied example Old schema New schema Input unit: "V" Accepts Accepts Input unit: "mV" Accepts Rejects Result 3.3 V, ready Accepts Accepts Result 3.3 V, warming Rejects Accepts The input check asks whether the new server still accepts an old call. The output check asks whether an old consumer still accepts a possible new result. The two accepted rows are controls, so you can see that the checker is comparing both directions rather than flagging everything. The bundled example needs no model, account, hardware or server connection. Use it on your own server To open the browser workspace, install the four clients and build: npm --prefix clients/web ci npm --prefix clients/cli ci npm --prefix clients/tui ci npm --prefix clients/launcher ci npm run build:toolscope npm run toolscope Open the printed local URL and connect a local MCP server. Then: Open Tools and choose Save baseline . Change the server, or call the synthetic add_tool fixture, and refresh the list. Choose Compare tools to see added, removed or changed definitions and the exact JSON locations that moved. There is also a terminal client ( npm run toolscope -- --tui ). If you only have two saved definition files, you can compare them with no server at all: node scripts/compare-tool-baselines.mjs baseline.json current.json That comparator exits 0 for a match, 1 for differences and 2 for invalid input. The probe command exits 0 when every supplied example is accepted, 1 when it finds a regression, and 2 for invalid or inconclusive input. What it keeps, and what it tells you Baselines hold the definitions a server advertises. They leave out call arguments, results and authentication data, and they stay in your browser. A definition can still contain a private description, so look over an export before you share it. The checker is honest about its reach. A report covers the examples you supplied, and it says so. Unsupported schemas and inconclusive cases stay visible in the output. There is also a coverage check that tells you which direction still needs an example, because one accepted volt input says nothing about a new result shape. Everything runs on your machine. Connections you add can start local commands or contact remote services, and the host, origin and session token protections stay on. Code, the voltage fixture and the full report format: https://github.com/nazeeh111/ToolScope

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nazeeh111/toolscope-catch-the-mcp-tool-change-that-breaks-old-calls-and-new-results-4emp

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
