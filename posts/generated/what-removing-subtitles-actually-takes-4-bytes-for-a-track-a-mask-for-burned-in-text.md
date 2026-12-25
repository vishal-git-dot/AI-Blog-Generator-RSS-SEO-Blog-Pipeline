---
title: "What Removing Subtitles Actually Takes: 4 Bytes for a Track, a Mask for Burned-In Text"
slug: "what-removing-subtitles-actually-takes-4-bytes-for-a-track-a-mask-for-burned-in-text"
author: "AI-Tool-AnimateMyPic"
source: "devto_ai"
published: "Fri, 25 Dec 2026 13:21:05 +0000"
description: "Every few weeks someone asks how to “remove subtitles from a video”. The answer depends on which of two very different things the file contains. One is a sub..."
keywords: "text, bytes, box, subtitles, track, subtitle, trak, video"
generated: "2026-12-25T13:24:54.176268"
---

# What Removing Subtitles Actually Takes: 4 Bytes for a Track, a Mask for Burned-In Text

## Overview

Every few weeks someone asks how to “remove subtitles from a video”. The answer depends on which of two very different things the file contains. One is a subtitle track : a separate stream a player can turn off. The other is burned-in text : pixels baked into the frames. Same user request, nearly opposite engineering problem. While building RemoveSubtitle , a browser-based subtitle remover, I wrote code for both. Here is what each actually involves. Soft subtitles: usually a box name edit In MP4/MOV, a subtitle track is a trak box inside moov . Parse the box tree, look at the track's hdlr.handler_type ( sbtl , text , subp , …), and you know which tracks are subtitles. The surprising part is removal. You can rename the trak box type to free — a standard skip-this-padding box that players ignore. The file layout does not change, so no offsets have to move. Four bytes: const bytes = new Uint8Array ( await file . arrayBuffer ( ) ) ; // a trak box: 4 bytes of size, then 4 bytes of type if ( readAscii ( bytes , trakOffset + 4 , 4 ) === 'trak' ) { bytes . set ( ascii ( 'free' ) , trakOffset + 4 ) ; } const patched = new Blob ( [ bytes ] , { type : file . type } ) ; No decoder, no re-mux, and the video and audio streams stay byte-for-byte identical. For Matroska the mechanic differs, but the idea is the same: mark the track's blocks as empty space of the same size so cluster offsets and cue points stay valid. Important caveat: the subtitle text is still in the file. This stops players from exposing it; it is not a secure deletion. Say “removed from playback”, not “deleted”. And the whole operation can run in the browser on a Blob — no upload needed for this half of the job. Hard subtitles: no box to rename Now the other case: text painted into the pixels. There is no trak , no handler type, no metadata to patch. Cropping or blurring is easy and looks bad: you lose part of the frame, and the blurred rectangle stays visible even when nobody is talking. A practical pipeline has three parts. Find the text. Sample frames (we do it eight times a second), look for stable high-contrast regions, then refine start and end per frame. At a hard cut the text can disappear for one frame — padding the mask “to be safe” just repaints healthy background. Inpaint. Let a video inpainting model rebuild what was behind the glyphs from the surrounding frames. Masking only the glyph (outline and shadow included) matters; repainting the whole lower strip makes everything mushy. Process in parallel. A sequential pass can take several times the clip length. Split into short pieces (≤30 s), run several at once, then join — our long-video path runs up to eight concurrently. The limits describe the engineering budget: 1080p, 60 minutes and 2 GB for the current pipeline. Above 30 fps a second of video counts as two, otherwise a 60 fps clip costs the same as a 30 fps one despite roughly double the frames. A 5-second preview is a product requirement, not a growth hack Inpainting is reconstruction, not magic. A dense crowd, running water or leaves in the wind may still look slightly soft after the text is gone. So the flow starts with a free preview: pick the subtitle area (auto, or up to two manual boxes), process five seconds sampled around a third of the way through the clip, and download the result without an account. Only after that do you pay for the rest. Showing the worst case first keeps the economics honest. Practical checks before trusting a subtitle remover Toggle subtitles off in your player. If the text disappears it's a track; if it stays, it's burned in. Does the tool wipe a whole strip or only the glyph? Compare a frame where hair or a hand crosses the text. Edge cases: fades to black, bilingual lines, text that never moves during a scene. Billing: is the exact amount shown before paying, and what happens when a job fails? That trak → free four-byte edit is still my favourite part. But the other half is where the interesting work is: no metadata trick helps when the text is made of pixels. If you want to try that second part, RemoveSubtitle is free to preview for 5 seconds with MP4, MOV and MKV up to 60 minutes. I build this tool — happy to answer questions about the masking and refinement steps.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/animatemypic/what-removing-subtitles-actually-takes-4-bytes-for-a-track-a-mask-for-burned-in-text-47nj

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
