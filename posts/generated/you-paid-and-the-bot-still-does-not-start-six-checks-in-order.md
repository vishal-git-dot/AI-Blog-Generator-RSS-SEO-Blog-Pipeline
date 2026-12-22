---
title: "You paid, and the bot still does not start: six checks in order"
slug: "you-paid-and-the-bot-still-does-not-start-six-checks-in-order"
author: "BotSlots"
source: "devto_python"
published: "Tue, 22 Dec 2026 22:45:52 +0000"
description: "A payment that lands and a bot that stays dead is the worst support ticket to write, because the customer did everything right. On our hosting it happened of..."
keywords: "slot, not, one, token, paid, bot, plan, still"
generated: "2026-12-22T22:52:52.267019"
---

# You paid, and the bot still does not start: six checks in order

## Overview

A payment that lands and a bot that stays dead is the worst support ticket to write, because the customer did everything right. On our hosting it happened often enough that the answer became a checklist. The checks work anywhere a bot runs in a container or a slot with a plan attached. 1. Read the plan and the paid date, not the mail Payment mail says "paid". The slot page says what the platform thinks. If the plan line still shows the free plan, or the paid date is in the past, the money did not reach this slot. Two very different things can go wrong here: the invoice exists but nobody confirmed the payment, so the plan was never applied; the payment went to the account balance, and the plan still waits for a purchase. The second one is easy to miss, because the customer's bank says the money left. On our panel the balance path needs one more click on the slot page, and that click is the step people forget. 2. Read the state of the invoice Every invoice has a state: pending, paid, canceled. Pending is normal for the first few minutes, especially with SBP and with crypto. A state that says pending after an hour means the provider never called back. The useful habit: the invoice number goes in every support message. It is the only key that links a bank payment to a slot. 3. The slot needs an entry file A slot with no main.py will not start, and the panel answers "upload first". If the files came from a free slot and the archive was unpacked in the wrong folder, main.py sits one level too deep. ls from the slot, not from your laptop, is the check. ls -la /path/to/slot # main.py and requirements.txt must be at the top level 4. The token does not travel with the files This is the one that catches experienced people. A token lives in the slot's own environment, and a new slot starts with an empty one. Download the files and you get the code; you do not get the token. Two consequences: paste the token again on the new slot; if the old slot still runs with the same token, stop it. Two pollers, one token, 409 Conflict, and both bots look broken. 5. Missing library, silent death ModuleNotFoundError: No module named 'aiogram' in the log, and the process is gone in a second. The upload did not run pip , or requirements.txt was empty, or the install timed out on a big dependency. The fix is an install button and a restart, not a support ticket. On our panel it is two buttons on the slot page, and the second one matters: an install without a restart changes nothing. 6. After the start, wait twenty seconds and read the log A working bot prints its polling lines and keeps printing them. A bot that dies prints a traceback and stops. The three lines worth knowing by heart: Conflict: terminated by other getUpdates request ModuleNotFoundError: No module named ... Connection paused. Bot API code 0 The first is a second copy of the token. The second is a missing library. The third is the bot's own code wrapping a network error, so read the lines above it. What is not on this list "The server is down." A paid slot that fails every check above still runs on a machine that answers curl in milliseconds, and the panel still shows its process state. Server trouble shows up as many slots failing at once, not one. The order matters. Plan, invoice, entry file, token, library, log. Six checks, two minutes, and about nine out of ten cases end at check one or check four. The same checklist, in English and Russian, is a short page now: paid but the slot does not start .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mamalubitlal/you-paid-and-the-bot-still-does-not-start-six-checks-in-order-553f

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
