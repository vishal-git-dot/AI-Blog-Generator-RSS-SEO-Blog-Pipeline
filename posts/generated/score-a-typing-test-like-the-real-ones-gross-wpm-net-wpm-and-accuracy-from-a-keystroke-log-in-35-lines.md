---
title: "Score a Typing Test Like the Real Ones: Gross WPM, Net WPM and Accuracy From a Keystroke Log in 35 Lines"
slug: "score-a-typing-test-like-the-real-ones-gross-wpm-net-wpm-and-accuracy-from-a-keystroke-log-in-35-lines"
author: "FindUtils"
source: "devto_webdev"
published: "Sun, 13 Dec 2026 12:45:38 +0000"
description: "The FindUtils article How Typing Tests Calculate WPM explains why one session can score 43 WPM on one site and 40 on another. This is the code version: a sma..."
keywords: "typed, wpm, gross, one, words, test, accuracy, session"
generated: "2026-12-13T12:46:47.103829"
---

# Score a Typing Test Like the Real Ones: Gross WPM, Net WPM and Accuracy From a Keystroke Log in 35 Lines

## Overview

The FindUtils article How Typing Tests Calculate WPM explains why one session can score 43 WPM on one site and 40 on another. This is the code version: a small scorer that takes the raw keystrokes and returns every common number, so you can build your own test or check someone else's. The rules One "word" is 5 characters, spaces included. Gross WPM = characters typed ÷ 5 ÷ minutes. Net WPM = gross WPM − uncorrected errors ÷ minutes (here: one error per wrong word). Correct-words WPM = characters of correctly typed words, plus their spaces, ÷ 5 ÷ minutes. Accuracy by keystroke = correct key presses ÷ all key presses (Backspace not counted as a press). Accuracy by word = characters in correct words ÷ all characters typed. The scorer function score ( target , keys , seconds ) { let typed = '' , pressed = 0 , wrongPress = 0 ; for ( const k of keys ) { if ( k === 'Backspace' ) { typed = typed . slice ( 0 , - 1 ) ; continue ; } pressed ++ ; if ( k !== target [ typed . length ] ) wrongPress ++ ; typed += k ; } const min = seconds / 60 , tw = target . split ( ' ' ) , yw = typed . trimEnd ( ) . split ( ' ' ) ; let correctChars = 0 , wrongWords = 0 ; yw . forEach ( ( w , i ) => { if ( w === tw [ i ] ) correctChars += w . length + 1 ; else wrongWords ++ ; } ) ; const gross = typed . length / 5 / min ; return { gross : + gross . toFixed ( 1 ) , net : + ( gross - wrongWords / min ) . toFixed ( 1 ) , correctWords : + ( correctChars / 5 / min ) . toFixed ( 1 ) , accKeys : + ( 100 * ( pressed - wrongPress ) / pressed ) . toFixed ( 1 ) , accWords : + ( 100 * correctChars / typed . length ) . toFixed ( 1 ) , } ; } Two details matter. A wrong key that is later fixed still counts against keystroke accuracy (it was pressed), but not against the final text. And the clock: pass the seconds the test actually ran, not the time to the last key, unless your test stops on the last key. One session, three ways I rebuilt the session from the FindUtils article in Node 24: 45 words in 60 seconds, 42 correct with 160 letters between them, and 3 words (4, 5 and 3 letters) with one wrong letter each. Session Gross Net Correct-words Accuracy (keys) Accuracy (words) 3 typos left in 43.4 40.4 40.4 98.6% 93.1% same typos fixed with Backspace 43.4 43.4 43.4 98.6% 100% fixed, and the fixes took 3 s 41.3 41.3 41.3 98.6% 100% The first row matches the article's 43 / 40 / 99% / 93% once rounded. The second row shows why tests don't subtract fixed errors: the fix cost time, and in a real session that time shows up as fewer characters, which the third row approximates. Building your own test Log keys, not the input's value. Paste and autocorrect change the value without keystrokes; a log lets you reject them. Start the clock on the first key, show which formula you use, and show both accuracies if you show any. Compare with a finished tool: the FindUtils Typing Speed Test is a 60-second test that runs in the browser and reports WPM, CPM, accuracy and correct/wrong words. More small tools are on FindUtils . Limits The session is constructed, not recorded from a person, and "one error per wrong word" is one of several net-WPM conventions. The script and its output are in the article's working folder. Need help with a project? The team behind FindUtils takes on freelance work on Upwork , including a Laravel bug fix, version upgrade or new feature for your app .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/findutils/score-a-typing-test-like-the-real-ones-gross-wpm-net-wpm-and-accuracy-from-a-keystroke-log-in-35-3kf8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
