---
title: "A Starting Architecture for an LLM Chat App That Doesn't Make Things Up"
slug: "a-starting-architecture-for-an-llm-chat-app-that-doesnt-make-things-up"
author: "Kshyatisekhar Panda"
source: "devto_webdev"
published: "Tue, 29 Dec 2026 23:08:15 +0000"
description: "Most diagrams of an LLM chat app look the same. A frontend, an API, a model. Question goes in, answer comes out. That works for a demo. It falls apart the fi..."
keywords: "data, answer, model, chat, app, you, what, user"
generated: "2026-12-29T23:18:10.906864"
---

# A Starting Architecture for an LLM Chat App That Doesn't Make Things Up

## Overview

Most diagrams of an LLM chat app look the same. A frontend, an API, a model. Question goes in, answer comes out. That works for a demo. It falls apart the first time a user asks something where the answer has to be true. "Where is my order?" "How many days of leave do I have left?" A model will answer both. It will sound sure. And unless you built it not to, it will make up an order status or a number of days. This is the architecture I start from now when I build a chat app on top of real data. What kind of chat app is this for? Roughly, there are three kinds: A general assistant. The model answers from what it already knows. No data of your own. Chat over documents. The model answers from your docs or wiki. This is what people usually mean by RAG. Chat over live data. The model answers from your APIs and databases: orders, bookings, tickets. This architecture is for the second and third kind. Any app where a wrong answer is worse than no answer. The whole thing in one picture It looks like a lot, but it is only five things happening in order: Steps What happens In one line 1 to 3 Ask The user types a question and the chat sends it to your backend. 4 and 5 Fetch The backend finds the data that answers it, only data this user may see. 6 and 7 Write The model writes an answer using only that data. 8 Check Code checks every number in the answer against the data. 9 Answer The user sees the answer with its sources and how confident it is. The idea behind all of it: the model is allowed to write, but it is not allowed to know. Ask Never let the browser talk to the model directly. The backend owns the whole flow, so it is the one place where you control who is asking and what happens next. Fetch There are two ways to find the data. Rules are plain code: if the question mentions an order, get the user's orders. Tools let the model pick from functions like get_order_status . I use tools when the model supports them and rules as the fallback, so the app never breaks because a model cannot call a function. The important part: check permissions in code, before anything reaches the model. Not in the prompt. A model cannot leak data it never received. Write The prompt is short: use only this data, and say so if it does not cover the question. But a prompt is a request. A model can agree with it and still slip in a number it made up. That is why the next step exists. Check This is the box most diagrams leave out, and the one I would keep if I could only keep one. After the model writes, code checks the answer before the user sees it. Every number in the answer must also be in the data. If the answer says "delivered in 3 days" and there is no 3 in the data, the model invented it. Numbers are what people act on, and they are easy to check. The core of it is small: function numbersIn ( text : string ) : string [ ] { const found = text . match ( / \ d + ( ?: [ . , ] \ d + ) */ g ) ?? [ ] ; return found . map ( ( n ) => n . replace ( / , ( ?= \ d { 3 } \ b ) / g , "" ) ) ; // "18,000" = "18000" } function checkAnswer ( answer : string , data : string , question : string ) { const allowed = new Set ( numbersIn ( `${data}\n${question}` ) ) ; const invented = numbersIn ( answer ) . filter ( ( n ) => ! allowed . has ( n ) ) ; return { grounded : invented . length === 0 , invented } ; } When the check fails, I do not hide the answer. I show it with low confidence and a warning. The user decides. Answer The user gets the answer with its sources and a confidence level. Clean answers earn trust, and flagged ones get a second look. If the model is down, the app shows the fetched data and says no answer was written. That is the dashed line. Raw data is still useful. A fake answer is not. Test it with data the model cannot know If you test with real data, you cannot tell whether a correct answer came from your data or from the model's memory. So test with invented data : fake customers, fake orders, names no model has seen. A correct answer can only have come from your data. In the last chat app I built this way, my first rules fetched the right data for only 11 of 27 test questions. I had tried the app by hand many times and never noticed. Measuring found it in minutes. Keep a second set of questions you never tune on, and include questions the data cannot answer. Run it all in CI. What it cannot catch The check covers numbers, not words. A wrong name or a made up quote gets through, and so does "twice". It does not prove an answer is true. It catches the most common kind of invention and tells the user when to doubt. Before you build one What must the chat never invent? Write a check for it. Where do permissions live? In code, before the model. What happens when the model fails? Show the data, do not pretend. How will you know it fetched the right data? Invented test data, run in CI. The model is the easy part. Everything around it decides whether people can trust what it says. See it in a real app I built this architecture into a sports chat app, where you ask about matches, teams and players and every answer comes from live sports data. Everything in this post is in the code, and it is open source: github.com/kshyatisekhar-panda/sport-feed-ai How do you handle this in your chat apps? Do you check answers in code, or rely on the prompt?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kshyatisekhar_panda_a6076/a-starting-architecture-for-an-llm-chat-app-that-doesnt-make-things-up-op8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
