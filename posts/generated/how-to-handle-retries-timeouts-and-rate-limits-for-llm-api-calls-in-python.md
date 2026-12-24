---
title: "How to Handle Retries, Timeouts, and Rate Limits for LLM API Calls in Python"
slug: "how-to-handle-retries-timeouts-and-rate-limits-for-llm-api-calls-in-python"
author: "Aemythh"
source: "devto_python"
published: "Thu, 24 Dec 2026 05:30:28 +0000"
description: "In my previous tutorial on building an AI support-ticket triage script , we enforced strict JSON outputs with Pydantic. That solves one half of making LLM ca..."
keywords: "openai, retry, logging, import, exc, attempt, retries, api"
generated: "2026-12-24T05:37:25.842962"
---

# How to Handle Retries, Timeouts, and Rate Limits for LLM API Calls in Python

## Overview

In my previous tutorial on building an AI support-ticket triage script , we enforced strict JSON outputs with Pydantic. That solves one half of making LLM calls reliable. The other half shows up the moment your script meets real traffic: APIs fail . Rate limits ( 429 ), temporary server errors ( 5xx ), and slow requests that hang indefinitely will quickly break a naive API wrapper. In this guide, we'll wrap an LLM API call in Python with: Explicit timeouts so requests can't hang forever Selective retries (retry transient errors, fail fast on bad requests) Exponential backoff with jitter Clear logging so failures aren't silent Prerequisites Python 3.10+ An OpenAI-compatible API key (we'll use a free key from Google AI Studio ) The openai package: pip install openai Step 1: Set an Explicit Timeout and Disable Hidden Retries By default, SDKs often retry silently in the background. When you want full control over backoff timing and observability, set timeout explicitly and turn off default retries with max_retries=0 : import logging import os from openai import OpenAI logging . basicConfig ( level = logging . INFO , format = "%(asctime)s | %(levelname)s | %(message)s" , ) logger = logging . getLogger ( __name__ ) client = OpenAI ( api_key = os . environ [ "GEMINI_API_KEY" ] , base_url = "https://generativelanguage.googleapis.com/v1beta/openai/" , timeout = 15.0 , max_retries = 0 , ) MODEL = os . environ . get ( "LLM_MODEL" , "gemini-3.5-flash-lite" ) Keeping LLM_MODEL in an environment variable also makes it trivial to swap models when providers deprecate older IDs. Step 2: Retry Only Transient Errors With Exponential Backoff Not every error should be retried: Do retry: 429 ( RateLimitError ), timeouts ( APITimeoutError ), network drops ( APIConnectionError ), and 5xx server errors. Do NOT retry: 400 , 401 , 403 , or 404 —retrying a bad key or wrong model name just wastes time and logs. Here's the full resilient_llm.py script: import logging import os import random import time from openai import ( APIConnectionError , APITimeoutError , APIStatusError , OpenAI , RateLimitError , ) logging . basicConfig ( level = logging . INFO , format = "%(asctime)s | %(levelname)s | %(message)s" , ) logger = logging . getLogger ( __name__ ) client = OpenAI ( api_key = os . environ [ "GEMINI_API_KEY" ] , base_url = "https://generativelanguage.googleapis.com/v1beta/openai/" , timeout = 15.0 , max_retries = 0 , ) MODEL = os . environ . get ( "LLM_MODEL" , "gemini-3.5-flash-lite" ) def call_llm_with_retry ( prompt : str , max_attempts : int = 3 , base_delay : float = 1.0 , ) -> str : for attempt in range ( 1 , max_attempts + 1 ) : try : response = client . chat . completions . create ( model = MODEL , messages = [ { "role" : "user" , "content" : prompt } ] , ) return response . choices [ 0 ] . message . content or "" except ( RateLimitError , APITimeoutError , APIConnectionError ) as exc : error_label = type ( exc ) . __name__ if attempt == max_attempts : logger . error ( "Failed after %s attempts (%s): %s" , attempt , error_label , exc ) raise except APIStatusError as exc : if exc . status_code < 500 or attempt == max_attempts : logger . error ( "Non-retryable API error (%s): %s" , exc . status_code , exc ) raise error_label = f "HTTP {exc.status_code}" # Exponential backoff + small random jitter delay = base_delay * ( 2 ** ( attempt - 1 ) ) + random . uniform ( 0 , 0.5 ) logger . warning ( "Attempt %s/%s failed (%s). Retrying in %.2fs..." , attempt , max_attempts , error_label , delay , ) time . sleep ( delay ) raise RuntimeError ( "Unreachable" ) if __name__ == "__main__" : reply = call_llm_with_retry ( "Give one concise tip for debugging REST APIs." ) print ( "\n--- Response ---" ) print ( reply ) Notice the + random.uniform(0, 0.5) jitter. Without jitter, if ten parallel workers hit a 429 at the same second, they'll all retry at the exact same second and trigger another rate limit. Step 3: Run It Windows (PowerShell): $env : GEMINI_API_KEY = "YOUR_API_KEY" python resilient_llm . py macOS / Linux: export GEMINI_API_KEY = "YOUR_API_KEY" python3 resilient_llm.py Bonus: How to Quickly Test Your Retry Logic Don't wait for a real outage to verify retries work. You can temporarily force a bad timeout (e.g., timeout=0.001 ) or trigger a 404 by setting LLM_MODEL="nonexistent-model" —you should see: Timeouts retry 3 times with increasing delays and warning logs. 404 fail immediately without wasting a single retry. Wrapping Up Reliable AI features aren't just about prompt engineering—they depend on the same boring backend fundamentals that keep any external API integration healthy: strict timeouts, selective retries, exponential backoff with jitter, and clear logs.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/arthemist07/how-to-handle-retries-timeouts-and-rate-limits-for-llm-api-calls-in-python-2a2p

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
