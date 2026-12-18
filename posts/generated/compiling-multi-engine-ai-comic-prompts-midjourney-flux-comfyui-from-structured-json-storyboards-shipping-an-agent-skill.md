---
title: "Compiling Multi-Engine AI Comic Prompts (Midjourney, Flux, ComfyUI) from Structured JSON Storyboards & Shipping an Agent Skill"
slug: "compiling-multi-engine-ai-comic-prompts-midjourney-flux-comfyui-from-structured-json-storyboards-shipping-an-agent-skill"
author: "Victor"
source: "devto_ai"
published: "Fri, 18 Dec 2026 21:31:14 +0000"
description: "When you move from generating one-off AI illustrations to producing a 10-page serialized comic, prompt engineering stops being a copy-paste craft and becomes..."
keywords: "storyboard, json, kit, skill, character, compile, comic, prompt"
generated: "2026-12-18T21:45:56.913075"
---

# Compiling Multi-Engine AI Comic Prompts (Midjourney, Flux, ComfyUI) from Structured JSON Storyboards & Shipping an Agent Skill

## Overview

When you move from generating one-off AI illustrations to producing a 10-page serialized comic, prompt engineering stops being a copy-paste craft and becomes a compiler problem . Different image engines expect completely different prompt structures: Midjourney expects comma-delimited visual descriptors plus aspect-ratio and stylization flags ( --ar , --style ). Flux responds best to cohesive natural-language camera, lighting, and character descriptions. ComfyUI pipelines want structured JSON payloads splitting positive prompts, negative anti-drift constraints, and locked character visual anchors. Maintaining separate hand-edited prompt spreadsheets for every chapter quickly falls apart. To solve this cleanly, we built a zero-dependency multi-engine prompt compiler and packaged it as an MIT open-source Node.js CLI and standard SKILL.md Agent Skill: manye-storyboard-kit . One Canonical Storyboard JSON → Multiple Target Engines Instead of writing raw image prompts directly, writers or LLMs author two JSON files validated against JSON Schema Draft 2020-12: character-bible.json — defines immutable character visual anchors ( fixedTraits : hair silhouette, eye color, core wardrobe) separately from per-shot mood/props ( sceneState ). storyboard.json — defines each panel using 8 explicit fields ( shotId , sourceText , narrativeGoal , cameraShot , characters , singleAction , dialogue , continuityCheck ). From that single source of truth, storyboard-kit compile injects each referenced character's locked visual anchor, applies a style preset, attaches anti-drift negative tokens, and emits target-specific output: # Compile for Midjourney (English, ancient Chinese ink/gufeng preset) node bin/storyboard-kit.mjs compile examples/03-ancient-inn/storyboard.json \ --style gufeng --lang en --target midjourney # Compile structured JSON payload for ComfyUI pipelines node bin/storyboard-kit.mjs compile examples/01-fridge-monster/storyboard.json \ --style healing --lang en --target comfyui --out comfy.json # Export a shot sheet to CSV for Notion / Excel review node bin/storyboard-kit.mjs export examples/02-rainy-platform/storyboard.json \ --format csv --out storyboard.csv Before compiling, running node bin/storyboard-kit.mjs lint automatically flags overloaded single-panel actions, unregistered character IDs, and mobile-unreadable speech bubbles. Shipping as a Portable SKILL.md Agent Skill Many developers now draft and validate structured storyboards inside coding agents like Claude Code, Cursor, or Codex. We bundled skills/storyboard-kit/SKILL.md directly in the repo so compatible agents can split prose into single-action panels, run the 10-rule linter until clean, and compile prompts in one loop. Try It Live & Related Resources Zero-Install Interactive Browser Workbench : yaogengzhu.github.io/manye-storyboard-kit MIT Open-Source Repo : github.com/yaogengzhu/manye-storyboard-kit Full Browser Novel-to-Comic Studio : This spec originated while building Manye AI ( manye.cc ) , which includes 366 original comic art styles , a free no-login comic prompt builder , single-page regeneration, and ordered ZIP/long-strip export for Chinese storytellers. PRs for new image-engine adapters, style presets, and example chapters are always welcome!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/yaogengzhu/compiling-multi-engine-ai-comic-prompts-midjourney-flux-comfyui-from-structured-json-3ffe

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
