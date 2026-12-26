---
title: "More than half of HUD's 202/811 properties are not senior housing. Cleaning a public dataset taught me that"
slug: "more-than-half-of-huds-202811-properties-are-not-senior-housing-cleaning-a-public-dataset-taught-me-that"
author: "Suraj Kumar Jha"
source: "devto_python"
published: "Sat, 26 Dec 2026 05:15:33 +0000"
description: "The US housing department, HUD, publishes a file of every multifamily property it assists: 23,771 rows, updated each quarter. I wanted one simple thing from ..."
keywords: "has, properties, people, filter, you, hud, one, column"
generated: "2026-12-26T05:21:31.293203"
---

# More than half of HUD's 202/811 properties are not senior housing. Cleaning a public dataset taught me that

## Overview

The US housing department, HUD, publishes a file of every multifamily property it assists: 23,771 rows, updated each quarter. I wanted one simple thing from it, a list of the buildings meant for older people. I run SeniorGovBenefits , an independent site about benefits for older Americans. It is not a government site. HUD's file has what I needed, but the obvious way to filter it gives you the wrong list. The obvious filter is wrong HUD's best-known senior housing program is Section 202, and the file has a column called IS_202_811_IND . So filter on Y and you're done? Main population of the properties marked Y Properties Disabled 3,236 Elderly 3,003 Other or blank 63 The flag covers two programs, and Section 811 is housing for people with disabilities. That filter would send older people to thousands of buildings that are not meant for them. It also misses most of what they could use. HUD lists 10,269 properties as mainly serving elderly people, and only 3,003 of them carry the flag. The rest are assisted in other ways. The better filter is a different column: senior = [ r for r in rows if r [ "CLIENT_GROUP_TYPE" ] == "Elderly" ] I kept the 202/811 flag as its own column, so people can still narrow the list. Leaving out the US territories, the final file has 10,187 properties. The lesson for me: read the data dictionary before trusting a column name. The one that sounded right was answering another question. Names are full of bookkeeping Of those 10,269 names, 7,315 were in capital letters, and many carried internal notes: CYPRESS KNOLL (202 PRAC) Levi Towers (202 HAP / 223F) Mature Living of Tuckerman (HAP/DL/202/8) I removed a note only when every word in it was a known program code or a number. That rule had one good failure. A building in Fargo is called "THE 400". My code decided 400 was a program number and renamed the building "The". I found it only by looking for names shorter than four letters. So check the extremes after cleaning. The shortest and longest values are where a rule that went too far tends to show up. Leave blanks blank 1,600 properties have no complete phone number. Some have seven digits and no area code. I could have guessed the area code from the city, but a wrong number is worse than none when someone is calling about a home. Those cells are empty. ZIP codes need care too: 1,440 of them start with 0, so read them as text. df = pd . read_csv ( url , dtype = { "zip" : str , "hud_property_id" : str } ) Searching 10,187 rows without a server The search page is one HTML file on GitHub Pages. It downloads the CSV, about 1 MB, and filters it in memory. At this size a plain filter() is enough (shortened here): const hits = rows . filter ( r => words . every ( w => r . text . includes ( " " + w ) ) ) ; Each row gets one lowercase string with the name, city, ZIP and state. The leading space means a word has to match from its start, so "york" finds New York but "ork" does not. "Saint" is also turned into "st", because people type both. The page has a map made of squares, one per state. Each square shows how many properties match the current search, so typing "Springfield" shows which states have a match. What the data can't tell you It has no vacancies . Each building keeps its own waiting list. It has no rents , and unit counts can include homes that aren't subsidized. 1,413 properties are only partly for older people, by HUD's own label. Public housing and vouchers are not in it. If you want the totals set against population, I ranked the states in this comparison . Rhode Island has 52.1 units per 1,000 residents aged 65 and older, and Nevada has 3.3. Try it Search the list CSV files and column notes on GitHub (CC BY 4.0) Have you had a column name mislead you like this? I'd like to hear how you caught it. I used AI help to write the code and this article.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/suraj_kumarjha_48d97a177/more-than-half-of-huds-202811-properties-are-not-senior-housing-cleaning-a-public-dataset-taught-37f7

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
