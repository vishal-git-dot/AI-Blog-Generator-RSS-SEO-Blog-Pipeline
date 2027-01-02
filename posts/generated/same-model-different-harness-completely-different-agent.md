---
title: "Same Model, Different Harness, Completely Different Agent"
slug: "same-model-different-harness-completely-different-agent"
author: "Bishal Paul"
source: "devto_ai"
published: "Sat, 02 Jan 2027 05:30:17 +0000"
description: "Two agents can run the exact same model and behave like they were built by different teams. One reads, checks, drafts and stops. The other sends, deletes and..."
keywords: "agent, model, not, read, same, context, can, one"
generated: "2027-01-02T05:37:25.327998"
---

# Same Model, Different Harness, Completely Different Agent

## Overview

Two agents can run the exact same model and behave like they were built by different teams. One reads, checks, drafts and stops. The other sends, deletes and improvises. People usually blame the model for that gap. In my work, the gap is almost never the model. It is the harness: the tools, context, caution and checks I put around it. Here is how I build specialised agents without changing the model at all. Start with the job, not the personality My early mistake was writing one big instruction file and asking the agent to "help with everything". It helped with everything the same way: fast, confident and hard to check. Now I split the work first. A research agent gathers and compares. A writing agent drafts from records I give it. A checking agent verifies and reports. Each one gets a narrow outcome and a clear definition of done. The model is shared. The job description is not, and that alone changes the output more than any clever wording. Tools decide what an agent can actually do Give an agent a search tool and a notes file, and it becomes a researcher. Give the same model an editor, a publish button and a record sheet, and it becomes a publisher. So I choose tools per job, and I keep the set small: Research: read-only search, read records, write notes to one file. Drafting: read the brief and records, write a draft, no send tool at all. Checking: read the live page and the record, report differences, change nothing. If a tool is not needed to finish the job, the agent does not get it. That is not a lack of trust. It is how I stop a drafting job from quietly turning into a sending job. Context decides what it believes The same model with different context gives different answers, and both can sound certain. For a specialist agent I load only what that job needs: the rules for this task, the current records, the last result. I leave out other projects, old decisions and anything already superseded. When I loaded everything, the agent mixed facts between projects and treated stale notes as current. Narrow context fixed more errors than stronger instructions ever did. I also name the source of each fact in the context. "Checked live today" and "from an old note" should not carry the same weight, and the agent can only treat them differently if I label them. Caution is a setting, not a mood Telling an agent to "be careful" does nothing I can verify. Caution has to be built in as rules it can follow: Read before writing, every time. Prepare freely; send, spend, delete, deploy and merge only with approval for that exact action. If the record and the live page disagree, stop and report instead of guessing. One outward action per run, then verify it landed before doing another. A cautious agent and a fast agent can share a model. The difference is which of those rules I switch on, and how tight the approval gate is. Checks decide whether I can trust the result Each specialist gets its own check, matched to how it can fail. A research agent must show its sources. A drafting agent must pass a rules list: no invented numbers, links only where allowed, disclosure line present. A publishing agent must read back the live page after posting and write the proof link into the record, so the next run does not post the same thing twice. That last one taught me the most. The failure was not bad writing. It was a repeat, because nothing recorded that the first post had landed. The model did not need to improve. The harness needed a state file and a read-back step. A worked example: one model, three agents research agent tools: search, read records, write notes context: the question, sources already checked caution: read-only, cite every claim check: every fact has a source or is marked unverified drafting agent tools: read brief, read records, write draft file context: today's topic, style rules, last published link caution: no send tool, no invented numbers or results check: rules list passes before anyone sees the draft publishing agent tools: open editor, publish, read live page, update record context: approved draft, account name, sequence state caution: one post per run, exact account checked first check: live URL read back and logged, next item named Same model in all three rows. Completely different behaviour, because the tools, context, caution and checks are different. How I decide a new specialist is worth building I do not create a new agent because it sounds impressive. I create one when the same job keeps failing in the same way inside a general agent. Then I write down its outcome, its smallest tool set, the context it loads, where it must stop, and how its result gets checked. If I cannot fill in those five lines, it is not a specialist yet. It is a wish with a name. That is the practical lesson: if your agent behaves badly, do not shop for a smarter model first. Look at what you handed it, what you loaded in front of it, what it is allowed to do without asking, and how anyone would know it went wrong. Fix those, and the same model often becomes the agent you wanted. I write about building working agent systems at bishal-paul.com , connect on LinkedIn , and build agent products at erudience.com . Drafted with AI assistance, reviewed and edited by Bishal Paul.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/bishal_paul_ai/same-model-different-harness-completely-different-agent-46hp

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
