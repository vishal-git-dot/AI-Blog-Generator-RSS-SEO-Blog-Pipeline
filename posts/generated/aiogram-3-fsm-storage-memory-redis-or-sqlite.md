---
title: "aiogram 3 FSM storage: memory, Redis or SQLite"
slug: "aiogram-3-fsm-storage-memory-redis-or-sqlite"
author: "BotSlots"
source: "devto_python"
published: "Sat, 19 Dec 2026 20:45:41 +0000"
description: "A bot asks for a name, then a city, and between those two messages some state has to live somewhere. By default aiogram keeps it in the memory of the process..."
keywords: "redis, storage, bot, state, one, memory, process, aiogram"
generated: "2026-12-19T21:02:57.861203"
---

# aiogram 3 FSM storage: memory, Redis or SQLite

## Overview

A bot asks for a name, then a city, and between those two messages some state has to live somewhere. By default aiogram keeps it in the memory of the process. Restart the bot and the conversation starts over, while the person already sent an answer. Here are the three storage choices and when to use each. How storage works in aiogram 3 A storage is a class with four operations: read the state, write the state, read the data, write the data. The state is a string like Form.name . The data is a dict of what the bot has collected so far. from aiogram . fsm . storage . base import BaseStorage # set_state, get_state, set_data, get_data, close The dispatcher gets one storage when you build it: from aiogram . fsm . storage . memory import MemoryStorage dp = Dispatcher ( storage = MemoryStorage ( ) ) Inside handlers you touch state and data from the arguments, never the storage itself. That is the good part: changing the storage is a one line change. MemoryStorage: the memory of the process Good: nothing to install, works in one process, states live as long as the bot runs. Bad: everything is lost on restart, on deploy and on a crash. Two bot processes cannot see each other's states. Memory grows with the number of people in the middle of a dialog, and abandoned dialogs stay until the process ends. Take it when the bot is small, runs in one process, and losing the middle of a dialog is harmless. A form that takes a minute to fill is the normal case. Redis: one storage for several processes Redis is a separate service that keeps key and value pairs in memory. States survive a restart of the bot, and two or three processes see the same state. pip install redis # in the code from redis . asyncio import Redis from aiogram . fsm . storage . redis import RedisStorage redis = Redis ( host = "127.0.0.1" , port = 6379 , db = 0 ) storage = RedisStorage ( redis = redis ) dp = Dispatcher ( storage = storage ) Keys in Redis can have a lifetime. That solves abandoned dialogs: the state disappears by itself and memory does not grow. from datetime import timedelta storage = RedisStorage ( redis = redis , state_ttl = timedelta ( days = 1 ) , data_ttl = timedelta ( days = 1 ) , ) The clock starts at the last write. If a person comes back after a day, the bot starts the dialog again. That is normal, but test it on your flow: if answers come once a week, set a longer time. On a server install Redis from the repository: apt install redis-server . The redis service then starts on boot. Keep it on 127.0.0.1 and do not open port 6379 to the internet. If the bot and Redis are on different machines, you need a password and better a private network. When SQLite is enough SQLite is a file on disk. It survives a restart and needs no service. But aiogram ships no SQLite storage, and writing one for a form is almost always extra work. A common mistake: keep the FSM in memory and write the data to SQLite. After a restart the data is there, the state is gone, and the bot does not know which step the person reached. If that matters, the state has to be permanent too. If the bot is alone on a server and Redis feels heavy, there is a third path: do not use the FSM for long flows. Keep the step in your own table and look at the person's row in the handler. You then decide what a step means and when to reset it. The cost is more code, and StateFilter no longer helps you. What breaks most often First: the state is there and the bot ignores the answer. The step handler has no filter, so the message lands in the general handler. @dp . message ( Form . city , F . text ) async def city ( message : Message , state : FSMContext ) : . . . Second: after a deploy the person writes to the bot and gets "start again", because MemoryStorage forgot everything. Move to Redis before your users notice. Third: data piles up because state.clear() is never called at the end. Call it in the last step and in the cancel handler. Fourth: two workers with MemoryStorage. Each process sees only its own states, and the person lands in one or the other. With one shared memory, run one process. Short choice One process, short dialogs: MemoryStorage. Several processes, or the middle of a dialog matters: Redis with a TTL. Flows that last weeks: your own table, the FSM for small things only. On a panel the bot runs in one process, so MemoryStorage works, but a restart starts the flow over. If the flow is long, run Redis next to it or keep the step in a database. Next: how much RAM a bot needs , database is locked in SQLite , the unit file for a bot or the bot tools .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mamalubitlal/aiogram-3-fsm-storage-memory-redis-or-sqlite-1dfj

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
