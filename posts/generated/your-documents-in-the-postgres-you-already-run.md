---
title: "Your Documents, in the Postgres You Already Run"
slug: "your-documents-in-the-postgres-you-already-run"
author: "Aman Singh Rajput"
source: "devto_python"
published: "Thu, 24 Dec 2026 13:30:00 +0000"
description: "This post first appeared on Medium . After I released RAGFuse 1.0, someone made a good case in the comments: so many teams already run PostgreSQL. Why ask th..."
keywords: "you, ragfuse, your, github, postgres, run, already, database"
generated: "2026-12-24T13:33:53.541006"
---

# Your Documents, in the Postgres You Already Run

## Overview

This post first appeared on Medium . After I released RAGFuse 1.0, someone made a good case in the comments: so many teams already run PostgreSQL. Why ask them to add another database? Fair point. RAGFuse 1.2 keeps your documents in Postgres: pip install -U "ragfuse-ai[pgvector]" One setting, one ordinary table Point RAGFuse at your database and it makes one table per collection. Your backups cover it, and you can query it with SQL. You need pgvector 0.8 or newer. Edit a file, ingest it again An edited file used to leave its old passages behind, so an answer could quote text you had already deleted. Now they're removed, on every database. New passages are saved before old ones go, so a failure halfway loses nothing. Keywords and meaning together Postgres has had full-text search for years, so hybrid search came along with it. --alpha goes from 0 (exact words) to 1 (meaning). This is a real run on four short notes. A security fix worth upgrading for While testing this release I found a gap. If you ran the RAGFuse server on your machine without a token, a web page you visited could add files to it or spend your LLM credit. It couldn't read the answers, but that's bad enough. 1.2 refuses those requests. If you use ragfuse serve , please upgrade. What's next Reranking and answers that stream as they're written. I had planned both for 1.2, but pgvector and the fixes shouldn't have to wait for them. If you run RAG on Postgres: what surprised you most, the speed, the accuracy or the index tuning? Tell me in the comments. PyPI: pypi.org/project/ragfuse-ai GitHub: github.com/github-AmanSinghRajput/RAGFuse Website: github-amansinghrajput.github.io/RAGFuse

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/amansinghrajput/your-documents-in-the-postgres-you-already-run-2nj5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
