---
title: "Undo in 15 snapshots: adding an eraser, fine line and undo to a canvas drawing game"
slug: "undo-in-15-snapshots-adding-an-eraser-fine-line-and-undo-to-a-canvas-drawing-game"
author: "JumpBud"
source: "devto_webdev"
published: "Thu, 17 Dec 2026 21:46:51 +0000"
description: "Doodle Reef is a small browser game on JumpBud: you draw a fish on a pad, give it a name, tap Release , and it swims around a private aquarium that lives in ..."
keywords: "pixels, undo, pad, eraser, fish, stroke, bounds, brush"
generated: "2026-12-17T21:55:32.081576"
---

# Undo in 15 snapshots: adding an eraser, fine line and undo to a canvas drawing game

## Overview

Doodle Reef is a small browser game on JumpBud: you draw a fish on a pad, give it a name, tap Release , and it swims around a private aquarium that lives in your browser. Until this week the pad had three ink colours and a Clear button. That was the biggest gap next to other "draw a fish" toys, which all have an eraser, brush sizes and undo. So we added six colours, a Fine line toggle, an Eraser and Undo (15 steps, Ctrl/Cmd+Z), and the whole change in game.js was about 70 lines. This post walks through the three decisions that mattered, with numbers measured in headless Chromium (Playwright, 390×844 viewport) against the real game file. 1. Undo: snapshot the pixels, not the strokes There are two classic ways to build undo on a canvas: Command replay: keep a list of strokes and redraw everything except the last one. Snapshots: copy the pixels before every stroke and paste them back. Our brush is not a plain lineTo . The tip is spring-smoothed and its width and opacity depend on speed, so replaying a stroke exactly would mean storing every pointer sample and every frame's timing. Snapshots sidestep all of that: const history = [ ] ; const MAX_UNDO = 15 ; paper . addEventListener ( 'pointerdown' , event => { // ... history . push ( { image : brush . getImageData ( 0 , 0 , width , height ) , bounds : bounds && { . . . bounds } , } ) ; if ( history . length > MAX_UNDO ) history . shift ( ) ; undo . disabled = false ; // start the stroke } ) ; function undoStroke ( ) { finishStroke ( ) ; const step = history . pop ( ) ; if ( ! step ) return ; brush . putImageData ( step . image , 0 , 0 ) ; bounds = step . bounds ; // the crop box travels with the pixels clear . disabled = release . disabled = ! bounds ; undo . disabled = history . length === 0 ; } The pad is a fixed 600×360 canvas, so the cost is easy to reason about: Item Measured One snapshot ( ImageData.data.length ) 864,000 bytes 15 snapshots, worst case about 13 MB getImageData full pad, median / p95 of 200 0.5 ms / 1.1 ms putImageData full pad, median / p95 0.1 ms / 0.2 ms Half a millisecond on pointerdown is invisible, and 13 MB is acceptable for a tab you draw in for a minute. If the pad were full-screen at devicePixelRatio 3, this would be the place to switch to cropped snapshots (only the stroke's bounding box) or replay. One detail that is easy to miss: the snapshot also stores bounds , the box around everything drawn so far. Release crops the fish to that box, so undoing pixels without restoring the box would leave the fish with a stale, too-large crop. We checked the cap by drawing 16 vertical strokes and pressing Undo until the button disabled itself: it took exactly 15 presses, and the first stroke (1,845 inked pixels) stayed on the pad. 2. Eraser: destination-out , and don't grow the crop box The eraser is the same brush with a different composite mode: const erase = stroke . ink === 'erase' ; if ( erase ) { size *= 1.6 ; // a slightly fatter tip feels right for erasing alpha = 1 ; // speed-based opacity would leave ghost ink } else { size *= stroke . scale ; // 1 normally, 0.5 with Fine line // ...expand `bounds` by the stroke... } brush . globalCompositeOperation = erase ? 'destination-out' : 'source-over' ; destination-out makes the canvas transparent wherever the eraser paints, which is exactly what the later crop and the aquarium need: an erased hole is a real hole, not white paint on top of a transparent fish. The eraser deliberately does not expand bounds , so scrubbing in an empty corner never makes the fish image bigger. A short test session, counting pixels with alpha > 24 after each step: Step Inked pixels Body outline 11,784 + tail 15,310 + Fine line eye 15,459 Eraser stroke through the body 14,499 Undo 15,459 Undo again 15,310 The fine-line eye added only 149 pixels, which is the point of a half-width brush: details without blobs. 3. Guarding against an invisible fish Erasing created a new edge case. Draw a stroke, erase all of it, tap Release, and you would get a transparent "fish" swimming in the tank. Two guards fix it. First, a stroke that starts with the eraser on an empty pad leaves bounds empty, so Release stays disabled. Second, on Release we scan the alpha channel inside the crop box and bail out if nothing is left: function blankPaper ( left , top , w , h ) { const pixels = brush . getImageData ( left , top , w , h ) . data ; for ( let i = 3 ; i < pixels . length ; i += 4 ) if ( pixels [ i ] > 24 ) return false ; return true ; } The threshold of 24 ignores the faint anti-aliased fringe a round eraser leaves behind. A full scan of an empty 600×360 pad takes about 0.3 ms, and a drawn fish returns early at its first inked pixel. In the test, drawing a line and erasing it with three passes left 0 inked pixels; Release then reset the pad and showed "The pad is empty. Draw a fish, then tap Release." instead of spawning anything. What I'd keep from this If your brush has state (smoothing, pressure, speed), pixel snapshots are the cheapest correct undo for a small fixed canvas. Measure the canvas size first; that number decides everything. Store any derived state (here the crop box) in the same snapshot as the pixels. An eraser is a composite mode, not a colour, and it should not count as "drawing". The test run reported zero page errors. You can try the new pad, and the private aquarium it feeds, here: Doodle Reef on JumpBud . Doodle Reef is an original JumpBud game and is not affiliated with any other fish-drawing site.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/cx858888prog/undo-in-15-snapshots-adding-an-eraser-fine-line-and-undo-to-a-canvas-drawing-game-3i6h

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
