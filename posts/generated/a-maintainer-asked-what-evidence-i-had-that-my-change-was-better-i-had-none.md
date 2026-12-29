---
title: "A maintainer asked what evidence I had that my change was better. I had none"
slug: "a-maintainer-asked-what-evidence-i-had-that-my-change-was-better-i-had-none"
author: "Roshan Singh"
source: "devto_ai"
published: "Tue, 29 Dec 2026 01:30:00 +0000"
description: "In August I added two sentences to the tool descriptions in Jaeger's MCP server. An agent reads those descriptions to decide which tool to call. I wanted it ..."
keywords: "agent, one, tool, change, what, had, evidence, two"
generated: "2026-12-29T01:38:24.707681"
---

# A maintainer asked what evidence I had that my change was better. I had none

## Overview

In August I added two sentences to the tool descriptions in Jaeger's MCP server. An agent reads those descriptions to decide which tool to call. I wanted it to know which call is heavy and which one is light. The first sentence was for the tool that returns full span details: Prefer a small, targeted set of span IDs; requesting an entire trace's spans produces a large response. The second was for the tool that returns the outline of a trace. I added that it leaves out the attributes, events and links, "keeping output compact even for large traces". Both of them sound like common sense. The tests passed, but no test checks what a description says, and I wrote that in the PR too. It sat for a month. On 14 September Yuri Shkuro, who leads Jaeger, approved it. Two minutes later he wrote one more line: what kind of evidence do you have that this is "better"? So what evidence did I have? None. I had not measured anything. I went back and checked my two sentences against the code, which I should have done before I opened the PR. The first one was already there. The parameter for the span IDs says "Recommended to limit to 20 spans or fewer", and the agent gets that text along with the tool. I had written the same advice a second time, in a place where every extra line goes to every agent that connects. The second one was worse because it was misleading. By default that tool stopped at 20 spans, and at that time it did not tell the caller that anything was missing. There was already an open bug about it. So yes, the output was compact for a large trace, but it was compact because part of the trace was gone. I was telling the agent that this is a good thing. An agent that believes my sentence can look at 20 spans out of 200 and think it has seen everything. I replied "None measured", wrote down both problems and closed the PR myself, even though it was already approved. Yuri was right to ask. The change looked small and harmless. What I do now Since that day I write one line before I start on any change: who is hurt by the way it works today, by how much, and can we get there without the change at all. If I cannot fill that line with evidence then I do not start. In November I changed one sentence in the instructions of the same server. This time I ran the agent first. With the old text it opened Jaeger's guide for agents in 0 of 20 runs, and with the new sentence it opened it in 20 of 20. It was one model and one scenario, and I only looked at the agent's first message, so I wrote that in the PR as well. Yuri approved it and it was merged in under two hours. I can't say the numbers are the reason it went fast. But this time I had an answer ready if he asked. If you change a tool description, read the schema next to it. Then run the agent a few times with the old text and a few times with the new one. If you see no difference, maybe the change is not needed. I also do this work for hire: MCP servers for Go services, and audits of the tools your agent already has. Scope and pricing are at roshansingh.systems/#hire , or write to inbox@roshansingh.systems .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/lopster568/a-maintainer-asked-what-evidence-i-had-that-my-change-was-better-i-had-none-2ohm

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
