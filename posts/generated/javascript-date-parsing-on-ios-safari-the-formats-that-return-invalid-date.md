---
title: "JavaScript date parsing on iOS Safari: the formats that return Invalid Date"
slug: "javascript-date-parsing-on-ios-safari-the-formats-that-return-invalid-date"
author: "Driftstack"
source: "devto_webdev"
published: "Sun, 20 Dec 2026 04:26:41 +0000"
description: "JavaScript date parsing on iOS Safari: the formats that return Invalid Date A date string from an API or a database column can work in Chrome on your laptop ..."
keywords: "date, invalid, string, safari, not, only, new, parsing"
generated: "2026-12-20T04:28:34.769256"
---

# JavaScript date parsing on iOS Safari: the formats that return Invalid Date

## Overview

JavaScript date parsing on iOS Safari: the formats that return Invalid Date A date string from an API or a database column can work in Chrome on your laptop and return Invalid Date on an iPhone. The usual culprit is a date-time string with a space instead of a T , such as "2026-12-20 10:00" . Safari is not being random here. It is following the part of the JavaScript standard that leaves non-ISO formats up to the browser. What is guaranteed, and what is not ECMAScript requires browsers to parse ISO 8601 date-time strings and the date-only form: "2026-12-20" — date only "2026-12-20T10:00:00" — date and time with T "2026-12-20T10:00:00Z" or "2026-12-20T10:00:00+01:00" — with a timezone Anything else, including "2026-12-20 10:00" , "20/12/2026" or "Dec 20, 2026 10:00" , is implementation-defined. Chrome accepts the space-separated form. WebKit on iOS Safari often treats it as Invalid Date . That is why the bug only appears on the phone. A safe parsing habit When the input format is known, convert it before creating a Date : function parseLocalDateTime ( value ) { // "2026-12-20 10:00" or "2026-12-20T10:00" const m = /^ ( \ d { 4 } ) - ( \ d { 2 } ) - ( \ d { 2 } ) [ T ] ( \ d { 2 } ) : ( \ d { 2 } ) ( ?:: ( \ d { 2 } ) ) ? $ / . exec ( value ) ; if ( ! m ) return null ; return new Date ( + m [ 1 ] , + m [ 2 ] - 1 , + m [ 3 ] , + m [ 4 ] , + m [ 5 ] , + ( m [ 6 ] || 0 ) ) ; } Passing numeric parts to new Date(...) is local time by definition, and it avoids every string-parsing quirk. If the API already returns proper ISO with T and a timezone, new Date(value) is fine; Date.parse() behaves the same way. Validate after parsing: const d = new Date ( value ) ; if ( Number . isNaN ( d . getTime ( ) ) ) { // show a real error instead of "Invalid Date" in the UI } Date-only strings are UTC new Date("2026-12-20") is treated as UTC midnight, while new Date(2026, 11, 20) is local midnight. In a timezone behind UTC, the ISO date-only value can display as December 19. For birthdays, booking dates and calendar days, parse the parts yourself or keep the string YYYY-MM-DD until you need to display it. Display and input are separate jobs <input type="date"> gives you YYYY-MM-DD . Show it back to the user with Intl.DateTimeFormat , not toLocaleString() on a guessed Date . toISOString() is always UTC; if you send local wall time to a server, include the offset or send the parts separately. Also watch the API layer: MySQL DATETIME values often arrive as "2026-12-20 10:00:00" because that is how the database stores them. Convert them before they reach the UI, or fix them in your response serializer so every browser gets a valid ISO string. How to test it Load a page that parses a "YYYY-MM-DD HH:mm" string and log the result. Compare with Chrome. Try month/day/year strings such as "20/12/2026" and "12/20/2026" ; remember that day-first and month-first can swap silently. Check date-only values around midnight in a timezone behind UTC. Confirm invalid input produces a visible error, not NaN or Invalid Date . Run the same page in an iPhone Safari session before shipping. If you do not keep an iPhone at hand, the page can be opened in an iPhone Safari session in the cloud on a build of Apple's WebKit, on your own SOCKS5 proxy. Start here: https://driftstack.io/ We build Driftstack, so bias. It is a browser, not a phone. If the string has a space instead of a T , parse it yourself.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/driftstack/javascript-date-parsing-on-ios-safari-the-formats-that-return-invalid-date-49b8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
