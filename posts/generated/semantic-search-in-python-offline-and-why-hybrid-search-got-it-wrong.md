---
title: "Semantic Search in Python, Offline: and Why Hybrid Search Got It Wrong"
slug: "semantic-search-in-python-offline-and-why-hybrid-search-got-it-wrong"
author: "Ólafur Aron Jóhannsson"
source: "devto_python"
published: "Wed, 23 Dec 2026 22:35:18 +0000"
description: "Semantic search finds text by what it means, so a question can match an answer that shares no words with it. In Python it's one package and about ten lines, ..."
keywords: "iceland, txt, search, norway, country, hybrid, question, docs"
generated: "2026-12-23T22:43:58.270814"
---

# Semantic Search in Python, Offline: and Why Hybrid Search Got It Wrong

## Overview

Semantic search finds text by what it means, so a question can match an answer that shares no words with it. In Python it's one package and about ten lines, with no API key, no PyTorch and no server: pip install kjarni Four small files to search: mkdir -p docs echo "Iceland is a Nordic island country in the North Atlantic, with a population of about 390,000. Around two thirds of the population is in the capital region around Reykjavik." > docs/iceland.txt echo "Norway is a Nordic country on the Scandinavian peninsula. Oslo is the capital and the most populous city in the country." > docs/norway.txt echo "The Icelandic krona is the currency of Iceland. Coins and banknotes are issued by the Central Bank of Iceland." > docs/currency.txt echo "Python is a high-level programming language known for its readable syntax and large standard library." > docs/python.txt Save this as search.py and run it: from kjarni import Indexer , Searcher , SearchMode Indexer ( model = "minilm-l6-v2" ) . create ( "my_index" , [ "docs/" ] , force = True ) searcher = Searcher ( model = "minilm-l6-v2" ) for hit in searcher . search ( "my_index" , "Where do most Icelanders live?" , mode = SearchMode . SEMANTIC , top_k = 3 ) : print ( f "{hit.score:.4f} {hit.text[:60]}" ) 0.6848 Iceland is a Nordic island country in the North Atlantic, wi 0.4412 The Icelandic krona is the currency of Iceland. Coins and ba 0.3982 Norway is a Nordic country on the Scandinavian peninsula. Os The first run downloads all-MiniLM-L6-v2 (90 MB) and keeps it, after that it's offline. Point create at your own folder to search your own files. The index is files on disk, BM25 for words and vectors for meaning, so there's no vector database to run. Same query, three modes KEYWORD 1.2155 norway.txt SEMANTIC 0.6848 iceland.txt 0.4412 currency.txt 0.3982 norway.txt HYBRID 0.0323 norway.txt 0.0164 iceland.txt 0.0161 currency.txt Semantic gets it right. Hybrid, the usual default, puts Norway first. The only word BM25 matched was "most", from "the most populous city in the country". "Icelanders" never matches "Iceland" because the tokenizer doesn't stem one to the other. Drop "most" from the query and keyword search returns nothing at all. BM25 is doing its job, on a word that means nothing for this question. Hybrid fuses the two rankings with reciprocal rank fusion, and that doesn't know which match was noise. It sees a document ranked first by one side and promotes it. One junk keyword match is enough to beat the document that actually answers the question. Hybrid is usually better than either half. It also inherits the failure modes of both, so it's worth looking at what it returns on your own queries before trusting it. The fix: a cross-encoder on the top few A cross-encoder reads the query and the document together instead of comparing two vectors computed separately, so it can tell that a document about Norway doesn't answer a question about Iceland: s = Searcher ( model = "minilm-l6-v2" , rerank_model = "minilm-l6-v2-cross-encoder" ) hits = s . search ( "my_index" , "Where do most Icelanders live?" , mode = SearchMode . HYBRID , top_k = 3 , rerank = True ) 4.8958 iceland.txt -7.0531 currency.txt -8.3266 norway.txt Right answer first, by a lot. Those are raw logits, the same numbers the cross-encoder gives under PyTorch, so negative is normal and only the order matters. It costs a second model pass per candidate, which is why it runs on the top few and not the whole index. Results you didn't index yourself The reranker works on any list of strings, so it also sorts results from somewhere else: what a web search API returns, or rows from a database's full-text search. Fetch more than you need and let it put the ones that answer the question first: from kjarni import Reranker results = [ { "title" : "Iceland travel guide" , "snippet" : "Plan a trip to Iceland: the Golden Circle, the south coast and Reykjavik's best cafes." } , { "title" : "Reykjavik" , "snippet" : "Reykjavik is the capital and largest city of Iceland, on the southwest coast." } , { "title" : "Capitals of Europe quiz" , "snippet" : "Test yourself on the capital cities of every European country." } , ] r = Reranker ( "minilm-l6-v2-cross-encoder" , quiet = True ) texts = [ f "{x['title']}. {x['snippet']}" for x in results ] for hit in r . rerank_top_k ( "What is the capital of Iceland?" , texts , 2 ) : print ( f "{hit.score:8.3f} {results[hit.index]['title']}" ) 7.777 Reykjavik -2.722 Iceland travel guide All three mention Iceland or capitals, so a keyword search would return them all. Only one answers the question. The full write-up, with chunking options, progress callbacks and what to check when results look wrong, is on kjarni.ai . The code is on GitHub .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/olafur_aron/semantic-search-in-python-offline-and-why-hybrid-search-got-it-wrong-3cn3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
