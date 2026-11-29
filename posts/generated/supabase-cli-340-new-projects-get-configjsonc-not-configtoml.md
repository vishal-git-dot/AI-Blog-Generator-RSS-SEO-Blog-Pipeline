---
title: "Supabase CLI 3.4.0: new projects get config.jsonc, not config.toml"
slug: "supabase-cli-340-new-projects-get-configjsonc-not-configtoml"
author: "Eric Culus"
source: "devto_webdev"
published: "Sun, 29 Nov 2026 06:33:18 +0000"
description: "Since Supabase CLI v3.4.0 , released on 24 November 2026, supabase init creates supabase/config.jsonc for new projects instead of supabase/config.toml . Same..."
keywords: "config, supabase, toml, cli, jsonc, projects, file, agent"
generated: "2026-11-29T06:45:08.110190"
---

# Supabase CLI 3.4.0: new projects get config.jsonc, not config.toml

## Overview

Since Supabase CLI v3.4.0 , released on 24 November 2026, supabase init creates supabase/config.jsonc for new projects instead of supabase/config.toml . Same settings, same keys, written as JSON with comments, with a $schema line at the top so editors validate it without an extension. Supabase's changelog is clear that "existing projects keep config.toml , and it stays fully supported". So nothing you already have breaks. What can break is anything that assumes the TOML file is there. Supabase names the usual suspects: a third-party tool, script, CI step or Dockerfile that reads supabase/config.toml directly to look up project_id or a port. On a project created with 3.4.0 or later, in their words, "that file doesn't exist". A grep project_id supabase/config.toml in a deploy script fails, or worse, returns nothing and carries on. Why this matters more when an agent is driving Claude Code, Cursor, Lovable and Bolt have all seen years of Supabase projects with config.toml . Ask one to "add an auth redirect URL to the Supabase config" or "change the local API port" on a fresh project and it may well go looking for, or create, supabase/config.toml . Here's the catch from the changelog: a config.json or config.jsonc takes precedence over config.toml . If both exist, the CLI reads the JSON one, and the agent's TOML edit is silently not the config in use. That's a classic "works on its machine, not on mine" afternoon. Two more lines from the release worth knowing. CLI 3.1.0 (9 November) was the first to read config.jsonc , and older versions "run with default settings" instead of failing, so a CI job pinned to an old supabase/setup-cli version can quietly start with the wrong ports or auth settings. And v3.4.0 adds a nudge toward the experimental local stack that shows at most once every 7 days, only in interactive terminals or "when a coding agent runs the CLI". Don't be surprised when your agent starts suggesting SUPABASE_EXPERIMENTAL_STACK=1 ; it's optional. What to check today Run ls supabase/config.* in each project. One file is the healthy state. Only config.toml : you're on the old format and nothing changed. Nothing to do. Only config.jsonc : make sure every script, Dockerfile and CI step that reads the config looks for config.jsonc and config.json as well, and that CI uses CLI 3.1.0 or later. supabase config validate (CLI 3.2.0 and later) catches mistakes. Both: decide which one is real. Move the other's changes across, delete it, and tell your agent which file to edit, for example in CLAUDE.md or your Cursor rules. If you'd rather stay on TOML for a new project, run supabase config convert --to toml right after supabase init (CLI 3.3.0 or later). It writes config.toml and moves config.jsonc to config.jsonc.bak . If a local setting works but production doesn't match, our page on apps that work locally and 500 live covers where we look next. Sources "Supabase changelog: supabase init creates config.jsonc for new projects Supabase CLI v3.4.0 release notes (24 November 2026) Supabase docs, Config file formats First published on RescueMySites .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/eric_culus/supabase-cli-340-new-projects-get-configjsonc-not-configtoml-3h5j

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
