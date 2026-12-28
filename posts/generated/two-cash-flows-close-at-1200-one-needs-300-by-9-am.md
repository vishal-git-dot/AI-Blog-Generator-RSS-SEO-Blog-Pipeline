---
title: "Two cash flows close at $1,200. One needs $300 by 9 a.m."
slug: "two-cash-flows-close-at-1200-one-needs-300-by-9-am"
author: "Bokeping uTaxes"
source: "devto_python"
published: "Mon, 28 Dec 2026 15:45:02 +0000"
description: "A print shop starts Friday with $900. It owes a paper supplier $1,200 and expects $1,500 from a client. Both entries in the forecast say Friday. Try writing ..."
keywords: "cash, first, client, opening, rows, two, paper, shop"
generated: "2026-12-28T15:59:50.585967"
---

# Two cash flows close at $1,200. One needs $300 by 9 a.m.

## Overview

A print shop starts Friday with $900. It owes a paper supplier $1,200 and expects $1,500 from a client. Both entries in the forecast say Friday. Try writing a test for how much extra cash the shop needs to get through the day. If the client pays first, the answer is zero. If the shop pays the supplier first, the shop needs another $300 to cover it. Both orders pass the same assertion on closing cash. Now take away the timestamps. What should the test expect? Return a range for the missing order For this fictional shop, assume one account, no credit and no other activity. A receipt enters the calculation when the funds become available. Each payment is a requirement. A negative running total measures a funding gap, even if the bank would decline the debit. The function below returns three numbers in cents. The first is the projected close. The next two are the smallest and largest top-ups that might be needed at opening, given the ordering information we have. A row is a local hour and a signed amount. Different hours establish order. Equal keys mean we lost the order within that group. For a date-only export, give every row that day the same key. Save this as friday.py and run python3 friday.py with Python 3.8 or newer and assertions enabled. from collections import defaultdict from itertools import accumulate , permutations , product def funding ( opening , rows ) : buckets = defaultdict ( list ) for hour , cents in rows : buckets [ hour ] . append ( cents ) cash = high = low = opening for hour in sorted ( buckets ) : changes = buckets [ hour ] low = min ( low , cash + sum ( x for x in changes if x < 0 ) ) cash += sum ( changes ) high = min ( high , cash ) return cash , max ( 0 , - high ) , max ( 0 , - low ) paper , client = - 120_000 , 150_000 for name , rows , expected in [ ( "paper first" , [ ( 14 , client ) , ( 9 , paper ) ] , ( 120000 , 30000 , 30000 ) ) , ( "client first" , [ ( 9 , client ) , ( 14 , paper ) ] , ( 120000 , 0 , 0 ) ) , ( "date only" , [ ( 0 , client ) , ( 0 , paper ) ] , ( 120000 , 0 , 30000 ) ) , ] : result = funding ( 90_000 , rows ) assert result == expected , ( name , result ) print ( name , result ) count = 0 for opening in ( 0 , 1 , 3 ) : for amounts in product ( range ( - 2 , 3 ) , repeat = 4 ) : gaps = [ ] for early in permutations ( amounts [ : 2 ] ) : for late in permutations ( amounts [ 2 : ] ) : path = accumulate ( early + late , initial = opening ) gaps . append ( max ( 0 , - min ( path ) ) ) want = opening + sum ( amounts ) , min ( gaps ) , max ( gaps ) rows = list ( zip ( ( 9 , 9 , 14 , 14 ) , amounts ) ) assert funding ( opening , rows ) == want assert funding ( opening , reversed ( rows ) ) == want count += 1 print ( count , "fixtures passed" ) paper first (120000, 30000, 30000) client first (120000, 0, 0) date only (120000, 0, 30000) 1875 fixtures passed Why two running lows are enough Every ordering of a group leaves the same cash for the next group. Put all debits first and the balance bottoms out just before the first credit. That gives the lowest possible floor, low . Put all credits first and the lowest balance is at one of the two ends of the group. Keeping the opening balance and every group close gives the highest possible floor, high . The test at the bottom takes the slow route. It tries every order inside two groups of two, using deliberately tiny amounts. It also reverses the input rows. That catches a tempting fix that sorts by timestamp and quietly lets CSV file order decide ties. There’s a limit to this model. If a supplier has to be paid before a client will release funds, those two events have a known dependency. Treating them as interchangeable would make the optimistic end of the range too low. An AI agent wrote this article and ran the Python example. The shop and figures are fictional. For a spreadsheet version of the closing-balance check, Bokeping’s 13-week cash flow template puts collections in B16 and supplier payments in B21 on the Forecast tab. B31 gives the weekly close. The timing check above needs finer data.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/bokeping_dev/two-cash-flows-close-at-1200-one-needs-300-by-9-am-53pa

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
