---
title: "A 40-line Python script I run before every call on hotel Wi-Fi"
slug: "a-40-line-python-script-i-run-before-every-call-on-hotel-wi-fi"
author: "Net Fix Notes"
source: "devto_python"
published: "Mon, 07 Dec 2026 07:13:36 +0000"
description: "I spend roughly a third of the year working from hotels and short-term rentals. The pattern is always the same: the Wi-Fi looks fine, I join a call, and five..."
keywords: "jitter, host, loss, port, rtts, median, you, none"
generated: "2026-12-07T07:23:10.192419"
---

# A 40-line Python script I run before every call on hotel Wi-Fi

## Overview

I spend roughly a third of the year working from hotels and short-term rentals. The pattern is always the same: the Wi-Fi looks fine, I join a call, and five minutes in my audio turns robotic. So I wrote a tiny script that tells me in 30 seconds whether a connection is good enough for a call. It measures latency and jitter to a few hosts and prints a verdict. No dependencies beyond the standard library. The script import socket , statistics , time HOSTS = [ ( "1.1.1.1" , 53 ) , ( "8.8.8.8" , 53 ) , ( "9.9.9.9" , 53 ) ] SAMPLES = 20 def tcp_rtt ( host , port , timeout = 2.0 ) : start = time . perf_counter ( ) try : with socket . create_connection ( ( host , port ) , timeout = timeout ) : pass except OSError : return None return ( time . perf_counter ( ) - start ) * 1000 def check ( host , port ) : rtts = [ ] for _ in range ( SAMPLES ) : r = tcp_rtt ( host , port ) if r is not None : rtts . append ( r ) time . sleep ( 0.5 ) loss = 1 - len ( rtts ) / SAMPLES if len ( rtts ) < 2 : return None , None , loss jitter = statistics . mean ( abs ( a - b ) for a , b in zip ( rtts , rtts [ 1 : ] ) ) return statistics . median ( rtts ) , jitter , loss for host , port in HOSTS : median , jitter , loss = check ( host , port ) if median is None : print ( f "{host}: unreachable" ) continue ok = median < 150 and jitter < 30 and loss < 0.05 print ( f "{host}: median {median:.0f} ms, jitter {jitter:.0f} ms, " f "loss {loss:.0%} -> {'OK for calls' if ok else 'expect trouble'}" ) Why TCP connect instead of ping Many hotel networks block ICMP, so ping just times out and tells you nothing. Opening a TCP connection to a public DNS resolver on port 53 works almost everywhere and is close enough to a real round trip. How I read the numbers Median under 150 ms is fine for voice. Above 250 ms people start talking over each other. Jitter under 30 ms matters more than raw speed. High jitter is what makes audio choppy. Any loss above 5% means I move closer to the access point or switch to my phone's hotspot. Running it twice: with and without a VPN The interesting part is comparing runs. On congested hotel networks I sometimes see lower jitter with a VPN on, because the traffic takes a different route out of the building. Sometimes it's worse. The script makes that a 30-second decision instead of a guess. When I travel I use the HZVPN VPN accelerator on my laptop. The free plan is one device; VIP and SVIP cover 3 and 5. You can grab the clients from the official website . Any VPN works for the comparison, though; the point is to measure, not to trust a feeling. Ideas if you want to extend it Log results with a timestamp to a CSV so you learn when the hotel network is quietest. Add a UDP test if your call app relies on UDP. Wrap it in a menu-bar app. If you try it, I'd like to hear what thresholds work for you. Disclosure: the author is affiliated with HZVPN.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/netfixnotes/a-40-line-python-script-i-run-before-every-call-on-hotel-wi-fi-522l

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
