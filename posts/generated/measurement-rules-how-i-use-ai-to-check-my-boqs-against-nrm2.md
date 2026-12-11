---
title: "Measurement Rules: How I Use AI to Check My BOQs Against NRM2"
slug: "measurement-rules-how-i-use-ai-to-check-my-boqs-against-nrm2"
author: "TechCurrents"
source: "devto_ai"
published: "Fri, 11 Dec 2026 09:02:05 +0000"
description: "Every quantity surveyor has a copy of the measurement rules somewhere within reach, and almost nobody has read it cover to cover twice. Mine sits one shelf u..."
keywords: "rules, not, what, rule, measurement, measured, included, have"
generated: "2026-12-11T09:04:12.918420"
---

# Measurement Rules: How I Use AI to Check My BOQs Against NRM2

## Overview

Every quantity surveyor has a copy of the measurement rules somewhere within reach, and almost nobody has read it cover to cover twice. Mine sits one shelf up, tabbed and coffee-stained, and I still get caught out. The rules decide what gets measured, in what units, and what is deemed included. Get them wrong and two people pricing the same drawing produce two different jobs. Over the last year I have built a simple habit: before a bill of quantities leaves my desk, I run an AI pass over it specifically against the measurement rules. Not to remeasure anything. To catch the drift that creeps in when you have been staring at the same sections for a week. Here is how that works in practice. 1. Why the rules matter more than the software Takeoff tools are good at geometry. They are indifferent to rules. A length of pipe is a length of pipe whether the rules say it is measured in metres with fittings counted separately, or deemed included. The software will happily total it either way. The rules are the contract between the person measuring and the person pricing, and NRM2 is where that contract lives for most of my work. When a tender query comes back asking why something was measured a certain way, "the software did it" is not an answer anyone accepts. 2. Where my own measurement used to drift My slips were rarely dramatic. They were small and consistent: units drifting between linear metres and square metres on similar items, descriptions that quietly stopped matching the rule's required wording, and items measured gross where the rules want net, or the other way round. The dangerous ones were deemed-included items. If the rule says something is deemed included in the item, and I also measured it separately, a sharp estimator prices it twice and I have just inflated my own tender comparison. 3. The AI pass I run before a BOQ goes out I export the bill section I want checked as plain text, strip any project names and rates, and paste it with the relevant part of the rules. The prompt has barely changed in months: 'You are checking a section of a bill of quantities against the NRM2 measurement rules I have pasted below. Do not remeasure anything. List: items where the unit does not match the rule for that work type, descriptions that miss information the rule requires, anything the rules deem included that also appears as a separate measured item, and any item whose description is ambiguous enough that two estimators would price it differently. Quote the rule reference for each point.' The last instruction is the whole trick. Asking for the rule reference forces it to point at something I can open and check, instead of inventing plausible-sounding objections. About half of what it flags is real. That is a good ratio for a five-minute pass. 4. A real catch on a frame package On a recent concrete frame package, the pass flagged that formwork to edges of slabs appeared both as a separate linear item and inside a description that already deemed it included. It was a few hundred pounds either way, but that is not the point. The point is the same slip repeated across four other sections would have been a real number, and it is exactly the kind of slip you stop seeing by Friday afternoon. The AI saw it in one pass because it has no Friday afternoon. 5. What the AI never decides It does not decide which rules apply. Choosing the right measurement standard for a contract is a professional call, and so is every judgement about what the drawings actually intend. It does not remeasure, and I would not trust it to. Every flag gets opened, read in the real document, and settled by me. Roughly half get closed with a note saying the AI misread the rule, which is fine. I am not paying it to be right. I am paying attention to where it disagrees with me. The rules have not changed. What changed is that I now run out of week before I run out of checking. That used to be the other way round.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/techcurrents_qs/measurement-rules-how-i-use-ai-to-check-my-boqs-against-nrm2-38dc

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
