---
title: "Your eyes are the worst tool for comparing two compressed images"
slug: "your-eyes-are-the-worst-tool-for-comparing-two-compressed-images"
author: "Leo Wong"
source: "devto_webdev"
published: "Thu, 24 Dec 2026 13:32:03 +0000"
description: "I have spent more time than I want to admit staring at two versions of the same photo, trying to decide which one survived compression better. Almost every t..."
keywords: "not, you, two, one, what, look, your, than"
generated: "2026-12-24T13:33:53.541583"
---

# Your eyes are the worst tool for comparing two compressed images

## Overview

I have spent more time than I want to admit staring at two versions of the same photo, trying to decide which one survived compression better. Almost every time, I picked wrong. This is a note about why, and what to do instead. The tool I use for image work is imgtoimg , and the thing that changed my workflow was not a feature, it was a habit: stop judging by switching back and forth. Why flicking between two images lies Your visual system adapts within a few hundred milliseconds. Look at a slightly soft version, then at a sharper one, and the sharper one always wins — even if its artifacts are worse in the places that matter. The comparison rewards contrast and local sharpness, not fidelity. The failure is worst on gradients. Sky, skin, a wall in low light. A JPEG at a low quality setting does not blur a gradient, it bands it into visible steps, and banding is nearly invisible when you are flipping between two windows because your eye re-adapts at every switch. Three checks that actually work Zoom to 100% and stay there. Compare a small region, not the whole frame. Compression damage is local; the whole-frame view hides it. Look at the cheapest area. Not the face, not the subject — the flat wall behind it, the sky in the corner. That is where quantisation shows up first. Look for the step, not the blur. Banding reads as a hard edge inside what should be a smooth ramp. Once you know to look for it you cannot unsee it, which is annoying but useful. What this means for a pipeline If you cannot trust the comparison, you have to stop making decisions by eye at the point where it matters most: the last step. Two rules I follow now: Pick the format and quality setting before you look at the result, based on what the image is (photo, screenshot, graphic with text), and stick to it. If a file has to hit a size budget, cut dimensions first, quality second. Downscaling removes detail evenly; dropping quality removes detail unevenly, and uneven is what people notice. That order sounds obvious written down. It took me a year of shipping slightly-wrong images to arrive at it. The uncomfortable part The output that looks best on your monitor at 100% is not necessarily the one that looks best in the place it will be seen: a phone screen at 30cm, a feed where it is 380px wide, a compressed re-upload by whatever platform it lands on. Test at the size it will be displayed, not at the size you made it. I keep a small before/after comparison habit now: same crop, same zoom, side by side in one frame rather than alternating. It is a boring change and it caught more bad exports in a month than a year of eyeballing. If you have a check that works better than mine, I want to hear it — this is the part of image tooling nobody writes about, because it is not a feature, it is just attention.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/leo_wong_12555ba8c901c8ce/your-eyes-are-the-worst-tool-for-comparing-two-compressed-images-1jae

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
