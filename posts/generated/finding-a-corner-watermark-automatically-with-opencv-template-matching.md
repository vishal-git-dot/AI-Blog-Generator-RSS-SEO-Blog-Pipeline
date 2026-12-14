---
title: "Finding a Corner Watermark Automatically with OpenCV Template Matching"
slug: "finding-a-corner-watermark-automatically-with-opencv-template-matching"
author: "M Paracha"
source: "devto_python"
published: "Mon, 14 Dec 2026 07:28:46 +0000"
description: "When you process a folder of images that may or may not carry a small logo in a corner, the first job is detection: which files have the mark, and exactly wh..."
keywords: "best, img, shape, template, you, image, pad, corner"
generated: "2026-12-14T07:32:45.952488"
---

# Finding a Corner Watermark Automatically with OpenCV Template Matching

## Overview

When you process a folder of images that may or may not carry a small logo in a corner, the first job is detection: which files have the mark, and exactly where is it? OpenCV's template matching solves this in a few lines, and it is a good example of a classic computer-vision tool that still beats a neural network for narrow tasks. The idea Template matching slides a small reference image (the template) across a larger image and scores how similar each position is. The best score tells you where the template most likely sits. Setup pip install opencv-python numpy You need a clean crop of the mark itself, saved as template.png , ideally on a neutral background. Search only the corners Scanning the whole image is slow and produces false matches. Marks usually sit in a corner, so search the four corner regions only: import cv2 def corners ( img , frac = 0.2 ) : h , w = img . shape [ : 2 ] ch , cw = int ( h * frac ) , int ( w * frac ) return { "tl" : ( img [ : ch , : cw ] , ( 0 , 0 ) ) , "tr" : ( img [ : ch , w - cw : ] , ( w - cw , 0 ) ) , "bl" : ( img [ h - ch : , : cw ] , ( 0 , h - ch ) ) , "br" : ( img [ h - ch : , w - cw : ] , ( w - cw , h - ch ) ) , } Match at several scales The mark may be scaled differently depending on the image resolution, so try a few sizes: def find_mark ( path , template_path , threshold = 0.8 ) : img = cv2 . imread ( path , cv2 . IMREAD_GRAYSCALE ) tpl = cv2 . imread ( template_path , cv2 . IMREAD_GRAYSCALE ) best = None for name , ( region , ( ox , oy ) ) in corners ( img ) . items ( ) : for scale in ( 0.5 , 0.75 , 1.0 , 1.25 , 1.5 ) : t = cv2 . resize ( tpl , None , fx = scale , fy = scale ) if t . shape [ 0 ] > region . shape [ 0 ] or t . shape [ 1 ] > region . shape [ 1 ] : continue res = cv2 . matchTemplate ( region , t , cv2 . TM_CCOEFF_NORMED ) _ , score , _ , loc = cv2 . minMaxLoc ( res ) if best is None or score > best [ 0 ] : best = ( score , name , ( ox + loc [ 0 ] , oy + loc [ 1 ] ) , t . shape [ ::- 1 ] ) return best if best and best [ 0 ] >= threshold else None TM_CCOEFF_NORMED returns scores between -1 and 1 and copes reasonably well with brightness differences. Build a mask Once you have the position and size, a mask for an inpainting step is one rectangle, padded a little: import numpy as np def mask_for ( shape , pos , size , pad = 6 ) : m = np . zeros ( shape [ : 2 ] , np . uint8 ) x , y = pos ; w , h = size m [ max ( 0 , y - pad ) : y + h + pad , max ( 0 , x - pad ) : x + w + pad ] = 255 return m Limits Template matching fails on marks that are semi-transparent over busy backgrounds, rotated, or partly cropped. For those, a learned detector or a manual mask works better. For the removal step itself, this walkthrough of how inpainting-based cleanup works explains why filling from context beats blurring. Use it responsibly Detection is useful for auditing your own image library, for example to find which assets still carry generator marks before publication. Only remove marks from images you have the right to edit, and keep AI disclosure where it matters.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/m_paracha_a63465ffdebe577/finding-a-corner-watermark-automatically-with-opencv-template-matching-20dl

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
