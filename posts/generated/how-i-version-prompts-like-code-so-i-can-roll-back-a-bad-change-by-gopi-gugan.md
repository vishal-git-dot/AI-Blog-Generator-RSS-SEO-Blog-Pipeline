---
title: "How I Version Prompts Like Code So I Can Roll Back a Bad Change - By Gopi Gugan"
slug: "how-i-version-prompts-like-code-so-i-can-roll-back-a-bad-change-by-gopi-gugan"
author: "Gopi Gugan"
source: "devto_python"
published: "Sun, 27 Dec 2026 21:59:04 +0000"
description: "I'm Gopi Gugan, a software engineer who builds AI features with Python, FastAPI, Postgres/pgvector, and React/TypeScript — you can see more of my work at gop..."
keywords: "version, prompts, prompt, name, can, model, they, like"
generated: "2026-12-27T22:00:16.282324"
---

# How I Version Prompts Like Code So I Can Roll Back a Bad Change - By Gopi Gugan

## Overview

I'm Gopi Gugan, a software engineer who builds AI features with Python, FastAPI, Postgres/pgvector, and React/TypeScript — you can see more of my work at gopigugan.ca . Early on, I treated prompts like throwaway strings: tweak the wording, deploy, and hope the answers got better. Then a "small improvement" quietly made my summaries worse, and I had no way to tell exactly what changed or to undo it. Now I version prompts the same way I version code. Why a Prompt Is Really Code A prompt decides behaviour just as surely as an if statement does. A few changed words can: Shift the tone or format of every answer Break a parser that expects a specific structure Make the model more or less likely to refuse, guess, or hallucinate Change cost, if the new wording produces longer outputs If I wouldn't edit production logic without a commit history, I shouldn't edit a prompt that way either. How I Store and Version Prompts I keep prompts in the repo, not buried in a database row or a settings page nobody reviews. Each one gets a name and a version: summarize_ticket/v1 , summarize_ticket/v2 , and so on A short note on why the new version exists The model and temperature it was tested with, since a prompt and a model are really a pair Changes go through a pull request, so someone else can spot the wording that accidentally tells the model to always agree with the user. # prompts.py PROMPTS = { "summarize_ticket" : { "v1" : "Summarize this support ticket in two sentences:\n{ticket}" , "v2" : ( "Summarize this support ticket in two sentences. " "Name the customer's main problem first, then what they " "already tried. Do not suggest a fix.\n{ticket}" ) , } } ACTIVE = { "summarize_ticket" : "v2" } # flip this to roll back def render ( name : str , ** kwargs ) -> tuple [ str , str ] : version = ACTIVE [ name ] return version , PROMPTS [ name ] [ version ] . format ( ** kwargs ) Returning the version alongside the text matters, because of what comes next. Log the Version With Every Call Every LLM request I make logs which prompt version produced it: Prompt name and version Model name Input and output token counts A request ID I can trace back to the user-facing result Without this, "the answers got worse sometime last week" is undebuggable. With it, I can compare v1 and v2 outputs side by side and see exactly when quality moved. As Gopi Gugan, I've learned the hard way that debugging an LLM feature without version logs is mostly guessing. Test Before You Flip the Switch A new prompt version doesn't go live just because it reads better. I run it against a small set of saved example inputs first: Real, anonymized cases from production, including the awkward edge cases Checks for format, length, and required fields A human read-through of a sample — automated checks miss "technically correct but unhelpful" Only then do I flip the active version, ideally for a small slice of traffic first. Rollback Should Be Boring The whole point of this setup is that undoing a bad prompt is a one-line change, not an emergency rewrite: Flip ACTIVE back to the previous version No database migration, no redeploying new wording from memory Keep the bad version in the repo with a note on what went wrong, so nobody re-tries it blindly I keep the human in the loop here: a person decides a version is worse, based on logs and user feedback, rather than the system silently swapping prompts on its own. Prompts feel like copywriting, but in production they behave like code — they change behaviour, they regress, and they need history. Version them, log them, test them, and make rollback boring, and prompt changes stop being a leap of faith.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/gopigugan/how-i-version-prompts-like-code-so-i-can-roll-back-a-bad-change-by-gopi-gugan-587i

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
