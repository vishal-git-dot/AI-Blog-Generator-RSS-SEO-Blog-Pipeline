---
title: "My On-Call Agent Stopped Repeating Failed Fixes With Hindsight"
slug: "my-on-call-agent-stopped-repeating-failed-fixes-with-hindsight"
author: "Kanishka Pusuluri"
source: "devto_python"
published: "Sat, 19 Dec 2026 16:40:56 +0000"
description: "By Pusuluri Kanishka, team Codenova The most useful sentence my incident agent writes is not a fix. It is a warning: restarting the pods alone failed last ti..."
keywords: "agent, memory, what, failed, same, incident, worked, hindsight"
generated: "2026-12-19T16:48:45.892591"
---

# My On-Call Agent Stopped Repeating Failed Fixes With Hindsight

## Overview

By Pusuluri Kanishka, team Codenova The most useful sentence my incident agent writes is not a fix. It is a warning: restarting the pods alone failed last time, so don’t bother. That sentence only exists because the agent has memory. I built RecallOps, an assistant for on-call engineers, on top of Hindsight , and the biggest lesson was that remembering what went wrong matters as much as remembering what worked. The problem I wanted to fix When a service breaks at 2 a.m., the engineer is rarely facing something new. The same connection-pool leak, the same full disk, the same expired password has probably happened before. But the history is scattered across old tickets and chat threads, and a stateless AI assistant starts from zero every time. It gives textbook advice: check the logs, check the dependencies, maybe restart something. I wanted an agent that behaves like the senior engineer who says, “We’ve seen this. Roll back the deploy. Don’t restart the pods, that didn’t hold.” How it hangs together RecallOps has four small parts: memory.py is the only file that talks to Hindsight (retain, recall, reflect). agent.py takes an alert, recalls related memories, and asks an LLM (Groq) for the likely cause, three checks and a fix. app.py is a Streamlit page that shows two answers side by side, with and without memory. band_agent.py lets engineers ask the same agent from a Band chat room. I seeded it with four sample incidents so I could test it. They are made up, but written the way a real post-mortem reads. The through-line: store the outcome, not just the incident My first instinct was to store incident descriptions. But a description alone tells the agent what happened, not what to do. The useful signal is the outcome of each fix . So every incident I store ends with a plain verdict: ( "INC-101" , "2026-09-03" , "checkout-api returned 503s. Cause: Postgres connection pool exhausted after a deploy " "added an unclosed session. Restarting pods FAILED (recurred in 10 min). " "Rolling back the deploy WORKED." ) The words FAILED and WORKED are deliberate. They are short, unambiguous, and easy for a memory system to carry through. I also configured the bank with a retain mission, so Hindsight knows what to extract: c . create_bank ( BANK , retain_mission = ( "Extract service names, symptoms, root causes, fixes, and whether each fix worked." ) ) When an engineer closes out a real incident in the app, the form asks for exactly three things: the root cause, the fix they tried, and whether it worked or failed. That becomes a new memory with the outcome attached. Recall and the instruction that makes it useful Recall is one call: def recall ( query ) : with client ( ) as c : return [ r . text for r in c . recall ( BANK , query , max_tokens = 2000 ) . results ] The memories go into the prompt, and the system prompt tells the model how to use them: cite what happened before, prefer fixes that worked, and warn against fixes that failed. Retrieval alone isn’t enough. Without that instruction the model treats memories as trivia. What it looks like I sent the same alert twice: checkout-api is returning 503 errors after today’s deploy. Without memory , the agent guessed at a bad configuration and suggested checking pods and dependencies. Reasonable, but generic. With Hindsight memory , it said the deploy probably introduced an unclosed Postgres session exhausting the connection pool, “the same pattern that produced 503s on 2026-09-03.” It listed database pool metrics as the first check, and recommended rolling back the deploy. Then it added the line I care about: restarting pods alone failed to cure the issue previously; the root problem lives in the code, not the container state. The second test was more convincing, because the agent had never heard of the service. I asked about email-service not sending emails. The first answer was a general list of SMTP possibilities. Then I saved one note: the SMTP password expired, and rotating it worked. After a minute, the same alert produced an answer that named expired credentials as the probable cause and called password rotation the only proven remedy. What went wrong Two things. First, memory can be over-eager. For an unrelated alert, the agent once borrowed the “pods restarted and failed” warning from the checkout incident. It looked authoritative and was irrelevant. I fixed it by telling the model to use only memories about the same service or the same failure, but it is a reminder that recall quality is part of the product. Second, new memories are not instant. Hindsight needs about a minute to process a saved incident. That is fine for post-mortems and awkward for live demos, so I now save the incident, then talk, then ask again. Lessons I would reuse Store outcomes. A fix without a verdict is just a guess with a timestamp. Use consistent verdict words. FAILED and WORKED carry through retrieval cleanly. Tell the model what memory is for. The prompt instruction is half the feature. Test with a service the agent has never seen. That is the cleanest before-and-after. Expect loosely related recall. Add a rule, and keep a human in the loop. If you want to learn what separates a chatbot from a system that improves, read about agent memory and try the Hindsight docs . The code for RecallOps is on GitHub .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kanishka_pusuluri/my-on-call-agent-stopped-repeating-failed-fixes-with-hindsight-16f9

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
