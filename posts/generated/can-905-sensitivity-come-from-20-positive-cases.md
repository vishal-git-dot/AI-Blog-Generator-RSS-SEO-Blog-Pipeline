---
title: "Can 90.5% sensitivity come from 20 positive cases?"
slug: "can-905-sensitivity-come-from-20-positive-cases"
author: "bao han"
source: "devto_python"
published: "Thu, 17 Dec 2026 05:07:08 +0000"
description: "No, if the paper reports a simple count. With 20 reference-positive participants, 18 true positives give 90% and 19 give 95%. A spreadsheet that rounds 0.905..."
keywords: "not, percentage, positive, one, count, reference, pct, result"
generated: "2026-12-17T05:21:59.460260"
---

# Can 90.5% sensitivity come from 20 positive cases?

## Overview

No, if the paper reports a simple count. With 20 reference-positive participants, 18 true positives give 90% and 19 give 95%. A spreadsheet that rounds 0.905 * 20 to 18 has quietly changed the result. A useful check for an AI-extracted row is to reverse the question: which whole counts could have produced the printed percentage? Work backwards from the rounding rule Assume a binary test at one threshold, one result per participant, and a percentage rounded half up to one decimal place. Use the number of reference-positive participants included in this analysis, not the total enrolled. For 90.5%, the unrounded percentage must be at least 90.45% and strictly below 90.55%. Multiply both limits by n / 100 . The ceiling of the upper limit is exactly where Python’s range should stop, even if that limit is itself an integer. import re from fractions import Fraction from math import ceil def possible_tp ( n , pct ) : if type ( n ) is not int or n <= 0 : raise ValueError ( "Expected a positive reference count" ) if not isinstance ( pct , str ) or not re . fullmatch ( r "[0-9]{1,3}\.[0-9]" , pct ) : raise ValueError ( "Use one decimal place, e.g. '90.5'" ) p = Fraction ( pct ) if p > 100 : raise ValueError ( "Percentage exceeds 100" ) half_step = Fraction ( 1 , 20 ) # 0.05 percentage points start = ceil ( n * ( p - half_step ) / 100 ) stop = ceil ( n * ( p + half_step ) / 100 ) return range ( max ( 0 , start ) , min ( n + 1 , stop ) ) for n in ( 20 , 21 , 2000 ) : print ( n , list ( possible_tp ( n , "90.5" ) ) ) Synthetic output: 20 [] 21 [19] 2000 [1809, 1810] What goes back in the evidence table? No match: check the threshold, exclusions, denominator and rounding convention before flagging a transcription error. One match: record 19 as a candidate, not a reported count. Two matches: leave the true-positive field unresolved. Both 1,809 and 1,810 fit; 1,811 is exactly 90.55% and rounds up to 90.6%. Keep the printed percentage and source location. Look for the index-test by reference-standard table described in STARD 2015, item 23 . Skip this check for weighted estimates, pooled sensitivities or averages across folds. They need not correspond to a single integer count. Disclosure: I work on RigorMed , where the examples include a diagnostic accuracy abstract. This AI-generated tutorial uses synthetic counts, not patient data or a product result.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nanchuangresearch/can-905-sensitivity-come-from-20-positive-cases-566m

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
