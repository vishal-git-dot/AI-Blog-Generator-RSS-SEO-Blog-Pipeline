---
title: "Checking an AI-drawn circuit against its own netlist"
slug: "checking-an-ai-drawn-circuit-against-its-own-netlist"
author: "Appurv Saini"
source: "devto_python"
published: "Thu, 10 Dec 2026 13:46:20 +0000"
description: "Ask a language model to draw a low-side MOSFET switch and you will usually get something that looks like one. The resistor is there, the transistor is there,..."
keywords: "netlist, model, one, drawing, can, two, same, its"
generated: "2026-12-10T13:57:11.578550"
---

# Checking an AI-drawn circuit against its own netlist

## Overview

Ask a language model to draw a low-side MOSFET switch and you will usually get something that looks like one. The resistor is there, the transistor is there, the LED is there. Whether the gate resistor actually lands on the gate, or the source actually goes to ground, is a different question, and it is the only one that matters to someone building the circuit. In PenChat, a chat that draws technical figures as you explain an idea, circuits are drawn from code: the model writes a short schemdraw program and we run it. That already rules out a class of image-model mistakes (no resistor with three legs). It does not rule out wiring mistakes. A program can connect the wrong two points just as easily as a picture can. So we added one more thing for the model to write, and one more thing for code to check. Two descriptions of the same circuit For a schematic, the model now answers with two blocks: The drawing program , as before. A netlist : every part, its kind, its value, and which net each pin is on. { "parts" : [ { "id" : "R1" , "kind" : "R" , "value" : "10 kΩ" , "pins" : { "1" : "VIN" , "2" : "GATE" } } , { "id" : "Q1" , "kind" : "nmos" , "pins" : { "g" : "GATE" , "d" : "LED_K" , "s" : "GND" } } ] } The netlist is the easy one to get right. It is a list, it reads like the request ("a 10 kΩ resistor from the input to the gate"), and there is no geometry in it. The drawing is the hard one. So the netlist becomes the specification, and the drawing has to match it. Reading the wiring back out of the picture To compare them, we need the drawing's netlist, and nobody wrote that down. So we compute it from what the program actually drew: Collect every pin position, wire end and junction dot. Join points that touch, with union-find. Two wires that cross without a dot do not join, the same rule a reader applies. Treat rails and terminals with the same name ("GND", "VCC") as one net. Name each part by its label. Every label starts with its netlist id ("R1 = 10 kΩ"), which is what makes the pairing possible. Then we compare part by part: same kind, same printed value, and the same grouping of pins into nets. Two-terminal parts are tried both ways round, because a resistor has no front. Every difference goes back to the model in plain words, something like "R1 pin 2 should be on GATE, but the drawing puts it on VIN", with one instruction: the netlist states what was asked for, so fix the drawing unless the netlist misread the request. In our tests the model repaired the drawing, never the netlist, which is the behaviour we wanted. What it caught We ran a live check on prompts the model had never seen. Of 14 drawings the matcher could read, all 14 ended up faithful, and the matcher had caught real wiring errors in 4 of them along the way: a low-side switch, a Schmitt trigger, a vaguely worded LED request and an instrumentation amplifier. One request, an H-bridge, was refused after four rounds because every attempt really did short two nets. Refusing was the right answer. What it can't check, and why we say so Not every drawing can be read back reliably. Signal-chain block diagrams, Karnaugh maps, logic gates, relays, multi-winding transformers and circuits with more than 12 two-terminal parts are skipped. A skipped figure is still checked for layout problems (unconnected terminals, diagonal or stacked wires, labels crashing into each other), but not for wiring. That gap is real. In the same test run, a transformer power supply was one of the skipped cases, and its redraw was the one wrong picture of the run: the secondary winding was never connected to the bridge rectifier. It is exactly the case the matcher does not cover, which is why we store the netlist only when a figure actually passed the match. A stored netlist means "this wiring was checked". No netlist means "this was checked for layout only". Running model-written code safely The program is model-written Python, so it never runs as-is. It has to pass an allow-list of imports and calls, then runs in a separate worker with a stand-in drawing module, no file writes, no secrets and a 10-second CPU limit. The SVG it produces passes an element allow-list before a browser ever renders it. What we'd tell anyone doing this Make the model write the spec next to the artifact. A netlist is cheap to write and easy to get right, and it turns "does this look right?" into a comparison code can do. Derive, don't trust. The drawing's wiring comes from geometry, not from anything the model claims about it. Be loud about coverage. A check that silently skips half the cases is worse than none. Store which figures were checked, and say so. You can try it free at chat.penmybook.ai . Here is a shared circuit chat you can open without signing in. If you find a circuit it wires wrong, I'd really like to see it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/appurvsaini/checking-an-ai-drawn-circuit-against-its-own-netlist-3cj

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
