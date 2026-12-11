---
title: "Running yt-dlp in Docker on a server"
slug: "running-yt-dlp-in-docker-on-a-server"
author: "Yusuf Yildiz"
source: "devto_python"
published: "Fri, 11 Dec 2026 08:55:45 +0000"
description: "yt-dlp on your laptop and yt-dlp on a server are different animals. The server has no browser to pull cookies from, its IP range is treated as bot traffic by..."
keywords: "dlp, you, docker, run, download, your, deno, get"
generated: "2026-12-11T09:04:12.914650"
---

# Running yt-dlp in Docker on a server

## Overview

yt-dlp on your laptop and yt-dlp on a server are different animals. The server has no browser to pull cookies from, its IP range is treated as bot traffic by the big sites, and when an extractor breaks nobody notices for a week. Here is a Docker setup that works, how to call it from your app, and the one problem Docker can't fix. A Dockerfile that works There's no official yt-dlp image, and third-party ones are usually stale, which matters more for yt-dlp than almost anything else. A short Dockerfile you rebuild yourself is safer. It needs ffmpeg to merge formats and Deno for YouTube's JavaScript challenges: FROM python:3.12-slim # ffmpeg merges video+audio; deno solves YouTube's JS challenges RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg \ && rm -rf /var/lib/apt/lists/* COPY --from=denoland/deno:bin /deno /usr/local/bin/deno RUN pip install --no-cache-dir -U "yt-dlp[default]" ENV XDG_CACHE_HOME = /tmp/.cache The Deno line is the part people miss. Current yt-dlp has to run a small piece of JavaScript to unlock YouTube's full format list, and a python:slim image has no JS engine. Without one, yt-dlp quietly falls back to a reduced set of clients and hands you a 360p file with no error. [default] pins the solver scripts to that yt-dlp version so nothing is fetched at run time. If you're on CI instead of Docker, one line carries both the engine and the scripts: python3 -m pip install -U "yt-dlp[default,deno]" Call it from your app Most people containerizing yt-dlp want their backend to call it, not a shell. Don't shell out and parse stdout, the yt_dlp Python module hands you the same data as a dict. A small FastAPI service in the same image does it: from fastapi import FastAPI , HTTPException from fastapi . concurrency import run_in_threadpool from pydantic import BaseModel import yt_dlp app = FastAPI ( ) class Job ( BaseModel ) : url : str BASE_OPTS = { "quiet" : True , "noplaylist" : True , "socket_timeout" : 30 , "outtmpl" : "/downloads/%(id)s.%(ext)s" , "format" : "bv*[height<=720]+ba/b[height<=720]/b" , } def run ( url : str , download : bool ) : with yt_dlp . YoutubeDL ( BASE_OPTS ) as ydl : info = ydl . extract_info ( url , download = download ) return { "id" : info . get ( "id" ) , "title" : info . get ( "title" ) , "duration" : info . get ( "duration" ) , "file" : info [ "requested_downloads" ] [ 0 ] [ "filepath" ] if download else None , } @app . post ( "/download" ) async def download ( job : Job ) : try : return await run_in_threadpool ( run , job . url , True ) except yt_dlp . utils . DownloadError as e : raise HTTPException ( status_code = 422 , detail = str ( e ) ) Add fastapi and uvicorn[standard] to the pip line, then run it: docker build -t yt-dlp-api . docker run -d -p 8000:8000 --user "$(id -u):$(id -g)" -v "$PWD/downloads:/downloads" yt-dlp-api curl -X POST localhost:8000/download -H 'Content-Type: application/json' \ -d '{"url": "https://soundcloud.com/forss/flickermood"}' # {"id":"293","title":"Flickermood","duration":213.886,"file":"/downloads/293.m4a"} A link yt-dlp can't handle comes back as a 422 with its own error message, so your app can show it or retry. What this doesn't handle yet, roughly in the order it bites you: a long video holds the HTTP request open (move downloads to a queue past a few users), files pile up in /downloads (push them to S3 or R2 and delete the local copy), the image goes stale (next section), and port 8000 has no auth. Keep it fresh or it breaks A server install nobody updates is a countdown timer. Sites change their internals and yt-dlp ships fixes constantly, so rebuild the image on a schedule: # cron: update Sunday 4am, log the result 0 4 * * 0 /usr/local/bin/yt-dlp -U >> /var/log/yt-dlp-update.log 2 >& 1 And alert on failures. The default failure mode is silence, a job exits non-zero and you find out weeks later. The one thing Docker can't fix YouTube and most big sites treat AWS, GCP, Hetzner and VPS ranges as bots. You get HTTP 403 , "Sign in to confirm you're not a bot", heavy throttling, or downloads that work for a day and then stop. This is not a yt-dlp bug and rebuilding won't change it, your IP reputation is the problem. Residential or ISP proxies help, at real per-GB cost; cookies from a logged-in account help but risk that account, so never use one you care about; spacing requests with --sleep-requests extends how long an IP lasts. Serverless is the worst case, shared IP pools other people already burned. I got tired of running this myself and built importly.io : you send it the link from your backend and get the file, transcript or metadata back, and it keeps working from cloud servers. Disclosure: it's my product, so if you'd rather run your own container, everything above does the job. The longer version, with Docker Compose and cookies, a download archive for recurring jobs, the headless install without Docker, and exporting cookies to a server, is on ytdlp.org .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/yyildiz/running-yt-dlp-in-docker-on-a-server-361e

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
