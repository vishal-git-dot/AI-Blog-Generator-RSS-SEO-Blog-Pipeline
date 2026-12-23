---
title: "Our Gear Checker Said 2.62 mm. The Tooth Was 1.90."
slug: "our-gear-checker-said-262-mm-the-tooth-was-190"
author: "TechDraw AI"
source: "devto_python"
published: "Wed, 23 Dec 2026 13:16:58 +0000"
description: "In a TechDraw AI test on 23 December 2026, free grok.com attached a module 1, 20 tooth spur gear as an STL; our first scorer said each tooth was 2.62 mm thic..."
keywords: "tooth, pitch, gear, grok, our, test, teeth, module"
generated: "2026-12-23T13:27:29.239279"
---

# Our Gear Checker Said 2.62 mm. The Tooth Was 1.90.

## Overview

In a TechDraw AI test on 23 December 2026, free grok.com attached a module 1, 20 tooth spur gear as an STL; our first scorer said each tooth was 2.62 mm thick at the pitch circle, but walking the pitch circle with a point-in-polygon test gave 1.90 mm, against the 1.57 mm a module 1 tooth should have. The gear still failed. Our number was wrong, and the way it was wrong is worth knowing if you score meshes in code. TechDraw AI is an AI CAD and technical drawing app at techdrawai.com that turns a photo of a part into a dimensioned drawing and a written description into a 3D STEP model; it is our product, and this test is from our blog. What were we measuring? The prompt asked for a spur gear: module 1, 20 teeth, 6 mm thick, 5 mm bore. For module m and z teeth the pitch diameter is m times z, here 20 mm, and at that circle a tooth and the gap next to it are each half the circular pitch: import math m , z = 1.0 , 20 pitch_radius = m * z / 2 # 10.0 mm tooth = math . pi * m / 2 # 1.5708 mm, the same for the gap Count, tip diameter (22 mm) and bore (5 mm) all checked out on Grok's file. Only the tooth was off. How did the first scorer get 2.62 mm? It sliced the mesh at mid-thickness, then for each of 1,440 angle bins kept the largest radius it found on the outline. The tooth fill was the share of bins whose radius reached 10 mm, times the circular pitch. That works for a normal involute tooth, which only gets narrower as you go out. Grok's teeth flare: the outline swings back over a gap before it reaches the tip. Seen from the centre, those angles hit material further out, so the bin counts as tooth even where the pitch circle itself is in a gap. Every flare adds width that is not there. What does the corrected check look like? Walk round the pitch circle itself and ask, point by point, whether you are inside the cross-section: import numpy as np , trimesh from shapely . geometry import Point def tooth_at_pitch ( path , module = 1.0 , teeth = 20 ) : mesh = trimesh . load ( path , force = "mesh" ) mesh . apply_translation ( - mesh . bounds . mean ( axis = 0 ) ) # centre the gear r = module * teeth / 2 # pitch radius section = mesh . section ( plane_origin = [ 0 , 0 , 0 ] , plane_normal = [ 0 , 0 , 1 ] ) shape = section . to_2D ( ) [ 0 ] . polygons_full [ 0 ] # outline with the bore as a hole a = np . linspace ( 0 , 2 * np . pi , 36000 , endpoint = False ) inside = np . array ( [ shape . contains ( Point ( r * np . cos ( t ) , r * np . sin ( t ) ) ) for t in a ] ) step = 2 * np . pi * r / len ( a ) # arc length per sample edges = np . flatnonzero ( np . diff ( np . r_ [ inside [ - 1 ] , inside ] ) ) runs = np . diff ( np . r_ [ edges , edges [ 0 ] + len ( a ) ] ) widths = runs [ inside [ edges ] ] * step # runs that start inside = teeth return len ( widths ) , widths . mean ( ) Output on the two files from the test: x-ai_grok-4.7-gear-scad-r1.stl: 20 teeth, tooth 1.57 mm at pitch (ideal 1.57) web-grok-gear.stl: 20 teeth, tooth 1.90 mm at pitch (ideal 1.57) The first is the gear Grok 4.7 wrote as OpenSCAD through the API, which passed. The second is the file grok.com attached. Does 1.90 mm still fail? Yes. The circular pitch is 3.14 mm, so the gap left is 1.24 mm. A real module 1 gear brings a 1.57 mm tooth into that gap. 1.90 plus 1.57 is 3.47 mm, more than the pitch, so the pair would jam. Our tolerance was 0.15 mm either side of 1.57. Did the bug change any other result? We re-ran the walk on every gear file with a toothed outline from this test and from our earlier Claude test. The 20 others read within 0.02 mm of the old method, so no other pass or fail changed. The flared grok.com gear was the only one the old method misread. We corrected the published post the same day. What does this mean for checking AI-made parts? Measure the feature the drawing defines. Tooth thickness is defined on the pitch circle, so sample the pitch circle. A profile that keeps the maximum radius per angle hides undercuts and flares. Test the checker on a part you know is right and on a weird one. Ours only failed on the weird one. The download on the original post holds every API reply, the grok.com STLs and tooth_at_pitch.py: Can Grok Make 3D Models? We Measured Every File (2026) This article was created with the help of AI. The numbers come from our own test files, and the code above was run before publishing.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/techdraw/our-gear-checker-said-262-mm-the-tooth-was-190-34m4

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
