---
title: "How to find YouTube outlier videos with Python (no API key, no quota)"
slug: "how-to-find-youtube-outlier-videos-with-python-no-api-key-no-quota"
author: "Mohammed Samaan"
source: "devto_python"
published: "Wed, 16 Dec 2026 05:37:15 +0000"
description: "An "outlier" is a video that got far more views than its channel usually gets. Creators study them because they show a topic or title people clearly want, be..."
keywords: "you, video, outlier, views, channel, youtube, title, run"
generated: "2026-12-16T05:46:12.649258"
---

# How to find YouTube outlier videos with Python (no API key, no quota)

## Overview

An "outlier" is a video that got far more views than its channel usually gets. Creators study them because they show a topic or title people clearly want, before everyone copies it. Paid tools charge a monthly fee for this. The math is simple enough to understand in five minutes, so here it is, plus a way to run it without fighting the YouTube Data API quota. The math For each video: outlier score = video views / median views of the channel's recent uploads Three details matter: Use the median, not the average. One old viral hit pushes the average up and hides new outliers. The median ignores it. Leave out uploads younger than 2 days when you build the baseline. They haven't finished collecting views. Compare Shorts with Shorts and long-form with long-form. A channel's Shorts and long videos live in different worlds. Then add views per hour since upload . A 5x video from this week is an idea you can still use. A 5x video from two years ago has been copied many times. Rough tiers people use: 2x overperformer, 5x breakout, 10x viral. Why not the YouTube Data API? You can, but search calls are expensive in quota units, and you need one search plus a channel lookup plus a video list per channel. A few keywords and you hit the daily limit. For public numbers (views, upload date, channel uploads) reading public pages avoids that. Running it I packaged this as an Apify actor so I didn't have to maintain scrapers myself: YouTube Outlier Finder . Disclosure: I built it. You pay $2.50 per 1,000 outliers found; scanned videos are free. Install the client: pip install apify-client Run a scan: from apify_client import ApifyClient client = ApifyClient ( "YOUR_APIFY_TOKEN" ) run = client . actor ( "leadharbor/youtube-outlier-finder" ) . call ( run_input = { "keywords" : [ "meal prep" , "budget travel" ] , "uploadWindow" : "week" , # catch them while they're fresh "videoFormat" : "longform" , "region" : "US" , "minOutlierScore" : 3 , "maxSubscribers" : 500000 , # small channels: the topic did the work "sortBy" : "viewsPerHour" , "maxResults" : 25 , } ) for v in client . dataset ( run [ "defaultDatasetId" ] ) . iterate_items ( ) : print ( f '{v["outlierScore"]:>6.1f}x {v["viewsPerHour"] or 0:>6}/h ' f '{v["channelSubscribers"] or 0:>8} subs {v["title"]}' ) Each row also has channelMedianViews , likesPerThousandViews , tags , and titleHookTypes (listicle, how-to, question, versus...), so you can see which title styles win in a niche, not just which videos. Checking competitors instead of keywords Pass channels instead of keywords to see which of a competitor's recent uploads beat their own normal: run_input = { "channels" : [ "@somecompetitor" ] , "minOutlierScore" : 2 } Running it every day Set "onlyNew": True and a "monitorName" per niche, then schedule the actor in Apify. Each run returns only outliers you haven't seen, so you never pay twice for the same video. What to do with an outlier Read the title and note the hook type. Open the comments and list the questions people ask. That's your next title. Make your version for your audience, don't copy the video. If you try it, I'd like to hear which score threshold works best in your niche.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mohammed_samaan_b256ef3f5/how-to-find-youtube-outlier-videos-with-python-no-api-key-no-quota-585b

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
