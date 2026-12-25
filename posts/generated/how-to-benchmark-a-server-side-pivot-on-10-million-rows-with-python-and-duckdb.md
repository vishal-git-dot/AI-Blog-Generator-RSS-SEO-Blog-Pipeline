---
title: "How to benchmark a server-side pivot on 10 million rows with Python and DuckDB"
slug: "how-to-benchmark-a-server-side-pivot-on-10-million-rows-with-python-and-duckdb"
author: "ServerSide Pivot"
source: "devto_python"
published: "Fri, 25 Dec 2026 22:16:25 +0000"
description: "I maintain ServerSide Pivot, the MIT-licensed engine used here. AI wrote this tutorial at my request using the benchmark results linked below. All the data i..."
keywords: "request, first, quarter, python, orders, channel, benchmark, pivot"
generated: "2026-12-25T22:38:50.564519"
---

# How to benchmark a server-side pivot on 10 million rows with Python and DuckDB

## Overview

I maintain ServerSide Pivot, the MIT-licensed engine used here. AI wrote this tutorial at my request using the benchmark results linked below. All the data is synthetic. An extra call to the pivot engine before starting the timer changed my result by more than two orders of magnitude. Time the first request over ten million loaded orders and I get 338.3 ms . Repeat the same request and the median drops to 1.5 ms . Move a dimension into the columns and the first request for that layout takes 449.7 ms . Which number belongs in a benchmark? I’d report all three and show the request behind each one. Build a test you can check by hand Start with Region and Product on rows, Quarter on columns and SUM of Revenue as the measure. Expand all four regions. Each contains three products. That gives 12 product rows, four subtotals and a grand total. Including the total column, the two layouts have predictable sizes. The first layout over 10 million orders, in Streamlit. 17 rows and 85 numbers. Columns Numeric cells First request Repeated viewport Quarter 17 × 5 = 85 338.3 ms 1.5 ms Quarter × Channel 17 × 9 = 153 449.7 ms 1.4 ms The second layout splits every quarter into Direct and Partner. The input stays at ten million orders. Changing the output shape forces the runtime to answer a different question. Channel added under Quarter. 153 numbers, and the grand total has not moved. Reproduce the measurement Use a fresh Python 3.12 environment. The example directory at the tested commit contains the generator, version pins, runtime calls and five raw samples. From the repository root, run these commands. cd examples/streamlit_million_rows python -m pip install -r requirements.txt python benchmark.py --rows 10000000 --runs 5 Every run starts a new process and loads a new in-memory adapter. For each layout I time one structural request followed by five reads of the same viewport. The second structural request reuses the loaded adapter. The clock surrounds the Python runtime call. Data generation, loading, reference SQL, HTTP and browser rendering are outside it. Here is how to recover the medians from the saved JSON using just the standard library. import json from pathlib import Path from statistics import median samples = json . loads ( Path ( "benchmark-10m.json" ) . read_text ( ) ) [ "samples" ] for key in ( "quarter_ms" , "channel_ms" ) : first = [ s [ key ] [ 0 ] for s in samples ] repeated = [ t for s in samples for t in s [ key ] [ 1 : ] ] assert len ( first ) == 5 and len ( repeated ) == 25 print ( key , round ( median ( first ) , 1 ) , round ( median ( repeated ) , 1 ) ) Check correctness after the timer stops A fast response can still be stale. After adding Channel, I need to check each split. A grand total alone would miss a Direct order assigned to Partner. The reference query for the second layout is short. SELECT region , product , quarter , channel , SUM ( revenue ) FROM orders GROUP BY ROLLUP ( region , product ) , quarter , channel ROLLUP gives us the product groups, regional subtotals and the overall row for each quarter and channel. The checker turns those groups into a cell map, computes the row totals and compares every response. All 60 responses matched, including the grand total of 5,049,929,129. What I would change next This was a single-user run on Windows with an Intel Core i7-11800H, 16 GB of RAM, Python 3.12.6, DuckDB 1.5.6 and ServerSide Pivot 0.4.8. The first pivot ranged from 328.8 to 373.1 ms. The median setup costs were 3.82 seconds to generate the orders and 0.57 seconds to load them. For a real application, I would next replace Region with Account, change filters between reads and measure the time until a user can interact with the grid. A compact result over millions of facts and a wide result with thousands of distinct keys put very different demands on a system. What is the slowest interaction in your grid today?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/serverside_pivot/how-to-benchmark-a-server-side-pivot-on-10-million-rows-with-python-and-duckdb-4g9k

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
