---
title: "Turning raw axe-core output into a client-ready WCAG 2.2 report"
slug: "turning-raw-axe-core-output-into-a-client-ready-wcag-22-report"
author: "Sena Jang"
source: "devto_webdev"
published: "Wed, 09 Dec 2026 03:27:09 +0000"
description: "Every accessibility audit starts the same way: open DevTools, run axe-core, get a list. That list is not a deliverable. It has no scope, no date, and no seve..."
keywords: "not, page, report, date, can, scan, which, rule"
generated: "2026-12-09T03:33:55.658005"
---

# Turning raw axe-core output into a client-ready WCAG 2.2 report

## Overview

Every accessibility audit starts the same way: open DevTools, run axe-core, get a list. That list is not a deliverable. It has no scope, no date, and no severity anyone can budget against, and the same defect appears eleven times because it appears on eleven pages. The work that actually costs the afternoon is not the scan. It is turning the output into a document someone can act on and sign off. This is the six-part structure I ended up with after doing that conversion by hand for too long, plus the two problems that made it worth automating. 1. A cover that states the claim precisely The first page answers four questions before anyone reads a finding: which standard, which pages, which date, which method. Standard: WCAG 2.2 level AA, and say explicitly that automated tooling covers only a subset of it. Scope: the exact URLs or templates scanned. "The site" is not a scope. Date: a report without a date cannot be compared with the next one. Method: automated scan, plus which manual checks were performed (keyboard, zoom, screen reader). Without that page, every finding below is a claim with no frame around it. 2. Severity that maps to a decision axe-core returns an impact per rule (critical, serious, moderate, minor). Clients do not budget in those units, so translate once: blocker (a task cannot be completed), major (a task can be completed only with difficulty), minor (friction or quality). Keep the raw impact inside the finding, but lead with the tier. That is the difference between a 40-page appendix and a document that gets scheduled. 3. Group by rule, not by page This is the biggest readability change. A page-by-page report says color-contrast fails 23 times, so the reader assumes 23 pieces of work. Grouped by rule, the same data says: one token change, 23 instances, 4 templates. const byRule = scan . violations . reduce ( ( acc , v ) => { acc [ v . id ] ??= { id : v . id , impact : v . impact , instances : [ ] } ; for ( const node of v . nodes ) { acc [ v . id ] . instances . push ( { page , target : node . target . join ( ' ' ) } ) ; } return acc ; } , { } ) ; 4. Fix text that can be pasted Each finding needs a line an engineer can act on without opening the rule documentation: what is wrong, where it is, and the smallest change that resolves it. Cite the WCAG 2.2 criterion by number, for example 1.4.3 Contrast (Minimum), and the sufficient technique. 5. A status column that survives the next scan open / fixed / accepted risk, with a note and a date. When the client asks at renewal whether the contrast issue was closed, the answer is in the document instead of in someone's memory. The hard part is the merge. On the next scan, which findings are the same findings? Matching on the selector alone breaks the moment the markup changes; matching on rule id alone closes findings nobody fixed. What has worked reasonably: match on rule id plus a normalized element signature (tag, stable attributes, text hash), and when several candidates match, or none does, mark the finding needs-review instead of auto-closing it. A silent auto-close is a false fixed, and it is the one error a client remembers. 6. A limits paragraph, inside the report Automated testing catches roughly 30-40% of real barriers. It cannot tell whether alt text is meaningful, whether the focus order makes sense, or whether a screen-reader user can finish checkout. Put that in the report, not in a covering email. It stops zero violations from being read as compliant, and it protects the person who ran the scan as much as the client. What this structure does not do It does not certify anything. A report is evidence of a review performed on a date, by a stated method, and nothing more. Why I automated it I build a small browser extension that runs axe-core in the tab and prints this structure as a dated A4 document, locally, with no account and no upload. The six parts above do not need it; they work in a spreadsheet. Demo of the output, nothing to install: https://sen3434-lab.github.io/accessproof/demo.html If you produce these reports: what goes in yours that is missing here? The merge problem in section 5 is where I still lose time.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/senajang/turning-raw-axe-core-output-into-a-client-ready-wcag-22-report-4lgf

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
