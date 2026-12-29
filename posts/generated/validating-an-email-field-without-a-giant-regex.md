---
title: "Validating an Email Field Without a Giant Regex"
slug: "validating-an-email-field-without-a-giant-regex"
author: "hiba E"
source: "devto_webdev"
published: "Tue, 29 Dec 2026 01:29:57 +0000"
description: "Long regular expressions for email addresses still reject some real addresses and accept some fake ones. For a shop's order form, a few plain checks catch th..."
keywords: "com, domain, return, const, value, false, gmail, lookslikeemail"
generated: "2026-12-29T01:38:24.707050"
---

# Validating an Email Field Without a Giant Regex

## Overview

Long regular expressions for email addresses still reject some real addresses and accept some fake ones. For a shop's order form, a few plain checks catch the usual slips, like a missing @ or a space, and a short list of common domain typos lets the form suggest a fix. How it works // A light check that catches typing slips. The real test is whether a mail arrives. function looksLikeEmail ( raw ) { const value = String ( raw ) . trim ( ) ; if ( / \ s / . test ( value ) ) return false ; const parts = value . split ( "@" ) ; if ( parts . length !== 2 ) return false ; const [ local , domain ] = parts ; if ( ! local || ! domain ) return false ; if ( ! domain . includes ( "." ) ) return false ; if ( domain . startsWith ( "." ) || domain . endsWith ( "." ) || domain . includes ( ".." ) ) return false ; return true ; } const COMMON_TYPOS = { "gmial.com" : "gmail.com" , "gamil.com" : "gmail.com" , "gmail.co" : "gmail.com" , "yaho.com" : "yahoo.com" , "hotmial.com" : "hotmail.com" } ; function suggestFix ( raw ) { const value = String ( raw ) . trim ( ) ; const at = value . lastIndexOf ( "@" ) ; if ( at < 0 ) return null ; const domain = value . slice ( at + 1 ) . toLowerCase ( ) ; return COMMON_TYPOS [ domain ] ? value . slice ( 0 , at + 1 ) + COMMON_TYPOS [ domain ] : null ; } if ( typeof module !== "undefined" ) module . exports = { looksLikeEmail , suggestFix } ; looksLikeEmail ( "anju@example" ) ; // false, no dot in the domain looksLikeEmail ( "anju@example.in" ) ; // true suggestFix ( "anju@gmial.com" ) ; // "anju@gmail.com" Notes from practice Each rule matches one mistake people really make, which makes the error message easy to write. The suggestion is only shown. Never change the address without asking, because some unusual domains are real. The only proof an address works is a message that arrives. For accounts or receipts, send one. Keep type="email" on the input as well. It brings up the right keyboard on phones. I'm Hiba, a performance marketer in Kannur, Kerala, and I write up the small pieces of code that make a local business site easier to use. My work is at heibaah.com .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/hiba_e/validating-an-email-field-without-a-giant-regex-4hah

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
