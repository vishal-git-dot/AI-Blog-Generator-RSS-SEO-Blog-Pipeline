---
title: "I built Callix to trace dependencies across programming languages"
slug: "i-built-callix-to-trace-dependencies-across-programming-languages"
author: "Nikita Rybalchenko"
source: "devto_python"
published: "Thu, 24 Dec 2026 22:19:18 +0000"
description: "Suppose you're about to change an API endpoint in a Python backend. Before touching the code, you want to know which parts of the TypeScript frontend depend ..."
keywords: "callix, api, graph, python, analysis, users, router, different"
generated: "2026-12-24T22:38:31.208718"
---

# I built Callix to trace dependencies across programming languages

## Overview

Suppose you're about to change an API endpoint in a Python backend. Before touching the code, you want to know which parts of the TypeScript frontend depend on it. Your first instinct is probably to search for the URL. But the server might construct that URL from several router prefixes, while the client builds it using a different abstraction. Finding a definition in a single language is easy. Following a relationship across languages is a different problem. That's why I built Callix , an open-source static analysis engine written in Rust. It turns source code into a common graph of symbols, dependencies, calls and service boundaries, without using an LLM to infer those relationships. A small example Here is a FastAPI route declared in app/routers/users.py : from fastapi import APIRouter router = APIRouter ( prefix = "/users" ) @router . get ( "/{user_id}" ) def get_user ( user_id : int ) : return { "id" : user_id } The router is mounted in a different file, app/main.py : from fastapi import FastAPI from . routers . users import router as users_router app = FastAPI ( ) app . include_router ( users_router , prefix = "/api" ) Add empty __init__.py files in app/ and app/routers/ . Meanwhile, in web/client.ts : export function getUser ( ) { return fetch ( "/api/users/42" ) ; } export function postUser ( ) { return fetch ( "/api/users/42" , { method : "POST" } ) ; } The full server route is assembled from three separate pieces. There is no single literal in the Python files containing the entire path. From the project root, run: pip install callix == 1.7.0 callix report . -l python,typescript -t boundaries -f json Here is the relevant part of the actual report from the released CLI: HTTP boundary Exposed by Consumed by GET /api/users/{} app.routers.users.get_user web.client.getUser POST /api/users/{} — web.client.postUser Callix identifies a shared HTTP contract between the Python handler and the TypeScript function. It also keeps the POST request separate, even though the URL is the same. This is more useful than simply listing all occurrences of a string. It is the beginning of an impact analysis that can be consumed by other tools. Why another code analysis engine? Callix grew out of my earlier project, GraphLens, which was written in Python. I originally wanted a way to provide structured context to coding agents instead of repeatedly searching and reading source files. That led to a benchmark with 936 agent runs on Apache Superset , comparing filesystem search, graph-based tools and language-server-based navigation. One interesting result was that graph-based tools had little advantage in accuracy on simple lookup tasks, but the difference became much larger on more complex dependency questions. Those were GraphLens-era results, not a benchmark of Callix. They motivated me to work on the underlying engine itself. The challenge with traditional code analysis is that different languages have their own tools, different ways to identify symbols and different resolution mechanisms. To connect them, you need a common representation. In Callix, language-specific adapters produce nodes and directed, typed relationships in a shared graph. Python uses the ty type checker as a linked library, and TypeScript uses typescript-go. Both are bundled in the wheel. Go and Rust use their respective toolchains; PHP and C/C++ currently rely on source-based symbol tables. YAML support includes declarative structures such as API specifications. The external consumer works with a common graph rather than learning a different interface for every language. What's it useful for? I see several applications: Code navigation and dependency analysis in polyglot repositories. Context retrieval for coding agents, without sending the entire repository to a model. Comparing the structure of a project before and after a refactoring. Exploring possible cross-service dependencies and API consumers. Exporting analysis to formats including SCIP, LSIF, CycloneDX and Mermaid. Callix also exposes a Python API, so you can build analysis tools on top of the graph instead of depending on a particular editor or agent. Where static analysis falls short I don't want the graph to give a false impression of certainty. A matching HTTP method and path is evidence of a declared contract, not proof that a request reaches that particular service in production. For example, Callix 1.7.0 follows a statically resolvable FastAPI router mount across files, but a test with the same router mounted under two prefixes revealed that it can miss one of the resulting routes. Dynamic URL construction and dispatch are other cases where exhaustive resolution is not guaranteed. The engine exposes resolver status and information about how each relationship was resolved. The goal is to make limitations visible rather than hide them behind a seemingly complete graph. Try it Callix is MIT-licensed, runs locally, and is available as a Python package and a standalone CLI for Linux and macOS. GitHub repository Documentation Benchmark methodology I'm particularly interested in feedback from people working with repositories where multiple languages meet. Which relationships are difficult to trace in your codebase, and what would make a static graph useful in your daily work? Disclosure: This article was drafted with ChatGPT using project documentation and the results of a reproducible Callix CLI test.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/neko1313/i-built-callix-to-trace-dependencies-across-programming-languages-42h3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
