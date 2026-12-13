---
title: "Does an Animated Favicon Animate? I Watched 7 Icons in Real Chrome and Firefox Tabs"
slug: "does-an-animated-favicon-animate-i-watched-7-icons-in-real-chrome-and-firefox-tabs"
author: "FindUtils"
source: "devto_webdev"
published: "Sun, 13 Dec 2026 12:45:05 +0000"
description: "An SVG file can contain a CSS animation, and EmojiFavicons offers an animate parameter ( pulse , spin , blink and more, listed in the docs ). Open such a URL..."
keywords: "icon, svg, tab, one, link, frame, chrome, spin"
generated: "2026-12-13T12:46:47.104053"
---

# Does an Animated Favicon Animate? I Watched 7 Icons in Real Chrome and Firefox Tabs

## Overview

An SVG file can contain a CSS animation, and EmojiFavicons offers an animate parameter ( pulse , spin , blink and more, listed in the docs ). Open such a URL in a tab and it moves. But does it move when it is the favicon ? I had left this untested in an earlier launch-day article, so this time I measured it. The test Browsers: Google Chrome 157 (headful) and Playwright's Firefox 153 (headful), each on its own Xvfb display on a Linux box. Each page had one <link rel="icon"> . After loading, I waited 6 s, then grabbed the screen every 100 ms for 6 s (60 grabs) and counted how often the first tab (icon + title) changed. Every test ran with the tab in front, and again with a second tab opened on top so the test tab was in the background. The seven icons: Icon What it is static https://emojifavicons.com/rocket svg-pulse / svg-spin / svg-blink the same URL with ?animate=pulse , spin , blink (CSS keyframes inside the SVG) local-spin a CSS-spinning SVG served from my own test server gif a 2-frame animated GIF, 500 ms per frame js-swap a script that swaps the <link rel="icon"> href between two data: URL SVGs every 250 ms Results Changes of the tab in 60 grabs (6 s): Icon Chrome, front Chrome, background Firefox, front static 0 0 0 svg-pulse 0 0 0 svg-spin 0 0 0 svg-blink 0 0 0 local-spin 0 0 0 gif 0 0 0 js-swap 24 5 24 Both browsers drew the animated SVGs as a single still frame: the rocket stayed upright in every grab, never rotated, pulsed or faded. In my runs the GIF also stayed on its first frame in both browsers' tab strips. (Older Firefox versions were known for animating GIF favicons; I did not see it in this Playwright build, so treat that one as "not reproduced here" rather than a rule. I had no real Safari to test.) The script-driven icon was the only one that moved: 24 changes in 6 s, exactly one per 250 ms swap. With the tab in the background, Chrome delivered about one swap per second (5 changes in 6 s), which matches its throttling of timers in hidden tabs. What this means if you want a moving tab icon Don't rely on CSS inside an SVG favicon. It is fine as a still icon (you get the first frame), and the same URL animates when used as an <img> on your page. The tab strip just renders it once. If it must move, swap frames from JavaScript. Change the href of your icon link on a timer, or draw frames to a canvas and set canvas.toDataURL() as the href. Keep it short and purposeful: a few frames for a finished upload, not a permanent spinner. Expect about 1 frame per second in background tabs , which is exactly when a "you have a new message" icon matters. Design the states so that one frame per second still reads well: a badge or a colour change works better than a smooth rotation. Stop when the user comes back. Listen for visibilitychange and restore the normal icon. A minimal swapper: const link = document . querySelector ( 'link[rel="icon"]' ) ; const frames = [ 'https://emojifavicons.com/bell' , 'https://emojifavicons.com/bell?badge=1' ] ; let i = 0 , timer = null ; function startBlink ( ) { timer ??= setInterval ( ( ) => { link . href = frames [ ++ i % 2 ] ; } , 500 ) ; } function stopBlink ( ) { clearInterval ( timer ) ; timer = null ; link . href = frames [ 0 ] ; } document . addEventListener ( 'visibilitychange' , ( ) => { if ( ! document . hidden ) stopBlink ( ) ; } ) ; You can pick and preview icons in the EmojiFavicons generator before wiring them up. Limits One Linux box, one Chrome build and one Playwright Firefox build, Xvfb screen grabs (not a real desktop compositor), 6-second windows. No Safari, Edge or mobile. The code and raw outputs are in the article's working folder; numbers above are exactly what the script printed. Need help with a project? The team behind FindUtils takes on freelance work on Upwork , including a fast React front end for your web app, dashboard or admin panel .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/findutils/does-an-animated-favicon-animate-i-watched-7-icons-in-real-chrome-and-firefox-tabs-4ngh

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
