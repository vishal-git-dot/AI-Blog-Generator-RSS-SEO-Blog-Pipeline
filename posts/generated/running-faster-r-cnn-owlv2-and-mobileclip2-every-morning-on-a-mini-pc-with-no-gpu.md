---
title: "Running Faster R-CNN, OWLv2, and MobileCLIP2 Every Morning on a Mini PC with No GPU"
slug: "running-faster-r-cnn-owlv2-and-mobileclip2-every-morning-on-a-mini-pc-with-no-gpu"
author: "Tako"
source: "devto_python"
published: "Sat, 02 Jan 2027 05:32:07 +0000"
description: "The cover shows two photos of the same lid in Yokohama: A was taken at night with glare, and B in daylight, with the camera held at an angle instead of strai..."
keywords: "photos, lid, photo, model, one, which, our, labels"
generated: "2027-01-02T05:37:25.324638"
---

# Running Faster R-CNN, OWLv2, and MobileCLIP2 Every Morning on a Mini PC with No GPU

## Overview

The cover shows two photos of the same lid in Yokohama: A was taken at night with glare, and B in daylight, with the camera held at an angle instead of straight above. Which would you pick as the main photo? Our current model's answer is under "Pick the main photo" below. TL;DR My hobby site has about 20,000 photos of Poké Lids, including private ones. Every morning, 7 models check the new ones on a mini PC at home with no GPU. My family labels the training data by hand. Everything depends on that one PC. Where would you run it? Poké Lids are Pokémon-themed manhole covers found all over Japan. There are 496 of them, and the design changes from place to place. I run a photo site for them. On weekends and holidays, hundreds of photos can arrive in a day. This post is about how the whole thing fits together, not about any single model. How it fits together Blue runs automatically every morning. Green is done by people. Blue: the PC copies the photos and database from the site, runs the models on new photos, and writes the results back. Green: we look at the results and fix the wrong ones. Those fixes become labels for the next round of training. Before I switch to a new model, I compare it with the old one and decide myself. My family labels the data Models need to see the right answers. Where is the lid? Is there snow? We go through the photos and add boxes and tags one by one. The labeling screens (in Japanese). Left: pick the better main photo. Right: draw a box (yellow) around the lid. A favorite job at our house is the pairwise one: look at two photos of the same lid and pick the one that should represent it. The model that chooses each lid's main photo learns from those picks. It's fun work. You keep seeing lids from towns you've never been to, and photos from trips that look like a good time. Seven models, four jobs Job Model Output Learned from Find the lid Faster R-CNN Box around the lid Our labels Say what's in the photo Logistic regression 1 Photo type, plush toys Our labels Logistic regression 2 People, snow, autumn leaves, feet Our labels OWLv2 Where the plush toy is Used as is Pick the main photo Ranking model Score for each photo Our pairwise picks Logistic regression 3 Shadow, glare Our labels Tell which lid it is MobileCLIP2-S0 The specific lid Uploaded photos I use small models for separate jobs instead of one big model. When I get more labels for one job, I can retrain just that part. The one that works best is "which lid is it": 98.5% correct on test photos. Find the lid Kanazawa, Ishikawa. Left: the model's box. Right: the box after a person fixed it. Say what's in the photo Sapporo, Hokkaido, March 2026, with the tags it got. I don't trust the model with snow yet. If a person has checked a photo, the site uses that answer. Pick the main photo Tadotsu, Kagawa, November 2026. The higher score is shown first. Back to the cover photos: our current model gave A 21.4 and B 20.7. It takes off more points for the camera angle than for the glare. Which one did you pick? The current model's scores for the two Yokohama photos. Tell which lid it is The three closest matches for the photo on top. Tadotsu, the first one, is correct. It turns the photo into a vector, compares that with the average vector for each lid, and returns the closest one. I fine-tuned the public MobileCLIP2-S0 model on the uploaded photos. Even without location data, the artwork is enough to tell where the lid is. Thanks to everyone who uploads None of this would work without the people who share their photos. I could never have taken this many alone. The same lid looks different depending on the person and the season. Some photos have snow, and some have a plush toy along for the trip. Uploaders also choose which lid it is, and that helps the models too. Seeing new photos every morning makes me happy. I want to move just the inference All of this runs on one PC at home. If it stops, the site stays up, but no new tags or main photos that day. That happened on the morning of January 2, when the backup that runs before scoring failed. I only want to move inference. Training and labeling can stay at home. Inference usually takes about 10 minutes a day, so renting a server around the clock feels like a waste. Today Photos per day Up to 720 on a busy day Time About 7 minutes for 128 photos (not counting "which lid is it") Slowest part OWLv2, which spends 5 of those 7 minutes looking for plush toys Memory About 1.4 GB at peak Model size OWLv2 about 600 MB, lid detector 73 MB, MobileCLIP2-S0 23 MB GPU None (Ryzen 9 8945HS) A scheduled job on something like GitHub Actions? A container that only runs when called? Where would you put this, and what would you expect to pay per month? Your likes won't cover the server bill, but they do keep me going. This is an English version of my post in Japanese .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nishiokya/running-faster-r-cnn-owlv2-and-mobileclip2-every-morning-on-a-mini-pc-with-no-gpu-5bm7

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
