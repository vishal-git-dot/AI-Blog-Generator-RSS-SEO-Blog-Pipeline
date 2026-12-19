---
title: "Ten thousand jobs at once, and why throughput was never the problem"
slug: "ten-thousand-jobs-at-once-and-why-throughput-was-never-the-problem"
author: "Shivam Agrawal"
source: "devto_python"
published: "Sat, 19 Dec 2026 11:40:11 +0000"
description: "A job in the service I owned was one asset, one provider, one time window. At peak there were about ten thousand of them in flight. The first version was wro..."
keywords: "you, job, one, provider, ten, per, thousand, service"
generated: "2026-12-19T11:44:42.726005"
---

# Ten thousand jobs at once, and why throughput was never the problem

## Overview

A job in the service I owned was one asset, one provider, one time window. At peak there were about ten thousand of them in flight. The first version was wrong, and it took an incident for me to see why. The lesson wasn't really about Python. At that size you don't have a throughput problem. You have a flow-control problem, and flow has to be counted per dependency. The version that looked right We had a list of jobs and we had asyncio, so we did what the documentation tells you to do. tasks = [ fetch ( job ) for job in jobs ] await asyncio . gather ( * tasks ) Fifty jobs and it's fine. Ten thousand and it breaks in a few places at once. Every provider had its own budget. Ten upstream APIs, ten different rate limits, and a different idea of what a 429 meant in each one. A single gather treats all of that as one system. So when the tightest provider started pushing back, nothing slowed down except the part that needed to. The other nine thousand jobs kept going at everything else, and the throttled provider turned into a retry storm that never drained. The database was the quieter problem. A connection pool sized for an API service isn't sized for a batch job. Ours wasn't. If the pool holds twenty connections and you throw ten thousand queries at it, then 9,980 coroutines are parked on a queue with no depth limit and no metric. Nothing looks broken. Latency climbs, and then every timeout in the system fires in the same second, which on a dashboard reads as an outage rather than a backlog. Gather also builds all ten thousand coroutines, plus their payloads, before the first one finishes. Memory becomes a function of how much work you queued instead of how much work you can do. None of that shows up in a load test at small scale. Multiply the job count by a hundred and the failure changes shape instead of getting slower. Counting per dependency We stopped thinking about the service's concurrency and started counting each dependency's concurrency instead. The first change was structural. A fixed number of workers pull from a bounded queue, so the queue depth becomes the pressure gauge. When it grows we're producing work faster than we can finish it, and we can say that before anything times out. The second was a limiter per provider. Each one got a semaphore sized to the limit we were actually allowed, plus a token bucket for the requests-per-second part. Two providers that tolerate completely different loads stop sharing a number. import asyncio class Limiter : def __init__ ( self , limit ) : self . s = asyncio . Semaphore ( limit ) async def run ( self , fn , * a ) : async with self . s : return await fn ( * a ) async def worker ( q , limiters ) : while True : job = await q . get ( ) lim = limiters [ job . provider ] try : await lim . run ( fetch_and_store , job ) except Exception as e : await record_failure ( job , e ) finally : q . task_done ( ) The third change was idempotency, and this is the one I'd do first if I were starting again. Every job carried a key built from the provider, the asset and the window. A unique constraint in Postgres meant a duplicate wrote once and returned quietly the second time. That mattered more than it sounds. Downstream of this service was a reconciliation pipeline serving more than 700 clients, and every duplicate or out-of-order write there became a support ticket that a person had to work through. Idempotency at the write was cheaper than a smarter reconciliation job. We also checkpointed the completed window, so a deploy resumed instead of replaying the batch. The numbers we watched We used to watch requests per second. It looks good and tells you nothing. So we swapped it for queue depth as a percentage of capacity, sampled continuously, and per-provider error rate, because a service with one dead provider isn't healthy even when the total looks fine. Time to drain the queue after a burst, which is the number anyone outside the team actually cares about. And the count of duplicate writes the unique constraint rejected. That last one was the most useful and the least obvious. If it stays at zero forever, either retries never happen or the key is wrong. What the fix cost The second version was slower on paper. We capped concurrency well below what the machine could hold, so peak throughput dropped, and I had to explain that to someone who was looking at the old graph. Nobody complained once it was running. The thing that had been failing was the tail, not the average, and a lower average with a flat tail is what the reconciliation team wanted all along. Concurrency is a budget you spend per dependency. One number at the top of the service is a lie you tell yourself until the first provider throttles you. And put the idempotency key in before you need it. At-least-once delivery isn't something you fix at the queue. It's a property of the write, and it's easier to add on a quiet Tuesday than during an incident with the reconciliation team already on the call.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sagrawal486/ten-thousand-jobs-at-once-and-why-throughput-was-never-the-problem-p0c

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
