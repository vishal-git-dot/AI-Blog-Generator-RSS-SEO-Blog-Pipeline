---
title: "Strapi-style components for a Go CMS: repeatable field groups and dynamic zones, zero schema migration"
slug: "strapi-style-components-for-a-go-cms-repeatable-field-groups-and-dynamic-zones-zero-schema-migration"
author: "GoWind Dev"
source: "devto_webdev"
published: "Tue, 08 Dec 2026 01:23:27 +0000"
description: "Design deep dive into GoWind CMS 's content-modeling layer ( the product post introduced the platform; the repo's design docs now cover the modeling substrat..."
keywords: "component, field, repeatable, array, one, json, cms, dynamic"
generated: "2026-12-08T01:40:51.916466"
---

# Strapi-style components for a Go CMS: repeatable field groups and dynamic zones, zero schema migration

## Overview

Design deep dive into GoWind CMS 's content-modeling layer ( the product post introduced the platform; the repo's design docs now cover the modeling substrate). Benchmark target named openly: Strapi's Components / Repeatable Fields / Dynamic Zones — the three concepts that make structured content composable: Component — a named, reusable field group ( seo_meta = title/description/image; cta = label/link), defined once per tenant, referenced by many content models Repeatable component — a field whose value is an array of component instances (galleries, steps, FAQ lists) Dynamic zone — a field whose value is an ordered array of mixed component instances (hero / CTA / paragraph, freely composed) — the base of page-building The reuse trick: one field table, two owners The elegant move is what doesn't get created. Component fields don't get a new table — field_definitions already had a nullable content_model_id , so the design adds a nullable component_id with the invariant exactly one of the two is non-null . Field CRUD, mappers, translation tables, and sort order are all reused for free; a new partial-aware unique index (component_id, name) works because PostgreSQL unique indexes naturally skip NULLs. Two new field types join the enum ( COMPONENT , DYNAMIC_ZONE ) plus one typed-JSON config column ( component_code / repeatable / allowed_component_codes for zones). Values: JSON strings into the existing column — zero migration Component values encode as JSON strings inside the existing custom_fields column : "seo_meta" : "{\"title\":\"…\",\"description\":\"…\"}" // single instance: object JSON "gallery" : "[{\"image\":\"media_asset:12\"},{\"image\":\"media_asset:13\"}]" // repeatable: array JSON "sections" : "[{\"_component\":\"hero\",\"heading\":\"…\"},{\"_component\":\"cta\"}]" // dynamic zone: ordered mixed The trade is stated rather than hidden: component internals aren't SQL-queryable — but custom_fields was never queryable, so no regression . The C-end parses by field type and renders structurally. The earlier design draft's map[string]string → map[string]any upgrade turned out to be not a precondition for this feature — a scope reduction recorded in the doc. Validation: the fail-closed checklist ValidateValues (already hooked into post/page create/update) extends with five rules, each fail-closed: values must be valid JSON — object for single, array for repeatable (empty array satisfies is_required via "non-empty array" semantics) component instances: key set ⊆ component fields (unknown keys rejected); required sub-fields present and non-empty; leaf values reuse existing type checks dynamic-zone elements: _component must ∈ allowed codes; each element validated against its component's definition referenced components resolved by code per request — missing component or empty field definitions → 400 ("expose configuration errors early; never silently pass") nesting explicitly rejected (validator is one-level; nesting waits for real demand) Plus delete protection: a component referenced by any model's field definitions refuses deletion until unbound. Honest status — the slice ledger The doc is a ledger, and the honest label matters: ✅ base layer landed (ent schema, proto, repo, validation extensions wired into the existing post-save hook, E2E assertions) — while the admin management page, the article-editor instance UI ("largest workload"), and C-end rendering (react/vue first, taro/flutter following) are declared future slices . An open-source project that says which slice you're looking at is one you can plan against. Try it : CMS demos are live — admin / react / vue / taro / flutter . Repo (MIT): github.com/tx7do/go-wind-cms · docs: gowind.cloud/en/cms/intro.html Next : the design language — one primary color, two "winds", and a token table that four frontends share.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tx7do/strapi-style-components-for-a-go-cms-repeatable-field-groups-and-dynamic-zones-zero-schema-4514

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
