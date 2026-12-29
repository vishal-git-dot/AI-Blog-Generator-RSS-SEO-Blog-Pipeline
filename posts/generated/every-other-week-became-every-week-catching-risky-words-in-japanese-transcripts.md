---
title: "Every Other Week Became Every Week: Catching Risky Words in Japanese Transcripts"
slug: "every-other-week-became-every-week-catching-risky-words-in-japanese-transcripts"
author: "Heat株式会社"
source: "devto_python"
published: "Tue, 29 Dec 2026 23:11:40 +0000"
description: ""We are closed every other Thursday." I had Whisper large-v3 transcribe that sentence in Japanese four times, using two synthetic voices. All four times it c..."
keywords: "every, january, other, week, words, voices, not, once"
generated: "2026-12-29T23:18:10.905560"
---

# Every Other Week Became Every Week: Catching Risky Words in Japanese Transcripts

## Overview

"We are closed every other Thursday." I had Whisper large-v3 transcribe that sentence in Japanese four times, using two synthetic voices. All four times it came back as "We are closed every Thursday." It is not a hearing problem. The two words sound identical: Spoken Written by the model Meaning change 隔週 ( kakushū ) 各週 ( kakushū ) every other week → every week A fluent reader will not flag it, because the wrong sentence is perfectly good Japanese. Other words that broke Spoken Output Wrong 隔週, every other week 各週 4 of 4 松の内, the New Year period 末のうち 4 of 4 小正月, January 15 5正月 3 of 4 三が日, January 1–3 "March 5", 3日日, or nothing 4 of 6 Plain numeric dates (the 20th, December 30, January 8) were all correct when the voices read normal text. When I fed the voices phonetic spelling and the intonation turned unnatural, numeric dates broke too. So numbers are safer, not safe. A small check for SRT files You cannot fix a homophone automatically, because both words can be right. You can list the places worth a second listen: import re , sys # What the transcript shows -> what the speaker may have said RISKY = { "各週" : "隔週 (every OTHER week; sounds identical)" , "5正月" : "小正月 (January 15)" , "末のうち" : "松の内 (the New Year period)" , "三が日|3が日|3日日" : "三が日 (January 1-3)" , r "\d+月\d+日|\d+日|\d+時" : "a date or time: listen once" , } srt = open ( sys . argv [ 1 ] , encoding = "utf-8-sig" ) . read ( ) for block in re . split ( r "\n\s*\n" , srt . strip ( ) ) : lines = block . splitlines ( ) if len ( lines ) < 3 : continue text = "" . join ( lines [ 2 : ] ) for pattern , note in RISKY . items ( ) : for hit in re . findall ( pattern , text ) : print ( f "{lines[1][:8]} {hit} <- {note}" ) Output on five cues from one of my test files: 00:00:00 三が日 <- 三が日 (January 1-3) 00:00:09 各週 <- 隔週 (every OTHER week; sounds identical) 00:00:21 5正月 <- 小正月 (January 15) 00:00:25 末のうち <- 松の内 (the New Year period) 00:00:37 12月20日 <- a date or time: listen once Add the words your own recordings keep getting wrong. The list matters more than the code. It will not find a word that vanished completely. That happened once with 三が日, and only comparing against the audio catches it. If you have not recorded yet Rephrasing worked better than post-processing. "Once every two weeks" (2週間に1回) and "January 15" came out right with both voices. Test conditions Synthetic voices (macOS Kyoko and Reed), clean audio, a handful of runs per phrase. Real speech will differ. I ran it through the subtitle tool of Heat AI, which our company Heat operates. It takes files up to 30 minutes or 300 MB, three a day for free, with a login: https://heatgpu.com/heat-ai/en/make/?utm_source=devto&utm_medium=article&utm_campaign=mau_dev_1230_kakushu Written with AI assistance and checked against the test output.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/heat_1b3154e84dd50014/every-other-week-became-every-week-catching-risky-words-in-japanese-transcripts-32c7

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
