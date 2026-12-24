---
title: "Three time bugs every booking app ships (and how to avoid them)"
slug: "three-time-bugs-every-booking-app-ships-and-how-to-avoid-them"
author: "Fexxo"
source: "devto_webdev"
published: "Thu, 24 Dec 2026 05:32:55 +0000"
description: "We build Fexxo, a booking system for barbershops, salons and pet shops in Brazil. In this kind of software, three small decisions about time matter more than..."
keywords: "booking, you, time, slot, start, end, day, one"
generated: "2026-12-24T05:37:25.844701"
---

# Three time bugs every booking app ships (and how to avoid them)

## Overview

We build Fexxo, a booking system for barbershops, salons and pet shops in Brazil. In this kind of software, three small decisions about time matter more than the calendar UI. Here they are, with the version worth writing on day one. 1. Closed intervals reject valid bookings A haircut from 14:00 to 15:00 and another from 15:00 to 16:00 don't overlap. This check says they do: const overlaps = ( a : Slot , b : Slot ) => a . start <= b . end && b . start <= a . end ; Both slots contain the instant 15:00, so the second booking is refused. The usual patch is to store 14:59:59, which then breaks every duration you calculate. Use half-open intervals, where the start is included and the end isn't: const overlaps = ( a : Slot , b : Slot ) => a . start < b . end && b . start < a . end ; In Postgres, the same idea is the third argument of the range constructor: SELECT tstzrange ( '2027-01-10 14:00-03' , '2027-01-10 15:00-03' , '[)' ) && tstzrange ( '2027-01-10 15:00-03' , '2027-01-10 16:00-03' , '[)' ) ; -- false Durations add up, back-to-back slots work, and "is this instant inside the slot?" has one answer. 2. "Today" depends on who is asking A server in UTC thinks a 22:00 appointment in São Paulo happens tomorrow. If you group by date on the server, evening appointments land on the wrong day, and so does the revenue. Store the instant, and convert when you need a calendar day: SELECT ( scheduled_at AT TIME ZONE 'America/Sao_Paulo' ) :: date AS day , count (*) FROM appointment GROUP BY 1; The time zone belongs to the shop, not to the server and not to the customer's phone. Someone booking while travelling still has to show up at the shop's 15:00. This bug hides well, because nobody runs the test suite at 22:00. Pin the clock in the test instead: const lateEvening = new Date ( "2027-01-11T01:00:00Z" ) ; expect ( shopDay ( lateEvening , "America/Sao_Paulo" ) ) . toBe ( "2027-01-10" ) ; 3. The free slots you showed are already old A customer opens the page, sees 15:00 free, answers a message and comes back four minutes later. Somebody else took it. The list of free slots is a hint. The write is what decides, so the check has to run again inside the transaction that saves the booking. Then treat the conflict as a normal result, not as a server error: if ( result . kind === "slot_taken" ) { return c . json ( { error : "slot_taken" } , 409 ) ; } On the client, keep what the person already chose, reload the times and say what happened. Sending them back to step one for losing a race they couldn't see is how you lose the booking. The short version Half-open intervals everywhere, in code and in the database. The shop's time zone decides what "today" means. Reads suggest and writes decide. Which one bit you first?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/fexxo_gestao/three-time-bugs-every-booking-app-ships-and-how-to-avoid-them-527g

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
