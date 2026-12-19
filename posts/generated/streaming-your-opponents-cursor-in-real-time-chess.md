---
title: "Streaming your opponent's cursor in real-time chess"
slug: "streaming-your-opponents-cursor-in-real-time-chess"
author: "Tell Chess"
source: "devto_webdev"
published: "Sat, 19 Dec 2026 16:44:21 +0000"
description: "Over the board you learn a lot before your opponent moves. A hand drifts toward a knight and pulls back. Someone stares at one corner of the board for a long..."
keywords: "time, you, hand, they, second, board, see, your"
generated: "2026-12-19T16:48:45.893793"
---

# Streaming your opponent's cursor in real-time chess

## Overview

Over the board you learn a lot before your opponent moves. A hand drifts toward a knight and pulls back. Someone stares at one corner of the board for a long time. Online chess throws all of that away: you see a clock, then a move. Tell Chess is a free chess site built around bringing it back. During a game you see your opponent's cursor live: the square they hover, the piece they pick up and put back, the square they almost played to. They see yours too. Here is how it works under the hood, and the problems that came up. 1. What gets sent Each client sends a small "hand sample" over Socket.IO, at most 20 times a second (one every 50 ms): interface HandSample { x : number ; // 0..1 across the board, from White's side y : number ; // 0..1 down the board holding : string | null ; // square of the piece in hand, e.g. "g1" hover : string | null ; // square under the pointer away ?: boolean ; // tab hidden or pointer left the window touch ?: boolean ; // a fingertip, not a mouse down ?: boolean ; // touch: finger on the glass right now } Coordinates are normalized to the board, from White's point of view , not pixels. Each client converts them to its own orientation and board size, so a Black player on a phone and a White player on a 4K monitor see the same hand in the same place. Values a little outside 0..1 are kept, so you can see the cursor hovering just off the edge of the board. The server stamps each sample with its own receive time ( t ) and relays it to the opponent and any spectators. 2. Making 20 updates a second look smooth 20 samples a second, drawn as they arrive, looks choppy. Worse, they don't arrive evenly: the network bunches them up and spreads them out. The fix is the same trick multiplayer games use for other players: play the hand back slightly in the past and interpolate . The client keeps a short buffer of samples and draws the position from 100 ms ago, blending between the two samples on either side of that moment. That turns 20 updates a second into smooth motion at the screen's frame rate, for about 100 ms of extra delay. The subtle part is which time to place each sample at. If you use the time it arrived, a hand that moved at an even pace on the other side speeds up and slows down on your screen whenever the network hiccups, and it reads as shaking. So each sample is placed on the local timeline by the server's timestamp plus a clock offset: the offset comes from the fastest-arriving recent sample (the one with the least network delay), it creeps up slowly (about 2 ms per second) so a slower route gets followed instead of trusted forever, and if several samples in a row arrive a second late, the clocks have clearly moved, so it starts over. 3. The computer needs a hand too Games against the computer would feel dead without a hand on the other side, so the computer has one. Getting it to look like a person was harder than expected: Reaches use minimum-jerk easing , t³(10 − 15t + 6t²) , the speed curve human arm movements follow: no sudden starts or stops. Reaches bend a little, and long ones can overshoot slightly and settle back. Idle hands sway with a few overlapping slow sine waves (roughly 0.1 to 1 Hz) with random phases. The first version added frame-to-frame random noise, and it looked like the hand was shivering. Positions come from the clock, not a step counter , so a late timer never makes a reach stutter. It sends samples at the same 50 ms rate as a real player, so the opponent's client plays it back with exactly the same code. 4. Fair play: the tab switch problem If you can see the other player's cursor, the obvious way to cheat is to switch tabs and check an engine. Every sample carries an away flag, and the server applies a few rules in games between people: a 1.5 second grace period (alt-tabbing by accident happens), from the second time away, a clock penalty (5% of the starting time, at least 5 seconds), the fourth time, or 60 seconds gone in one go, loses the game, a dropped connection still has the 60 second limit but doesn't count as a strike, so a wifi blip isn't punished like leaving. 5. What changed in the games Seeing the other cursor turned out to change how people play: Hesitation became information. A cursor that circles the queen for ten seconds tells you something, even if it's not what they play. Bluffing became a thing. People hover over a piece they have no plan to move, just to see the reaction. We added a variant around it, Bluff Chess , where you can call your opponent's move before they make it, for extra time on your clock. You can try it free in the browser, no sign-up needed: tellchess.com . I'd love to hear from anyone who has built something similar, especially on keeping the interpolation delay low on bad connections.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tell_chess/streaming-your-opponents-cursor-in-real-time-chess-4em5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
