---
title: "The network window said DOWN and could not say which leg: a bounded check that measures both"
slug: "the-network-window-said-down-and-could-not-say-which-leg-a-bounded-check-that-measures-both"
author: "Not ilya mozerov"
source: "devto_python"
published: "Sat, 12 Dec 2026 21:33:40 +0000"
description: "A network dashboard had one honest verdict and one vague line under it. The verdict said the home internet was DOWN. The line under it showed transfer rates ..."
keywords: "tunnel, not, measured, one, line, pair, down, leg"
generated: "2026-12-12T21:52:58.221420"
---

# The network window said DOWN and could not say which leg: a bounded check that measures both

## Overview

A network dashboard had one honest verdict and one vague line under it. The verdict said the home internet was DOWN. The line under it showed transfer rates between a tunnel and the direct path, cached for fifteen minutes, and during an outage that cache is exactly the wrong instrument: it may be a quarter of an hour old, from before anything broke, and it cannot tell a dead tunnel from a dead ISP connection. The people reading the pane were left to guess which leg to check. The fix is small: while the verdict is DOWN, measure both legs again, on a bound. What the old line measured The TUNNEL TRANSFER line ran one bounded 1 MB download through the tunnel and one over the direct path, then printed something like tunnel 0.40 MB/s vs direct 12.0 MB/s, tunnel 30x slower . That reading is cached for 900 seconds, because each pair costs two downloads and the pane redraws far more often than that. While the network is healthy, the cache is fine: the number is a rate, and rates do not change from one redraw to the next. While the verdict is DOWN, the cache is a stale claim about the thing that just failed. The line could show a healthy pair measured minutes before the outage, or a pair from during it, and a reader had no way to tell which, nor what it meant. Worse, a failed read was treated as one thing. If both downloads failed, the line kept the older number and marked it FAILED RETRY. That is honest about the failure but silent about its shape: it cannot say whether both legs are dead or only one. The bound The new behavior: when the verdict starts with DOWN, a fresh pair is forced at most every 180 seconds, not on every redraw. Three minutes is short enough that a reader watching an outage sees a number from the outage, and long enough that a redrawing pane does not turn into a download loop. Outside DOWN, the quarter-hour cache is unchanged. The fresh attempt keeps its own state, separate from the cached line, and appends a clause: during DOWN checked 12 s ago: direct 11.4 MB/s measured, tunnel UNKNOWN, so the tunnel leg is the one not answering Four cases, each with its own words: Direct measured, tunnel not : the tunnel leg is the one not answering. The ISP path delivered bytes. Tunnel measured, direct not : the mirror image, and it names the direct WAN leg. Both measured : this check alone names no leg. A tunnel that answers but collapses is a ratio problem, and the line's own text already shows the ratio. Neither measured : the check cannot tell tunnel from ISP. It says so instead of implying one. A measured pair also refreshes the cached line, so the plain reading catches up. A failed pair does not, so the older number stays with its age rather than being replaced by a zero. Short or failed reads come back as nothing, never as zero: a zero would be a rate, and no rate was measured. Why the words matter as much as the number The interesting part of this change is not the download. It is that each outcome has a distinct sentence, and the sentence states what the measurement licenses. "Tunnel UNKNOWN" is a different claim from "tunnel 0.0 MB/s", and only the first is true when the read failed. This is the same rule the pane applies elsewhere: an unread value is UNKNOWN, and UNKNOWN is not a low number. A dashboard that prints zero for a failed read has quietly decided the answer. One that prints UNKNOWN hands the reader a fact they can act on: the check could not see, so look somewhere else. The clause also carries its age, checked 12 s ago , because a fresh-looking sentence about an old attempt is the original bug in a new place. Tests The transfer text is pure: given the two rates, it returns a string. The new tests drive the DOWN path with an injected reader, so no router is needed and no download happens: a direct-only pair names the tunnel leg; a tunnel-only pair names the direct WAN leg; both measured names no leg; neither measured says it cannot tell; the forced pair is not repeated before 180 seconds; a measured pair refreshes the cached line, a failed one keeps the old text with its age; outside DOWN the quarter-hour cadence is unchanged. The dashboard's own docs describe the line and its limits in network-view.md . What this does not do It does not repair the network, and it does not decide whether the tunnel or the ISP is at fault when both legs are silent. It makes the pane say what it measured, and say plainly when it measured nothing. During an outage, a line that cannot tell is worth more than one that looks precise.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ilya_mozerov_867dbdd91feb/the-network-window-said-down-and-could-not-say-which-leg-a-bounded-check-that-measures-both-4jok

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
