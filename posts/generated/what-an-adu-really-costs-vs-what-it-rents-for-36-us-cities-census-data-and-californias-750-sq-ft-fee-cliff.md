---
title: "What an ADU really costs vs what it rents for: 36 US cities, Census data, and California's 750 sq ft fee cliff"
slug: "what-an-adu-really-costs-vs-what-it-rents-for-36-us-cities-census-data-and-californias-750-sq-ft-fee-cliff"
author: "Kayvan Zahiri"
source: "devto_python"
published: "Wed, 09 Dec 2026 20:10:27 +0000"
description: "I built ADU Ledger to answer one question: does a backyard unit pay for itself? It estimates the all-in cost of an accessory dwelling unit (construction, des..."
keywords: "san, all, fee, cost, yield, net, city, yrs"
generated: "2026-12-09T20:21:10.960295"
---

# What an ADU really costs vs what it rents for: 36 US cities, Census data, and California's 750 sq ft fee cliff

## Overview

I built ADU Ledger to answer one question: does a backyard unit pay for itself? It estimates the all-in cost of an accessory dwelling unit (construction, design, permits, impact fees, utility connections, school fees and a contingency) and compares it with median rents from the US Census American Community Survey (ACS 2020–2024 5-year estimates), matched for all 36 cities. Yield = net operating income (after vacancy, property tax, insurance and maintenance) ÷ all-in cost. Default unit: 750 sq ft detached, mid-grade finish. Highest net yield on cost (detached) City All-in cost Rent/mo Net yield Payback San Francisco $397,473 $2,968 6.4% 15.6 yrs San Diego $317,485 $2,320 6.2% 16.0 yrs Denver $282,723 $1,906 6.2% 16.2 yrs Seattle $331,031 $2,284 6.0% 16.6 yrs San Jose $368,310 $2,595 6.0% 16.7 yrs Atlanta $247,011 $1,735 5.9% 17.1 yrs Cheapest to build is not the same as best return City All-in cost $/sq ft Net yield San Antonio $229,930 $307 3.3% Houston $233,963 $312 3.5% Charlotte $237,963 $317 5.4% Raleigh $237,963 $317 5.3% Tucson $240,495 $321 3.6% Chicago is last at 2.1% ($309,918 to build against $1,394/mo rent). Across all 36 cities the median build is $276k and the median net yield 4.8%. Garage conversions change the math Reusing an existing structure is the standout: City All-in cost Net yield Atlanta $94,199 16.6% Washington, DC $112,121 16.6% San Jose $137,560 15.7% San Diego $118,697 15.5% California's 750 sq ft impact-fee cliff California Gov. Code § 66311.5 bars impact fees on ADUs of 750 sq ft or less. At 751 sq ft the city's proportional fee applies in full. Fee estimates in the model: City Impact fee above 750 sq ft San Jose ~$10,000 Oakland ~$9,000 Sacramento ~$9,000 San Francisco ~$8,000 Fresno ~$8,000 Long Beach ~$7,000 Los Angeles ~$6,000 San Diego $0 There's a second, smaller step at 500 sq ft: school fees (about $5.38/sq ft in the model) apply to the whole unit once you exceed it, roughly $2,700 at 501 sq ft. In California, 750 sq ft (or 500) is a design ceiling worth planning around. Caveats Fees are typical estimates; the real impact fee scales with your main house's size. Check with your city's planning department. ACS rents lag current asking rents, so yields are probably conservative. Every input (size, finish, rent, rate, down payment) is editable in the calculator. https://theaduledger.com

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/kayvanzahiri/what-an-adu-really-costs-vs-what-it-rents-for-36-us-cities-census-data-and-californias-750-sq-ijf

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
