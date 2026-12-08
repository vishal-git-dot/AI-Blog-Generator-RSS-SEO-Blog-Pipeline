---
title: "Letting ChatGPT use a real iPhone, and why the fix for speed was fewer tool calls"
slug: "letting-chatgpt-use-a-real-iphone-and-why-the-fix-for-speed-was-fewer-tool-calls"
author: "sosoatm"
source: "devto_python"
published: "Tue, 08 Dec 2026 00:42:29 +0000"
description: "I wanted my assistant to actually use my phone: open WhatsApp, read a chat, check a setting, reply. Not a simulator. The phone in my pocket. So I built Tumal..."
keywords: "action, phone, tool, read, one, model, text, iphone"
generated: "2026-12-08T01:40:51.914865"
---

# Letting ChatGPT use a real iPhone, and why the fix for speed was fewer tool calls

## Overview

I wanted my assistant to actually use my phone: open WhatsApp, read a chat, check a setting, reply. Not a simulator. The phone in my pocket. So I built Tumaloop , a self-hosted Python MCP server that drives a physical iPhone through Appium's WebDriverAgent (WDA), reached privately over Tailscale. ChatGPT or Claude connect to it like any other MCP server. Getting it to work was the easy part. Getting it to feel fast took most of the time, and the biggest win had nothing to do with the phone. The relay is the bottleneck, not the phone Every tool call from ChatGPT costs roughly 3 to 5 seconds of overhead, however small the call is. A "simple" task like what iOS version am I on? looks like this when you expose one action per tool: open Settings tap General tap About read the screen Four calls, plus screenshots so the model can see where it is. That's 15 to 30 seconds of mostly waiting on the relay. The fix was to move the loop to the server. Tumaloop has one tool, run_steps , that takes a list of up to 30 actions and returns once: { "steps" : [ { "action" : "open_app" , "name" : "Settings" , "fresh" : true } , { "action" : "tap_text" , "text" : "General" } , { "action" : "tap_text" , "text" : "About" } , { "action" : "wait_for" , "text" : "iOS Version" } , { "action" : "read" } ] } One call. The model plans the path, the server walks it, and the reply ends with a timing line, so you can see how much of the wait was the phone and how much was the relay. Read, don't squint A screenshot makes the model guess. read returns all the on-screen text in order, including switch states ( Wi-Fi [switch: ON] ), and drops internal identifiers. The model answers from the phone's own text. For icons with no label, marks draws numbered boxes on the screenshot and the model taps a number instead of guessing coordinates. WebDriverAgent settings that mattered Three settings made the biggest difference on an iPhone 11: Idle wait off. WDA waits for the app to go quiet before acting. Video and animated apps never go quiet, so every action stalled. Skip the visible attribute when reading the page source. Computing visibility for every element was most of the cost: 15 seconds down to under 1. Cap tree breadth. A long WhatsApp chat list went from about 10 seconds to about 1. Taps moved to W3C pointer actions, which were about twice as fast as the legacy tap endpoint. Routines Once a path works, it can be saved as a routine with {{placeholders}} (a contact name, a message) and replayed in one step next time. Limits, honestly You sign and install the WDA runner yourself. It's a developer install, not an App Store app. I've tested on one iPhone 11 so far. The assistant sees the screen when it calls a tool. It doesn't watch between turns. Try it The repo has a setup prompt you can hand to a coding agent, plus a manual guide: https://github.com/opfrags/tumaloop It's open source under the Apache License 2.0. I'd especially like to hear from anyone on other iPhones or iOS versions.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/opfrags/letting-chatgpt-use-a-real-iphone-and-why-the-fix-for-speed-was-fewer-tool-calls-2828

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
