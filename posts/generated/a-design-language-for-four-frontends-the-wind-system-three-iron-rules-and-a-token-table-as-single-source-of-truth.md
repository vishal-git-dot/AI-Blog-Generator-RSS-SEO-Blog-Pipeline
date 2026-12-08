---
title: "A design language for four frontends: the wind system, three iron rules, and a token table as single source of truth"
slug: "a-design-language-for-four-frontends-the-wind-system-three-iron-rules-and-a-token-table-as-single-source-of-truth"
author: "GoWind Dev"
source: "devto_webdev"
published: "Tue, 08 Dec 2026 01:23:33 +0000"
description: "Deep dive into GoWind CMS 's design language ( components covered the content layer). A product that ships React, Vue, Taro, and Flutter frontends plus an ad..."
keywords: "primary, wind, brand, blue, design, color, one, only"
generated: "2026-12-08T01:40:51.916131"
---

# A design language for four frontends: the wind system, three iron rules, and a token table as single source of truth

## Overview

Deep dive into GoWind CMS 's design language ( components covered the content layer). A product that ships React, Vue, Taro, and Flutter frontends plus an admin console has a design-consistency problem multiplied by five. The answer is a design-language document declared as the single source of truth — "change any color or size here first, then sync each frontend's token files" — with brand values so specific that this article can quote them verbatim. The brand is three metaphors of wind The product's Chinese name is 风行 ("wind-running"), and every visual decision translates one of three wind images: Image Visual translation Where it lands 速度 (speed) one saturated primary, crisp 150–300ms motion, no heavy decoration buttons, links, progress 流动 (flow) cool gray-blue neutral base, rounded corners, whitespace; gradients only for large-area atmosphere (hero/logo) backgrounds, cards 汇聚 (convergence) content aggregates into cards; hierarchy via background depth, not borders ; primary color only on action points layout, hierarchy Three iron rules One primary color only : brand blue hsl(212 100% 45%) . No second brand color may exist — legacy green #16A34A and steel-blue #3A7CA5 are formally abolished . Change color only at the hue anchor : all derivatives (hover, tint, dark variants) stay within hue 212 ± 8 , adjusting lightness/saturation only; semantic colors excepted. Semantic colors are never decorative : success-green, warning-orange, destructive-red express states, never participate in decoration. Rule 2 is the underrated one — a bounded hue domain means a hundred derived tints can't drift into a second brand color, which is exactly how multi-frontend products get visually forked. The token table (shadcn-convention HSL, light "clear wind" / dark "night wind") Light mode: cool gray-blue base 210 40% 98% , primary 212 100% 45% , accent = primary at 95% lightness (hover/focus tint) with accent-foreground a deeper blue for text-on-tint, ring following primary. Dark mode ("night wind"): background 224 45% 6% — deep-space night blue, not pure black — cards one step brighter frosted blue-black, and the primary lightens to 212 100% 58% (same hue, readability-adjusted for dark ground). Usage discipline: 60-30-10 (≈60% neutral surfaces, 30% text/separators, 10% primary — and primary only on primary buttons, links, active states, focus rings, brand marks); a transparency ladder ( primary/10 badge grounds, primary/30 strokes, solid) instead of new blues; gradients in exactly two sanctioned places (hero atmosphere #70B3FF→#0D74F2→#005AC2 at low opacity, and the brand mark itself); body contrast ≥ 4.5:1. Typography without font files A six-level scale (Display 30–36px/800 for hero, down to Caption 12–13px for metadata), and an authoritative font stack with Latin fonts before CJK — macOS gets PingFang SC, Windows Microsoft YaHei, Android Source Han Sans — with three-platform emoji fallbacks. Notably: no external font files are introduced (the brand wordmark is converted to paths precisely so it doesn't depend on fonts). Zero font-loading latency and zero FOUT, by design. Why a written design language matters for a five-frontend product The document's authority claim is the architecture: tokens are the single source of truth, frontends reference — so a hue decision happens once, in prose, with exact HSL values, and propagates through each stack's token file. Compare with the alternative: five codebases each with their own $primary-blue , drifting one pull request at a time. The parallel-frontends philosophy applies to design too: implementations differ, sources of truth don't. See it live : the token system in action across all five faces — react · vue · taro · flutter · admin (dark mode toggles welcome). Repo (MIT): github.com/tx7do/go-wind-cms · docs: gowind.cloud/en/cms/intro.html

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tx7do/a-design-language-for-four-frontends-the-wind-system-three-iron-rules-and-a-token-table-as-56kf

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
