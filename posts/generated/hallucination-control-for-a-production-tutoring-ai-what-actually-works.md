---
title: "Hallucination control for a production tutoring AI: what actually works"
slug: "hallucination-control-for-a-production-tutoring-ai-what-actually-works"
author: "Naizi  AI"
source: "devto_ai"
published: "Thu, 31 Dec 2026 14:02:51 +0000"
description: "Every voice AI demo hallucinates occasionally and nobody minds. Every production tutoring AI hallucinates occasionally and a parent writes you an angry email..."
keywords: "not, model, tutor, what, you, failure, hallucination, voice"
generated: "2026-12-31T14:10:06.466632"
---

# Hallucination control for a production tutoring AI: what actually works

## Overview

Every voice AI demo hallucinates occasionally and nobody minds. Every production tutoring AI hallucinates occasionally and a parent writes you an angry email, because the tutor just confidently taught a child something wrong. For us this is not a trust-and-safety abstraction: a wrong math fact, spoken with confidence in a friendly voice, is a product defect worse than a crash. Here is what we do about it, and what turned out not to work. Accept the premise: you cannot prompt your way out The first instinct is prompt engineering: "never state facts you are unsure of, always verify..." This helps for about two weeks, until you collect enough production transcripts to see the failure mode clearly. The model does not know when it is unsure. Confidence in the output and correctness of the output are nearly independent variables. Any system that relies on the model accurately reporting its own uncertainty is relying on the one thing the model structurally cannot do. So the control has to be architectural, not lexical. Layer 1: constrain the factual surface The single most effective thing we did: reduce the amount of fact the model is responsible for. Our tutor rarely states curriculum content cold — it works problems with the student, on the whiteboard, step by step. Math steps are not "facts" in the hallucination sense; they are operations the student can follow and check. When the model needs a formula, the correct formula is in the lesson context, injected by the system, not recalled by the model. The model's job is manipulation and dialogue, not recall. This sounds obvious. In practice it means rearchitecting lessons so that reference material travels with the session instead of living in the weights. Layer 2: verification where verification is cheap Arithmetic is verifiable. When the tutor writes a numeric result on the board, we can check it — deterministically, outside the model. We built exactly that: board actions that produce computed values go through an independent checker, and mismatches get corrected before they fossilize in the conversation. You cannot verify an essay or a historical explanation this way, but a large share of school math and physics is machine-checkable, and that share is where confident wrongness hurts most. Layer 3: the syllabus fence The model has opinions about everything; a school tutor needs opinions about the current topic. We scope lessons hard: the system prompt carries the exact topic, the exact grade level, and the standard the student is being taught to. Russian math education has specific notation and method conventions that differ from what a globally-trained model defaults to — a classic hallucination-adjacent failure is not inventing facts but importing the wrong convention. Fencing the syllabus fixed more "wrongness" complaints than any factuality measure. What did not work Self-doubt prompting (see above). Post-hoc LLM critics — a second model reviewing the first — caught some errors but added latency the voice loop cannot afford, and worse, its false positives taught the tutor to correct correct statements, which is its own trust failure. And fine-tuning on "correct only" data did nothing measurable; the failure mode is a runtime property, not a training data property. The honest number We still see occasional wrongness. The realistic goal is not zero hallucination — nobody shipping these systems is at zero — it's pushing the residual errors out of the curriculum-critical path and making the tutor's uncertainty legible to the student. A tutor that says "давай проверим" and checks is not failing; that is literally what a good human tutor does. The failure is confident silence about being wrong. We're building На изи! , a voice-first AI tutor for Russian schoolkids. These posts are what we learn building it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/naizi_online/hallucination-control-for-a-production-tutoring-ai-what-actually-works-1186

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
