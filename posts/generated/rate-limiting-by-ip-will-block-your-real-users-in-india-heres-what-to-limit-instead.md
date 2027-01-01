---
title: "Rate Limiting by IP Will Block Your Real Users in India. Here's What to Limit Instead."
slug: "rate-limiting-by-ip-will-block-your-real-users-in-india-heres-what-to-limit-instead"
author: "Karan Rajbhar"
source: "devto_webdev"
published: "Fri, 01 Jan 2027 06:00:48 +0000"
description: "Rate limiting looks like a solved problem. Install a middleware, set max: 100 per 15 minutes, done. I did exactly that on a small API recently, and then I th..."
keywords: "limit, bucket, you, not, your, one, otp, what"
generated: "2027-01-01T06:07:51.973283"
---

# Rate Limiting by IP Will Block Your Real Users in India. Here's What to Limit Instead.

## Overview

Rate limiting looks like a solved problem. Install a middleware, set max: 100 per 15 minutes, done. I did exactly that on a small API recently, and then I thought about who actually uses my APIs: shop owners on mobile data, staff on one shop Wi-Fi, customers scanning a QR code at the same table. In India, an IP address is often not a person. It can be a whole shop, a hostel, an office, or a chunk of a mobile network behind carrier-grade NAT. If you limit by IP alone, your "abuse protection" can quietly become a way to block a restaurant's busiest hour — every customer on the same Wi-Fi sharing one small bucket. So the real question is not "how many requests?" It is "requests by whom, to what, and at what cost?" Limit the expensive thing, not every request Not all endpoints cost the same. A GET /menu served from cache is cheap. A login attempt, an OTP send, a payment confirmation, or a PDF upload that triggers processing is expensive — in money, in CPU, or in risk. I now think about limits in three buckets: Cheap reads — generous limit, mostly there to stop a runaway script. Writes — tighter, tied to the account or API key doing the writing. Sensitive actions — very tight: login, OTP, password reset, payment verification. These get their own small limits, separate from everything else. If a user burns their OTP limit, they should still be able to browse the menu. One global bucket cannot express that. Identify the caller properly For authenticated routes, limit by user ID or API key. That is the identity you actually care about, and it survives IP changes when a user moves from Wi-Fi to mobile data. For public routes, IP is all you have — but treat it as a weak signal. Use a higher ceiling, and combine it with something else where you can: a phone number for OTP endpoints, a table or session ID for QR ordering, an email for password reset. An attacker rotating IPs still has to rotate phone numbers, and that costs them something. One more trap: behind a proxy like Render, Vercel, or Cloudflare, req.ip may be the proxy's address for everyone if you forget trust proxy . Then your per-IP limit becomes a global limit for your whole app. I have seen this bug in the wild more than once, and it only shows up under real traffic. // Express behind a proxy — without this, every user looks like one IP app . set ( 'trust proxy' , 1 ) ; Fixed window has a burst problem The simplest algorithm, fixed window, counts requests in clock-aligned buckets: 100 per minute, resetting at :00 . The flaw is at the boundary — a client can send 100 requests at 11:00:59 and another 100 at 11:01:01. That is 200 requests in two seconds, fully "within limit". For most small apps this honestly does not matter. But for login and OTP endpoints, it does, because the burst is exactly what an attacker wants. A sliding window or token bucket smooths this out. Token bucket is my favourite mental model: tokens refill at a steady rate, each request spends one, and a short burst is allowed only if the bucket has saved up tokens. Here is a minimal token bucket in plain Node, no library: const buckets = new Map ( ) ; function takeToken ( key , capacity = 20 , refillPerSec = 2 ) { const now = Date . now ( ) ; const bucket = buckets . get ( key ) ?? { tokens : capacity , last : now } ; const elapsedSec = ( now - bucket . last ) / 1000 ; bucket . tokens = Math . min ( capacity , bucket . tokens + elapsedSec * refillPerSec ) ; bucket . last = now ; if ( bucket . tokens < 1 ) { buckets . set ( key , bucket ) ; return false ; // rate limited } bucket . tokens -= 1 ; buckets . set ( key , bucket ) ; return true ; } This is fine for a single instance. The moment you run two instances behind a load balancer, each has its own Map and your limit quietly doubles. That is when Redis earns its place — one shared counter with an atomic increment and expiry. My rule: in-memory until I actually scale, Redis when I do, and I write the limiter behind a small interface so swapping is boring. A 429 should help the client, not just say no When you do limit someone, return 429 with a Retry-After header and a plain message a human can understand. "Too many requests" tells a shop owner nothing. "Too many OTP requests. Try again in 10 minutes." tells them exactly what to do — and stops them from hammering the button, which is the behaviour you wanted anyway. Also log your 429s. If real users keep hitting a limit, the limit is wrong, not the users. A limit nobody ever hits might as well not exist; a limit your best customer hits every Friday evening is a bug report waiting to happen. What I do now Limit by user/API key where authenticated, by IP plus a second signal where not. Separate small buckets for login, OTP, and payments. Token bucket or sliding window for sensitive routes, fixed window is fine for cheap reads. trust proxy set correctly, and I verify req.ip in logs before trusting any of it. 429 with Retry-After and a human message, and I watch the logs. Rate limiting is not a middleware you install. It is a decision about who your users are and what abuse actually costs you. In India, where one IP can be a whole shop at lunch hour, that decision matters more than the algorithm. How do you handle it — per IP, per user, or something smarter? I am especially curious how people running QR-ordering or OTP-heavy apps in India set their limits. I build backend tools for Indian small businesses. Portfolio: https://karanrajbhar.in · GitHub: https://github.com/KaranRay444

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/karanray444/rate-limiting-by-ip-will-block-your-real-users-in-india-heres-what-to-limit-instead-27e

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
