---
title: "I Built a Free Live Website Host, CDN & TTFB Checker in Pure PHP (With SSRF-Safe DNS Pinning)"
slug: "i-built-a-free-live-website-host-cdn-ttfb-checker-in-pure-php-with-ssrf-safe-dns-pinning"
author: "tech machine"
source: "devto_webdev"
published: "Wed, 23 Dec 2026 22:31:26 +0000"
description: "When auditing slow WordPress or WooCommerce sites—especially ones hitting 503 CPU limits on SiteGround or 508 Resource Limit Is Reached on Bluehost/GoDaddy—t..."
keywords: "dns, https, com, fix, live, bestwebhostguide, cloudways, guide"
generated: "2026-12-23T22:43:58.272246"
---

# I Built a Free Live Website Host, CDN & TTFB Checker in Pure PHP (With SSRF-Safe DNS Pinning)

## Overview

When auditing slow WordPress or WooCommerce sites—especially ones hitting 503 CPU limits on SiteGround or 508 Resource Limit Is Reached on Bluehost/GoDaddy—the first thing you want to see is the real underlying server stack, active cache layers, HTTP/3 support, and live Time to First Byte (TTFB). So I built a free, zero-signup diagnostic utility you can run on any public domain and share via URL: Try it live: https://bestwebhostguide.com/host-checker What It Checks in Real Time Public IPv4, Reverse DNS (PTR) & Authoritative Nameservers Live HTTPS Probe Timings: DNS lookup, TCP connect, TLS handshake, and exact TTFB (ms) Server, CDN & Cache Fingerprinting: Detects Cloudflare, Hostinger hCDN/LiteSpeed, SiteGround SuperCacher, Cloudways Varnish/Breeze, WP Engine, Kinsta, GoDaddy/Newfold stacks, and alt-svc: h3 (HTTP/3 QUIC) Shareable Audit URLs: Every scan generates a clean /host-checker?domain=example.com link for client proposals or bug reports. Keeping a Live URL Prober Safe From SSRF in Pure PHP Exposing an HTTP/DNS lookup API publicly requires tight guardrails so nobody abuses your server to probe internal networks: Strict RFC Hostname Validation rejecting raw IPs and local hostnames before DNS runs. Public-IP-Only Verification via filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4 | FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) (blocks 127.0.0.1 , 10.x , 192.168.x , 169.254.169.254 ). DNS Rebinding Prevention: Pin the validated IP directly into cURL via CURLOPT_RESOLVE , disable redirect-following ( CURLOPT_FOLLOWLOCATION => false ), and run HEAD (falling back to a capped Range: bytes=0-2047 probe only on 405 ). Paired Troubleshooting Playbooks (If Your Scan Shows Slow TTFB or 503/508 Limits) SiteGround CPU Seconds Limit & 503 Fix: https://bestwebhostguide.com/guide/siteground-cpu-limit-exceeded-503-fix Bluehost / GoDaddy / HostGator Error 508 LVE Fix: https://bestwebhostguide.com/guide/bluehost-godaddy-508-resource-limit-reached-fix Cloudways Varnish WooCommerce Cart Exclusions: https://bestwebhostguide.com/guide/cloudways-varnish-woocommerce-cart-cache-fix Cloudways India RBI E-Mandate Payment Fix: https://bestwebhostguide.com/guide/cloudways-india-gst-rbi-card-payment-guide Feedback welcome—drop any edge cases or hosting headers you'd like added to the fingerprinting logic!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tech_machine/i-built-a-free-live-website-host-cdn-ttfb-checker-in-pure-php-with-ssrf-safe-dns-pinning-3ib9

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
