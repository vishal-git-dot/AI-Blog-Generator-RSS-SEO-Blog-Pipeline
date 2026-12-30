---
title: "Try four IT fields on one login log, in plain Python"
slug: "try-four-it-fields-on-one-login-log-in-plain-python"
author: "Skill IT Education | IT Training in Hyderabad"
source: "devto_python"
published: "Wed, 30 Dec 2026 05:33:12 +0000"
description: ""Should I learn analytics, security, data science or machine learning?" is hard to answer from job descriptions. It's easier when you see the same data throu..."
keywords: "failed, hour, you, night, mean, logins, data, day"
generated: "2026-12-30T05:45:00.651660"
---

# Try four IT fields on one login log, in plain Python

## Overview

"Should I learn analytics, security, data science or machine learning?" is hard to answer from job descriptions. It's easier when you see the same data through all four. So here is one tiny, made-up login log and four small tasks. You only need Python's standard library. The data from collections import Counter from statistics import mean , stdev # (user, hour of day, failed attempts before the login worked) logins = [ ( "asha" , 9 , 0 ) , ( "ravi" , 9 , 1 ) , ( "meena" , 10 , 0 ) , ( "john" , 10 , 2 ) , ( "asha" , 11 , 1 ) , ( "ravi" , 14 , 0 ) , ( "meena" , 15 , 1 ) , ( "john" , 16 , 0 ) , ( "asha" , 17 , 1 ) , ( "ravi" , 2 , 9 ) , ( "meena" , 18 , 0 ) , ( "john" , 3 , 7 ) , ] 1. Data analytics: what happened? def part_of_day ( hour ) : if hour < 6 : return "night" return "morning" if hour < 12 else "afternoon/evening" print ( Counter ( part_of_day ( hour ) for _ , hour , _ in logins ) ) Counter({'morning': 5, 'afternoon/evening': 5, 'night': 2}) The code is short. The real work is choosing useful groups and explaining the result to someone else. 2. Cyber security: should someone look at this? for user , hour , failed in logins : if failed >= 5 : print ( f "Check {user}: {failed} failed attempts at {hour:02d}:00" ) Check ravi: 9 failed attempts at 02:00 Check john: 7 failed attempts at 03:00 This is a very simple detection rule. It doesn't prove an attack. Ravi may have forgotten a password. An analyst's next job is to investigate: was it a new device, or an unusual location? 3. Data science: is the pattern real? day = [ failed for _ , hour , failed in logins if hour >= 6 ] night = [ failed for _ , hour , failed in logins if hour < 6 ] print ( f "day: mean {mean(day):.1f}, spread {stdev(day):.1f}, n={len(day)}" ) print ( f "night: mean {mean(night):.1f}, n={len(night)}" ) day: mean 0.6, spread 0.7, n=10 night: mean 8.0, n=2 The gap looks huge, but there are only two night logins. That is too few to say anything general about night logins. Noticing this matters more than calculating the mean. 4. Machine learning: can the computer find the rule? In task 2, I picked the limit of 5 myself. Here, the program picks it from labelled examples. # (failed attempts, was it an attack?) labelled = [ ( 0 , False ) , ( 1 , False ) , ( 2 , False ) , ( 3 , False ) , ( 6 , True ) , ( 7 , True ) , ( 9 , True ) ] def correct ( limit ) : return sum ( ( failed >= limit ) == attack for failed , attack in labelled ) best = max ( range ( 11 ) , key = correct ) print ( f "Learned limit: {best}, correct on {correct(best)} of {len(labelled)}" ) Learned limit: 4, correct on 7 of 7 A perfect score sounds great, but it was measured on the same seven examples the program learned from. Limits of 5 and 6 score 7 out of 7 too; max just returns the first one. You would need new, unseen data to know which works best. Which one did you want to keep going with? Task 1: you like clear answers and explaining them. Task 2: you wanted to know what Ravi was doing at 2 a.m. Task 3: you questioned the sample size before I did. Task 4: you wanted to give the program more data and test it. This is a toy example, and real jobs overlap a lot. Still, an hour of trying things can tell you more than another list of "top skills". Try this next: add ("asha", 23, 6) to logins and rerun tasks 1 to 3. Which result changes in a way you didn't expect? Which task did you enjoy most?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/skilliteducation/try-four-it-fields-on-one-login-log-in-plain-python-g71

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
