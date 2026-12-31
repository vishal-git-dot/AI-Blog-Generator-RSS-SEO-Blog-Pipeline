---
title: "Scanned PDFs and receipt photos to text: when Tesseract is enough, and when it isn't"
slug: "scanned-pdfs-and-receipt-photos-to-text-when-tesseract-is-enough-and-when-it-isnt"
author: "CleverLords"
source: "devto_python"
published: "Thu, 31 Dec 2026 14:00:00 +0000"
description: "You have a folder of PDFs and need the text. Some copy fine. Others give you nothing, because each page is just a picture. Here is how to tell them apart, do..."
keywords: "you, text, pages, page, your, files, receipt, when"
generated: "2026-12-31T14:10:06.462334"
---

# Scanned PDFs and receipt photos to text: when Tesseract is enough, and when it isn't

## Overview

You have a folder of PDFs and need the text. Some copy fine. Others give you nothing, because each page is just a picture. Here is how to tell them apart, do the easy ones for free on your own machine, and handle the hard ones. Step 1: check whether you need OCR at all pdftotext (from poppler) pulls out text that is already stored in the file: pdftotext file.pdf - | tr -d '[:space:]' | wc -c A normal page gives you hundreds or thousands of characters. The scanned test page I used gives 0 . That one needs OCR. If you get a real number, stop here. Stored text is exact, and OCR can only make it worse. Step 2: try Tesseract first Turn the pages into images and read them: pdftoppm -r 300 -png file.pdf page for f in page*.png ; do tesseract "$f" "${f%.png}" ; done On that scan the result is good: The LinnSequencer 32 Track MIDI Sequence Recorder The LinnSequencer is a state-of-the-art composition and performance tool For clean, printed, mostly straight pages, this is all you need. It is free and your files never leave your machine. Step 3: where it breaks Phone photos are harder: uneven light, a background, thin receipt paper. I ran the same tool on a photo of a restaurant receipt ( --psm 6 ). Part of the result, with some of the noise characters at the edges trimmed: B 1xGloki 3 5.00 CF 5.00 o 1xSchweinschnitzel & 22.00 CHF 22.00 k, ?%%% 1xChasspatz1i B e oar ne ] Entspricht in Euro 36.33 ELR v The last item lost its price, and the line with the total is missing. You can improve this by cropping, straightening and cleaning the photo first. For a handful of receipts, that is worth trying. Step 4: a list of files, mixed quality For mixed lists I built an actor, Image to Text OCR . Disclosure: it's my tool, and I earn money when people use it. It costs $3 per 1,000 pages. Dead links and broken files are free; a blank or unreadable page costs a third. It does step 1 for you, so stored text is used when it is there. It also turns sideways pages and keeps an item and its price on one line. The same receipt: Berqhotel 1xSchweinschnitzel 22.00 CHF 22.00 1xChässpätzli à18.50 CHF 18.50 Total: CHF 54.50 The total is there. It isn't perfect either: the hotel is called Berghotel, with a g. To run it on a list, put links to your files in a CSV and use the script from apify-recipes : git clone https://github.com/Trafexofive/apify-recipes && cd apify-recipes python3 -m venv .venv && .venv/bin/pip install -r requirements.txt export APIFY_TOKEN = ... # from your Apify account settings .venv/bin/python recipes/scans_to_text.py data/files.csv texts/ 1 pages, 4490 characters: .../skew.pdf 1 pages, 284 characters: .../phototest.tif 1 pages, 448 characters: .../receipt.jpg You get one text file per document, and a reason for every page that failed. How far can you trust it? I tested it on 48 photos of real receipts it had not seen before. It read 90% of the words exactly, and 97% when spaces and dots inside a word don't count. So about one word in ten differs in some way. Search and archives: fine as it is. Bookkeeping: check the totals. A quick test is whether the items add up. Not supported: handwriting, and alphabets such as Arabic, Cyrillic or Chinese. Which one should you use? Your files Use PDFs with selectable text pdftotext Clean scans, or files that must stay on your machine Tesseract Photos, turned pages, long mixed lists A stronger OCR model, mine or another

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/cleverlords/scanned-pdfs-and-receipt-photos-to-text-when-tesseract-is-enough-and-when-it-isnt-4lol

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
