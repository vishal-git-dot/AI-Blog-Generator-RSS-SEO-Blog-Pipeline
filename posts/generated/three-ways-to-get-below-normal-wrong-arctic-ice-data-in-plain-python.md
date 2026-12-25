---
title: "Three Ways to Get "Below Normal" Wrong: Arctic Ice Data in Plain Python"
slug: "three-ways-to-get-below-normal-wrong-arctic-ice-data-in-plain-python"
author: "Logic Encoder"
source: "devto_python"
published: "Fri, 25 Dec 2026 22:13:40 +0000"
description: "On 28 November 2026 the Arctic had 9.54 million km² of sea ice. How far below normal is that? From the same public data I got three answers: 1.88, 2.20 and 1..."
keywords: "ice, day, gap, median, year, years, date, grew"
generated: "2026-12-25T22:38:50.564745"
---

# Three Ways to Get "Below Normal" Wrong: Arctic Ice Data in Plain Python

## Overview

On 28 November 2026 the Arctic had 9.54 million km² of sea ice. How far below normal is that? From the same public data I got three answers: 1.88, 2.20 and 1.51 million km². None of them is a typo. This post is for anyone who compares a daily value with "normal": ice, temperature, traffic, sales. You get a short Python script that needs no packages, and the three traps that produced those numbers. What do we want to compute? The question came from a headline puzzle. Between 7 and 28 November 2026 the ice grew by almost a million km², and the gap to normal still got wider. Both are true, because the ice usually grows faster in those weeks. So we need two things for each day: the extent, and the usual extent for that day of the year. How do you get the data? The US National Snow and Ice Data Center publishes both as CSV files in its Sea Ice Index : one row per measured day since 1978, and one row per day of the year with the average, the median and other percentiles for 1981 to 2010. import csv , io , urllib . request from datetime import date BASE = "https://noaadata.apps.nsidc.org/NOAA/G02135/north/daily/data/" def rows ( name ) : with urllib . request . urlopen ( BASE + name , timeout = 60 ) as r : return list ( csv . reader ( io . StringIO ( r . read ( ) . decode ( ) ) ) ) [ 2 : ] # two header lines # year, month, day, extent in million km2 ice = { date ( int ( r [ 0 ] ) , int ( r [ 1 ] ) , int ( r [ 2 ] ) ) : float ( r [ 3 ] ) for r in rows ( "N_seaice_extent_daily_v4.0.csv" ) } # day of year -> median of 1981-2010 (the "50th" column) usual = { int ( r [ 0 ] ) : float ( r [ 5 ] ) for r in rows ( "N_seaice_extent_climatology_1981-2010_v4.0.csv" ) } def gap ( d ) : return ice [ d ] - usual [ d . timetuple ( ) . tm_yday ] def compare ( a , b ) : grew = ice [ b ] - ice [ a ] print ( f "{a} -> {b}" ) print ( f " ice grew by {grew:.2f}" ) print ( f " usual grew by {grew - (gap(b) - gap(a)):.2f}" ) print ( f " gap went from {gap(a):.2f} to {gap(b):.2f}" ) compare ( date ( 2026 , 11 , 7 ) , date ( 2026 , 11 , 28 ) ) Output, with the file as it was on 25 December 2026: 2026-11-07 -> 2026-11-28 ice grew by 0.99 usual grew by 1.61 gap went from -1.57 to -2.20 That is the 2.20. Here is the whole autumn: Now the other two numbers. Trap 1: why did my own median give 1.88? I wanted to check the official file, so I computed the median for 28 November myself: take that date in every year from 1981 to 2010, sort, pick the middle. from statistics import median def on ( year ) : return date ( year , 11 , 28 ) years = range ( 1981 , 2011 ) have = [ ice [ on ( y ) ] for y in years if on ( y ) in ice ] print ( len ( have ) , "years, median" , round ( median ( have ) , 3 ) ) # 26 years, median 11.414 The official value is 11.733. The code is fine, but only 26 of the 30 years took part. Until the summer of 1987 the file holds a value only every other day, and at the turn of 1987 and 1988 there is a hole of 42 days. if on(y) in ice threw four years away without a word. Those four are all from the 1980s, when there was more ice, so the median slid down and the gap looked smaller than it was. Fill a missing day from its neighbours and it fits: from datetime import timedelta def filled ( d ) : if d in ice : return ice [ d ] a = b = d while a not in ice : a -= timedelta ( days = 1 ) while b not in ice : b += timedelta ( days = 1 ) return ice [ a ] + ( ice [ b ] - ice [ a ] ) * ( d - a ) . days / ( b - a ) . days print ( round ( median ( filled ( on ( y ) ) for y in years ) , 3 ) ) # 11.732 11.732 against the official 11.733. What to take from it: print the number of values next to every average. A filter that skips missing data can also skip one particular kind of year. Trap 2: normal compared with which years? Change the 30 years to 1991 to 2020 and the same day gives a gap of 1.51 instead of 2.20: "Normal" for 28 November Value Gap in 2026 Median, 1981 to 2010 11.73 −2.20 Average, 1981 to 2010 11.55 −2.01 Median, 1991 to 2020 11.05 −1.51 The later period already contains years with less ice, so "normal" is lower. No row is wrong. A number without its period and without the word median or average can't be checked by anyone. Trap 3: what is day 332? The climatology file has no dates, only the day of the year. 28 November is day 332 in 2026 and day 333 in 2024, because of 29 February. If you build the day number by hand from a fixed table of month lengths, every date after February in a leap year is off by one. Here one day is worth about 0.04 million km². That is small next to 2.20, and big enough to make a test fail for no visible reason. timetuple().tm_yday does it right. Is 2026 special? With gap() in place, longer questions take a few lines. I looked for the day with the widest gap in each autumn since 2007: In 2026 it came on 28 November. In the 19 years before, never later than 22 October. One late year is not a trend, so I would not build a headline on it. One more limit: extent counts a grid cell as ice when at least 15% of it is covered. It says nothing about how thick the ice is. Try it on another month Call compare(date(2013, 10, 1), date(2013, 10, 31)) and you get the opposite story: the ice grew by 3.12, the usual was 2.56, and the gap shrank from 1.29 to 0.73. If you would rather see it as a chart, pick any autumn since 2007 and move the date in our article . It shows the gap on that day and three weeks earlier. Which "normal" does your own dashboard compare with, and does it say so anywhere? The text was written with AI. The numbers come from real runs of this code on the NSIDC files.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/logicencoder/three-ways-to-get-below-normal-wrong-arctic-ice-data-in-plain-python-me1

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
