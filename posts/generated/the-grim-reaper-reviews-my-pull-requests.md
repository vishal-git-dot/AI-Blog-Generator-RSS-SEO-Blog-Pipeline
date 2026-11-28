---
title: "The Grim Reaper reviews my pull requests"
slug: "the-grim-reaper-reviews-my-pull-requests"
author: "thomas nguyen"
source: "devto_webdev"
published: "Sat, 28 Nov 2026 19:37:18 +0000"
description: "I wrote this as part of the Kiroween 2026 hackathon. In an early PartySim build, adding a second drinks table took the simulated wait from three minutes to e..."
keywords: "one, build, same, its, brief, reaper, table, three"
generated: "2026-11-28T19:46:57.793665"
---

# The Grim Reaper reviews my pull requests

## Overview

I wrote this as part of the Kiroween 2026 hackathon. In an early PartySim build, adding a second drinks table took the simulated wait from three minutes to eight. The build passed. Every year we throw a Halloween party for about 80 people. I built PartySim for it. Give it a floor plan and it builds a 3D haunted house full of simulated guests, so you can see where the party jams up. I have a day job, so I set up Kiro Crew on my laptop to work through a queue while I was away. The jobs built changes, reviewed them and opened pull requests. I decided what got merged. Other people call this a software factory. For this project, we call it a haunted house. the builds passed and the app was wrong Early on I gave three models the same small feature. All three passed the build and linter. In the app, one worked, one was too faint to see, and one did nothing. Even the one that worked left this in its log: Left undone: Visual verification at real size (server not started in this session) The next night, three more features passed build and lint and still had problems I could see or hear in the app. so the Grim Reaper looks at the app For a visual change, the brief names one thing I should be able to see. A script opens the same URL and repeats the same clicks on the branch and on the commit where it split from main. The Grim Reaper reads the brief and the diff, then compares the screenshots. He writes PASS or FAIL with the screenshot and the file and line he checked. His agent is configured to write its findings in one folder: { "capability" : "fs_write" , "match" : [ "docs/local/evidence/**" ] , "effect" : "allow" } Back to the drinks table. Guests walking to a table didn't count toward its line, so too many picked the table that looked free. Pull request #6 counted guests on the way over and turned the table so its line ran onto the lawn. At the same minute of the same party, adding the second table now took the wait from three minutes down to two. On another change, the brief asked for three lines of text to fit. They did. The extra line cut off the bottoms of the buttons below. The build and linter passed. The Reaper wrote FAIL. who works in the haunted house I handed Dracula a request or wrote the brief myself. Frankenstein, the Grim Reaper and the Ferryman ran on timers. They passed work through files and Git: a brief, a branch, screenshots and a review note. I handled the merge. Portrait Role Dracula, front desk. Turns my requests into specs and puts them on the roadmap. Frankenstein, builder. Takes a ready brief, builds it in its own Git worktree and takes before and after screenshots. Grim Reaper, reviewer. Checks the screenshots and diff against the brief and records a verdict. Ferryman, PR script. Opens a GitHub pull request once a branch has a PASS. elsewhere in the house Portrait Role Raven, scout. Reads the code and points me to the file and line that answer a question. Zombie, guest tester. Tries the invite on a phone like a first-time guest and records where it stumbles. Witch, design lead. Sets a screen's direction and applies the design that wins review. Mummy, designer. Builds a working design variant for the Witch. Ghost, design critic. Judges the variants from screenshots and picks one. Crypt Keeper, check script. Runs the build, linter and a performance probe on main. The prompts and permissions live in .kiro/agents/ . The roadmap is Markdown. For 102 of the 110 briefs in the build queue, we wrote out what to find and what to replace. That let me give Frankenstein the work on a small model at 0.06× Kiro credits. what broke when I left it running When a Task Runner step failed, it ran a hard reset. That's why each build gets its own worktree. My first unattended jobs weren't allowed to read files. Each job needed its own tool allowlist. Jobs pause after two failures in a row. If I closed the laptop lid, the whole night shift stopped. Between November 10 and 25, the Ferryman opened 103 pull requests. The PRs credit Frankenstein with 83 builds. Ninety-nine included screenshots, and 54 had a section for a screen that was supposed to stay the same. I couldn't review them as fast as they came in. One evening I merged ten in the same second. I still have to work out how to give each one a proper look. A screenshot also shows one moment. How do you test a queue that only starts backing up ten minutes into a simulation? Try it on partysim.app I used AI to help edit this post and illustrate the crew.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/turbothomasnguyen/the-grim-reaper-reviews-my-pull-requests-hg

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
