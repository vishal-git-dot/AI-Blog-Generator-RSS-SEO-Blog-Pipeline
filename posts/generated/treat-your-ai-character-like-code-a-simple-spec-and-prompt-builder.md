---
title: "Treat Your AI Character Like Code: A Simple Spec and Prompt Builder"
slug: "treat-your-ai-character-like-code-a-simple-spec-and-prompt-builder"
author: "Ai"
source: "devto_python"
published: "Mon, 21 Dec 2026 14:24:21 +0000"
description: "Anyone who has generated a story with an AI image tool knows the problem. Scene one looks great. Scene two has a different face, new hair, and a jacket that ..."
keywords: "scene, spec, character, you, step, change, one, light"
generated: "2026-12-21T14:43:59.805946"
---

# Treat Your AI Character Like Code: A Simple Spec and Prompt Builder

## Overview

Anyone who has generated a story with an AI image tool knows the problem. Scene one looks great. Scene two has a different face, new hair, and a jacket that changed color. I stopped fighting this with longer prompts. I started treating the character like a small software project: one source of truth, a function that builds prompts, and a review step before anything ships. This post shows that setup in about 40 lines of Python. The core idea Most drift comes from small differences in the text you send. If you retype a character description each time, you change it a little each time. So, never retype it. Store it once and generate every prompt from it. Step 1: Write a character spec Keep stable traits in a file. Keep scene details out of it. { "name" : "maya" , "version" : 1 , "traits" : { "age" : "late 20s" , "hair" : "shoulder-length wavy auburn hair" , "eyes" : "green eyes" , "skin" : "light freckles" , "outfit" : "olive-green bomber jacket, white t-shirt" , "accessory" : "small silver hoop earrings" } , "style" : "soft digital illustration, warm colors" } The version field matters. If you change the character later, bump it and regenerate affected scenes. You always know which scenes used which spec. Step 2: Build prompts with a function import json from dataclasses import dataclass @dataclass class Scene : place : str pose : str light : str shot : str = "medium shot" def load_spec ( path : str ) -> dict : with open ( path , encoding = "utf-8" ) as f : return json . load ( f ) def build_prompt ( spec : dict , scene : Scene ) -> str : t = spec [ "traits" ] character = ", " . join ( [ t [ "age" ] , t [ "hair" ] , t [ "eyes" ] , t [ "skin" ] , t [ "outfit" ] , t [ "accessory" ] ] ) scene_part = f "{scene.pose}, {scene.place}, {scene.light}, {scene.shot}" return f "{character}. {scene_part}. {spec['style']}." spec = load_spec ( "maya.json" ) print ( build_prompt ( spec , Scene ( "cafe window" , "sitting" , "morning light" ) ) ) The character text and style text come out identical every time. Only the scene changes. That is the whole trick. Step 3: Change one thing at a time When a result drifts, you want to know why. Treat each run like a test: Keep the spec the same. Change one scene field, such as the light. Compare the output with your approved master image. If two fields change at once, you cannot tell which one caused the drift. Step 4: Log what you ran A tiny log saves hours later. import csv , datetime def log_run ( path , spec , scene , tool , seed , approved ) : with open ( path , "a" , newline = "" , encoding = "utf-8" ) as f : csv . writer ( f ) . writerow ( [ datetime . datetime . now ( ) . isoformat ( timespec = "seconds" ) , spec [ "name" ] , spec [ "version" ] , tool , seed , scene . place , scene . pose , scene . light , approved ] ) Seeds are worth recording when your tool supports them. A seed repeats the starting randomness of a run, but it will not hold a face steady if the prompt changes a lot. Support and naming for seeds, reference images, and saved characters vary by platform, so check your tool's docs. Step 5: Add a review gate Automating the comparison is hard, so I keep a human check. Before a scene is "approved," I put it beside the master and check: Face shape and eyes Hair color and length Outfit and accessory Body proportions If a scene fails, fix the scene prompt first. Only edit the spec if the problem started there, and then bump the version. Video works the same way For video, I approve still images first, then animate each approved still as its own short clip. Shorter clips give the model less room to change the character. I check the first, middle, and last frames of every clip. Takeaways Store the character once. Generate prompts from it. Change one variable per run. Log specs, seeds, and approvals. Review every scene against a master before moving on. If you want the non-code version, with reference sheets and a drift checklist, I wrote a step-by-step character consistency workflow for images and video. What does your setup look like? Do you keep a spec file, or do you retype prompts?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/blogai/treat-your-ai-character-like-code-a-simple-spec-and-prompt-builder-2da6

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
