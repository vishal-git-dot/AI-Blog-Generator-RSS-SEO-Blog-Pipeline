---
title: "Why twisted joints pinch in skinning, and how blending motors fixes it"
slug: "why-twisted-joints-pinch-in-skinning-and-how-blending-motors-fixes-it"
author: "Felipe Beltrán"
source: "devto_webdev"
published: "Mon, 14 Dec 2026 07:30:54 +0000"
description: "If you've ever rigged a character and twisted a wrist or a forearm, you've probably seen it: the mesh around the joint collapses into a thin neck, like a can..."
keywords: "blend, motor, you, bone, two, motors, joint, matrices"
generated: "2026-12-14T07:32:45.953577"
---

# Why twisted joints pinch in skinning, and how blending motors fixes it

## Overview

If you've ever rigged a character and twisted a wrist or a forearm, you've probably seen it: the mesh around the joint collapses into a thin neck, like a candy wrapper. It isn't a bug in your rig. It's what happens when you average matrices. Same bones, same weights. The only difference is what gets blended. Where the pinch comes from Standard skinning (linear blend skinning) moves each vertex by a weighted average of its bones' matrices. A vertex right at the joint might be 50 % bone A and 50 % bone B. Say bone A doesn't move and bone B twists by an angle θ around the arm. The vertex sits at distance r from the arm's axis. Bone A leaves it where it is; bone B carries it around the axis by θ. The blend takes the midpoint of those two positions. Two points on a circle, and the midpoint of the segment between them. That midpoint is inside the circle, at distance r · cos(θ/2) from the axis. At 90° of twist the joint keeps 71 % of its thickness. At 165° it keeps 13 %. At 180° both positions are opposite each other, and the midpoint lands on the axis: the arm collapses to a line. The average of two rotation matrices is not a rotation. It's a rotation plus a shrink, and the shrink is the pinch you see. Blend motions, not matrices The fix is to blend something whose average is still a rigid motion. That's the idea behind dual quaternion skinning (Kavan et al., 2007): represent each bone's transform as 8 numbers, blend those, normalize, and the result is always a proper rotation plus translation. Nothing shrinks. In projective geometric algebra (PGA) the same 8 numbers are called a motor . A motor encodes a screw motion: turn around a line, slide along it. Chasles' theorem says every rigid motion is one of those. Blend two motors and normalize, and you get a motor halfway along the screw. For the twisted joint, that means the vertex turns by θ/2 and stays at distance r. The thickness stays at 100 % for any angle. In code I've been building a small TypeScript library for this, chasles , in the style of glMatrix: plain Float32Array s and an out argument first, so nothing gets allocated in the hot path. import { motor } from 'chasles' ; const rest = motor . create ( ) ; // bone A, doesn't move const twisted = motor . fromAxisAngle ( motor . create ( ) , [ 1 , 0 , 0 ] , ( 165 * Math . PI ) / 180 ) ; // bone B // 50/50 blend at the joint const blend = motor . nlerp ( motor . create ( ) , rest , twisted , 0.5 ) ; const p = motor . sandwichVec3 ( new Float32Array ( 3 ) , blend , [ 0 , 1 , 0 ] ) ; // p ≈ [0, 0.1305, 0.9914], length 1: the point turned 82.5° and kept its distance The matrix blend of the same two bones puts that point at distance 0.1305 from the axis. That's the 13 % in the picture. The demo does the blend on the CPU. To apply motors on the GPU there are GLSL and WGSL functions, and a three.js adapter for objects and instanced meshes. The fine print Motors aren't magic, so here are the honest trade-offs: Bending, not only twisting. On strong bends (an elbow at 120°), blending rigid motions can make the outside of the joint bulge a little, where matrices would cave in. Many engines prefer that look, but it's still an artifact. Speed. Composing two motors costs about the same as multiplying two 4×4 matrices: 35.9 ns vs 35.2 ns in my benchmarks. Transforming a single point is slower: 25.0 ns vs 16.4 ns. You win on memory (8 floats instead of 16) and on stability, not on raw point throughput. Scale. Motors only describe rigid motions. If a bone needs to scale, you need something extra. A side effect I like: when you chain millions of small rotations in Float32 , a matrix slowly picks up shear and scale. A motor can only drift into a slightly wrong angle or position, and one normalize fixes it. Try it Live demo, with the skinning comparison and four more scenes: https://felipebeltraning.github.io/chasles/demo/ Source and docs: https://github.com/FelipeBeltranING/chasles npm i chasles If you've fought candy-wrapper joints in your own projects, I'd love to hear how you handled them.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/felipebeltraning/why-twisted-joints-pinch-in-skinning-and-how-blending-motors-fixes-it-1opp

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
