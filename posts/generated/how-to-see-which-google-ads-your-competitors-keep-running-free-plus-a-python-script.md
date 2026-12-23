---
title: "How to see which Google Ads your competitors keep running (free, plus a Python script)"
slug: "how-to-see-which-google-ads-your-competitors-keep-running-free-plus-a-python-script"
author: "Nasar Hayat"
source: "devto_python"
published: "Wed, 23 Dec 2026 05:13:35 +0000"
description: "Google publishes the ads that verified advertisers run. You do not need a paid spy tool to see them. Here is the free way, what the data tells you, and a sho..."
keywords: "ads, you, google, free, not, day, run, one"
generated: "2026-12-23T05:32:52.585830"
---

# How to see which Google Ads your competitors keep running (free, plus a Python script)

## Overview

Google publishes the ads that verified advertisers run. You do not need a paid spy tool to see them. Here is the free way, what the data tells you, and a short script for when you have more than a few competitors to check. Disclosure: I built the scraper used in the second half and earn money when people use it. The manual method is free and needs nothing from me. I used AI help to draft this post. The numbers come from runs I did on December 18 and 21, 2026. The free way: no tools Open the Google Ads Transparency Center . Search for a website, such as grammarly.com , or a company name. Set the country. This matters, because many ads only run in some places. Filter by format (text, image, video) and by date. Open an ad to see when it was last shown and, in some regions, how often. For one competitor, stop here. This is all you need. It gets slow when you want to sort by how long ads have run, compare several companies, or save the results. The site has no export button that I could find. What I found for one advertiser I pulled a sample of 60 ads for grammarly.com shown in Germany. Google estimates that the advertiser has 5,000 to 6,000 in total, so this is a small slice and not the full picture. In the sample of 60 Result Text ads 51 Video ads 9 Ads with a day count of 365 or more 25 Ads with a day count under 90 2 Highest day count 1,305 Two text ads had a day count of 1,305. Both were first shown in May 2023 and were still running on the day I checked. This is one of them , with 81,000 to 104,000 impressions in the regions where Google publishes them. How to read it without fooling yourself A long run is a hint, not proof. Companies rarely pay for a losing ad for three years, but it could also be a small brand campaign nobody has looked at. Read the old ads first, then ask what they have in common. Impressions are incomplete. Google mainly publishes ranges for the EU, the UK and a few other places. A blank number does not mean zero. You cannot see clicks, sales or spend. Any tool that shows those figures is estimating them. Set the country before you decide there are no ads. "notion.so" returned nothing for Germany in my test. That only tells you about that domain in that country. Try the company name and other regions before you draw a conclusion. Doing it for a list of competitors I got tired of clicking, so I built a Google Ads Transparency scraper that runs on Apify. You give it domains or company names and get back rows you can open in Excel. This Python script prints the longest running ads for each competitor: import os import requests ACTOR = "nasarhayat~google-ads-transparency-scraper" URL = f "https://api.apify.com/v2/acts/{ACTOR}/run-sync-get-dataset-items" response = requests . post ( URL , headers = { "Authorization" : f "Bearer {os.environ['APIFY_TOKEN']}" } , json = { "targets" : [ "grammarly.com" , "canva.com" ] , "region" : "DE" , "maxAdsPerTarget" : 60 , } , timeout = 310 , ) response . raise_for_status ( ) ads = [ ad for ad in response . json ( ) if ad . get ( "creativeId" ) ] ads . sort ( key = lambda ad : ad . get ( "daysShown" ) or 0 , reverse = True ) for ad in ads [ : 10 ] : print ( ad . get ( "daysShown" ) , ad [ "format" ] , ad [ "advertiserName" ] , ad [ "adUrl" ] ) To run it, install one library with "pip install requests", then put the API token from a free Apify account in an environment variable called APIFY_TOKEN . I ran exactly this script on December 21, 2026. It took 18 seconds for both companies. The oldest Canva ad had a day count of 1,675. The Grammarly ads show up under the advertiser name Superhuman Platform Inc., which is a good reason to search by website and not only by company name. Cost: the scraper charges $0.002 per ad on the free plan, so 60 ads is about $0.12 plus a small start fee. Apify's free plan includes $5 of credit a month at the time of writing. If you check one competitor now and then, the manual way is still the better deal. A 20 minute routine List three to five direct competitors. Pull their ads for your main country. Sort by day count and read the top ten for each. Write down the promise, the offer and the landing page of each ad. Look for a promise that several of them have kept for a year or more. That is the one worth testing in your own words. Use it to understand the market, not to copy. The wording and images still belong to the advertiser. What would you want to compare across competitors that this does not show?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nasarhayatt/how-to-see-which-google-ads-your-competitors-keep-running-free-plus-a-python-script-55f3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
