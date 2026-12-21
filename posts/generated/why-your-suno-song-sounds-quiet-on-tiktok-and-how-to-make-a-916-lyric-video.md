---
title: "Why Your Suno Song Sounds Quiet on TikTok and How to Make a 9:16 Lyric Video"
slug: "why-your-suno-song-sounds-quiet-on-tiktok-and-how-to-make-a-916-lyric-video"
author: "Laliga Hel"
source: "devto_ai"
published: "Mon, 21 Dec 2026 14:42:03 +0000"
description: "You export a song from Suno or Udio. The chorus sounds great in headphones, but on a phone it seems to disappear between two louder clips. Before turning up ..."
keywords: "you, song, check, before, peak, your, export, true"
generated: "2026-12-21T14:43:59.809882"
---

# Why Your Suno Song Sounds Quiet on TikTok and How to Make a 9:16 Lyric Video

## Overview

You export a song from Suno or Udio. The chorus sounds great in headphones, but on a phone it seems to disappear between two louder clips. Before turning up the entire mix, check what the loudest drum hit is already doing. Disclosure — I work with the team behind AI Track Master and LyricMV. This guide was prepared with AI. You can repeat the loudness check with FFmpeg and use any video editor with a vertical timeline. 1. Measure the export and the clip separately Keep the original WAV if you have it. Check the whole song with AI Track Master’s browser LUFS meter , or run this locally with FFmpeg. ffmpeg -hide_banner -i song.wav -af ebur128 = peak = true -f null - In the final summary, look for integrated loudness (I, in LUFS) and true peak. Integrated loudness describes the audio over time. True peak estimates the highest level of the reconstructed signal. Now measure just the section you plan to post. For a 20-second chorus starting at 45 seconds, run ffmpeg -hide_banner -ss 45 -t 20 -i song.wav -af ebur128 = peak = true -f null - A long, quiet intro can pull the full-song reading down. If the chorus is already loud, processing the entire song to fix the intro may just flatten the drums. 2. Check the headroom before adding gain Suppose the clip measures −18 LUFS with a true peak of −2 dBTP . For a listening test you want to try −14 LUFS. That takes about 4 dB of gain. The peak would rise to roughly +2 dBTP, well above a −1 dBTP ceiling. Change Estimated true peak before limiting Original −2 dBTP Add 1 dB −1 dBTP Add 4 dB +2 dBTP Try the smaller change first. For a second version, use AI Track Master or a limiter in your DAW. Listen for the kick losing its attack, the vocal pumping or bright consonants getting harsh. Match playback levels when comparing the versions so the louder one doesn’t automatically win. The numbers above are a worked example. Each export is different, and −14 LUFS is not a guaranteed TikTok playback target. If the vocal disappears even at matched loudness, check the balance of the mix on a phone speaker. 3. Build a vertical lyric video Export the audio you chose and trim it to the exact section you intend to share. Leave a small lead-in before the first syllable. Upload that cut to LyricMV for automatic word timing, or place captions manually in your editor. The audio check above runs locally. This transcription step involves an upload. Correct names, repeated lines and backing vocals. Listen to the first and last words of each phrase. If every line is late by the same amount, adjust the overall offset first. Choose a 1080 × 1920 canvas. Break the lyric at natural pauses and leave space at the bottom and right for app controls. Preview a short section before paying for a full HD export. Watch once muted to check readability and once through your phone speaker to check the mix. Quick checks before posting Does a higher MP3 bitrate repair a harsh vocal? Re-encoding cannot recover information lost in the original. Start with the best available source. Why measure again after export? Video encoding can change peaks. Run the first command with your final MP4 as input and compare it with the audio you used on the timeline. What if only one word is out of sync? Move that word’s boundary and recheck the surrounding phrase before shifting the whole line. When you compare your full song with the short clip, how far apart are the two loudness readings?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/laliga_hel_42c002da880146/why-your-suno-song-sounds-quiet-on-tiktok-and-how-to-make-a-916-lyric-video-lp4

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
