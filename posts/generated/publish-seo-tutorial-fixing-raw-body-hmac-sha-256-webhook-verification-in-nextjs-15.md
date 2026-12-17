---
title: "Publish SEO Tutorial: Fixing Raw-Body HMAC SHA-256 Webhook Verification in Next.js 15"
slug: "publish-seo-tutorial-fixing-raw-body-hmac-sha-256-webhook-verification-in-nextjs-15"
author: "satvik harvest"
source: "devto_webdev"
published: "Thu, 17 Dec 2026 05:16:09 +0000"
description: "If you have ever wired Stripe, Dodo Payments, or Lemon Squeezy webhooks into a Next.js App Router API route, you have probably hit the classic bug: your sign..."
keywords: "const, webhook, req, your, signature, json, secret, timestamp"
generated: "2026-12-17T05:21:59.461103"
---

# Publish SEO Tutorial: Fixing Raw-Body HMAC SHA-256 Webhook Verification in Next.js 15

## Overview

If you have ever wired Stripe, Dodo Payments, or Lemon Squeezy webhooks into a Next.js App Router API route, you have probably hit the classic bug: your signature check keeps failing even though your webhook secret is 100% right. Why Signature Verification Breaks Standard Webhooks compute an HMAC SHA-256 digest over the exact string: ${webhook-id}.${webhook-timestamp}.${rawRequestBody} If your route calls await req.json() and re-serializes it with JSON.stringify() , even a single space or escaped character changes the hash—and verification fails. The Clean Next.js 15 App Router Pattern Always read the raw string first via await req.text() , validate the timestamp to prevent replay attacks, and compare signatures with crypto.timingSafeEqual : ts import crypto from 'node:crypto'; import { NextResponse } from 'next/server'; export async function POST(req: Request) { const rawBody = await req.text(); // Never parse JSON before verifying! const msgId = req.headers.get('webhook-id') ?? ''; const timestamp = req.headers.get('webhook-timestamp') ?? ''; const signature = req.headers.get('webhook-signature') ?? ''; const secret = process.env.DODO_WEBHOOK_SECRET!; const key = secret.startsWith('whsec_') ? Buffer.from(secret.slice(6), 'base64') : Buffer.from(secret, 'utf8'); const expected = crypto .createHmac('sha256', key) .update(`${msgId}.${timestamp}.${rawBody}`) .digest('base64'); const received = signature.split(' ')[0]?.split(',')[1] ?? ''; const a = Buffer.from(expected); const b = Buffer.from(received); if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) { return NextResponse.json({ error: 'Invalid signature' }, { status: 401 }); } const event = JSON.parse(rawBody); // Safe to grant entitlements or dispatch transactional emails here return NextResponse.json({ received: true, type: event.type }); } Keep Business Logic Decoupled From Your ORM Once verified, keep your entitlement checks (`hasPlanAccess`) as pure TypeScript functions separate from your Drizzle/Prisma schema so you never lock billing logic to one database library. Want this already wired alongside multi-tenant Postgres schemas, Dodo Payments checkout, Resend email hooks, Docker, and GitHub Actions CI? Check out [CloudScale SaaS Engine](https://store.hcodel.in) at Harvest Code Labs.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/aruroy/publish-seo-tutorial-fixing-raw-body-hmac-sha-256-webhook-verification-in-nextjs-15-2c7a

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
