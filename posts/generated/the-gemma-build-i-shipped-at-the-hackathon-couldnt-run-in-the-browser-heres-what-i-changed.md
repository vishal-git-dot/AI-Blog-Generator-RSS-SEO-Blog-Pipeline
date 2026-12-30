---
title: "The Gemma build I shipped at the hackathon couldn't run in the browser. Here's what I changed."
slug: "the-gemma-build-i-shipped-at-the-hackathon-couldnt-run-in-the-browser-heres-what-i-changed"
author: "Sumit Mishra"
source: "devto_ai"
published: "Wed, 30 Dec 2026 13:52:38 +0000"
description: "This is a submission for the MLH x DEV Writing Challenge What I Built Kept is a resume link for people whose best work is on GitHub. You connect GitHub, choo..."
keywords: "kept, github, private, projects, public, what, model, one"
generated: "2026-12-30T13:55:42.716746"
---

# The Gemma build I shipped at the hackathon couldn't run in the browser. Here's what I changed.

## Overview

This is a submission for the MLH x DEV Writing Challenge What I Built Kept is a resume link for people whose best work is on GitHub. You connect GitHub, choose your projects and say what role the resume is for. Kept gives you one address that opens a PDF. When your repositories change, it writes the PDF again and the address stays the same. I built it for my friend Rahul during the Hacktoberfest Weekend Challenge in October. My original post covers the full design. This one is about what happened after the deadline, when part of that design turned out not to work. The part that broke Private projects are the hard case. Rahul doesn't want to paste private code into a chatbot, so Kept's server never downloads those files. If a private README is too thin to explain the project, the browser fetches a few files and runs a small open model, Gemma 3 270M, on the person's own computer. Only one finished sentence is sent back. In October I wrote that this used the q4f16 build, a compressed version of the model. Hours after the deadline I had to replace it. The q4 and q8 files call an operation named GatherBlockQuantized , and the browser runtime I was using couldn't run it. The fix was to stop assuming one build works everywhere. Kept now checks the machine and makes an ordered list of builds to try: if ( gpu ) plans . push ( { device : 'webgpu' , dtype : 'fp16' , threads , budget } ) if ( gpu && ! f16 ) plans . push ( { device : 'webgpu' , dtype : 'fp32' , threads , budget } ) plans . push ( { device : 'wasm' , dtype : 'fp32' , threads , budget } ) It tries half precision on the graphics chip, then full precision if that chip doesn't support half, then the processor. If one build fails, it moves to the next. If one project can't be read, the others still are. The check on the model's sentence A 270M model can wander, so Kept doesn't trust its sentence by default. The sentence is thrown away unless it names the project and mentions a dependency or route found in the files. When it's thrown away, the resume keeps the GitHub counts and leaves the description out. This check has limits. One matching word is enough to pass, so a sentence can mention the right library and still describe the project badly. If the files contain no dependencies or routes, there is nothing to match, and only the project name and some basic format rules apply. It catches a lot of nonsense, but it doesn't prove a sentence is true. What I learned Test the exact model file on the exact runtime. The same model in a different build can fail to run at all. Plan the fallback before the demo. A list of builds to try is a few lines of code, and it belongs in the first version. Ask for less access. Kept first asked GitHub for access to private repositories from everyone. In November I added a "Public projects only" option, whose token can't read private repositories. Demo Try it: kept-virid-two.vercel.app . Choose Try as guest to use sample projects without an account. What a recruiter sees: the sample resume Sumit884-byte / kept Kept Kept turns the work you publish on GitHub into a resume PDF with a stable link. When that work changes, the PDF is written again. The link stays the same. The pages speak in plain language. This file is the technical map. What happens when GitHub changes The person connects GitHub with OAuth. "Connect GitHub" asks for read:user , user:email , and repo . The repo scope is what the GitHub API requires in order to read private repositories and to install a hook. "Public projects only" ( /api/auth/github?visibility=public ) asks for public_repo in place of repo , so the token cannot read private repositories. That account is marked as unable to read private projects, and choosing "Public and private projects" later offers the full grant. The studio then chooses a visibility for that link: public projects only, or public and private. A link set to public does not… View on GitHub Partner Technologies Gemma. Kept uses two sizes for two jobs. Gemma 3 270M runs in the browser through Transformers.js and reads private files. Gemma 3 4B Instruct turns a role, such as "backend engineer", into a list of skills. It receives only the text of the role, never project names or code. Kept then matches those skills to public projects itself. Render. The repository's render.yaml describes the web app and a private llama.cpp service for the 4B model. If that service is missing, Kept falls back to matching the words in the role. Tiger Data. GitHub counts, the sentences used in each resume and the reason for each rewrite are stored over time in TimescaleDB. A change in stars is shown only when there is an earlier reading at least an hour older, so Kept can't invent growth from a single look. Hackathon Experience I built Kept for the Hacktoberfest Weekend Challenge, an online event run by DEV and MLH from 2 to 5 October 2026. The brief was to build something for a friend. The first commit went in at 9:19pm India time on 4 October, and the deadline was 12:29pm the next day. There are nine commits before that deadline. The model fix came about five hours after it, and the work since then is in the commit history, including pull requests written with Devin, an AI coding agent. This article was drafted by an AI assistant from Kept's public code, commit history and my earlier post.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sumit0rn/the-gemma-build-i-shipped-at-the-hackathon-couldnt-run-in-the-browser-heres-what-i-changed-1be6

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
