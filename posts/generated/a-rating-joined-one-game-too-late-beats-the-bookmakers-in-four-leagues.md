---
title: "A rating joined one game too late beats the bookmakers in four leagues"
slug: "a-rating-joined-one-game-too-late-beats-the-bookmakers-in-four-leagues"
author: "Min Maxxxer"
source: "devto_python"
published: "Sat, 02 Jan 2027 13:07:04 +0000"
description: "The first sports model everybody builds is bad. The second one is often a miracle: it names more winners than the closing odds. Before you tell anyone, run t..."
keywords: "games, game, before, one, season, build, same, home"
generated: "2027-01-02T13:20:26.650983"
---

# A rating joined one game too late beats the bookmakers in four leagues

## Overview

The first sports model everybody builds is bad. The second one is often a miracle: it names more winners than the closing odds. Before you tell anyone, run the test at the end of this post. The experiment We took an Elo rating that is computed correctly, from final scores and nothing else, and joined it to the schedule one game too late. So each team walks into a game with the rating it has after that game. Then we counted how often the likelier side won, over the same games: League Games Elo before the game Closing line The same Elo, one game late NBA 21,803 65.8% 68.2% 70.9% NFL 4,397 63.7% 66.5% 79.4% NHL 22,066 57.4% 59.0% 60.3% MLB 42,447 56.4% 57.7% 59.5% 90,713 games, and the late rating is ahead of the bookmakers in every league. In the NFL it is right in four games out of five. Nothing in the last column is made up; it is just an evening too old. You get there without any bad intention. Ratings are written down once a day, after the games. The schedule has a date. merge(on=["team", "date"]) is all it takes, and pandas has no warning for it. The quieter version Season averages do the same more politely. Who has the better average margin is expected to win, plus home advantage. Once with the games so far, once with groupby("team").transform("mean") , which takes the whole season: League Games Average so far Closing line Average of the whole season NBA 18,319 66.0% 68.4% 67.8% NFL 3,481 64.5% 68.1% 71.5% NHL 18,450 57.3% 59.2% 61.0% MLB 35,154 55.8% 57.8% 58.0% In three of four leagues that is enough to pass the closing line. In the NBA it stays just behind, and that is the dangerous case: the result looks plausible. A split by season does not help against either of them. The mistake sits inside each season, in the training part and in the test part alike. Log loss does not help either, it improves as well. A test that finds it A column that was known before the game cannot depend on how the game ended. So turn one result around, build the whole table again, and look at that row: import pandas as pd def knows_the_result ( build , games , n = 25 ) : """build(games) makes your table of features, one row per game in the same order. Which of its columns know how the game ended?""" before , guilty = build ( games ) , set ( ) for i in games . sample ( n , random_state = 1 ) . index : turned = games . copy ( ) # the same season, but this one game ended the other way round turned . loc [ i , [ "home_score" , "away_score" ] ] = games . loc [ i , [ "away_score" , "home_score" ] ] . values after = build ( turned ) guilty |= { c for c in before if before . at [ i , c ] != after . at [ i , c ] and not ( pd . isna ( before . at [ i , c ] ) and pd . isna ( after . at [ i , c ] ) ) } return sorted ( guilty ) def build ( games ) : f = pd . DataFrame ( index = games . index ) home = games . groupby ( "home" ) . home_score f [ "points_season" ] = home . transform ( "mean" ) # the whole season f [ "points_last" ] = home . transform ( lambda s : s . expanding ( ) . mean ( ) ) # this game included f [ "points_sofar" ] = home . transform ( lambda s : s . shift ( ) . expanding ( ) . mean ( ) ) # the games before it return f games = pd . read_csv ( "games.csv" ) . sort_values ( [ "start_utc" , "game_id" ] ) . reset_index ( drop = True ) print ( knows_the_result ( build , games ) ) [ 'points_last' , 'points_season' ] Two of the three columns know too much, and shift() is the difference. It works for any feature, because it asks nothing about how the feature is made. Twenty-five games are enough for most mistakes; give it more when a feature is rare. What it does not find are things that were decided before the game and known only later: who really played, the closing price in a model that is meant for the opening. Those are questions to whoever made the column: at which moment was this number known? Try it The season in the example is a real one, NFL 2015-16 with the odds of every bookmaker , free. Its Elo columns can be checked from the outside as well: check_elo.py in the same ZIP works them out again from the scores. What was the best result you ever had to throw away?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/minmaxxxer/a-rating-joined-one-game-too-late-beats-the-bookmakers-in-four-leagues-3mod

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
