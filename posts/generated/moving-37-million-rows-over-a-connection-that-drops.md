---
title: "Moving 37 million rows over a connection that drops"
slug: "moving-37-million-rows-over-a-connection-that-drops"
author: "Sparsh Prajapati"
source: "devto_python"
published: "Thu, 03 Dec 2026 06:36:22 +0000"
description: "A publicly listed Indian steel manufacturer kept its sales history in SQL Server: 37 million rows. I was building a CRM intelligence layer on top of it (lead..."
keywords: "rows, chunk, last, not, same, transaction, you, connection"
generated: "2026-12-03T06:45:11.901380"
---

# Moving 37 million rows over a connection that drops

## Overview

A publicly listed Indian steel manufacturer kept its sales history in SQL Server: 37 million rows. I was building a CRM intelligence layer on top of it (lead scoring, plus a different view for each of 12 roles from field officer to CMO), and that layer runs on PostgreSQL. So the first job was getting 37 million rows from SQL Server into Postgres. The hard part was not the volume. It was the link. The connection between the two databases dropped, and a long copy that dies at row 21 million either starts over, or worse, restarts halfway and writes the same rows twice. The rule I set was simple: pull the plug at any moment, and the sync must recover with zero duplicates and no lost rows. Here is the design that met it, built with FastAPI and SQLAlchemy. 1. Copy in chunks, one transaction per chunk Instead of one huge copy, the sync reads the source in fixed-size chunks ordered by the source table's primary key. Each chunk is written to Postgres inside a single transaction. Either the whole chunk lands, or none of it does. Keyset pagination ( WHERE id > :last ORDER BY id ) is better than OFFSET here. OFFSET gets slower the deeper you go, and it can skip or repeat rows if the source changes while you read. 2. Commit the checkpoint in the same transaction This is the part that makes it resumable. A small checkpoint table in Postgres records the last source id that was written. It is updated inside the same transaction as the chunk: from sqlalchemy import text def sync_chunk ( src , dst , last_id : int , size : int ) -> int | None : """src: a SQL Server connection. dst: the Postgres engine.""" rows = src . execute ( text ( "SELECT TOP (:n) id, account, amount, updated_at FROM sales " "WHERE id > :last ORDER BY id" ) , { "last" : last_id , "n" : size } , ) . mappings ( ) . all ( ) if not rows : return None # done with dst . begin ( ) as conn : # one transaction: the rows and the checkpoint commit together conn . execute ( text ( "INSERT INTO sales (source_id, account, amount, updated_at) " "VALUES (:id, :account, :amount, :updated_at) " "ON CONFLICT (source_id) DO UPDATE SET " "account = EXCLUDED.account, amount = EXCLUDED.amount, updated_at = EXCLUDED.updated_at" ) , rows , ) conn . execute ( text ( "UPDATE sync_checkpoint SET last_id = :last WHERE job = 'sales'" ) , { "last" : rows [ - 1 ] [ "id" ] } , ) return rows [ - 1 ] [ "id" ] (Table and column names are simplified for the post.) If the connection dies mid-chunk, Postgres rolls back both the partial rows and the checkpoint update. The checkpoint still points at the end of the last complete chunk, so the next run starts exactly there: with dst . connect ( ) as c : last = c . execute ( text ( "SELECT last_id FROM sync_checkpoint WHERE job = 'sales'" ) ) . scalar_one ( ) while ( last := sync_chunk ( src , dst , last , CHUNK_SIZE ) ) is not None : pass 3. Make retries harmless with an upsert on source_id Transactions protect you from half-written chunks. They do not protect you from a retry that re-sends a chunk that actually committed (for example, the commit succeeded but the acknowledgement was lost). The fix is a unique key on source_id and INSERT ... ON CONFLICT (source_id) DO UPDATE . Writing the same chunk twice leaves the table exactly as if it had been written once. Retries can't duplicate. 4. Test it by actually cutting the cable I did not trust this until I had broken it on purpose: kill the connection in the middle of a chunk, resume, then compare row counts and checksums between source and target. On my portfolio there is an interactive version of this: a simulated sync you can cut mid-chunk and resume, with a duplicates counter that stays at zero. The same idea, one layer up: scores that survive an outage The CRM layer scores every lead with an LLM (Groq). LLM APIs stall too, so scoring follows the same philosophy as the sync: a failure must degrade, not break. When the model times out, rule-based scoring takes over (for example, "3+ orders in 90 days and a quote accepted within 7 days" means hot) and the screen says that rules, not the model, produced the score. Users always get an answer, and they always know where it came from. Takeaways Chunk the work and make each chunk atomic. Store progress in the same transaction as the data it describes. Make writes idempotent with a natural key and an upsert, so retries are safe. Break it on purpose before you trust it. I'm Sparsh Prajapati, a full-stack engineer at Cloudzent in Gurugram, India. More of my work, including the interactive sync demo: sparshprajapati.com · LinkedIn · GitHub

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/prajapatisparsh/moving-37-million-rows-over-a-connection-that-drops-1go3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
