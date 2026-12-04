---
title: "We added PDF tools to a video downloader — in a separate box, on purpose"
slug: "we-added-pdf-tools-to-a-video-downloader-in-a-separate-box-on-purpose"
author: "Manpreet Singh"
source: "devto_python"
published: "Fri, 04 Dec 2026 20:22:42 +0000"
description: "VidGrab ( https://vidgrabhd.com ) started as one job done well: paste a link, download the video — TikTok without watermark, YouTube up to 4K, YouTube to MP3..."
keywords: "pdf, tools, page, video, not, box, one, own"
generated: "2026-12-04T20:34:07.486997"
---

# We added PDF tools to a video downloader — in a separate box, on purpose

## Overview

VidGrab ( https://vidgrabhd.com ) started as one job done well: paste a link, download the video — TikTok without watermark, YouTube up to 4K, YouTube to MP3, no sign-up, and files that delete themselves after you take them. Today it does a second job: PDFs. Merge, split, compress, convert a PDF to images, or turn images into a PDF — free, in the browser, at https://vidgrabhd.com/pdf-tools The interesting decision was not adding the tools. It was where they went. The homepage has one box that regular users already know: paste a video link here. Bolting PDF uploads into that same box would have made the page faster to build and worse to use — two kinds of files, two kinds of jobs, one confused input. So the PDF tools got their own separate box, directly below the video box, with its own colour, its own file drop zone, and its own progress bar. The video box was not touched. Not its wording, not its behaviour, not the paste-a-link-and-it-just-starts flow people already rely on. If you only ever download videos, today's change is invisible to you, and that was the point. Under the hood, the PDF tools reuse the machinery that already made the video side reliable: every job runs in its own folder, the page shows a real progress bar while it works, the finished file downloads automatically with a save button as a fallback, and — this part matters more for documents than for videos — your uploads are deleted the moment processing finishes, whether it succeeded or failed. Nothing is kept, nothing is trained on, nothing sits in a folder waiting for a cleanup timer. A contract, a payslip, a scanned ID: the file exists on the server only for the seconds it takes to merge, split, or compress it. Each tool was tested with real files before the pages went live, not just unit tests. Merging a 4-page PDF and a 2-page PDF produced exactly 6 pages. Splitting out pages 2–3 produced exactly those 2 pages; asking for every page separately produced a tidy ZIP of one-page PDFs. A bad page range — page 99 of a 4-page document — gets a plain error that tells you how many pages the document actually has, instead of a silent failure. Compressing a 2.4 MB PDF brought it down to about 300 KB, still a valid, openable PDF — and if a file cannot be made smaller, the tool hands back your original rather than a worse copy. Converting works both ways: a 4-page PDF became 4 clean images, and a JPG plus a PNG became a proper 2-page PDF. Wrong file types are rejected in plain language, and there is a 50 MB per-file limit, stated up front in the interface rather than discovered the hard way. Why PDFs on a video site at all? Because the people who use a downloader are usually in the middle of a task — saving a lecture, a receipt, a form, a set of slides — and half the time the next step in that task is a PDF that needs merging, splitting, or shrinking to fit an upload limit somewhere else. Same visitor, same moment, same promise: free, no sign-up, nothing stored. The tools live at their own pages too — /pdf-tools/merge-pdf, /pdf-tools/split-pdf, /pdf-tools/compress-pdf, /pdf-tools/pdf-to-images and /pdf-tools/images-to-pdf — so they can be bookmarked and shared directly. The video side is unchanged and still free, and there is still the free Chrome extension ( https://vidgrabhd.com/static/vidgrab-extension-v1.zip ) that sends any video page to the downloader in one click. If a PDF tool breaks on one of your files, I would rather hear about it than not: https://vidgrabhd.com/pdf-tools

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/manpreet_singh_fe2393ed60/we-added-pdf-tools-to-a-video-downloader-in-a-separate-box-on-purpose-2ohn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
