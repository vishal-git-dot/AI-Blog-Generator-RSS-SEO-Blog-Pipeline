---
title: "Print-to-PDF from a web page without a backend: 4 CSS and JS details from building a habit tracker maker"
slug: "print-to-pdf-from-a-web-page-without-a-backend-4-css-and-js-details-from-building-a-habit-tracker-maker"
author: "Raj Bhadane"
source: "devto_webdev"
published: "Thu, 10 Dec 2026 13:54:12 +0000"
description: "We make a small app called Commitment, where one person marks a day and a friend confirms it. Alongside it, we wanted a free tool on our site: type your habi..."
keywords: "print, page, sheet, important, pdf, one, none, tracker"
generated: "2026-12-10T13:57:11.580779"
---

# Print-to-PDF from a web page without a backend: 4 CSS and JS details from building a habit tracker maker

## Overview

We make a small app called Commitment, where one person marks a day and a friend confirms it. Alongside it, we wanted a free tool on our site: type your habits, pick a month, and print the tracker or save it as a PDF. No server, no sign-up, nothing stored. It is live at commitment.live/habit-tracker-maker . Building it took less code than expected, but four details mattered. Here they are, in case you build something similar. 1. visibility: hidden in print CSS gives you blank pages The first version hid everything except the sheet like this: @media print { body * { visibility : hidden ; } #sheet , #sheet * { visibility : visible ; } #sheet { position : absolute ; left : 0 ; top : 0 ; } } It looks right on page 1, but hidden elements still take up space, so the PDF had 5 pages : the sheet and four blank ones. The fix was display: none on everything outside the sheet's ancestor chain. :has() makes that short: @media print { body > * : not ( main ) { display : none ! important ; } main > * : not ( .wrap ) { display : none ! important ; } main > .wrap : not ( : has ( #sheet ) ) { display : none ! important ; } .tm form { display : none ! important ; } } After that, every layout printed as exactly one page. We checked it with headless Chrome's --print-to-pdf and by counting /Count in the PDF. 2. Pin the sheet to the paper size, and undo the preview scaling On screen the sheet is 794 px wide (A4 at 96 dpi) and scaled down with transform: scale() to fit the preview column. In print, that transform has to go, and the height needs a hard cap so a long table can't spill onto a second page: @page { size : A4 ; margin : 0 ; } #sheet { transform : none ! important ; width : 210mm ! important ; height : 296mm ! important ; /* 297mm sometimes tips over to page 2 */ overflow : hidden ! important ; print-color-adjust : exact ; } print-color-adjust: exact keeps the coloured borders and weekend shading; without it, browsers may drop backgrounds to save ink. 3. Real calendars need very little code For a monthly tracker, the number of days and the weekday of each date come straight from Date : const days = new Date ( year , month + 1 , 0 ) . getDate ( ) ; // day 0 of next month = last day of this one const weekday = new Date ( year , month , d ) . getDay ( ) ; // 0 = Sunday So February 2027 gets 28 columns, and weekend columns get a light tint. Row height is computed from the number of habits ( Math.min(52, Math.floor(700 / rows)) ) so a short list still fills the page. 4. State in the URL hash, rendered with textContent only "Copy link" puts the settings in the hash: const p = new URLSearchParams ( { l : 'month' , m : '2027-1' , h : habits . join ( '|' ) , by : 'Ravi' , c : 'blue' } ) ; const link = location . origin + location . pathname + '#' + p ; The hash is never sent to the server, so nothing is stored anywhere. Because anyone can craft a link, every value from it goes into the page with textContent , never innerHTML , and each one is length-capped. A habit named <b>x</b> prints as literal text. The result Three layouts: monthly (up to 18 habits, real dates), weekly (two weeks per page), and a 30-day challenge with optional dates. Five colours, print or save as PDF, shareable link. About 70 lines (6.7 KB) of plain JavaScript, no libraries. Every tracker has a "Checked by" line, because that is the idea behind our app: a habit is much harder to quietly drop when one other person checks it. If you'd rather have that on your phone, Commitment is free on Android (we make it; the iPhone version is in App Store review). If you have a better trick for one-page print layouts, I'd like to hear it in the comments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/rajbhadane/print-to-pdf-from-a-web-page-without-a-backend-4-css-and-js-details-from-building-a-habit-tracker-57k1

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
