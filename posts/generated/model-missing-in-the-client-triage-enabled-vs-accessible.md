---
title: "Model Missing in the Client: Triage Enabled vs. Accessible"
slug: "model-missing-in-the-client-triage-enabled-vs-accessible"
author: "Camila Garcia"
source: "devto_ai"
published: "Fri, 01 Jan 2027 05:55:57 +0000"
description: "A member signs in to the client, opens a conversation, and one of your team models is simply not in the list. The self-host setup steps in the MonkeyAI READM..."
keywords: "model, not, group, enabled, two, member, list, yes"
generated: "2027-01-01T06:07:51.975116"
---

# Model Missing in the Client: Triage Enabled vs. Accessible

## Overview

A member signs in to the client, opens a conversation, and one of your team models is simply not in the list. The self-host setup steps in the MonkeyAI README treat that as two separate questions: a member is added under System → Members / Groups, a team model is granted under Resources → Models, and if a model is missing the advice is to check whether it is enabled and accessible to that member or group ( README, self-host section ). The takeaway worth keeping: "enabled" and "accessible" are two independent gates, accessibility has two routes (a member ID list and a group ID list), and passing both still only tells you what the admin editor shows — not what the server decided. Two gates, two membership routes The model editor is explicit about how it reads the fields. It maps authorization.group_ids to groupIds and authorization.user_ids to memberIds , substitutes an empty array when either list is missing, and reads enabled separately. The same source adds that these fields describe the editor state, not the server's access-control decision ( models-page.tsx ). Two consequences matter for triage before anyone touches a save button: an omitted list behaves like [] , not like "everyone", and a group entry only reaches a person through that group's current membership. Worked triage on hypothetical records Everything below is invented for illustration. No row was read from a live system, and no check was run. Assume one member, m-101 , one group g-20 whose current members are {m-101, m-103} , and these four model records as the editor would display them: Model (invented) enabled authorization.user_ids authorization.group_ids notes-summarizer true ["m-101"] field omitted sql-helper true [] ["g-20"] image-tagger false ["m-101"] ["g-20"] labeler true field omitted field omitted Apply this decision rule by hand: Confirm which model the ticket actually names — a "missing model" report without a model name cannot be triaged. (The ticket above names none; that is the first thing to ask.) Resolve each list: missing field → [] ; keep the remaining IDs as written. Expand groupIds : replace each group ID with its current member set. Predicted visible = enabled is true AND m-101 is in the resolved user_ids OR in the expanded group set. Model enabled true? Direct ID match? Via a listed group? Predicted visible Why notes-summarizer yes yes no yes Omitted group list is [] ; the direct ID carries it sql-helper yes no yes yes Group route only; empty user_ids is not a blocker image-tagger no yes yes no Both lists name the member, but enabled is read separately labeler yes no no no Both lists default to [] , so there is no route at all So for the invented m-101 , two models pass the editor-state test and two fail it, for three different reasons. Change one input, keep the rest fixed Counterexample A: sql-helper keeps enabled: true and user_ids: [] , but group_ids is set to [] . Group g-20 still contains m-101 . Under the same rule there is now no direct match and no listed group, so the prediction flips to not visible. The group entry was doing the entire job, and an empty list did not mean "unrestricted". Counterexample B: image-tagger keeps both lists unchanged and only enabled flips from false to true. The prediction flips to visible. Reversing that direction also works: removing m-101 from user_ids would not rescue a model whose enabled is false, because the flag is a separate gate, not something the ID lists can compensate for. Both cases are arithmetic on the fixture above, not observations of a server. Where the editor row stops being evidence Suppose the ticket does name notes-summarizer , and the member still cannot find it. The fixture predicts visible, and the note from the page source is precisely why that is not a contradiction: those fields describe editor state, not the server's access-control decision. What would settle the case is an observation from the member's side — signing in to the client and looking at the model list in a conversation, as the setup guide's flow describes — together with the server's own authorization result if you can obtain it. A screenshot of the editor proves only what was displayed; it neither confirms nor disproves server-side enforcement, and it says nothing about backend limits or charges. Limits worth stating before reuse: this triage covers only these two gates at the pinned commit linked above; field names and behaviour may differ in another version, and the same fields must not be used to reason about billing entries or amounts. It also says nothing about whether a reachable model will answer. If the two gates pass and the client still hides the model, stop editing and go get a decision from the system that actually makes it. AI disclosure: this draft was produced with AI assistance from the linked repository sources. It has not been reviewed or verified by a human, and no test was run; a person must confirm the claims, the hypothetical fixture and DEV's current policy before any public posting. The team preparing material on this project commissioned this article. This article was created with AI assistance.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/camilagarcia760/model-missing-in-the-client-triage-enabled-vs-accessible-866

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
