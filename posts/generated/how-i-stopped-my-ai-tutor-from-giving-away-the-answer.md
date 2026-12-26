---
title: "How I stopped my AI tutor from giving away the answer"
slug: "how-i-stopped-my-ai-tutor-from-giving-away-the-answer"
author: "Adarsh"
source: "devto_ai"
published: "Sat, 26 Dec 2026 05:07:03 +0000"
description: "I'm building WeCode for the Sarvam Year-End Hackathon. It's a Python and DSA tutor you talk to in 11 languages, and it's meant to reply with the next questio..."
keywords: "answer, tutor, sarvam, problem, learner, progress, question, model"
generated: "2026-12-26T05:21:31.295058"
---

# How I stopped my AI tutor from giving away the answer

## Overview

I'm building WeCode for the Sarvam Year-End Hackathon. It's a Python and DSA tutor you talk to in 11 languages, and it's meant to reply with the next question, not the answer. Day 1 was the voice loop. Day 2 was making it teach without spoiling the problem. The problem Putting the solution in the prompt with "don't reveal this" isn't reliable. The model can still let it slip. So I split each turn into three jobs: Job Done by Judge the answer Sarvam Prism Pick the next move Plain TypeScript Put it into words Sarvam 105B 1. Judge Prism chooses from fixed options and never writes text. For each spoken answer, it returns: a verdict: on_track , partly , off_track or not_an_answer whether the learner explained an efficient idea whether they gave the right time complexity what they want: to answer, a hint, the solution, to finish, or something else If its confidence in the verdict is below 0.5, I show no label. A wrong label is worse than none. 2. Decide A plain function picks one of 17 moves. This is the part that makes help grow in practice mode: progress . misses += 1 ; // One question, then help that grows with every miss. if ( progress . misses === 1 ) return done ( 'question' ) ; progress . hints += 1 ; return progress . hints > 2 ? explain ( ) : done ( progress . hints > 1 ? 'big_hint' : 'hint' ) ; There's no model call here, so it's easy to unit test. 3. Speak Sarvam 105B gets an instruction for that one move. The written solution is left out of the prompt until the learner has the idea or the tutor is about to explain it. 4. Check for leaks The model may still know the answer by itself. So each problem has a list of giveaway words, and replies are checked before they're spoken: return problem . notes . giveaways . filter ( ( word ) => { const term = word . toLowerCase ( ) ; return contains ( told , term ) && ! contains ( said , term ) ; } ) ; told is the tutor's reply, and said is everything the learner has said. If the learner says "hashmap" first, the tutor can use it too. First leak: ask again, listing the banned words. Second leak: use a question or hint from the problem's notes, translated with Sarvam Translate. The multilingual catch An English word list isn't enough, because "hash" can come back in another script. The list for Two Sum also includes ஹாஷ் , ഹാഷ് and हैश . Matching also starts at the beginning of a word, so stack isn't found in haystack . JavaScript's \b only understands ASCII letters, so I used Unicode classes: new RegExp ( `(?<![\\p{L}\\p{M}])${pattern}` , 'u' ) . test ( text ) ; Also new A library of 141 problems, with 6 teachable so far Practice mode: idea → complexity → code → spoken summary Mock interview mode: 15 minutes, no hints or labels Takeaway Let the model phrase things, and let code decide things. Next: walking through the learner's code line by line, out loud. Link: wecode.devadarsh.xyz How do you stop an LLM from saying something it shouldn't?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/adarshkp/how-i-stopped-my-ai-tutor-from-giving-away-the-answer-j24

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
