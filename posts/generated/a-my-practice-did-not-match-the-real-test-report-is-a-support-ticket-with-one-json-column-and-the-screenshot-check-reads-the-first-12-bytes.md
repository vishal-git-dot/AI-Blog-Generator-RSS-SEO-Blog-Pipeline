---
title: "A "my practice did not match the real test" report is a support ticket with one JSON column, and the screenshot check reads the first 12 bytes"
slug: "a-my-practice-did-not-match-the-real-test-report-is-a-support-ticket-with-one-json-column-and-the-screenshot-check-reads-the-first-12-bytes"
author: "Daniel Pertu"
source: "devto_webdev"
published: "Fri, 11 Dec 2026 09:03:37 +0000"
description: "We offer a narrow guarantee: if you bought practice for a test provider and it did not match the real assessment you sat, you can report it within 30 days an..."
keywords: "you, report, ticket, one, key, not, test, check"
generated: "2026-12-11T09:04:12.916971"
---

# A "my practice did not match the real test" report is a support ticket with one JSON column, and the screenshot check reads the first 12 bytes

## Overview

We offer a narrow guarantee: if you bought practice for a test provider and it did not match the real assessment you sat, you can report it within 30 days and the purchase is refunded. That sentence is easy to write and surprisingly fiddly to build, because the report has to carry evidence, and evidence means file uploads. This is how the form is put together. The part I like most is what it did not need: a new table. A report is a ticket A mismatch report is an ordinary support ticket with a type of bug and a category of practice-mismatch . The structured fields (provider, game, employer, the date you sat it, whether the provider was unlocked on your account, the screenshots) go in the meta JSON column of the ticket's opening message. So there was no migration. The thread view, the confirmation email, the admin notification and the reply flow all already worked, because to every one of them it is a ticket. The admin view reads the extra fields back through one function that returns null for any message that is not a mismatch report, and quietly drops screenshot entries that are malformed rather than throwing. The reason the fields are structured instead of free text is the refund. Whoever handles the ticket needs the provider, the game and the evidence without a back-and-forth. The readable body is generated from the same fields, with every one labelled in plain text, so a person reading the email sees the same thing as the admin view. A declared type is a claim The form takes up to three screenshots, PNG, JPEG or WebP, up to 5 MB each. The browser tells you a file's type, and the browser is wrong about it often enough to matter: files get renamed, and a .png can be anything. So neither side trusts the declared type. The dialog slices the first 12 bytes off the file before uploading, and when the report is submitted the server checks each stored object's size and fetches its first 12 bytes with a ranged request ( bytes=0-11 ), so it never downloads the whole image to check it. A small function recognises the three formats by their signatures: the eight-byte PNG header, the three bytes at the start of every JPEG, and RIFF....WEBP for WebP. Anything else returns null . The tests include look-alike containers and truncated headers, because a file that starts with RIFF but is a WAV is the case that makes a sloppy check pass. The same size and type check runs twice, once in the dialog before the upload starts and once on the server before an upload URL is signed. The module that holds the rules imports nothing server-only, precisely so the browser and the server run literally the same code and cannot drift. One line of it is about phones. The file input's accept attribute lists exactly the three types, and not image/* . On iOS, listing only those makes the system hand over a HEIC photo converted to JPEG, instead of the original HEIC that we would then have to reject. The key prefix is the proof of ownership Uploads go straight to private object storage through a signed URL, so when the report arrives it contains storage keys, and the server has to decide whether a key belongs to the person submitting it. Every key lives under support/mismatch/<userId>/ , followed by a UUID and an extension, and one function accepts a key only if it starts with the sender's own prefix and the remainder matches the UUID-and-extension pattern exactly. That is the whole ownership check. Nobody can attach someone else's screenshot by guessing a key, because a key outside their prefix fails before anything is read. The schema also caps the list at three and rejects duplicates. A date that is not in the future, with one day of slack "Date you sat the test" is optional, and it must be a real calendar date. The check parses it as UTC midnight and then compares the result back to the input string, which is how you reject 2026-02-30 (JavaScript happily turns that into 2 March). It also refuses anything later than tomorrow in UTC. The extra day is for people whose local date is already ahead of UTC. The numbers Four test files cover it with 45 test cases in all: 19 for the rules and schema, 14 for the routes, 7 for storage and 5 for the ticket text. One of them just checks that the guarantee line shown on the form is a single plain sentence, because the same sentence is kept in step with the terms. See it The promise itself is public. Read Section 5.3 of the terms: cogniprep.app/terms and then what we store when you send a report, in the privacy policy: the provider and test, the employer or role and the date if you give them, your description, and up to three screenshots. The policy also says they sit in private storage, are viewable only through short-lived signed links, and are deleted with your account. cogniprep.app/privacy The takeaway When a feature is "a ticket with extra fields", put the fields in the ticket. And when a user uploads something, the type they tell you is only the beginning of the story: read the bytes, and make the storage key itself the proof of who it belongs to.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/daniel_pertu/a-my-practice-did-not-match-the-real-test-report-is-a-support-ticket-with-one-json-column-and-21n8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
