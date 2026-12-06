---
title: "Small Text Generators: How Unicode Superscript Letters Actually Work"
slug: "small-text-generators-how-unicode-superscript-letters-actually-work"
author: "Tender Wound Care"
source: "devto_webdev"
published: "Sun, 06 Dec 2026 06:37:41 +0000"
description: "Tiny text like ˢᵐᵃˡˡ or ꜱᴍᴀʟʟ ᴄᴀᴘꜱ is not a font. It is a set of real Unicode characters that happen to look like small letters, which is why you can paste i..."
keywords: "small, letters, text, unicode, superscript, tiny, characters, one"
generated: "2026-12-06T06:51:36.920080"
---

# Small Text Generators: How Unicode Superscript Letters Actually Work

## Overview

Tiny text like ˢᵐᵃˡˡ or ꜱᴍᴀʟʟ ᴄᴀᴘꜱ is not a font. It is a set of real Unicode characters that happen to look like small letters, which is why you can paste it into a bio, a commit message or a Discord name. Where the letters come from There is no single "superscript alphabet" block. The characters are spread across several blocks: Spacing Modifier Letters (U+02B0 to U+02FF): ʰ ʲ ʳ ʷ ʸ ˡ ˢ ˣ Phonetic Extensions (U+1D00 to U+1D7F): ᵃ ᵇ ᵈ ᵉ ᵍ ᵏ ᵐ ᵒ ᵖ ᵗ ᵘ ᵛ, plus the small caps ᴀ ʙ ᴄ ᴅ ᴇ Superscripts and Subscripts (U+2070 to U+209F): ⁰ ¹ ² ³ ⁴ and ⁱ ⁿ A small text generator is basically a lookup table that maps each a-z character to one of these code points. The gap everyone hits There is no superscript q in Unicode. Most tools fall back to a lookalike or leave a normal q. Small caps have similar holes: there is no small-cap Q or X in common use, so tools fall back to a normal letter. Subscript is worse. Unicode only has subscript forms for a handful of letters (ₐ ₑ ₕ ᵢ ⱼ ₖ ₗ ₘ ₙ ₒ ₚ ᵣ ₛ ₜ ᵤ ᵥ ₓ), so a full subscript alphabet is impossible. A tiny mapper in JavaScript const sup = { a : 'ᵃ' , b : 'ᵇ' , c : 'ᶜ' , d : 'ᵈ' , e : 'ᵉ' , f : 'ᶠ' , g : 'ᵍ' , h : 'ʰ' , i : 'ⁱ' , j : 'ʲ' , k : 'ᵏ' , l : 'ˡ' , m : 'ᵐ' , n : 'ⁿ' , o : 'ᵒ' , p : 'ᵖ' , r : 'ʳ' , s : 'ˢ' , t : 'ᵗ' , u : 'ᵘ' , v : 'ᵛ' , w : 'ʷ' , x : 'ˣ' , y : 'ʸ' , z : 'ᶻ' } ; const tiny = s => [ . . . s . toLowerCase ( ) ] . map ( c => sup [ c ] ?? c ) . join ( '' ) ; tiny ( 'hello' ) ; // ʰᵉˡˡᵒ Things to keep in mind Screen readers read these characters one by one or skip them, so do not use them for anything important. Search engines and most username fields treat them as different characters from plain letters. Older Android fonts may show a few of them as empty boxes. If you just want to copy the result, a small text generator does the mapping for superscript, subscript and small caps in one place.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tenderwoundcare009/small-text-generators-how-unicode-superscript-letters-actually-work-d8d

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
