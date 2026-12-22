---
title: "Don't trust file.type: check a file's real magic bytes in the browser (~35 lines of JS)"
slug: "dont-trust-filetype-check-a-files-real-magic-bytes-in-the-browser-35-lines-of-js"
author: "TidyKit"
source: "devto_webdev"
published: "Tue, 22 Dec 2026 00:09:23 +0000"
description: "Someone renames payload.exe to avatar.png and drops it into your upload form. In the browser, file.type happily reports "image/png" . Meanwhile, a completely..."
keywords: "bytes, return, file, image, startswith, magic, offset, zip"
generated: "2026-12-22T00:16:42.161022"
---

# Don't trust file.type: check a file's real magic bytes in the browser (~35 lines of JS)

## Overview

Someone renames payload.exe to avatar.png and drops it into your upload form. In the browser, file.type happily reports "image/png" . Meanwhile, a completely legitimate .heic photo from an iPhone or a .mkv video often comes back with file.type === "" . That's because File.prototype.type does not inspect the file's contents. The browser just maps the filename extension against an OS/browser lookup table (and returns an empty string when it doesn't recognize one). Reading the file's actual header — its magic bytes — takes about 35 lines of dependency-free JavaScript and only reads the first 16 bytes, so it stays instant even on a 4 GB video. Reading only the first 16 bytes You don't need file.arrayBuffer() (which loads the entire file into RAM). Blob.prototype.slice() reads just the header: const bytes = new Uint8Array ( await file . slice ( 0 , 16 ) . arrayBuffer ( ) ) ; For a 2 GB MP4, that still reads 16 bytes. A small, zero-dependency sniffer function startsWith ( bytes , sig , offset = 0 ) { if ( bytes . length < offset + sig . length ) return false ; for ( let i = 0 ; i < sig . length ; i ++ ) { if ( bytes [ offset + i ] !== sig [ i ] ) return false ; } return true ; } function ascii ( bytes , start , end ) { return String . fromCharCode ( . . . bytes . slice ( start , end ) ) ; } export async function sniffFileType ( blob ) { const b = new Uint8Array ( await blob . slice ( 0 , 16 ) . arrayBuffer ( ) ) ; if ( startsWith ( b , [ 0x89 , 0x50 , 0x4e , 0x47 , 0x0d , 0x0a , 0x1a , 0x0a ] ) ) return "image/png" ; if ( startsWith ( b , [ 0xff , 0xd8 , 0xff ] ) ) return "image/jpeg" ; if ( startsWith ( b , [ 0x47 , 0x49 , 0x46 , 0x38 , 0x37 , 0x61 ] ) || startsWith ( b , [ 0x47 , 0x49 , 0x46 , 0x38 , 0x39 , 0x61 ] ) ) return "image/gif" ; if ( startsWith ( b , [ 0x52 , 0x49 , 0x46 , 0x46 ] ) && ascii ( b , 8 , 12 ) === "WEBP" ) return "image/webp" ; if ( startsWith ( b , [ 0x25 , 0x50 , 0x44 , 0x46 , 0x2d ] ) ) return "application/pdf" ; if ( startsWith ( b , [ 0x50 , 0x4b , 0x03 , 0x04 ] ) ) return "application/zip" ; // also docx/xlsx/epub // ISO Base Media File Format: bytes 4..7 are "ftyp", bytes 8..11 are the major brand if ( b . length >= 12 && ascii ( b , 4 , 8 ) === "ftyp" ) { const brand = ascii ( b , 8 , 12 ) ; if ( [ "heic" , "heix" , "mif1" , "msf1" ] . includes ( brand ) ) return "image/heic" ; if ( [ "avif" , "avis" ] . includes ( brand ) ) return "image/avif" ; if ( [ "isom" , "iso2" , "mp41" , "mp42" , "M4V " , "qt " ] . includes ( brand ) ) return "video/mp4" ; } return "unknown" ; } Four gotchas that bite in real apps 1. RIFF and ftyp are containers, not single formats Checking only the first 4 bytes ( RIFF ) can't tell WebP apart from WAV or AVI — you have to check bytes 8..11 ( WEBP vs WAVE vs AVI ). Same for ISO BMFF files: MP4, MOV, HEIC and AVIF all have ftyp at offset 4, and only the brand at offset 8 (plus compatible brands after byte 16 if you need full coverage) distinguishes them. 2. PK\x03\x04 means "ZIP container", not necessarily .zip .docx , .xlsx , .pptx , .epub , .jar and .apk are all ZIP archives under the hood and start with 50 4B 03 04 . If your app accepts .xlsx but rejects .zip , magic bytes alone won't separate them — you either inspect the ZIP central directory for xl/workbook.xml or combine the magic-byte check with an allowlisted extension. 3. Text formats have no magic bytes (and BOM shifts offset 0) CSV, JSON, plain text and SVG are just text. An SVG might start with <?xml , <!-- comment --> , whitespace, or a UTF-8 BOM ( EF BB BF ) before <svg . Don't try to identify SVG with a 4-byte prefix check — and remember that SVG can contain <script> , so never serve untrusted user SVGs inline on your own origin without sanitizing or setting Content-Security-Policy: sandbox . 4. Client-side sniffing is UX, not security Anyone can bypass your browser code with curl . Client-side magic-byte checking is great for catching accidental wrong files (like a renamed WebP or HEIC) before uploading 50 MB and giving a clear error message. Always run the same check on the server — and for user-uploaded images, re-encoding through an image library (like sharp ) on the server strips polyglot payloads too. Disclosure: I used an AI assistant to help draft and edit this post. I ran the snippet above against real byte fixtures in Node before publishing and verified each output.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tidykit/dont-trust-filetype-check-a-files-real-magic-bytes-in-the-browser-35-lines-of-js-4ipd

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
