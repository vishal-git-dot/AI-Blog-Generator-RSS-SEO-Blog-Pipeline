---
title: "Cron Drift and Missed Schedule Guarantees for Agent Fleet Workflows"
slug: "cron-drift-and-missed-schedule-guarantees-for-agent-fleet-workflows"
author: "Rausal Bahtiar Fadhli"
source: "devto_ai"
published: "Tue, 22 Dec 2026 00:11:14 +0000"
description: "Why cron drift is a reliability signal Cron drift is the gap between the time a job was scheduled to start and the time it actually started. It is a reliabil..."
keywords: "job, drift, run, scheduler, cron, every, delay, skip"
generated: "2026-12-22T00:16:42.162727"
---

# Cron Drift and Missed Schedule Guarantees for Agent Fleet Workflows

## Overview

Why cron drift is a reliability signal Cron drift is the gap between the time a job was scheduled to start and the time it actually started. It is a reliability signal rather than a cosmetic detail. A fleet that fires a nightly reconciliation job at 00:07 instead of 00:00 has already broken the downstream contract that assumed fresh data at midnight. Three clocks that never agree Every scheduled run touches three independent clocks: the scheduler wall clock, the worker host clock, and the database clock that stamps the result. NTP corrections, suspended containers, and long garbage collection pauses each shift one of them. When a job writes created_at from the worker and the scheduler writes scheduled_at from its own node, the difference between those two values is drift, and it is measurable without extra instrumentation. Measure drift from timestamps already stored Three fields per execution turn drift into a dashboard: scheduled_at, started_at, completed_at. From those, derive queue delay, run duration, and end-to-end lag per job. scheduled_at -> started_at -> completed_at queue_delay run_time Alert on the 95th percentile of queue delay per job name rather than a global average, because a single slow workflow hides inside fleet-wide numbers. A job whose p95 delay grows for three consecutive days is a capacity problem with an owner. A missed run needs an explicit policy Silence is the worst response to a missed schedule. Each job declares one policy in its definition: skip, single catch-up, or bounded backfill. Skip suits idempotent snapshots that only need the latest state. Single catch-up suits reporting jobs where one late run restores correctness. Bounded backfill suits event-driven pipelines that must replay every missing window, capped by a maximum number of windows and a maximum age. The policy lives beside the schedule, so a new job cannot inherit a silent default. Overlap protection belongs in the scheduler Long jobs collide when the next tick arrives before the previous run finishes. Two agents then write to the same records and produce duplicated side effects. Guard the job with a lease that the worker renews while running and that expires on crash. A second tick that finds a live lease exits with a recorded skip event instead of starting a parallel run. The skip event matters, because a scheduler that silently drops work looks healthy while delivery stalls. A useful lease record carries job name, owner instance, acquisition timestamp, renewal timestamp, and expiry. Crash recovery then reads the expiry instead of guessing. Timezone and daylight saving traps Store schedules in UTC and pin each expression to an explicit zone identifier. An expression evaluated in the server default zone shifts by an hour twice a year in regions with daylight saving, which silently moves a payroll or invoicing job. Render local time for operators, keep the stored value in UTC, and include the zone identifier in the job record so an audit can reconstruct intent. A second trap appears when the scheduler container runs with the TZ variable unset. The cron library reads the host zone, the operator reads the dashboard in local time, and the stored timestamp disagrees with both. Pinning the zone identifier in the job definition removes that ambiguity for good. Guarantees worth writing into the runbook Every job records scheduled, started, and completed timestamps. Every job declares a missed run policy with a bounded catch-up limit. Every job holds a lease that prevents overlap and emits a skip event. Drift alerts route to the owning team with the job name and delay value. Every schedule pins an explicit zone identifier and stores timestamps in UTC. What the dashboard should expose Four panels cover most incidents. Queue delay p50 and p95 by job. Missed run count by policy outcome. Lease contention count with the skipped ticks. Backfill depth measured in pending windows. When an incident starts, those four panels separate a slow worker from a broken scheduler without reading raw logs. A scheduler that reports only success and failure hides the most expensive failure mode: work that never ran and never errored. Tracking schedule intent separately from execution outcome turns that silence into a visible number. Related teardowns Queue backpressure and replay Retry storms and idempotency violations Data residency routing rules Reference notes at seo.rausalbahtiar.dev/blog Landasan Data dan Jurnal Storing AI-Generated Content in Database using Cron Job Scheduler DOI 10.5281/zenodo.18103847 A Taxonomy and Evaluation of Workflow Orchestration Patterns in Enterprise Distributed Systems DOI 10.21275/sr25629180438 Interoperability Standards in Modern Workflow Orchestration Systems DOI 10.52783/jisem.v11i2s.14459 FAQ Apakah cron drift selalu berarti kegagalan? Tidak. Drift kecil masih normal. Yang menjadi temuan adalah tren kenaikan delay pada persentil 95 per nama job selama beberapa hari berturut. Bagaimana menangani job yang terlewat saat host mati? Setiap job menyimpan kebijakan skip, single catch-up, atau bounded backfill dengan batas jumlah jendela, sehingga pemulihan tidak berjalan tanpa kendali.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/rausal_bahtiarfadhli_d94/cron-drift-and-missed-schedule-guarantees-for-agent-fleet-workflows-3ipc

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
