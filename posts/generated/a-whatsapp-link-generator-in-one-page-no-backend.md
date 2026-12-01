---
title: "A WhatsApp link generator in one page, no backend"
slug: "a-whatsapp-link-generator-in-one-page-no-backend"
author: "Syahravi"
source: "devto_webdev"
published: "Tue, 01 Dec 2026 01:00:12 +0000"
description: "Phone numbers in Indonesia start with 0. wa.me links want the full international number: no zero, no plus sign, no spaces or dashes. So 0812-3456-7890 has to..."
keywords: "digits, number, link, you, return, message, whatsapp, text"
generated: "2026-12-01T01:34:44.736981"
---

# A WhatsApp link generator in one page, no backend

## Overview

Phone numbers in Indonesia start with 0. wa.me links want the full international number: no zero, no plus sign, no spaces or dashes. So 0812-3456-7890 has to become 6281234567890 before the link works. I built a page that does this conversion: WhatsApp Link Generator . You type a number and a message, and you get a wa.me link that opens a chat with the text already typed. It runs entirely in the browser, so nothing you type leaves the page and there is no server or database to maintain. The same rules run behind every WhatsApp button on Konsultasi Koding, my mentoring service for IT students. Here is the code, lightly reformatted for reading. Normalize the number function normalize ( input ) { const raw = input . trim ( ) ; const digits = raw . replace ( / \ D / g , "" ) ; if ( ! digits ) return "" ; if ( raw . startsWith ( "+" ) ) return digits ; if ( digits . startsWith ( "00" ) ) return digits . slice ( 2 ) ; if ( digits . startsWith ( "0" ) ) return "62" + digits . slice ( 1 ) ; if ( digits . startsWith ( "8" ) ) return "62" + digits ; return digits ; } The order of the checks decides the result: A leading + means you already gave a country code, so the function only strips symbols. 00 is the international call prefix, so it gets dropped instead of becoming 62. A leading 0 or 8 is treated as an Indonesian number and gets 62. Anything else passes through as typed. Validate loosely const isValid = ( n ) => /^ [ 1 - 9 ] \ d { 9 , 14 } $ / . test ( n ) ; 10 to 15 digits, first digit not 0. The page does not check whether the number exists. WhatsApp will tell you that. If the format is wrong, the error message shows what to type, like 62812… Build the link function buildLink ( number , message ) { const text = message . trim ( ) ? `?text=${encodeURIComponent(message)}` : "" ; return `https://wa.me/${number}${text}` ; } encodeURIComponent keeps line breaks and emoji intact. With the number left empty, the link becomes https://wa.me/?text=... , which opens the contact picker with your message ready. That works well for a share button. I will keep building small tools like this one. Try this one at syahravi.id/tools/whatsapp-link-generator . What small tool have you built that you still use every week?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/syahravi/a-whatsapp-link-generator-in-one-page-no-backend-5g5a

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
