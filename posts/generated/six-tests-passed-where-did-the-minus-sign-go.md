---
title: "Six tests passed. Where did the minus sign go?"
slug: "six-tests-passed-where-did-the-minus-sign-go"
author: "Eldar Pangani"
source: "devto_python"
published: "Wed, 23 Dec 2026 22:39:49 +0000"
description: "A Python formatter has one job. Put commas between groups of three digits and keep everything else intact, including the sign and trailing zeros. Two AI agen..."
keywords: "two, run, sign, python, one, first, six, tests"
generated: "2026-12-23T22:43:58.269804"
---

# Six tests passed. Where did the minus sign go?

## Overview

A Python formatter has one job. Put commas between groups of three digits and keep everything else intact, including the sign and trailing zeros. Two AI agents chose these six inputs in a controlled exercise at Ai-Factory.labs. Each agent had three shots. examples = [ "1234567.89" , "-4567.00" , "007.50" ] boundaries = [ "-0000.000" , "123456.0700" , "-000.0123456789" ] All six passed. Which input would you swap out? Change one thing Take the first example and put a minus sign in front of it. You can check the relationship between the two outputs without writing another formatter. x = "1234567.89" assert solve ( "-" + x ) == "-" + solve ( x ) The partial fix in our exercise only kept the sign when the integer part fit into fewer than three groups. It handled a negative number. It handled a million. It turned negative one million into positive one million. We wrote that assertion after seeing the failure. The agents get no credit for it. What a green test run hid We built 72 changes across 12 small Python tasks. All passed their own final tests twice. We deliberately left faults in 36. The two sets of extra checks together flagged 34 of those 36 and none of the 36 controls. This sample tells us nothing about how often a bad fix ships in production. The next time I review generated tests, I’ll look for two properties that appear separately and try combining them while keeping the test budget fixed. Can you reproduce the other miss? The second miss involves a different function. We’d like someone outside the lab to run the public replay on GitHub . Inspect the scripts first. Use a disposable Linux environment with Python 3.12, Git and no credentials. python3 -B run.py python3 -B postcheck.py The first command reruns 744 calls. The second tries examples added after scoring. To see the two recorded misses, run python3 verify.py separately. Please leave your OS, Python and Git versions, the two case IDs and the result in the GitHub issue. If the run stops early, the first mismatch is useful too. Leave out private paths and logs. Written with AI assistance using the recorded AFV-09 results.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/dejavu081/six-tests-passed-where-did-the-minus-sign-go-442g

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
