---
title: "What overtime actually costs an employer: the math behind the 1.5x"
slug: "what-overtime-actually-costs-an-employer-the-math-behind-the-15x"
author: "Mobeen Ahmed"
source: "devto_webdev"
published: "Tue, 08 Dec 2026 17:49:45 +0000"
description: "Most people read an overtime line from the worker's side of the payslip. I build pay calculators, so I keep having to read it from the other side as well: wh..."
keywords: "overtime, hours, rate, worker, pay, not, week, gross"
generated: "2026-12-08T17:57:13.710333"
---

# What overtime actually costs an employer: the math behind the 1.5x

## Overview

Most people read an overtime line from the worker's side of the payslip. I build pay calculators, so I keep having to read it from the other side as well: what does that extra hour cost the business that scheduled it? The short answer is that the famous 1.5x is only the first layer. It is the multiplier on the hourly rate, not the final cost of the hour. Start with the wage itself Take a simple example. A worker earns $20 an hour and works 45 hours in a week, with overtime after 40. 40 regular hours: 40 x $20 = $800 5 overtime hours: 5 x $30 = $150 Gross pay: $950 If those same 45 hours had all been paid at the straight rate, gross pay would have been $900. So the overtime premium, the extra half-rate on five hours, is $50. That is the part people usually mean when they say overtime costs time and a half. In code, that part is almost embarrassingly small: const regularPay = regularHours * rate ; const overtimePay = overtimeHours * rate * 1.5 ; const gross = regularPay + overtimePay ; The hard part is deciding which hours count as overtime, because daily, weekly and seventh-day rules can split the same week differently. Then payroll tax rides on top Gross pay is not what leaves the employer's bank account. In the United States, the employer also pays its share of Social Security and Medicare tax on wages, generally 7.65% up to the Social Security wage cap for the year. On $950 of gross pay, that share is about $72.68. The extra $50 overtime premium carries about $3.83 of that tax with it. Small on one payslip, but it scales quickly across a whole rota, which is why managers who only look at the hourly rate keep underestimating a busy week. Other costs, such as unemployment insurance and workers' compensation, vary by state and industry, so I do not guess at them in a general calculator. Why hiring can look cheaper than overtime This is where the comparison gets interesting. Five extra hours from an existing worker cost $150 in wages in my example. Five hours from a second worker at the same $20 rate cost $100 in wages, with no premium. On paper, spreading the hours looks cheaper. In practice, the second worker brings fixed costs the overtime hour does not: recruiting, training, scheduling, and sometimes benefits that depend on hours worked. That is why plenty of employers still choose overtime for a short busy spell, even though the hourly maths says otherwise. Overtime is flexible. A new hire is not. The reverse is also true. When overtime stops being occasional and becomes every week, the premium stops being a small flexibility fee and becomes a permanent part of the wage bill. At that point the honest comparison is no longer one week against another, but a year of premiums against the cost of another person. What I show, and what I leave out When I built the overtime tools on mytimecardcal.com , I kept the output to gross pay: regular hours, overtime hours, and the two amounts added together. That is the figure a worker can check against a payslip, and it is also the base figure an employer needs before payroll taxes and insurance are layered on. I think that boundary matters. A calculator should do the arithmetic it can prove and say plainly where its numbers stop. The 1.5x is real, and it is easy to verify. Everything after it depends on where the business is and how it is set up, so pretending one total fits everyone would just be a confident guess. If you run a small team, it is worth doing this sum once with your own rate. The premium on a single hour looks tiny. The premium on the same five hours, every week, for a year, usually does not.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mobeenahmedgondal/what-overtime-actually-costs-an-employer-the-math-behind-the-15x-19eh

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
