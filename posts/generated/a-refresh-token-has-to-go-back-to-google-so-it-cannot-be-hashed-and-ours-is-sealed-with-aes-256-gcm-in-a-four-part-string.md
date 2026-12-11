---
title: "A refresh token has to go back to Google, so it cannot be hashed, and ours is sealed with AES-256-GCM in a four-part string"
slug: "a-refresh-token-has-to-go-back-to-google-so-it-cannot-be-hashed-and-ours-is-sealed-with-aes-256-gcm-in-a-four-part-string"
author: "Daniel Pertu"
source: "devto_webdev"
published: "Fri, 11 Dec 2026 09:02:58 +0000"
description: "Most secrets we store can be hashed. A password, an API key, an unsubscribe token: we only ever need to check that what arrives matches what we kept. One cre..."
keywords: "key, one, token, gcm, not, google, which, byte"
generated: "2026-12-11T09:04:12.917312"
---

# A refresh token has to go back to Google, so it cannot be hashed, and ours is sealed with AES-256-GCM in a four-part string

## Overview

Most secrets we store can be hashed. A password, an API key, an unsubscribe token: we only ever need to check that what arrives matches what we kept. One credential cannot. When a candidate connects Google Calendar to the application tracker, Google hands us a refresh token. That token is how we add and change their deadline events later without asking them to sign in again, so we have to send the original value back to Google. A hash is useless for that. It has to be encrypted, which means a key, and which means a few decisions that are easy to get subtly wrong. The module is 70 lines. Here is what is in it, and what the test file checks. Four parts in one string The stored value looks like this: v1.<iv>.<tag>.<ciphertext> Each part is base64url, so the whole thing is one text column with no escaping. For a 10-byte token I measured the pieces in a throwaway script: a 12-byte IV, a 10-byte ciphertext and a 16-byte tag, 57 characters in total. The ciphertext is exactly as long as the plaintext because GCM is a stream-style mode, which is worth knowing before you decide a column width. The cipher is AES-256-GCM from Node's built-in crypto . No dependency. Why GCM and not just AES GCM authenticates as well as encrypts. If someone changes a byte of the stored value, or it was sealed under a different key, decryption throws instead of returning garbage. That matters here because the failure we are afraid of is not "an attacker reads the token", it is "we confidently send a corrupted token to Google and burn the connection". There is one trap in the Node API that the code comments on. GCM accepts truncated authentication tags, and a short tag is a weaker check. Every value we write has the full 16 bytes, so on the way back in anything shorter is rejected as "not written by us" before the decipher is even created, and the decipher is created with authTagLength set explicitly. A fresh IV each time, and a version in front The IV is 12 random bytes per encryption, so sealing the same string twice gives two different results. Reusing an IV under one key is the one thing GCM cannot forgive, and random 12-byte values are the standard answer at our volume. The v1. prefix costs three characters and exists for one future day: rotating the key. When that happens, new writes can be v2. and a reader can tell which key to try without guessing. We have not needed it yet. Deciding the format after you need it means a migration that has to guess. No fallback key The key lives in the environment and nowhere else. A missing key throws, and so does one that does not decode to exactly 32 bytes. There is deliberately no default. A default key would make a misconfigured deploy work, which sounds friendly and is the opposite. Tokens would be written under a key that anyone can read in the source, and nothing would look wrong. Failing at the first connect attempt is the version of this bug that you find in an hour instead of in a breach report. What the tests pin The test file has six cases, and it runs in about 100 milliseconds: the value round-trips, starts with v1. , and does not contain the plaintext sealing the same text twice gives different output flipping one bit of the ciphertext throws cutting the tag down to four bytes throws a value sealed under one key will not open under another a missing key throws "not set", and a 16-byte key throws "32 bytes" None of them need a database or a network, which is the point of keeping the module free of anything but crypto . See it The part you can check without our code is what we tell users. Open our privacy page at the Applications and Calendar section: cogniprep.app/privacy#applications-and-calendar It says the refresh token is encrypted with AES-256-GCM before it is stored, and that it is never shown, logged or included in the data export. It also lists the single narrow Google permission we ask for, which only reaches a calendar we created ourselves. The feature it protects is on the application tracker , where the Google Calendar connection sits next to the private feed for Apple Calendar and Outlook. The takeaway If you can hash it, hash it. If you have to send it back to someone, encrypt it with something that authenticates, put a version on the front, refuse short tags, and let a missing key be an error rather than a default.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/daniel_pertu/a-refresh-token-has-to-go-back-to-google-so-it-cannot-be-hashed-and-ours-is-sealed-with-gpp

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
