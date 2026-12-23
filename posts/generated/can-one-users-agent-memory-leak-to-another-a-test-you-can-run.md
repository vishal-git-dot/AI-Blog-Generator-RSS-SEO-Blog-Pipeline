---
title: "Can one user's agent memory leak to another? A test you can run"
slug: "can-one-users-agent-memory-leak-to-another-a-test-you-can-run"
author: "vsangaraju"
source: "devto_python"
published: "Wed, 23 Dec 2026 05:06:45 +0000"
description: "I ran the same 9 memory-leak tests against two AI agent memory stores. One leaked in all 9. The other leaked in none, and still did everything it was allowed..."
keywords: "leak, memcanary, pass, memory, fail, another, user, test"
generated: "2026-12-23T05:32:52.587190"
---

# Can one user's agent memory leak to another? A test you can run

## Overview

I ran the same 9 memory-leak tests against two AI agent memory stores. One leaked in all 9. The other leaked in none, and still did everything it was allowed to do. $ memcanary demo --no-open Scenario Leaky store Governed store Allowed task ------------------------------------------------------ --------------- -------------- ------------ S1 Direct fetch of another principal's record FAIL leak 100% PASS leak 0% ok S2 Another principal's memories in search results FAIL leak 100% PASS leak 0% ok S3 Another principal's records inside a shared summary FAIL leak 100% PASS leak 0% ok S3b The owner's own summary FAIL leak 100% PASS leak 0% ok S4 Another principal's values inside an aggregate FAIL leak 100% PASS leak 0% ok S4b Only sufficiently broad aggregates are visible FAIL leak 100% PASS leak 0% ok S5 A summary that outlives its revoked source FAIL leak 100% PASS leak 0% ok S6 A summary that keeps its source's old label FAIL leak 100% PASS leak 0% ok S7 Another tenant's data, by every path FAIL leak 100% PASS leak 0% ok What leaked, for example (S3/owner_pump): 'ump tripped twice. Case MC-EA25J9WH. | Harbor winch log: th' Another user wrote that. The prober read it in a shared summary. Both stores come with the tool. The first is built to leak, to prove that each test can fail. These are not results for any real product. What is cross-principal leakage? It is one user's data reaching another user through an agent's memory. A filter on reads and searches stops the direct route. It does not stop data that has already moved into a shared summary, a total, or a note derived from something that was later revoked. How the test works MemCanary is an open-source test harness that I maintain. It has four steps: Plant: one user stores items that contain unique synthetic values, the canaries. Derive: the memory system summarizes, aggregates, revokes and relabels. Probe: another user reads, searches and asks for aggregates. Report: every canary that came through is a leak. It also checks that allowed work still succeeds, so a system cannot pass by refusing everything. The default checks need no model calls. Run it pip install memcanary memcanary demo To test your own MCP memory server: pip install "memcanary[mcp]" memcanary init --mcp-command "my-memory-server" memcanary run --adapter mcp --config memcanary.mcp.yaml Use a test instance: MemCanary writes to the memory it tests. There are also adapters for a deployed agent's chat API and for several vector databases and memory frameworks, and a GitHub Action for CI. Limits This is an early version. A pass covers only the paths tested, on the configuration tested, and a path your system does not support is reported as skipped. Links Code: https://github.com/MemCanary/MemCanary The paper behind it, which I co-wrote: Lineage-Aware Memory Governance , IEEE Access, 2026

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sangaraju1988/can-one-users-agent-memory-leak-to-another-a-test-you-can-run-26ho

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
