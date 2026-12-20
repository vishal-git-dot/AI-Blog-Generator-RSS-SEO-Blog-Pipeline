---
title: "I Built a Website That AI Agents Can Interact With Using WebMCP"
slug: "i-built-a-website-that-ai-agents-can-interact-with-using-webmcp"
author: "Mohamed Amjad"
source: "devto_webdev"
published: "Sun, 20 Dec 2026 04:25:02 +0000"
description: "What happens if you ask a browser assistant, “How much would a website with payments cost if I need it in under four weeks?” On Techvorn , our project planne..."
keywords: "visitor, project, browser, our, planner, can, webmcp, you"
generated: "2026-12-20T04:28:34.769713"
---

# I Built a Website That AI Agents Can Interact With Using WebMCP

## Overview

What happens if you ask a browser assistant, “How much would a website with payments cost if I need it in under four weeks?” On Techvorn , our project planner gives an illustrative range of $250–$813 . I wanted an assistant to get the same answer and give the visitor a way to check the math. That last part shaped the whole implementation. The most useful thing our tool returns is a URL. Start with the calculator Our React and TypeScript site already had a pricing function. A web project starts at $50–$250. Payments add $150–$400. That brings the range to $200–$650. The short timeline adds 25%, and we round to whole dollars. I kept the math in one place. Both the planner and the WebMCP tool call the same function. const result = estimate ( input . service , features , timeline ) ; That means changing a rate in the catalogue updates both experiences. The assistant just needs to translate the question into three choices. { "service" : "web" , "features" : [ "Payments" ] , "timeline" : "Under 4 weeks" } Give the visitor a way to check the answer WebMCP lets a website expose tools to a compatible browser agent. We expose eight, including service comparisons, FAQ lookup and three tools for planning a project. estimate_project calculates a range in USD. generate_estimate prepares a link to the planner where the visitor can review the choices and download a PDF. prepare_enquiry opens up the next step by returning a link to an editable enquiry. The visitor decides whether to send it. Open the example in the planner . Change the timeline to Flexible and watch the range drop back to $200–$650. You can try this in a regular browser. The estimate excludes hosting and ongoing costs. We confirm scope before quoting a project. A test that caught my attention A visitor might include their email address in a perfectly reasonable request for a quote. Should the calculator accept it? I decided the calculator has no use for an email address. We use strict Zod validation to reject unexpected fields. Here's a shortened version of the test. await expect ( run ( "prepare_enquiry" , { service : "web" , email : "test@example.com" , } ) ) . rejects . toThrow ( ) ; The review link carries only project choices. Personal details stay out of the URL, and preparing an enquiry returns sent: false . Browser support and testing WebMCP is experimental. Our site checks for a supported API before loading the integration. The calculator works independently, so visitors can still plan a project without an agent. I tested tool discovery in Brave with experimental features enabled and ran an estimate through the browser API. Separately, our Bun tests cover pricing, review links, rejected inputs and cleanup when the tools are unregistered. My biggest takeaway was how much the existing planner helped. Once a URL could reproduce an estimate, I had a simple way for a visitor to inspect an agent's choices, correct them and share the result with a teammate. If you were building a booking or quoting tool, where would you hand control back to the visitor?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mohamed_amjad_695ddff64fe/i-built-a-website-that-ai-agents-can-interact-with-using-webmcp-28j5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
