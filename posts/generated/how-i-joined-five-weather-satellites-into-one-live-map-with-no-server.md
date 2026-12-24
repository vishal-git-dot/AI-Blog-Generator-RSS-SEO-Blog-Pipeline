---
title: "How I joined five weather satellites into one live map, with no server"
slug: "how-i-joined-five-weather-satellites-into-one-live-map-with-no-server"
author: "arkan aljaff"
source: "devto_webdev"
published: "Thu, 24 Dec 2026 22:23:06 +0000"
description: "I built Zamin Earth , a live weather map of the whole world that runs in the browser. It is free and open source, with no account, no ads and no server of it..."
keywords: "one, map, your, live, satellite, colour, weather, can"
generated: "2026-12-24T22:38:31.209184"
---

# How I joined five weather satellites into one live map, with no server

## Overview

I built Zamin Earth , a live weather map of the whole world that runs in the browser. It is free and open source, with no account, no ads and no server of its own. Zamin means "earth" or "land" in Persian. Map: https://arkan-leki.github.io/ZaminEarth/ Code (MIT): https://github.com/arkan-leki/ZaminEarth The ISS off the coast of Argentina. Top right is the live camera on the station, looking down at the clouds. The first version was too heavy It started as a 3D view of one small area, with volumetric clouds in three.js. It looked nice and filled my graphics card. My own PC froze, so a phone had no chance. So I started again with a normal 2D map (MapLibre) that can also bend into a globe. The rule became: if a normal PC can't run it, it doesn't go in. No satellite sees the whole Earth Weather satellites that send a picture every few minutes stay above one point on the equator. Each one sees only its own side of the planet, and the picture gets slanted and blurry near the edge. The live map joins five of them: Satellite Sees Picture Meteosat, 0° Europe, Africa Colour photo Meteosat, 45.5° E Indian Ocean, western Asia Infrared Himawari, 140.7° E East Asia, Australia Infrared GOES-West, 137° W Pacific, western Americas Colour photo GOES-East, 75.2° W The Americas Colour photo The pictures come from EUMETSAT and from NASA GIBS, both open to everyone. Hiding the seams For every pixel, I work out how far it is from the point right below each satellite. The satellite looking most directly down wins. If two are almost equal, they are mixed over about five degrees, so you see no hard line. The idea, simplified: const best = Math . min ( . . . angles ) ; for ( const [ n , angle ] of angles . entries ( ) ) { // 1 for the best satellite, fading to 0 when it is 5 degrees worse const weight = 1 - smooth ( angle - best , 0 , 5 ) ; colour += picture [ n ] * weight ; total += weight ; } colour /= total ; This happens in a Web Worker, one map tile at a time, so the page stays smooth. Two satellites had no colour photo For Asia and the Indian Ocean I only found free infrared pictures. Infrared shows temperature: high clouds are cold, so they look bright. But snow and a cold desert at night are cold too, and they look like clouds. For the Indian Ocean, a second product helps: the measured height of the cloud tops. If a place is cold but no cloud was measured there, it is probably just cold ground. What is left gets painted white over a normal map. It is not a real photo, and the app says so. No server The site is plain files on GitHub Pages. Your browser asks the public services directly and does the rest: it loads only the area on your screen, and more detail when you zoom in for forecasts it downloads the numbers, not pictures, and paints the colours itself your saved places stay in your browser The bad side: if one of those services is down, that part of the map stops updating. What else is in it Radar, plus rain, wind, temperature, humidity and pressure forecasts for ten days Tropical storms with their path and forecast How far you can see at airports, and forecast fog, for drivers and boats Satellite orbits and the ISS with its live video 16 languages, including Kurdish, Persian and Arabic What it can't do The fog forecast is weak. In a test on one evening it missed more than half of the airports that had fog. Pictures of the Americas can be one to two hours old. Most translations have not been checked by native speakers yet. Do not use it for safety decisions. Follow your national weather service. How AI helped I built this with a lot of help from Claude, an AI coding tool, and it helped me write this article too. I decided what to build, tried it on my own PC, and threw out what looked wrong or was too heavy. I would like your help Is your language wrong somewhere? Each one is a single file in src/lang . Does the weather look wrong where you live? Tell me the place and the time. Does it run well on your phone or an old laptop? Issues and pull requests are welcome.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/arkanleki/how-i-joined-five-weather-satellites-into-one-live-map-with-no-server-33oa

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
