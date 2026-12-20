---
title: "An idle bot that eats CPU: six causes"
slug: "an-idle-bot-that-eats-cpu-six-causes"
author: "BotSlots"
source: "devto_python"
published: "Sun, 20 Dec 2026 04:24:03 +0000"
description: "The panel shows the bot at 100% CPU and not one message has arrived. Something in the code never waits. A bot that waits for messages uses almost no CPU. Loo..."
keywords: "bot, one, cpu, message, once, sleep, not, cause"
generated: "2026-12-20T04:28:34.767378"
---

# An idle bot that eats CPU: six causes

## Overview

The panel shows the bot at 100% CPU and not one message has arrived. Something in the code never waits. A bot that waits for messages uses almost no CPU. Look at the process first top - b - n1 | head - 12 ps aux -- sort =-% cpu | head - 5 systemctl show mybot - p CPUUsageNSec When you need the line of code and not the process name: py-spy top --pid 1234 shows the live stack without stopping the bot. The function at the top is the one running in a circle. Cause 1: getUpdates with no timeout # this burns CPU: the call returns at once, empty while True : r = requests . get ( f "{API}/getUpdates?offset={offset}" ) for u in r . json ( ) [ "result" ] : handle ( u ) # this one sleeps inside Telegram until a message arrives r = requests . get ( f "{API}/getUpdates?offset={offset}&timeout=30" ) Without timeout Telegram answers at once, and the loop makes thousands of empty calls a minute. With timeout=30 the answer comes only when there is a message, and the process sleeps in between. Cause 2: while True without await # bad: the loop never yields, the rest of the bot freezes async def warmup ( ) : while True : check_cache ( ) # good: the pause hands control to the other tasks async def warmup ( ) : while True : check_cache ( ) await asyncio . sleep ( 5 ) In asyncio a while True with no await takes the whole thread. Then even the answers to people stop: the bot looks alive and stays silent. Cause 3: a task per message # bad: every call starts another endless task @dp . message ( ) async def any_message ( m ) : asyncio . create_task ( poller ( ) ) A hundred messages give a hundred tasks, and each one spins. That task belongs in startup , started once, not inside a handler. Cause 4: sleep(0) instead of a pause asyncio.sleep(0) does not sleep, it returns at once: to a loop that is the same as nothing. time.sleep() inside an async function stops the whole bot, not one task. A pause under a second in a poller is almost always pointless. Cause 5: two copies of the bot Two processes with one token get Conflict: terminated by other getUpdates request , and both keep retrying. CPU climbs and messages get lost. Check with systemctl list-units "botslot@*" and ps aux | grep python . Cause 6: heavy work on every message A file or a database is read again in every handler. A model or a big dictionary is loaded per message. A regular expression is compiled inside the loop. A cache fixes it: load once at startup and keep it in memory. What the number should be A bot that waits for messages stays under about 5% of one core. Ten percent or more with no traffic means a loop is spinning. After the fix, compare two numbers: top before and a minute after. The list Set timeout=30 in getUpdates. Every while True needs an await asyncio.sleep(...) . Start a background task once, at startup. Do not use sleep(0) as a pause. One token, one process. Load heavy things once and keep them in memory. A slot on the panel keeps the bot up and shows its CPU in the panel. Take a free slot : a 30 minute test, no card. Next: how much CPU a bot really uses , the stack with py-spy , a log that filled the disk or all notes .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mamalubitlal/an-idle-bot-that-eats-cpu-six-causes-38b

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
