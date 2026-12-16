---
title: "Boundary tests for a status label: where OK, WARN, DANGER and BREACH flip"
slug: "boundary-tests-for-a-status-label-where-ok-warn-danger-and-breach-flip"
author: "Ochag Studio"
source: "devto_python"
published: "Wed, 16 Dec 2026 23:35:44 +0000"
description: "A status label is the part of a spreadsheet (or any dashboard) that people act on. "OK" means keep going, "DANGER" means stop. Bugs in the middle of a range ..."
keywords: "not, one, danger, exactly, breach, floor, closed, warn"
generated: "2026-12-16T23:53:28.829481"
---

# Boundary tests for a status label: where OK, WARN, DANGER and BREACH flip

## Overview

A status label is the part of a spreadsheet (or any dashboard) that people act on. "OK" means keep going, "DANGER" means stop. Bugs in the middle of a range are easy to see. The expensive bugs sit exactly on the thresholds, where one comparison operator decides which label you get. This post is about testing those edges. A reader of my earlier post pointed me at two of them: cushion exactly at zero, and best day equal to total profit. Those are where labels flip wrongly, so here is the model and the cases I would pin down. The setup I built a tracker for futures prop-firm accounts (a firm lends you a trading account and closes it if you lose too much). For each account it derives a label from one number, the cushion: balance minus the floor (the balance you must not fall to). The cushion is measured against the allowed drawdown dd . The independent Python model I test the workbook against has this logic, simplified: def level ( bal , floor , dd , dll_hit = False , closed = False , warn = 0.25 , danger = 0.10 ) : if closed : return "CLOSED" if bal <= floor : # touching the floor counts as a breach return "BREACH" cush_share = ( bal - floor ) / dd # share of the drawdown still available if dll_hit or cush_share < danger : return "DANGER" if cush_share < warn : return "WARN" return "OK" Three things in this function are decisions, not facts: <= for breach, < for the two thresholds, and the order of the checks. Each one needs a test that fails if somebody flips it. (The real model has one more input that I left out here: a consistency ratio above its cap also gives WARN.) Edge cases to pin Take dd = 2000 and floor = 48000 . Then the thresholds are at 48,200 (10%) and 48,500 (25%). Cases: import pytest CASES = [ ( 47999.99 , "BREACH" ) , # below the floor ( 48000.00 , "BREACH" ) , # cushion exactly zero ( 48000.01 , "DANGER" ) , # one cent of cushion ( 48199.99 , "DANGER" ) , # just under 10% ( 48200.00 , "WARN" ) , # exactly 10%: '<' means not danger ( 48499.99 , "WARN" ) , # just under 25% ( 48500.00 , "OK" ) , # exactly 25% ] @pytest . mark . parametrize ( "bal, expected" , CASES ) def test_level_edges ( bal , expected ) : assert level ( bal , 48000 , 2000 ) == expected A few more that I add every time: Closed beats breach. A passed or closed account below its floor should still say CLOSED, not BREACH. That is an ordering test: level(47000, 48000, 2000, closed=True) == "CLOSED" . Daily-loss flag beats a healthy cushion. A comfortable cushion with dll_hit=True must give DANGER. Zero or missing drawdown. A missing dd must give a "set the rules" state instead of a label, and dd = 0 must not divide by zero. The sheet should never show an error where a status belongs. The consistency edge The second boundary is the consistency ratio: best day divided by total profit, compared with a cap such as 40%. Cases worth pinning: Best day equal to total profit. With one winning day the ratio is exactly 100%, so any cap fails until a second day exists. Ratio exactly at the cap. Whether 40.0% passes depends on the firm's wording ("no more than 40%" versus "less than 40%"). Do not guess: read the sentence and make the operator match it, then write the test that documents which one you chose. Zero or negative total profit. The ratio is undefined; the sheet should say "n/a", not 0% and not an error. In my model the comparison is cnow > cap + 1e-9 , so exactly 40% is treated as passing. That is my reading of one firm's wording, which is why the rule sets in the sheet carry the date they were checked. Two traps that are not about operators Floating point. 0.1 + 0.2 != 0.3 . If the thresholds come out of percentages, a value that is mathematically on the line can land a hair on either side. Compare in integer cents, or add a tiny tolerance and test it explicitly. Spreadsheet engines differ. The same formula can behave differently on blank cells and text-that-looks-like-numbers in Excel, LibreOffice and Google Sheets. Edge tests need a recalculation by a real engine, not only the Python model. What I have and have not done The workbook test in my repo compares every formula result to the independent model across example and stress accounts. The exact-threshold cases above are the next addition: I have not run them against the workbook yet, and I have not tested the Google Sheets import. So treat the list as a checklist to copy, not as proof that my sheet passes it. If you build anything with a derived status (budgets, SLAs, inventory alerts), the same recipe works: list every threshold, write the case exactly on it, one step below and one step above, and make each operator choice visible in a test. Disclosure The tracker is a paid template in my Etsy shop (OchagStudio): https://www.etsy.com/listing/4636994949 . Not financial advice, not affiliated with any prop firm.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ochagstudio/boundary-tests-for-a-status-label-where-ok-warn-danger-and-breach-flip-2f0k

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
