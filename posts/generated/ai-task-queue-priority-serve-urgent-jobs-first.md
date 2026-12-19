---
title: "AI task queue priority: Serve urgent jobs first"
slug: "ai-task-queue-priority-serve-urgent-jobs-first"
author: "Graham Roger"
source: "devto_python"
published: "Sat, 19 Dec 2026 11:38:56 +0000"
description: "Published by Paloren Drafted with AI assistance. The code and expected results were tested together. Give every job a priority number and an arrival counter,..."
keywords: "jobs, name, heap, order, level, priority, urgent, job"
generated: "2026-12-19T11:44:42.726170"
---

# AI task queue priority: Serve urgent jobs first

## Overview

Published by Paloren Drafted with AI assistance. The code and expected results were tested together. Give every job a priority number and an arrival counter, then pop from a heap. Urgent jobs go first and equal jobs keep their order. A shared queue behind AI work queues treats a weekly digest and an outage alert the same unless you say otherwise. A heap fixes that in a few lines of Python. Priority first, arrival second Each entry is a tuple of priority, arrival number and job name. Python compares tuples left to right, so the arrival number only matters when priorities tie. Level Number Example job Urgent 0 Outage alert Normal 1 Tag a new lead Low 2 Weekly digest Run the script Save this as task_queue.py and run python3 task_queue.py with Python 3.8 or newer. It uses only the standard library, and every value is fictional. import heapq PRIORITY = { "urgent" : 0 , "normal" : 1 , "low" : 2 } def build ( jobs ) : heap = [ ] for order , job in enumerate ( jobs ) : heapq . heappush ( heap , ( PRIORITY [ job [ "level" ] ] , order , job [ "name" ] ) ) return heap jobs = [ { "name" : "weekly digest" , "level" : "low" } , { "name" : "refund check" , "level" : "urgent" } , { "name" : "tag new lead" , "level" : "normal" } , { "name" : "outage alert" , "level" : "urgent" } , { "name" : "tag second lead" , "level" : "normal" } , ] heap = build ( jobs ) served = [ ] while heap : level , order , name = heapq . heappop ( heap ) served . append ( name ) print ( len ( served ) , name ) assert served == [ "refund check" , "outage alert" , "tag new lead" , "tag second lead" , "weekly digest" ] Five jobs arrive in a mixed order. The script pushes them all and then serves them one at a time. Read the output 1 refund check 2 outage alert 3 tag new lead 4 tag second lead 5 weekly digest Both urgent jobs run first, in the order they arrived. The two normal jobs follow in arrival order, and the low job runs last. Takeaways Add an arrival counter so ties stay in order. Keep priority levels few and named so people can reason about them. Pop from the heap instead of sorting the list again on every pass.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/grahamroger/ai-task-queue-priority-serve-urgent-jobs-first-1d4h

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
