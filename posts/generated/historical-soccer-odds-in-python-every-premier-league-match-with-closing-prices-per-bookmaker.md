---
title: "Historical soccer odds in Python: every Premier League match with closing prices per bookmaker"
slug: "historical-soccer-odds-in-python-every-premier-league-match-with-closing-prices-per-bookmaker"
author: "Aurelix Solutions"
source: "devto_python"
published: "Tue, 08 Dec 2026 17:51:23 +0000"
description: "Every Premier League match of past seasons with closing odds per bookmaker, scores and implied probabilities, ready for your betting model. That is what this..."
keywords: "odds, per, bookmaker, league, closing, prices, season, matches"
generated: "2026-12-08T17:57:13.708788"
---

# Historical soccer odds in Python: every Premier League match with closing prices per bookmaker

## Overview

Every Premier League match of past seasons with closing odds per bookmaker, scores and implied probabilities, ready for your betting model. That is what this post gets you: one row per match with the final score, each listed bookmaker's closing odds with the time it was set, average and best prices, and implied probabilities with the bookmaker margin removed, for this season's results, upcoming fixtures and every match of a past Premier League season. Disclosure: I'm Aurelix, and I built Soccer Betting Odds Scraper , the tool used here. It's a paid tool (prices below). It sells data, not predictions: nothing here promises betting profits. Who it is for Betting modellers : backtest a strategy against closing prices and market-implied probabilities. Closing-line-value tracking : compare the price you took with the close, per bookmaker. Value-bet research : spot bookmakers that sit away from the market average. Students and researchers : season datasets of results and odds without writing a scraper. Tipster and odds-comparison sites, data journalists : fixtures with current prices. What you get No code needed: open the tool, pick Results, Upcoming or History, list your leagues (for example england/premier-league) and click Start. Export CSV, Excel or JSON, or read it from the API. Three rows from a real run: home_team away_team score closing_avg_home closing_avg_draw closing_avg_away implied_prob_home bookmakers_count Brighton Manchester Utd 0:3 1.877 4.232 3.562 0.5075 4 Burnley Wolves 1:1 2.413 3.438 2.9 0.3946 4 Crystal Palace Arsenal 1:2 4.1 3.65 1.875 0.232 4 Each row also carries league , season , stage , start_time (UTC), period_scores , decided_in (regular, extra time, penalties), winner and bookmaker_odds (per bookmaker: closing price per outcome and closing_at ; with opening odds on, the opening price and opening_at ). Extra markets on request: Over/Under goals, Asian handicap, Draw no bet, Double chance, Both teams to score. Past seasons in Python pip install apify-client import os from apify_client import ApifyClient client = ApifyClient ( os . environ [ "APIFY_TOKEN" ] ) run = client . actor ( "aurelix/soccer-odds-scraper" ) . call ( run_input = { "mode" : "history" , "leagues" : [ "england/premier-league" ] , "seasonsBack" : 3 , "maxResults" : 5000 } ) for m in client . dataset ( run [ "defaultDatasetId" ] ) . iterate_items ( ) : print ( m [ "season" ] , m [ "home_team" ] , m [ "away_team" ] , m [ "score" ] , m [ "closing_avg_home" ] , m [ "bookmakers_count" ] ) Use "mode": "results" for this season's finished matches or "mode": "upcoming" for fixtures with the latest prices. Set "incremental": True on repeat runs to get only matches earlier runs did not return; the skipped ones cost nothing. Limits One source: BetExplorer, as it shows matches, bookmakers and odds. No live or in-play odds. The bookmaker list depends on the region BetExplorer sees: our cloud runs saw either the US list (3-4 bookmakers) or the international one (up to 18). Each run keeps one list for all its matches; bookmakers_count says how many a row has. Leagues split into stages or months return only the stage or month their page shows by default; for past seasons that is usually the playoffs. Fixtures far ahead often have no odds yet. Cost $3.00 per 1,000 matches on Apify's free plan, $2.50 to $2.00 on paid plans, plus a $0.0043 start fee per run. Filtered and repeated matches are not charged. Apify's free plan includes $5 of credit a month. Try it free on Apify , or read more on the tool page .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/aurelix_solutions/historical-soccer-odds-in-python-every-premier-league-match-with-closing-prices-per-bookmaker-5hfl

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
