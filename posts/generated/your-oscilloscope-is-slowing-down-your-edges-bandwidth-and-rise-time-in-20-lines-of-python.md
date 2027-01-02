---
title: "Your Oscilloscope Is Slowing Down Your Edges: Bandwidth and Rise Time in 20 Lines of Python"
slug: "your-oscilloscope-is-slowing-down-your-edges-bandwidth-and-rise-time-in-20-lines-of-python"
author: "OhmSavvy"
source: "devto_python"
published: "Sat, 02 Jan 2027 05:32:16 +0000"
description: "If you have ever measured a clean, fast digital edge on a cheap scope and got a slower rise time than the datasheet promised, the scope may be the part you a..."
keywords: "scope, mhz, rise, time, bandwidth, you, shows, your"
generated: "2027-01-02T05:37:25.324227"
---

# Your Oscilloscope Is Slowing Down Your Edges: Bandwidth and Rise Time in 20 Lines of Python

## Overview

If you have ever measured a clean, fast digital edge on a cheap scope and got a slower rise time than the datasheet promised, the scope may be the part you are actually measuring. A few lines of Python make it obvious how much your instrument adds. The two rules of thumb 1. Rise time from bandwidth. For a scope with a roughly Gaussian (single-pole-like) frequency response, the 10–90 % rise time of the scope itself is about: t_rise ≈ 0.35 / BW So a 100 MHz scope has an intrinsic rise time of about 3.5 ns, a 50 MHz scope about 7 ns, and a 200 MHz scope about 1.75 ns. Scopes with a sharper (flatter) response use a factor closer to 0.4–0.45, so treat 0.35 as an estimate, not a spec. 2. Rise times add in quadrature. What you see on screen is roughly: t_measured ≈ sqrt(t_signal² + t_scope² + t_probe²) A tiny script to see the error import math def scope_rise_ns ( bw_mhz , k = 0.35 ) : return k / ( bw_mhz * 1e6 ) * 1e9 def measured_ns ( signal_ns , bw_mhz , probe_ns = 0.0 ) : return math . sqrt ( signal_ns ** 2 + scope_rise_ns ( bw_mhz ) ** 2 + probe_ns ** 2 ) signal = 5.0 # ns, the edge you actually have for bw in ( 50 , 100 , 200 , 350 ) : m = measured_ns ( signal , bw ) print ( f "{bw:>4} MHz scope: shows {m:5.2f} ns (+{(m/signal-1)*100:4.1f} %)" ) Output: 50 MHz scope: shows 8.60 ns (+72.0 %) 100 MHz scope: shows 6.10 ns (+22.1 %) 200 MHz scope: shows 5.30 ns (+ 5.9 %) 350 MHz scope: shows 5.10 ns (+ 2.0 %) A 5 ns edge looks 22 % slower on a 100 MHz scope and 72 % slower on a 50 MHz one. That is why the usual advice is a scope whose rise time is 3–5× faster than the edge you care about, or, in frequency terms, bandwidth of 3–5× the highest frequency component you need to see accurately. What this means in practice Microcontroller GPIO and I²C/SPI debugging: edges in the tens of nanoseconds are fine on a 50–100 MHz scope for timing and protocol decode; just don't quote the rise time. Fast logic, switching regulators, ringing: edges of a few nanoseconds need 200 MHz or more, and a probe rated for it. A 10× probe with a long ground lead adds its own ringing and rise time. Remember the −3 dB point: at the rated bandwidth, a sine wave is already shown at about 70.7 % of its true amplitude, so amplitude readings near the limit are low too. For diagrams, the amplitude-error table and how to pick a bandwidth for your own work, OhmSavvy has a longer explainer on what oscilloscope bandwidth means .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/ohmsavvy/your-oscilloscope-is-slowing-down-your-edges-bandwidth-and-rise-time-in-20-lines-of-python-68g

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
