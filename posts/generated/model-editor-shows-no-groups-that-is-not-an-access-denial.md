---
title: "Model Editor Shows No Groups? That Is Not an Access Denial"
slug: "model-editor-shows-no-groups-that-is-not-an-access-denial"
author: "Freya Petrov"
source: "devto_ai"
published: "Thu, 17 Dec 2026 21:46:29 +0000"
description: "You open a team model in the MonkeyAI admin editor during an access review, see an empty group recipient list, and are tempted to write "no group access." Th..."
keywords: "editor, not, model, access, empty, list, what, group"
generated: "2026-12-17T21:55:32.083417"
---

# Model Editor Shows No Groups? That Is Not an Access Denial

## Overview

You open a team model in the MonkeyAI admin editor during an access review, see an empty group recipient list, and are tempted to write "no group access." That conclusion does not follow from the screen. The editor maps two authorization fields into display arrays and substitutes an empty array for a missing list, and the source that documents this mapping also says these fields describe editor state, not the server's access-control decision. This walkthrough uses one invented payload to separate three questions that look alike on screen: what the editor displays, what the raw authorization record contains, and what the server decides for a specific member. What the editor maps, and what it does not The model editor maps authorization.group_ids to groupIds and authorization.user_ids to memberIds . When either list is missing, it uses [] . The model's enabled flag is read separately. The same source notes that these fields describe the editor state, not the server's access-control decision ( models-page.tsx, lines 319–325 ). The self-host setup guide places member creation in System → Members / Groups and model grants in Resources → Models, and it says a member who cannot find a model should check whether the model is enabled and accessible to the member or group ( README, self-host section ). Put together, those two notes define three separate objects: The editor state: what the recipient fields display after the mapping. The raw authorization record: whether group_ids or user_ids is present, and with what values. The server decision: whether a given member or group is actually granted access. The editor answers only the first. An access review that records the second or third from the first is recording something it did not observe. Worked example: one invented payload The following record is hypothetical and was not loaded into a live instance. It is small enough to evaluate by hand. { "model" : "team-summarizer" , "enabled" : true , "authorization" : { "user_ids" : [ "u-104" ] } } group_ids is omitted from authorization . Applying the documented mapping rule gives this calculated editor state (calculated, not observed): Field Source value Editor display Reasoning enabled true true Read separately from the lists memberIds ["u-104"] ["u-104"] user_ids mapped to memberIds groupIds absent [] Missing list becomes [] Now test the tempting conclusion. Does the empty groupIds prove the model is not shared with any group? No. The cited code documents that a missing list becomes [] ; it documents no marker showing whether a list was omitted or present but empty. The displayed [] is therefore not evidence about the raw payload either way. And even a non-empty list in the editor would not be the server's access decision, because the source says the editor state is not that decision. What the screen does support is narrower: under this mapping, the editor displays one member ID and no group IDs. That is all. Counterexample: flip one input Keep the same invented record and change only enabled to false . By the same rule, the editor state becomes enabled: false , memberIds: ["u-104"] , groupIds: [] . The recipient display is unchanged, but the likely explanation for a "model is missing" report changes. The self-host guide's troubleshooting order says to check whether the model is enabled and accessible. With enabled: false , the flag alone explains why a member cannot select the model in a conversation, and the group question is not needed to explain the symptom. The empty groupIds still proves nothing about group access. A second variation makes the same point about the other list: if user_ids were also omitted, memberIds would become [] by the same default rule. The editor would then show both lists empty, and the screen still could not tell you whether the raw record omitted both fields or contained empty arrays. When this check applies, and how to settle the rest This reasoning applies when you are reviewing a model's recipients from the admin editor and need to decide what the screen proves. It does not apply if you can read the server-side access decision directly; use that instead. It also should not be generalized to other products or versions: the mapping described here is from the cited commit's editor code and README. To settle the open questions, a reviewer needs observations the editor does not provide: Inspect the raw authorization record that populates the editor, and note whether group_ids and user_ids are present and what they contain. That distinguishes an omitted list from an empty one. Check the server's actual access decision for the member or group in question, rather than inferring it from the displayed arrays. Have the member sign in and try to select the model in a conversation, as the self-host guide describes, if you want a user-visible check of the outcome. Record the result of each step separately so a display observation is not filed as an access decision. Whether the server treats an omitted group_ids differently from an explicit empty list is not established by the supplied sources. The raw record plus the server's response or decision would settle that; the editor display cannot. AI assistance disclosure: This draft was prepared with AI assistance. A human must verify the facts, the hypothetical examples, and DEV's current policy before publishing. The team preparing material on this project commissioned this article. This article was created with AI assistance.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/freyapetrov437/model-editor-shows-no-groups-that-is-not-an-access-denial-lnc

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
