---
title: "I made a meme video generator and learned the format is doing most of the work"
slug: "i-made-a-meme-video-generator-and-learned-the-format-is-doing-most-of-the-work"
author: "Leo Wong"
source: "devto_webdev"
published: "Thu, 24 Dec 2026 13:29:44 +0000"
description: "Three months ago I put up a small tool that turns one photo into a short meme video — the dance trends, the rap intros, the baby dance, the black and white p..."
keywords: "photo, one, you, video, not, people, thing, face"
generated: "2026-12-24T13:33:53.542107"
---

# I made a meme video generator and learned the format is doing most of the work

## Overview

Three months ago I put up a small tool that turns one photo into a short meme video — the dance trends, the rap intros, the baby dance, the black and white photo gags. It is called AIMemely . This post is not a launch post. It is the list of things I got wrong first, because if you are building anything in this corner, you will hit all of them. The template is the product I spent the first two weeks building the wrong thing: a timeline. Trim, split, keyframe, export settings. Nobody used it. The people who want a meme video do not want a video editor; they want a result in under a minute, and the reason they picked the trend is that the trend already looks right. So the whole editor went away. What replaced it: pick a template, upload a face, wait, download. The interesting engineering moved to the part users never see — face detection good enough to place a head inside somebody else's dance without it looking like a sticker floating above a body. If you take one thing: in this category, the number of decisions a user makes is the product . Every slider I removed increased completion rate. Not a metaphor, I watched it happen. One photo is a hard constraint, and it is a good one Everyone asks for multi-photo input. I tried it. Two problems showed up immediately: People upload a group photo, and then the tool has to guess which of five faces they meant. It guesses wrong about a third of the time, and a wrong guess is not a small error, it is a ruined output. With more inputs, expectations go up. One photo = "make this funny". Three photos = "make this tell a story", which is a different product. One photo, one face, one output. Narrow is what makes the wait tolerable. The bitrate thing nobody warns you about Short vertical video is the least forgiving format there is. 720x1280 at 30fps, and the platform re-encodes it again on upload. If your render is soft, the re-encode turns it to mush, and the mush reads as "cheap tool" instantly, before anyone reads a single word of your landing page. What worked, in order of impact: Render at a higher resolution than the target and downscale on the last step, not the first. Keep the source photo sharp — run a light sharpen on the face crop only, never on the whole frame. Do not stack two lossy passes. Encode once, at the end. None of this is exotic. All of it is invisible until you compare side by side with a competitor's output, and then it is the only thing anyone notices. What I would not build again A gallery of "recent creations" on the homepage. Half the traffic arrived wanting to see examples, the other half found it slow. It became a separate page. Watermarks as the upgrade lever. People just crop them out and leave annoyed. A prompt box. For this format the template already encodes the joke; a text prompt mostly gives people a way to be disappointed. The thing I would build again, twice: a preview that plays immediately at low quality while the real render happens in the background. Waiting is fine. Waiting with nothing to look at is where people close the tab. Numbers, since people always ask Single photo in, one short vertical clip out, most requests finish in the time it takes to read two sentences. No account needed to try it. The free tier is deliberately generous on the photo memes and tighter on the video ones, because video is where the compute goes. If you want to poke at it: aimemely.com . If you are building something similar and hit a wall on face placement or on the encoder settings, leave a comment — I have made most of those mistakes already and I am happy to save you the week.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/leo_wong_12555ba8c901c8ce/i-made-a-meme-video-generator-and-learned-the-format-is-doing-most-of-the-work-5hae

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
