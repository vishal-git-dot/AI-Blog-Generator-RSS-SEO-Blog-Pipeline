---
title: "Follower-to-following ratio in Python, without dividing by zero"
slug: "follower-to-following-ratio-in-python-without-dividing-by-zero"
author: "GWAA"
source: "devto_python"
published: "Thu, 17 Dec 2026 21:40:37 +0000"
description: "Your shortlist sheet for a small collaboration has a "followers ÷ following" column. It is one division, but three cases need care: an account that follows n..."
keywords: "followers, following, ratio, accounts, follows, return, follower, per"
generated: "2026-12-17T21:55:32.079475"
---

# Follower-to-following ratio in Python, without dividing by zero

## Overview

Your shortlist sheet for a small collaboration has a "followers ÷ following" column. It is one division, but three cases need care: an account that follows nobody, one with no followers yet, and one that follows far more people than follow it. The script def ratio ( followers , following ) : if following == 0 : return None # nothing to divide by return followers / following def describe ( r ) : if r is None : return "follows nobody" if r == 0 : return "no followers yet" if r >= 1 : return f "{r:.1f} followers per followed account" return f "follows {1 / r:.1f} accounts per follower" examples = { "example_bakery" : ( 4200 , 350 ) , "example_new_shop" : ( 180 , 900 ) , "example_museum" : ( 25000 , 0 ) , "example_day_one" : ( 0 , 12 ) , } for name , ( followers , following ) in examples . items ( ) : print ( f "{name:<17} {describe(ratio(followers, following))}" ) # the same ratio from very different sizes for followers , following in [ ( 400 , 100 ) , ( 40000 , 10000 ) ] : print ( followers , following , ratio ( followers , following ) ) Output: example_bakery 12.0 followers per followed account example_new_shop follows 5.0 accounts per follower example_museum follows nobody example_day_one no followers yet 400 100 4.0 40000 10000 4.0 The four accounts are made-up examples. How to read it Return None for zero following instead of swapping in 1. Otherwise the museum would get a ratio of 25,000 that was never measured. Catch a ratio of 0 before flipping it, or 1 / r raises a ZeroDivisionError . Flip the sentence below 1. "Follows 5.0 accounts per follower" is easier to read than "0.2". Keep the raw counts next to the ratio. The last two lines both give 4.0, and they are very different accounts. A low ratio is not proof of anything. New and personal accounts often follow more people than follow them. Without typing the counts For a public account, GWAA's follower-following ratio checker takes a handle, does the same division and adds a grade and a size-aware benchmark band. GWAA is our own team's tool. Private accounts cannot be checked. To put two handles side by side, use compare accounts , and for likes and comments rather than counts, the engagement rate calculator . Related: comparing two Instagram accounts row by row in Python Drafted with AI help and fact-checked against gwaa.net.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/gwaanet/follower-to-following-ratio-in-python-without-dividing-by-zero-1epp

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
