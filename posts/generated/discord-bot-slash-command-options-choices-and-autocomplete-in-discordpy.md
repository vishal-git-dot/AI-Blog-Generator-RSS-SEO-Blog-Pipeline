---
title: "Discord bot slash command options: choices and autocomplete in discord.py"
slug: "discord-bot-slash-command-options-choices-and-autocomplete-in-discordpy"
author: "mamalubitlal"
source: "devto_python"
published: "Fri, 18 Dec 2026 21:29:31 +0000"
description: "A slash command with no options looks bare: users do not remember the syntax and see no hints. discord.py 2 gives options types, choices and autocomplete. He..."
keywords: "discord, interaction, member, command, value, autocomplete, reason, choice"
generated: "2026-12-18T21:45:56.908006"
---

# Discord bot slash command options: choices and autocomplete in discord.py

## Overview

A slash command with no options looks bare: users do not remember the syntax and see no hints. discord.py 2 gives options types, choices and autocomplete. Here is how to set them and where they break. A simple option with a type Options are declared in the function signature. The annotation sets the type, and a default value makes the option optional: @bot . tree . command ( name = "ban" , description = "Ban a member" ) @app_commands . describe ( member = "Who to ban" , reason = "Why" ) async def ban ( interaction : discord . Interaction , member : discord . Member , reason : str = "no reason" ) : await member . ban ( reason = reason ) await interaction . response . send_message ( f "{member} is banned" ) Discord shows a picker for a server member instead of a text field. Supported types are str , int , float , bool , discord.Member , discord.User , discord.Role , discord.TextChannel and discord.Attachment . Write option names in lowercase Latin letters, digits and underscores. The description appears under the field in the command window, so keep it short. Limit values with choices When there are few variants, list them in app_commands.choices . The user sees a list and cannot type another value: @app_commands . choices ( reason = [ app_commands . Choice ( name = "Spam" , value = "spam" ) , app_commands . Choice ( name = "Ads" , value = "ads" ) , app_commands . Choice ( name = "Flood" , value = "flood" ) , ] ) @app_commands . command ( description = "Warn a member" ) async def warn ( interaction : discord . Interaction , member : discord . Member , reason : app_commands . Choice [ str ] ) : await interaction . response . send_message ( f "{member}: {reason.value}" ) A Choice has a name (what the user sees) and a value (what the bot gets). The value can be a string, an integer or a float. Inside the function use reason.value , and do not compare the Choice object with a string. Discord limits: up to 25 choices per option, and name up to 100 characters. If you have more variants, use autocomplete. Autocomplete for long lists For a long list of roles, tags or products, use @app_commands.autocomplete . The function gets the current input and returns up to 25 choices: async def tag_search ( interaction : discord . Interaction , current : str ) : return [ app_commands . Choice ( name = t , value = t ) for t in TAGS if current . lower ( ) in t . lower ( ) ] [ : 25 ] @app_commands . command ( description = "Give a tag" ) @app_commands . autocomplete ( tag = tag_search ) async def tag ( interaction : discord . Interaction , tag : str ) : await interaction . response . send_message ( f "Tag: {tag}" ) Autocomplete runs on every keystroke. Answer fast: Discord gives about three seconds for the response. Keep heavy database calls out of this function, or cache the list in memory. If autocomplete returns nothing without an error, the field simply stays a plain text input. Check that the comparison on current does not crash on an empty string. Number ranges For numbers, set a range with app_commands.Range : @app_commands . command ( description = "Set volume" ) async def volume ( interaction : discord . Interaction , level : app_commands . Range [ int , 1 , 10 ] = 5 ) : await interaction . response . send_message ( f "Volume: {level}" ) The same works for strings: app_commands.Range[str, 1, 100] sets the length. Who sees the reply Everyone in the channel sees a slash command reply. If only the author should see it, pass ephemeral=True : await interaction . response . send_message ( "No permission" , ephemeral = True ) You can send the initial interaction response only once. For a second message use interaction.followup.send() . Common errors CommandSignatureMismatch. The signature has a type Discord does not support, or a required option comes after an optional one. Give the first parameter a default too if a later one has one. CommandAlreadyRegistered. A command with that name is already in the tree. Call bot.tree.remove_command() before registering again, or do not register the command twice. The command shows up without options. After a code change, sync the tree with await bot.tree.sync() . Guild sync is faster: await bot.tree.sync(guild=discord.Object(id=GUILD_ID)) . Autocomplete stays silent. The function returned no list, returned more than 25 choices, or raised an exception. Check the logs in the hosting panel. Wrong choice value type. The Choice items mix strings and numbers. Keep one type per option. The same in discord.js new SlashCommandBuilder ( ) . setName ( 'warn' ) . setDescription ( 'Warn a member' ) . addUserOption ( o => o . setName ( 'member' ) . setDescription ( 'Who' ) . setRequired ( true ) ) . addStringOption ( o => o . setName ( 'reason' ) . setDescription ( 'Why' ) . setAutocomplete ( true ) ) For autocomplete, turn on setAutocomplete(true) and answer in the interaction.isAutocomplete() event with interaction.respond([...]) . More guides for bot owners are on chator.space/blog , and a bot with slash commands can run in a free slot with 128 MB of memory and no card.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mamalubitlal/discord-bot-slash-command-options-choices-and-autocomplete-in-discordpy-3eg3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
