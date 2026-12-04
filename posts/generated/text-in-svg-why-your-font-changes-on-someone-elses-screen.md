---
title: "Text in SVG: why your font changes on someone else's screen"
slug: "text-in-svg-why-your-font-changes-on-someone-elses-screen"
author: "SVGMaker"
source: "devto_webdev"
published: "Fri, 04 Dec 2026 07:35:12 +0000"
description: "You send a logo as an SVG. On your screen the wordmark is in the font you picked. On the client's screen it is in Times New Roman. Nothing is broken. The SVG..."
keywords: "text, font, you, svg, can, file, editor, editable"
generated: "2026-12-04T07:39:45.000069"
---

# Text in SVG: why your font changes on someone else's screen

## Overview

You send a logo as an SVG. On your screen the wordmark is in the font you picked. On the client's screen it is in Times New Roman. Nothing is broken. The SVG simply said "draw this text in this font", and their machine did not have that font. Text or paths? Text can live in an SVG in two ways: <!-- 1. Real text: editable, searchable, needs the font --> <text x = "20" y = "60" font-family = "Pacifico" > Bloom </text> <!-- 2. Outlines: looks the same everywhere, but it is now a shape --> <path d = "M24.1 41.3c..." /> Real text stays editable, can be selected and searched, and is read by screen readers. But it depends on the font being available where the file is opened. Outlines turn every letter into a path. The file looks identical everywhere, but you can no longer change the words without the original. What about embedding the font? You can put the font inside the SVG with an @font-face rule and a base64 font file. That works in browsers, but many design apps and cutting machine programs ignore it, and you are back to a fallback font. So for files that will travel, outlines are the safe choice. The catch is losing the editable text. How our editor exports text In our SVG Editor , you add text with the Text tool, then set the font, size, colour, alignment and spacing, and add a border, shadow, rotation or flip. On export: System fonts (the ones every computer has) stay as real <text> , since they render everywhere. Other fonts are exported as glyph paths, so the text looks right in any program. The original text is stored on the wrapping group as a data-editor-text attribute. Open the file in our editor again and you get editable text back, not a pile of letter shapes. A few cases that cannot be turned into paths cleanly, such as gradient-filled text or mixed fonts in one box, stay as <text> with the font embedded. You get a portable file and you can still change the words later. Text in AI-made designs If you make a logo or badge with a wordmark in app.svgmaker.io , you can open the result in the editor straight from the chat with the pencil button, swap the font or fix a letter, and save it back as a new version in the same chat. Before you send an SVG with text Open it on a machine that does not have your fonts installed. If the text changes, convert it to outlines or export it from an editor that does. Keep an editable copy if you might change the words. For the longer version, covering <tspan> , text on a path, sizing and accessibility, read our complete guide to text and fonts in SVG . Pick the font, then make sure it travels with the file.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/svgmaker-io/text-in-svg-why-your-font-changes-on-someone-elses-screen-i3d

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
