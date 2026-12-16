---
title: "Estimating Sample Size Before an A/B Test on a Law Firm Site"
slug: "estimating-sample-size-before-an-ab-test-on-a-law-firm-site"
author: "SBD Marketing"
source: "devto_python"
published: "Wed, 16 Dec 2026 23:33:18 +0000"
description: "Law firm sites are a hard place to run A/B tests. A criminal defense practice in a mid-sized city might get a few thousand visits a month to its charge pages..."
keywords: "test, you, variant, can, firm, percent, sample, defense"
generated: "2026-12-16T23:53:28.829786"
---

# Estimating Sample Size Before an A/B Test on a Law Firm Site

## Overview

Law firm sites are a hard place to run A/B tests. A criminal defense practice in a mid-sized city might get a few thousand visits a month to its charge pages and a few dozen form submissions or call taps. Marketing teams still want to test headlines, button text and form length, and developers are often the ones asked to "just set it up." Before writing any split logic, spend ten minutes on a sample size estimate. It tells you whether the test can detect the change you care about in a reasonable time, or whether you are about to run an experiment that can only end in a shrug. This post walks through a simple estimate in Python and how to explain the result to the people asking for the test. The inputs you need A standard two-proportion sample size estimate needs four numbers: The baseline conversion rate, such as the share of visitors to a page who tap the call button or submit the form The smallest change worth detecting, expressed as a target rate for the variant The significance level, usually 0.05 The statistical power, usually 0.8 The baseline should come from real data on the pages in the test, over a stable period. For a law firm site that usually means GA4 key events for call taps and form submissions, or call tracking data, filtered to the tested pages. If tracking is unreliable, fix it first. A test is only as good as the events it counts. The minimum detectable effect is the input people argue about. Ask the firm what change would matter to them. Going from 3 percent to 3.2 percent might be real, but no small site will detect it. A short calculation The normal approximation below is common and good enough for planning. It returns the number of visitors needed per variant. from statistics import NormalDist def n_per_variant ( p1 , p2 , alpha = 0.05 , power = 0.8 ) : z_a = NormalDist ( ) . inv_cdf ( 1 - alpha / 2 ) z_b = NormalDist ( ) . inv_cdf ( power ) var = p1 * ( 1 - p1 ) + p2 * ( 1 - p2 ) return int ( pow ( z_a + z_b , 2 ) * var / pow ( p1 - p2 , 2 ) ) + 1 print ( n_per_variant ( 0.03 , 0.04 ) ) # 5298 print ( n_per_variant ( 0.03 , 0.036 ) ) # 13911 With a 3 percent baseline, detecting a jump to 4 percent needs about 5,300 visitors per variant, or roughly 10,600 in total. Detecting a smaller jump to 3.6 percent needs about 13,900 per variant. Small effects get expensive fast, because the required sample grows with the inverse square of the difference. Turning visitors into weeks Divide the total by the traffic that will actually see the test. If the tested charge pages get 3,000 visits a month, the 4 percent scenario needs about three and a half months. The 3.6 percent scenario needs more than nine, which for most firms means the test isn't practical. Round up to whole weeks so each variant sees the same mix of weekdays and weekends. Defense sites have real day-of-week patterns, with arrests and searches clustering at certain times, so partial weeks can skew results. When the estimate comes back too long, you have some honest options. You can test a bigger change, so the expected effect is larger. You can pool traffic across several similar pages that share a template. You can pick a higher-volume metric that still matters, such as clicks to the contact page, while being clear that it sits a step away from signed cases. Or you can skip the test, make the change on judgment and compare before and after with that caveat stated. The practical side of this is covered in a piece on running a conversion test on a low-traffic defense website . Pitfalls that break the math The estimate assumes you look at results once, at the end. Checking every few days and stopping when one variant pulls ahead inflates false positives. If stakeholders insist on peeking, agree in advance not to stop before the planned sample, or use a sequential method designed for repeated looks. It also assumes independent visitors. A person who visits three times on the same phone should see the same variant each time. Assign variants with a stable first-party identifier, and record the assigned variant with each conversion event so the analysis doesn't depend on joining logs later. Bots and internal traffic matter more on small sites. Filter office IP addresses and known crawlers out of both the baseline and the test data. Finally, keep the legal content on the page identical across variants unless the copy itself is under test, and have the firm confirm both versions meet its state bar's advertising rules. For more on testing methods, the conversion testing notes in our science library collect related material. Questions about sample size on small sites Can a Bayesian approach get answers faster? Bayesian methods change how you express results, but they don't create information the data doesn't contain. With low traffic, any method will report wide uncertainty. Should conversions be phone calls or form fills? Ideally both, combined into one contact event, since many defense clients call instead of typing. Deduplicate them so one person doesn't count twice. What if the firm only cares about signed cases? Signed cases are the right goal but are usually too rare to test directly. Use contacts as the primary metric and look at signed cases per variant afterward as a sanity check. SBD Marketing works only with criminal defense law firms. It builds websites for defense practices and helps with SEO for the charges a firm defends, visibility in AI search tools and SEO audits.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sbdmarketing/estimating-sample-size-before-an-ab-test-on-a-law-firm-site-4efm

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
