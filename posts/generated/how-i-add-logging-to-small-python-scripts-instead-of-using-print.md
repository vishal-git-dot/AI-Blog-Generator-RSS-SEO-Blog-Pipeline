---
title: "How I Add Logging to Small Python Scripts Instead of Using print"
slug: "how-i-add-logging-to-small-python-scripts-instead-of-using-print"
author: "Tony Sterlin Cantave"
source: "devto_python"
published: "Thu, 10 Dec 2026 13:52:13 +0000"
description: "For a long time my small Python scripts talked to me through print. A line here to show a count, a line there to show which file was being read, and a few mo..."
keywords: "logging, log, file, line, one, run, level, scripts"
generated: "2026-12-10T13:57:11.577991"
---

# How I Add Logging to Small Python Scripts Instead of Using print

## Overview

For a long time my small Python scripts talked to me through print. A line here to show a count, a line there to show which file was being read, and a few more added in a hurry when something went wrong. That works until the script runs on a schedule, nobody is watching the terminal, and the one message you needed scrolled away hours ago. Python's built in logging module fixes that without adding much code. Here is the setup I now use in almost every script I write, from file cleanup jobs to the checks I run on code samples. The smallest useful setup import logging logging . basicConfig ( level = logging . INFO , format = "%(asctime)s | %(levelname)s | %(message)s" , ) log = logging . getLogger ( __name__ ) log . info ( "Starting run" ) Three things happen here. basicConfig sets up a handler that writes to the console. The level decides which messages are worth showing. The format puts a timestamp and a level on every line, so when I read the output later I know when something happened and how serious it was. Pick the right level Logging has five standard levels, and using them consistently is most of the value: DEBUG for details I only want while fixing something, like the exact row being parsed. INFO for normal progress: started, read the input, wrote the report. WARNING for things that are odd but not fatal, like a row with a blank field that I skipped. ERROR for failures that stop one piece of work. CRITICAL for failures that stop the whole run. When I need more detail I change one word, level=logging.DEBUG, instead of hunting for commented out print calls. Write to a file as well as the screen Scheduled scripts need a record. I add a file handler so every run leaves a trail: import logging from pathlib import Path LOG_FILE = Path ( "logs" ) / "report_job.log" LOG_FILE . parent . mkdir ( exist_ok = True ) logging . basicConfig ( level = logging . INFO , format = "%(asctime)s | %(levelname)s | %(name)s | %(message)s" , handlers = [ logging . StreamHandler ( ) , logging . FileHandler ( LOG_FILE , encoding = "utf8" ) , ] , ) Now the console and the file get the same lines. If a run fails overnight, I open the file and read what happened, in order. For scripts that run every day, that file would grow forever. The standard library has an answer for that too: from logging . handlers import RotatingFileHandler handler = RotatingFileHandler ( LOG_FILE , maxBytes = 1_000_000 , backupCount = 5 , encoding = "utf8" ) Use that handler in place of the plain FileHandler. It keeps the current log under about a megabyte and holds five older copies before the oldest one is dropped. Let logging format the message log . info ( "Read %s rows from %s" , row_count , path ) I pass values as arguments instead of building an f string. The message is only formatted if that level is actually being shown, and tools that collect logs can group identical messages because the template stays the same. Log exceptions with the traceback The most useful line in any of my scripts is this one: try : process ( path ) except Exception : log . exception ( "Failed to process %s" , path ) raise log.exception writes an ERROR line plus the full traceback. Then I raise again, because logging an error is not the same as handling it. If the script can safely skip that one item and keep going, I leave out the raise and make the message say clearly that the item was skipped. Name your loggers getLogger( name ) gives each module its own logger named after the file. Once a script grows into two or three modules, the %(name)s field tells me which part of the code wrote each line. I can also quiet a chatty library without touching my own messages: logging . getLogger ( "urllib3" ) . setLevel ( logging . WARNING ) End every run with a summary line I like every run to finish with one line that sums it up: log . info ( "Done: %s processed, %s skipped, %s failed" , ok , skipped , failed ) When I scan a week of log files, those lines tell me at a glance whether anything needs attention. It is the same habit I picked up over years in delivery and logistics operations and production management: at the end of a shift you write down what got done, what did not, and why. A log file is that shift report for a script. What I stopped doing No more print for status messages. print is still fine for the actual output someone asked for, like a report shown on screen. No more bare except blocks that swallow errors silently. No more guessing what time something failed. If you have a folder of small scripts like I do, pick the one that runs most often and add these few lines to it. The next time something breaks, you will have a record instead of a mystery. Originally published at tonycantave.com by Tony Sterlin Cantave, a Connecticut software developer.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/tonycantave/how-i-add-logging-to-small-python-scripts-instead-of-using-print-1hk5

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
