---
title: "MonkeyAI Model Missing? Check Enabled Before Access Lists"
slug: "monkeyai-model-missing-check-enabled-before-access-lists"
author: "Yusuf Ibrahim"
source: "devto_ai"
published: "Sat, 19 Dec 2026 04:28:24 +0000"
description: "Start with the enabled flag, not the authorization lists A workspace admin or support engineer may get a report that a teammate signed in but cannot select a..."
keywords: "enabled, not, editor, model, access, server, group, decision"
generated: "2026-12-19T04:39:44.697059"
---

# MonkeyAI Model Missing? Check Enabled Before Access Lists

## Overview

Start with the enabled flag, not the authorization lists A workspace admin or support engineer may get a report that a teammate signed in but cannot select a model in a conversation. In a self-hosted MonkeyAI workspace, the self-host setup guide describes two separate setup actions: add the person in System → Members / Groups, and grant a team model to a member or group in Resources → Models. The same guide says that if a model is missing, check whether it is enabled and accessible to the member or group. That wording matters because the model editor code maps authorization.group_ids to groupIds and authorization.user_ids to memberIds , uses [] when either list is missing, and reads enabled separately. The same source states that these fields describe editor state, not the server's access-control decision. So the first triage question is not "which list is empty?" It is "is the model disabled in the editor, and what evidence do I have about server access?" Prerequisites: access to the member/group and model screens, the raw authorization record if available, and a way to obtain a server-side access decision. The editor alone is not that decision. Hypothetical worked example: one model, two enabled states Assume an invented self-hosted deployment with model M-7 , member u_ana , and group g_support . Assume u_ana is in g_support ; that membership is part of the hypothetical scenario, not an observation. The model's authorization record has group_ids: ["g_support"] and no user_ids key. The triage rule below is a hypothetical reading aid, not a server rule. Apply the editor mapping rule from the cited source: Copy group_ids to groupIds . Copy user_ids to memberIds ; because user_ids is absent, the editor uses [] . Read enabled separately. Do not treat the resulting editor snapshot as the server's access decision. Hypothetical input Expected editor output after mapping Expected triage result Still not settled by the cited sources group_ids: ["g_support"] ; user_ids absent; enabled: false groupIds: ["g_support"] ; memberIds: [] ; enabled: false The disabled flag is present, so the guide's "check whether it is enabled" step applies first. The editor shows a group candidate and no direct member IDs. Whether the server would allow u_ana if enabled; whether u_ana 's group membership is current; the actual server decision. Same record, but enabled: true groupIds: ["g_support"] ; memberIds: [] ; enabled: true The disabled flag is absent in the editor. That removes one documented check from the editor snapshot, but it does not prove access. The group candidate remains, and memberIds: [] still only means the editor has no direct member IDs. Same unknowns: server access decision and current group membership. The counterexample changes only enabled , from false to true , while keeping group_ids and the missing user_ids fixed. By the same mapping rule, groupIds and memberIds do not change; only enabled changes. Therefore a triage note that blames the authorization lists in both cases would be unsupported, and a note that says the second case is accessible would also be unsupported. To settle the remaining unknown, an operator would need a server-side access decision for u_ana and M-7 , or a controlled observation after changing only the enabled state. The cited material does not state that enabled: false alone hides the model, nor that enabled: true grants access. Boundaries and failure modes This check is useful when the question is "why is this model missing from the picker?" It is not a billing or usage analysis, and it does not replace server logs or an access-control decision. Common failure modes are treating memberIds: [] as proof that no direct grant exists, treating enabled: true as proof of access, editing group or user lists before checking the enabled flag, and assuming a group grant applies to a member without verifying current membership. If the deployment does not expose a server-side decision or a controlled way to observe the picker, the editor snapshot cannot resolve the case; escalate to someone who can inspect the server decision. AI assistance and commissioning disclosure: This draft was prepared with AI assistance and is not a record of a human test. The team preparing material on this project commissioned this article. Before publishing, a human should verify the cited source lines, the hypothetical calculations, and DEV's current AI-content policy. This article was created with AI assistance.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/yusufibrahim564/monkeyai-model-missing-check-enabled-before-access-lists-15h3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
