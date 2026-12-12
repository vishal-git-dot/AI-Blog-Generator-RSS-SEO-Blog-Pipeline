---
title: "When copying text from a PDF gives you symbols: why it happens, and a short check"
slug: "when-copying-text-from-a-pdf-gives-you-symbols-why-it-happens-and-a-short-check"
author: "Fetchloom"
source: "devto_python"
published: "Sat, 12 Dec 2026 21:42:15 +0000"
description: "The PDF looks normal on screen. You copy a paragraph, or run it through a text extractor, and get this: 3 \x01\x04\x05\x06\x04\x07 \x01\t\n\x04\x07 \x01\x0b\..."
keywords: "text, page, pdf, arabic, letters, layer, not, who"
generated: "2026-12-12T21:52:58.220827"
---

# When copying text from a PDF gives you symbols: why it happens, and a short check

## Overview

The PDF looks normal on screen. You copy a paragraph, or run it through a text extractor, and get this: 3 \x01\x04\x05\x06\x04\x07 \x01\t\n\x04\x07 \x01\x0b\x0c \r\x0e\x0f\x10\x11\r\n 1\x18\x08\x1e\x1f That is the start of page 3 of the World Health Organization's constitution in Arabic, as published on the WHO website ( apps.who.int/gb/bd/PDF/bd47/AR/constitution-ar.pdf ), read with pdfium. The page shows Arabic text. Its text layer holds control characters and punctuation. No extraction library fixes this, because the letters are not in the file. Why it happens A PDF does not store text as letters. It stores glyphs : "draw shape number 23 of this font here". To give you letters back, a reader has to translate glyph numbers into characters. It can do that in two ways: The font uses a standard encoding, so glyph 65 is "A". The font carries a ToUnicode map , a table that says which character each glyph stands for. Arabic, Hebrew, Devanagari and other scripts that change letter shapes depend on the second. If the software that wrote the PDF left the map out, the reader only has glyph numbers, and it hands them over as if they were character codes. That is where the \x01\x04\x05 comes from. The WHO file shows the pattern clearly. Page 3 uses three fonts. Two of them have generated names ( TTE27B7490t00 , TTE2784760t00 ) instead of the font's real name, which shows they were converted on the way into the PDF. The whole file has 7 fonts and one ToUnicode map. For comparison, the UN's Arabic edition of resolution A/RES/70/1 has 19 fonts and 7 maps, and its text comes out as Arabic letters. (Coming out as letters is not the same as coming out right. In the UN file, the lam-alef pair is often stored in display order, so "المستدامة" comes out as "املستدامة". That is a different problem from the one here, and a smaller one: the words are still searchable with a little cleanup.) Checking a PDF before you trust its text A page of real text is mostly letters and digits. A page of glyph numbers is not. That gives a cheap test: import sys import pypdfium2 as pdfium LEADERS = set ( ".…_-–—·•" ) def readable_share ( text ) : """Share of letters and digits among the visible characters of a page's text layer.""" chars = [ c for c in text if not c . isspace ( ) and c not in LEADERS ] if len ( chars ) < 40 : return None # too little text to judge return sum ( c . isalnum ( ) for c in chars ) / len ( chars ) pdf = pdfium . PdfDocument ( sys . argv [ 1 ] ) for number , page in enumerate ( pdf , 1 ) : share = readable_share ( page . get_textpage ( ) . get_text_range ( ) ) if share is not None and share < 0.25 : print ( f "page {number}: only {share:.0%} letters and digits, the text layer is not readable" ) Dot leaders ( ........ ) are left out because tables of contents are full of them. We ran it on 13 PDFs, 572 pages in all: the Arabic WHO constitution and the Arabic UN resolution, the English WHO constitution, the German Basic Law, the French constitution, the GPT-3 paper, the Bitcoin paper, a US Supreme Court opinion, NIST's Cybersecurity Framework 2.0, IRS Form W-4 and Publication 17, the Federal Reserve's H.15 rate tables and Berkshire Hathaway's 2023 shareholder letter. It flagged all 18 pages of the Arabic WHO file, at 8% to 15% letters and digits. It flagged none of the other 554 pages. The lowest ones were pages of number tables: on the W-4 tax tables and the H.15 rates, letters alone are under a third of the characters, but letters and digits together are around 80%. That is why the test counts digits. The 25% threshold has a wide margin on both sides here. With other documents, look at the share before you rely on it. What to do with a flagged page Read the page as an image. Render it at about 200 DPI and run OCR in the document's language. Page 1 of the same WHO file, read by Tesseract with its Arabic model, starts like this (unedited): دستور منظمة الصحة العالمية١‏ تعلن الدول الأطراف في هذا الدستورء طبقا لميثاق الأمم المتحدة:؛ أن المبادئ التالية أساسية لسعادة جميع الشعوب ولانسجام علاقاتها ولأمنها: OCR has its own errors: a footnote number glued to the title, a stray hamza after "الدستور", a doubled colon. But the text is Arabic and searchable, which the text layer never was. Only send the flagged pages to OCR. It is slow (a few seconds per page against milliseconds for the text layer), and on a page with a working text layer the text layer is the better source. If you would rather not build this We put this check into a document extractor on the Apify Store, Document Text Extractor . In its automatic mode it reads the text layer where it is good, sends pages without text or with an unreadable layer to OCR, says in the result how many pages that was, and returns Markdown with headings, lists and tables. It also reads Word, PowerPoint, Excel and image files. On Apify's free plan it costs $0.004 per document and $0.003 per page that needed OCR. The WHO file above is a ready example run: Arabic PDF to text shows what comes back for all 18 pages. For a handful of files, the snippet above and Tesseract are enough.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/fetchloom/when-copying-text-from-a-pdf-gives-you-symbols-why-it-happens-and-a-short-check-2jc4

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
