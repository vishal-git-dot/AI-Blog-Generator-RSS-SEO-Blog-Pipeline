---
title: "Reddit API shutdown 2027: key dates and what to do now"
slug: "reddit-api-shutdown-2027-key-dates-and-what-to-do-now"
author: "Shantanu Jain"
source: "devto_python"
published: "Thu, 24 Dec 2026 05:30:05 +0000"
description: "Reddit is closing public access to its Data API. The next cutoff is January 12, 2027, and the remaining public access is due to end in March 2027. If you hav..."
keywords: "reddit, you, comments, api, scraper, what, access, can"
generated: "2026-12-24T05:37:25.843237"
---

# Reddit API shutdown 2027: key dates and what to do now

## Overview

Reddit is closing public access to its Data API. The next cutoff is January 12, 2027, and the remaining public access is due to end in March 2027. If you have a PRAW script, a bot or a dashboard that reads Reddit, here is what changes and what you can do about it. Disclosure: I built Reddit Scraper, a paid tool that appears as one of the options below. The dates These come from published coverage of Reddit's September 30 posts, mainly heise and Reddit Watch . Check Reddit's own posts in r/modnews and r/redditdev before you plan around them. October 31, 2026: Reddit stopped accepting new requests for public API access. November 13, 2026: RSS feeds ended. Reddit offered no replacement for people using them in a feed reader. January 12, 2027: Reddit starts removing access for apps and users that haven't registered or responded to its outreach. March 2027: the remaining public API access ends. I haven't found an exact day. One point is unclear. Heise says registered API users aren't affected, while another guide says Reddit hasn't stated whether registered apps that don't migrate keep their access. If you run a registered app, ask Reddit rather than assuming. Step 1: Find what depends on Reddit Run this in your project folder to list the files that touch the API, the .json pages or RSS: grep -rnE "praw|oauth\.reddit\.com|reddit\.com[^ ]*\.(json|rss)" . Look at your no-code tools too. Zapier, Make and n8n workflows with a Reddit step won't show up in a code search. Step 2: Pick a replacement Bots and moderation tools: Devvit Reddit wants apps to move to its Developer Platform, called Devvit. It's the right choice for anything that lives inside a subreddit, such as a mod bot, a game or an automatic reply. Your app runs on Reddit's hosting, so an external Python script means a rewrite. Academic research: Reddit for Researchers Reddit runs a separate program for researchers. Apply early, because you can't count on approval before March. Commercial products: a contract with Reddit If your product depends on Reddit data at scale, a commercial agreement is the option Reddit approves of. It's also the safest one legally. Reading specific threads: a hosted scraper If you only need the posts and comments behind a list of URLs, a hosted scraper can return them without a Reddit API key. Reddit Scraper is the one I built. It takes post, user or subreddit URLs and returns JSON with nested comments, at $0.01 per URL. Here is a typical PRAW script: import praw reddit = praw . Reddit ( client_id = "..." , client_secret = "..." , user_agent = "..." ) post = reddit . submission ( url = "https://www.reddit.com/r/IAmA/comments/z1c9z/" ) post . comments . replace_more ( limit = 0 ) for comment in post . comments . list ( ) : print ( comment . author , comment . score , comment . body ) And the same job with Reddit Scraper, using version 3 of apify-client : import os from apify_client import ApifyClient client = ApifyClient ( os . environ [ "APIFY_TOKEN" ] ) run = client . actor ( "fascinating_sphere/reddit-scraper" ) . call ( run_input = { "startUrls" : [ { "url" : "https://www.reddit.com/r/IAmA/comments/z1c9z/" } ] , "commentsDepth" : 10 , } ) def walk ( comments ) : for c in comments : yield c yield from walk ( c [ "replies" ] ) for item in client . dataset ( run . default_dataset_id ) . iterate_items ( ) : for c in walk ( item [ "comments" ] ) : print ( c [ "author" ] , c [ "score" ] , c [ "body" ] ) What a scraper won't solve It can break. Reddit says scraping and automated abuse are among the reasons for these changes, so expect more blocking. No third-party tool, mine included, can promise to keep working through 2027. It isn't approved by Reddit. Read Reddit's terms, and privacy laws such as GDPR, before you collect or store people's comments. It only reads. You can't post, vote or moderate with it. Large threads come back partially. On Barack Obama's AMA, Reddit reported 22,711 comments and Reddit Scraper returned 479. There's no keyword search. You need to have the URLs already. What to do before January 12 Run the search above and list everything that reads from Reddit. If you own a registered app, check its inbox for messages from Reddit and answer them. Export any data you're entitled to keep while your access still works. Test your replacement on a few real threads and compare the results with what the API gives you today. If you want one row per comment in a spreadsheet, I wrote a separate guide on exporting a Reddit thread to CSV with Python . The script is on GitHub .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/shantanu_jain/reddit-api-shutdown-2027-key-dates-and-what-to-do-now-25c8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
