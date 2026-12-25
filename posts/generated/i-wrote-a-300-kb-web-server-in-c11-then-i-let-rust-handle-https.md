---
title: "I wrote a 300 KB web server in C11. Then I let Rust handle HTTPS."
slug: "i-wrote-a-300-kb-web-server-in-c11-then-i-let-rust-handle-https"
author: "FomaDev"
source: "devto_webdev"
published: "Fri, 25 Dec 2026 13:23:02 +0000"
description: "Introduction (ready to publish) Pull the official nginx:alpine image and you download about 29 MB. For a busy site with HTTP/2 and a dozen modules, that's a ..."
keywords: "what, flith, rust, site, http, gzip, web, server"
generated: "2026-12-25T13:24:54.175240"
---

# I wrote a 300 KB web server in C11. Then I let Rust handle HTTPS.

## Overview

Introduction (ready to publish) Pull the official nginx:alpine image and you download about 29 MB. For a busy site with HTTP/2 and a dozen modules, that's a bargain. For a folder of HTML files and one /api route, it's a lot of machinery. I wanted to know how small a useful web server could be. Not a toy that answers Hello, world and falls over on the first malformed header, but one with keep-alive, caching, gzip, Range requests, a load-balancing reverse proxy and metrics. The answer came to about 300 KB of C11, using only the system C library. Then I needed HTTPS, and the plan stopped working. Writing your own gzip is a good weekend. Writing your own TLS is a good way to end up in a CVE. OpenSSL would have cost me the "no dependencies" rule, so I tried something else: keep the core in C and hand encryption to Rust. This is the story of FLith v2.0.0, called LITH until this week. Outline What 300 KB contains. A tour of the modules in src/ , and what is missing on purpose, such as HTTP/2. Parsing HTTP without trusting anyone. Why FLith rejects a request that has both Content-Length and Transfer-Encoding , and how strict timeouts stop slowloris. Serving files quickly. The LRU cache, compressing each file once, and sendfile() on Linux. gzip without zlib. What a custom implementation gains and what it costs. A reverse proxy that survives a dead backend. Round-robin, failover and the health check thread. Demo: kill a backend during a load test. Calling Rust from C. The API in tls/ , the LithStream abstraction, and why the default build doesn't change. Live reload over WebSocket. What happens between saving a file and the browser refreshing. What I measured. Binary size, image size, memory and requests per second, with the commands to reproduce them. When to use Nginx instead. An honest list. Try it. flith init my-site cd my-site flith start --dev

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/fomadev/i-wrote-a-300-kb-web-server-in-c11-then-i-let-rust-handle-https-3il5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
