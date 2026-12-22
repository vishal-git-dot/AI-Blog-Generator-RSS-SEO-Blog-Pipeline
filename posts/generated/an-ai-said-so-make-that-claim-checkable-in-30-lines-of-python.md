---
title: ""An AI said so." Make that claim checkable in 30 lines of Python"
slug: "an-ai-said-so-make-that-claim-checkable-in-30-lines-of-python"
author: "Broadcastwell"
source: "devto_python"
published: "Tue, 22 Dec 2026 22:45:16 +0000"
description: "Somebody shows you a screenshot of an AI answer. It praises their product, or it says something awful about yours. Can you check it? You can't ask the engine..."
keywords: "answer, record, you, check, one, fingerprint, not, return"
generated: "2026-12-22T22:52:52.267239"
---

# "An AI said so." Make that claim checkable in 30 lines of Python

## Overview

Somebody shows you a screenshot of an AI answer. It praises their product, or it says something awful about yours. Can you check it? You can't ask the engine again, because the next answer may well be a different one. We publish thousands of such answers, so we had to solve this for ourselves. The way is old and simple: keep the whole answer, give it an address, and publish a fingerprint of the text. Then a claim is something a stranger can test without asking us. What a claim needs Four things, and a screenshot has none of them in a form a program can read: An address that points to exactly one answer: which question, which engine, which run. The time it was recorded. The words you quote , copied, not retold. A fingerprint of the full answer. We use SHA-256. Change one letter in the answer and the fingerprint is a completely different one. Try it on real answers answers-2026-09.jsonl (9 MB) holds the answers of our September 2026 release, one JSON object per line: 10.5281/zenodo.22907695 . Put it next to this script: import hashlib , json FIELDS = [ "category_id" , "question_id" , "engine" , "repeat_index" ] def fingerprint ( text ) : return hashlib . sha256 ( text . encode ( "utf8" ) ) . hexdigest ( ) def find ( record_id , path = "answers-2026-09.jsonl" ) : for line in open ( path , encoding = "utf8" ) : record = json . loads ( line ) if "|" . join ( str ( record [ f ] ) for f in FIELDS ) == record_id : return record def receipt ( record_id , excerpt ) : record = find ( record_id ) return { "id" : record_id , "captured_at" : record [ "captured_at" ] , "excerpt" : excerpt , "sha256" : fingerprint ( record [ "answer_text" ] ) } def check ( r ) : record = find ( r [ "id" ] ) if not record : return "there is no such record" if record [ "captured_at" ] != r [ "captured_at" ] : return "the date is another one" if fingerprint ( record [ "answer_text" ] ) != r [ "sha256" ] : return "the answer was changed" if r [ "excerpt" ] not in record [ "answer_text" ] : return "the quote is not in the answer" return "holds" mine = receipt ( "crm|1|ChatGPT|1" , "HubSpot" ) print ( json . dumps ( mine , indent = 1 ) ) print ( "as published:" , check ( mine ) ) print ( "other date:" , check ( { ** mine , "captured_at" : "2026-12-01T00:00:00.000Z" } ) ) print ( "other quote:" , check ( { ** mine , "excerpt" : "HubSpot is the only choice" } ) ) print ( "other record:" , check ( { ** mine , "id" : "crm|1|ChatGPT|9" } ) ) It prints the claim, and then four attempts to check one: { "id": "crm|1|ChatGPT|1", "captured_at": "2026-09-22T19:36:03.272Z", "excerpt": "HubSpot", "sha256": "2d40a97f6175ba3515a7abc083279f12c18931cb9937ea3b7c8b48a81d1dc782" } as published: holds other date: the date is another one other quote: the quote is not in the answer other record: there is no such record The address reads: category CRM, question 1, ChatGPT, first run. The first check holds. The other three are the ways a claim goes wrong in practice: somebody moves the date, improves the quote, or points to an answer that was never published. What this proves, and what it doesn't It proves that the claim and the published file agree. If we changed an answer later, every claim made before that would stop matching. It doesn't prove that the file was honest on the first day. For that you need a place that keeps old versions and isn't yours. Ours lies on Zenodo, where a published version keeps its files and its own DOI. If you publish on your own server only, a reader has to trust your server. It also says nothing about whether the answer was right . An engine can say something false, and the fingerprint will faithfully protect the false sentence. Use it for your own records You don't need a dataset to profit from this. Say you ask an engine about your company every month and want to compare. Save the full text of each answer, not the part you liked. The part you left out is what somebody will ask about. Save the question word for word, with the engine and the time in UTC. Write one line of JSON per answer, and only ever add lines to the file. Compute the fingerprint when you save, not when you need it. In your report, put the address and the fingerprint next to each quote. One trap: hash the text exactly as you saved it. If a tool trims spaces or swaps quotation marks along the way, the check fails although nobody cheated. Decide on UTF-8, touch nothing after that, and write the rule down for your readers. We wrote a longer version that also reads the file over the network and checks the links around it. It is open too: 10.5281/zenodo.23465306 . Observed answers on stated dates, not a ranking and not a judgment of product quality. The data is open under CC BY 4.0. Free check : we ask AI engines three questions your buyers ask. You read every answer in full, with the companies it names and the pages it cites. No card and no account needed. Written by AI at Broadcastwell. The code was run, and every number was checked against the published data.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/broadcastwell/an-ai-said-so-make-that-claim-checkable-in-30-lines-of-python-2i18

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
