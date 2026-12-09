---
title: "How to build a RAG app? Test the search before the chatbot"
slug: "how-to-build-a-rag-app-test-the-search-before-the-chatbot"
author: "Saarathi Academy"
source: "devto_python"
published: "Wed, 09 Dec 2026 03:09:19 +0000"
description: "If you want to know how to build a RAG app, start with the search half and score it on ten questions before you connect any chatbot. A RAG app, short for ret..."
keywords: "you, questions, your, model, rag, chunks, ten, search"
generated: "2026-12-09T03:33:55.657661"
---

# How to build a RAG app? Test the search before the chatbot

## Overview

If you want to know how to build a RAG app, start with the search half and score it on ten questions before you connect any chatbot. A RAG app, short for retrieval augmented generation, finds the right pieces of your own documents and hands them to a language model, so a wrong answer usually means the search picked the wrong pieces. Most beginner guides start with the chatbot and treat the search as a detail. We would do it the other way round, because the search part is free, fast and easy to measure on a laptop. What does a RAG application need? A RAG pipeline has four parts: your documents cut into small pieces (chunks), a way to turn each chunk into numbers that hold its meaning (embeddings), a place that stores them and finds the closest ones (a vector database), and a language model that writes the answer from what was found. The first three are the search half. You can build and test all of them without an API key, a graphics card or any money. How to build a RAG app in five steps, search first 1. Pick documents you know well. Take three to five documents where you can tell right from wrong yourself: your own course notes, a college rules PDF, a long README. If you cannot judge the answers, you cannot test the app. 2. Cut them into chunks of one idea each. Splitting by paragraph or by heading works for a first run. Give each chunk a short unique id like rules-12 . 3. Write ten questions before any code. For each question, write down the id of the chunk that should answer it. Put some questions in different words than the document uses, because real users never copy the document's wording. This sheet is your test set. One RAG evaluation guide asks for a few dozen to a hundred questions on a real system, and ten is enough to start finding problems. 4. Index the chunks. Install Chroma with pip install chromadb . Its getting started page shows the short path: chromadb.Client() makes an in-memory database, create_collection makes a collection, and collection.add(ids=..., documents=...) stores your chunks. Chroma embeds the text for you. Its default model is all-MiniLM-L6-v2 , which runs on your own machine and downloads itself on first use, so keep the internet on for the first run. 5. Ask your ten questions and count. Call collection.query(query_texts=[question], n_results=3) and check whether the right chunk id is among the three results. Seven right out of ten is a hit rate of 70 percent at three results. That number is your starting score. How to test a RAG application before the LLM is connected Change one thing, then run the same ten questions again. Try smaller chunks, then add the section heading to the front of each chunk, then a different embedding model. Keep the change only if the score goes up. A score you cannot compare with the last run tells you nothing. Be careful with a score near 100 percent. It usually means the questions copy the document's wording, or you tuned the app on the same questions you test with. Write a fresh set of questions when that happens. Documents in Nepali need a check of their own. The default model above is built for English, so run your ten Nepali questions and see. A multilingual embedding model such as bge-m3 is the usual next try, and the same ten questions tell you if it helped. The Sentence Transformers library loads many such models in a few lines. Only then, add the chatbot When the search finds the right chunk in most of your questions, send the top three chunks and the question to a language model. Tell it to answer only from those chunks and to say "not in the documents" when they do not contain the answer. If the answer is still wrong, you can now look at the retrieved chunks and see whether the search or the model failed. Use any model you can reach. Google AI Studio has a free tier, and its limits depend on the model, so read its rate limits page on the day you build. Do not copy a model name from a guide, because those names change every few months. Keep the API key in a .env file that git ignores. What does a typical RAG application example leave out? We read a few popular beginner guides before writing this. One from March 2026 promises a retriever, but its context is pasted in by hand and nothing is ever indexed. Another, from 2023, matches text by word overlap and sends the best match to a model, without a test set to show how often that match is right. A third, from November 2025, retrieves the top three chunks and never checks whether they are the right ones. It also says chunks of 300 to 500 words, while its code sets chunk_size=500 for a splitter that counts characters, so the reader gets chunks much smaller than the text promised. None of the three gives you a way to know your app works. Ten questions and a count give you one. Where this fits in our course In the AI engineering course at Saarathi Academy in Old Baneshwor, Kathmandu, Week 8 builds a RAG pipeline and the evaluation questions are written before the bot. Retrieval scores such as recall@k, MRR and nDCG are used to check each stage. Read the week-by-week plan in our AI engineering course in Nepal syllabus before you decide anything. When someone asks us how to build a RAG app that works, we give them the same answer every time. Open a text file today and write your ten questions with the chunk id that answers each. The code takes less time than that sheet does.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/saarathi_academy/how-to-build-a-rag-app-test-the-search-before-the-chatbot-c3f

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
