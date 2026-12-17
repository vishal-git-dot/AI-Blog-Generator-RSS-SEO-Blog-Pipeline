---
title: "Cut a caption preview at 125 characters without breaking an emoji"
slug: "cut-a-caption-preview-at-125-characters-without-breaking-an-emoji"
author: "ProfileScan"
source: "devto_webdev"
published: "Thu, 17 Dec 2026 21:43:32 +0000"
description: "You are building a caption preview for a scheduling form, and you want to show what appears before "more", about 125 characters. text.slice(0, 125) looks rig..."
keywords: "flag, caption, preview, cut, out, segment, length, emoji"
generated: "2026-12-17T21:55:32.081698"
---

# Cut a caption preview at 125 characters without breaking an emoji

## Overview

You are building a caption preview for a scheduling form, and you want to show what appears before "more", about 125 characters. text.slice(0, 125) looks right until the cut lands inside an emoji and the preview ends in a broken symbol. Why it happens slice counts UTF-16 code units. Many emoji use two, and a flag uses four. Intl.Segmenter walks the text by grapheme, which is what a reader sees as one character. The helper const seg = new Intl . Segmenter ( "en" , { granularity : "grapheme" } ) ; function preview ( text , limit = 125 ) { let out = "" ; for ( const { segment } of seg . segment ( text ) ) { if ( out . length + segment . length > limit ) break ; out += segment ; } return out ; } const flag = "🇮🇳" ; console . log ( flag . length , [ . . . flag ] . length , [ . . . seg . segment ( flag ) ] . length ) ; const caption = "Fresh bread at 8. 🇮🇳 Come early!" ; console . log ( JSON . stringify ( caption . slice ( 0 , 19 ) ) ) ; console . log ( JSON . stringify ( preview ( caption , 19 ) ) ) ; console . log ( JSON . stringify ( preview ( caption , 22 ) ) ) ; Output in Node: 4 2 1 "Fresh bread at 8. \ud83c" "Fresh bread at 8. " "Fresh bread at 8. 🇮🇳" The limit of 19 is small on purpose, so the cut falls on the flag. slice keeps half of its first symbol. The helper leaves the whole flag out until there is room for it. Count and cut are two questions The helper never splits a visible character, but its limit is still measured in code units. A counter may count differently: ProfileScan's Instagram character counter counts a flag as two. So treat your preview as an estimate and leave some room, especially when emoji sit near the cut. That counter also shows the first 125 characters and checks hashtags against 5. To keep empty lines in the caption, there is a line break formatter . ProfileScan is our own team's tool. Related: counting Instagram hashtags with a Unicode-aware regex Drafted with AI help and fact-checked against profilescan.net.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/profilescan/cut-a-caption-preview-at-125-characters-without-breaking-an-emoji-46a8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
