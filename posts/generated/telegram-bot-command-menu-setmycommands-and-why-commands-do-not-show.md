---
title: "Telegram bot command menu: setMyCommands and why commands do not show"
slug: "telegram-bot-command-menu-setmycommands-and-why-commands-do-not-show"
author: "mamalubitlal"
source: "devto_python"
published: "Thu, 17 Dec 2026 05:07:50 +0000"
description: "A user opens your bot and taps the Menu button. If you never set a command list, the menu is empty. The fix takes a minute, and there are two ways to do it. ..."
keywords: "bot, command, list, menu, start, telegram, help, scope"
generated: "2026-12-17T05:21:59.459616"
---

# Telegram bot command menu: setMyCommands and why commands do not show

## Overview

A user opens your bot and taps the Menu button. If you never set a command list, the menu is empty. The fix takes a minute, and there are two ways to do it. Option 1: BotFather Open @botfather , send /setcommands , pick your bot, then send one command per line: start - Start the bot help - What this bot can do price - Prices and plans No leading slash. BotFather adds it. Names allow lowercase letters, digits and underscore, up to 32 characters. Descriptions run from 3 to 256 characters. This sets the list for the default scope. Every user sees it within a minute. Option 2: the API Open this address in a browser tab with your token: https://api.telegram.org/bot<TOKEN>/getMyCommands The answer shows what is set now. To replace the list, POST JSON to setMyCommands : { "commands" : [ { "command" : "start" , "description" : "Start the bot" } , { "command" : "help" , "description" : "What this bot can do" } ] , "scope" : { "type" : "all_group_chats" } , "language_code" : "en" } The scope field decides where the menu appears: default : everywhere all_private_chats : only in private chats all_group_chats : only in groups all_chat_administrators : only for group admins chat or chat_member : one specific chat language_code ties the list to the client language, so Russian users can see Russian descriptions and English users see English ones. Without it, everyone gets the same list. To remove commands, call deleteMyCommands with the same scope. From code aiogram 3: from aiogram . types import BotCommand await bot . set_my_commands ( [ BotCommand ( command = "start" , description = "Start the bot" ) , BotCommand ( command = "help" , description = "What this bot can do" ) , ] ) python-telegram-bot 20+: await app . bot . set_my_commands ( [ BotCommand ( "start" , "Start the bot" ) , BotCommand ( "help" , "What this bot can do" ) , ] ) Why the commands do not show Six causes cover almost every report. The client cache. Telegram keeps the menu in cache for up to a day. Restart the app or clear the chat cache before you debug anything else. A bad command name. Capitals, spaces, a hyphen or a slash in the name make Telegram answer 400 Bad Request: BOT_COMMAND_INVALID . Use only a-z , digits and _ . A description under 3 characters. Same error. Keep it a short line. The wrong scope. A list set for default stays hidden in a group if a list for all_group_chats exists. Check with getMyCommands and pass the scope you care about. Missing the bot name in a group. In a group chat, the command must be typed as /help@your_bot . Without the name Telegram does not know which bot should get it. The command is in the menu but the bot is silent. The menu does not create a handler. Your code still has to match the command and answer. Check the bot log. Two checks that save time Call getMyCommands with no parameters for the default list. Call it with {"scope":{"type":"all_group_chats"}} for the group list. If the lists differ, that is expected when you configured different scopes. Keep descriptions to one line. The full help text belongs in the reply to /help , not in the menu. I put the same guide on chator.space with a Russian version: https://chator.space/blog/telegram-commands More free tools for bot owners: https://chator.space/tools/token checks a token in one command, https://chator.space/tools/chatid finds a chat id, and https://chator.space/fix lists 27 common bot failures with the first fix step. If you want to run a bot without a laptop online all day, a free slot at https://chator.space/register?plan=free starts in about a minute.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mamalubitlal/telegram-bot-command-menu-setmycommands-and-why-commands-do-not-show-32o7

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
