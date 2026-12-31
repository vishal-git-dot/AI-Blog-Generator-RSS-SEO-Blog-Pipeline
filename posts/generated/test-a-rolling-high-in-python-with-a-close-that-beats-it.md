---
title: "Test a rolling high in Python with a close that beats it"
slug: "test-a-rolling-high-in-python-with-a-close-that-beats-it"
author: "Sidechair"
source: "devto_python"
published: "Thu, 31 Dec 2026 14:00:00 +0000"
description: "I can write a breakout detector that never fires, feed it clean data, and get through a whole afternoon of quiet prices without noticing anything wrong. The ..."
keywords: "high, you, row, close, first, can, false, width"
generated: "2026-12-31T14:10:06.463175"
---

# Test a rolling high in Python with a close that beats it

## Overview

I can write a breakout detector that never fires, feed it clean data, and get through a whole afternoon of quiet prices without noticing anything wrong. The mistake fits in a single slice. Include the current bar in the highest high, then ask whether the current close beats it. A valid close can't finish above its own high. The test can never succeed. Here's a small recording where you can prove exactly which row should turn the answer from false to true. Number the rows These fifteen minute ES bars begin on October 20, 2026. Times are UTC. We only need two price columns. Copy them into a text file if you'd like to do the first pass by hand. Row Start High Close A 00:45 7737.75 7734.25 B 01:00 7736.50 7726.25 C 01:15 7739.25 7738.00 D 01:30 7744.00 7743.25 E 01:45 7748.00 7748.00 F 02:00 7748.25 7745.25 G 02:15 7750.50 7746.75 H 02:30 7747.75 7746.75 Use two completed bars for the exercise. Place a card over row C and everything below it. The larger of the visible highs is 7737.75. Write that on the card. Slide the card down one row. C closes at 7738, a quarter point above the number you wrote. That's our first positive case. C also has a high of 7739.25. If your program reports that as the threshold for C, you've found the extra row. Print the threshold too A list of booleans would tell us whether the detector fired. I want the price it used as well. That way, when the answer surprises me, I can find the offending row in the table. Save this as highs.py and run python highs.py with Python 3. bars = [ ( 7737.75 , 7734.25 ) , ( 7736.50 , 7726.25 ) , ( 7739.25 , 7738.00 ) , ( 7744.00 , 7743.25 ) , ( 7748.00 , 7748.00 ) , ( 7748.25 , 7745.25 ) , ( 7750.50 , 7746.75 ) , ( 7747.75 , 7746.75 ) , ] def crossings ( rows , width ) : if width < 1 : raise ValueError ( width ) for i in range ( width , len ( rows ) ) : level = max ( high for high , close in rows [ i - width : i ] ) yield level , rows [ i ] [ 1 ] > level result = list ( crossings ( bars , 2 ) ) print ( result ) assert result == [ ( 7737.75 , True ) , ( 7739.25 , True ) , ( 7744.00 , True ) , ( 7748.00 , False ) , ( 7748.25 , False ) , ( 7750.50 , False ) ] assert list ( crossings ( bars [ : 2 ] , 2 ) ) == [ ] assert list ( crossings ( list ( reversed ( bars ) ) , 2 ) ) [ 2 ] [ 0 ] == 7748.25 The first output belongs to C. A and B are history. We lack enough earlier observations to evaluate either row. If you're adding this output to a chart, leave those first positions empty. Filling them with false would suggest you evaluated a condition there. Make the bug visible Change the end of the slice from i to i+1. Leave the beginning alone. Run the file again. The first pair should now read 7739.25 and False. Python stops on the first assertion. Look further along the printed list at E. The close equals the high of that bar. You might be tempted to let equality count so this case passes. That would still miss C and D. It would also change the meaning of “beats” everywhere else. Restore the slice. Then look at F. Its high reaches 7748.25, above E's 7748. Its close falls back to 7745.25. You can use this row to catch a second common mistake. Compare the current high instead of the close and F flips to true. The table gives you a way to explain that failure without stepping through a debugger. Try one more edit before moving on. Set the width to three in the first call and leave the table alone. D becomes the first row with enough history. The highest price among A, B and C is 7739.25, so D still clears it. Restore the width to two before running the original tests again. Watch an old high expire There's a weakness in our original sample. From C through G the highs keep climbing. A program that remembers the largest value forever could look convincing on that stretch. That's why the last assertion feeds the rows backwards. The reversed order is a test fixture only. Read H, G, F, E, D in that order. By the time you evaluate D, the two preceding highs belong to F and E. G's 7750.50 has expired. The correct level drops to 7748.25. A running maximum would still show 7750.50. Both versions answer false for D. Checking only the boolean lets the error slip through. Keeping the threshold alongside the verdict earns its place right there. When you adapt the example to a longer window, keep the card trick. Find a conspicuous high, mark the last row allowed to use it, then inspect the very next threshold. A single falling number can tell you more about the window than a long stretch of matching signals. Sidechair publishes this account. The ES observations come from its recorded fifteen minute series, checked December 28, 2026. Not financial advice.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/sidechair/test-a-rolling-high-in-python-with-a-close-that-beats-it-3nla

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
