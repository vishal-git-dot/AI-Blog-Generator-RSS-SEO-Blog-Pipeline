---
title: "Building AgentGate: A Zero-Trust Identity & Policy Gateway for AI Agents on Choreo"
slug: "building-agentgate-a-zero-trust-identity-policy-gateway-for-ai-agents-on-choreo"
author: "SANDANIMNE K G L"
source: "devto_webdev"
published: "Sat, 26 Dec 2026 21:27:31 +0000"
description: "Autonomous AI agents are increasingly given access to privileged backend tools—reading incident logs, querying internal telemetry, or revoking API keys. Givi..."
keywords: "live, choreo, cloud, admin, scope, policy, gateway, https"
generated: "2026-12-26T21:35:20.227583"
---

# Building AgentGate: A Zero-Trust Identity & Policy Gateway for AI Agents on Choreo

## Overview

Autonomous AI agents are increasingly given access to privileged backend tools—reading incident logs, querying internal telemetry, or revoking API keys. Giving an agent a static, overly broad API key turns prompt injection or hallucinated tool calls into a production incident. I built AgentGate to enforce a strict zero-trust boundary between AI agents and privileged backend tools, backed by live cloud identity and edge governance on Choreo . Live Console: https://agentgatex.vercel.app Source Code & Verification Suite: https://github.com/NimnaOfficial/agentgate Live Architecture & Enforcement Demo Watch the full end-to-end walkthrough covering OIDC PKCE login, fail-closed 401 rejections, least-privilege viewer ( 200 + 403 + self-scoped audits), admin execution ( 200 + org-wide audits), 12x sliding-window 429 burst rate limiting, and CI verification: Production Architecture AgentGate runs across a live hybrid cloud topology designed around defense-in-depth: Tactical Command HUD (Vercel · React + Vite): Lazy-loads the Thunder-ID browser SDK to run an OAuth 2.0 PKCE (S256) login flow against Choreo Cloud IAM, receiving a signed RS256 access JWT with embedded role and identity claims. Identity Plane (Choreo Cloud IAM): Manages runtime identities across three distinct privilege tiers ( viewer , operator , and admin ) and serves the remote OIDC discovery and JWKS endpoints. Edge Governance Plane (Choreo API Management Cloud Gateway): Enforces an OpenAPI 3.0.3 contract on Envoy, routes /health , /policies , /agent/execute , and /audit , and applies a pinned Global CORS policy. Policy Runtime (Render · Express + TypeScript · Docker non-root UID 10001 ): Evaluates every tool call through six deterministic stages before any downstream adapter executes. The 6-Stage Deterministic Execution Pipeline Every incoming request traverses the runtime in strict order: Request Tracing: Assigns and propagates a distributed X-Request-Id across responses and audit logs. Fail-Closed 6-Point OIDC JWKS Auth Gate: Validates Bearer token presence, signature via remote Choreo JWKS, issuer ( iss ), audience ( aud ), expiry ( exp ), and active claims. Unauthenticated calls halt immediately at Stage 2 with 401 UNAUTHENTICATED . Strict Schema Validation: Rejects malformed tool names or payloads before quota or policy execution. Per-Subject Sliding-Window Rate Limiter: Enforces a strict 10 requests / 60-second sliding window isolated per verified sub claim, short-circuiting bursts with 429 RATE_LIMITED . Deterministic RBAC & OAuth 2 Scope Evaluation: Enforces a zero-privilege default —tokens without an explicit role claim are denied. Tools are risk-tiered: get_service_health ( Low ) — allowed for viewer , operator , admin query_incident_logs ( Medium ) — allowed for operator , admin revoke_api_key ( High ) — requires admin:revoke scope or admin role Governed Tool Execution & Scoped Audit Buffer: Executes the adapter and logs every decision ( 200 , 401 , 403 , 429 ) with correlated auditId and requestId . Non-admin callers only read SCOPE: SELF audit entries; admins receive SCOPE: ORGANIZATION visibility. Real-World Edge Gotcha: Preserving Rate-Limit Headers Through CORS One subtle challenge when fronting an Express policy runtime with a cloud API gateway is browser visibility during 429 RATE_LIMITED bursts. Even when the backend returns accurate quota headers, browser JavaScript cannot read custom headers across origins unless the gateway explicitly exposes them. In Choreo API Management , I pinned the global CORS policy strictly to https://agentgatex.vercel.app , permitted GET , POST , and OPTIONS (with Authorization , Content-Type , and X-Request-Id ), and explicitly exposed: X-RateLimit-Limit X-RateLimit-Remaining X-RateLimit-Reset Retry-After X-Request-Id That allows the browser Decision Telemetry HUD to verify live Envoy edge enforcement ( X-RateLimit-Remaining: 0 and live Retry-After countdowns) in real time without compromising CORS hygiene. Verified 4-Layer Production Matrix Every commit runs through 4 automated CI pipelines (non-root Docker build, backend TypeScript + 11 integration tests + Redocly OpenAPI 3.0.3 linting, frontend lint + Vite build, and Vercel deployment) and is validated against live production endpoints: Layer Scope Verified Live Result CI / Unit & Integration Live RS256 JWKS verification, wrong issuer/audience rejection, zero-privilege 403 enforcement 11/11 Passing Layer 1 · Origin & IAM Render runtime + live Choreo IAM discovery & JWKS fail-closed checks 5/5 Passing Layer 2 · Cloud Gateway Choreo Envoy OPTIONS preflights ( 204 No Content ) + exposed X-RateLimit-* / Retry-After / X-Request-Id headers Verified Live Layer 3 · Role Matrix viewer ( 200 / 403 / 403 , SCOPE: SELF ), operator ( 200 / 200 / 403 ), admin ( 200 / 200 / 200 , SCOPE: ORGANIZATION ) 12/12 Passing Layer 4 · Quota Isolation 12 concurrent viewer calls -> 10 200 ALLOWED + 2 429 RATE_LIMITED while operator quota remains unaffected Verified Live Explore & Test It Yourself Everything—the OpenAPI 3.0.3 spec, non-root Dockerfile, Choreo deployment runbook, and live smoke verifier—is open-source: GitHub Repository: https://github.com/NimnaOfficial/agentgate Live Console: https://agentgatex.vercel.app Full Video Demo: https://vimeo.com/1258079647 Feedback on the zero-trust pipeline design or Choreo Cloud Native vs. Hybrid Gateway trade-offs is always welcome!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nimnaofficial/building-agentgate-a-zero-trust-identity-policy-gateway-for-ai-agents-on-choreo-hjj

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
