---
title: "A New Year resolution for data files: open one in a text editor first"
slug: "a-new-year-resolution-for-data-files-open-one-in-a-text-editor-first"
author: "sai arun kumar katherashala"
source: "devto_python"
published: "Wed, 30 Dec 2026 23:05:29 +0000"
description: "Most binary data files ask for blind trust. You cannot see the schema, the row count, or even whether the file is what its name claims until a library opens ..."
keywords: "kore, data, file, you, row, header, not, text"
generated: "2026-12-30T23:26:39.420691"
---

# A New Year resolution for data files: open one in a text editor first

## Overview

Most binary data files ask for blind trust. You cannot see the schema, the row count, or even whether the file is what its name claims until a library opens it. KORE takes a different approach: a columnar file format with a human-readable text header, followed by compact binary data. Open a .kore file in any text editor and the header tells you the format version, rows, and columns before you load a single value. That small courtesy matters when a file arrives from another team, an old pipeline, or your own archive six months later. Honest status, December 30 Version 1.9.0 is live on PyPI today. Version 1.9.1 is planned for January 1 and is not out yet — please do not treat it as available until it actually appears. Try the live release: pip install kore-fileformat The numbers we publish In our published benchmark (100,000 rows × 4 columns, warm OS cache), the compressed .kore format read at 79 ns/row, wrote at 255 ns/row, and produced a 305 KB file. For comparison in the same table, JSON was 6,786 KB, CSV was 3,368 KB, and SQLite was 3,180 KB. The raw .hkore variant read faster, at 28 ns/row, but was much larger at 3,126 KB — a real trade-off, not a free lunch. Benchmarks depend on data shape and hardware, so we publish the conditions with the numbers and note where KORE loses. Please run it on your own data before believing any headline, including ours. Privacy is part of the header design A readable header should describe the file, not leak its contents. By default, KORE shows schema only, with plaintext row previews off. If you explicitly opt in to a preview, it is capped at 100 rows. You get inspectability without turning every file into a sample of private data. A small New Year experiment Before January 1, pick one dataset you move around often. Ask three questions: Can I identify it without special tools? How large is it? How long does a full read actually take? If the first answer is no, that is the gap KORE was built to close. PyPI: https://pypi.org/project/kore-fileformat/ GitHub: https://github.com/arunkatherashala/Kore Feedback, corrections, and benchmark results on different data are welcome — especially the cases where KORE is the wrong choice.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/arunkatherashala/a-new-year-resolution-for-data-files-open-one-in-a-text-editor-first-2jan

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
