---
title: "JSON.parse silently changes large integer IDs: why 9007199254740993 becomes ...992"
slug: "jsonparse-silently-changes-large-integer-ids-why-9007199254740993-becomes-992"
author: "Guih"
source: "devto_webdev"
published: "Tue, 22 Dec 2026 00:09:51 +0000"
description: "Your frontend looks up an order by the ID it got from an API, and the backend answers "not found". In the logs, the ID is off by one in the last digit. Here'..."
keywords: "json, number, obj, console, log, bigint, ids, value"
generated: "2026-12-22T00:16:42.160830"
---

# JSON.parse silently changes large integer IDs: why 9007199254740993 becomes ...992

## Overview

Your frontend looks up an order by the ID it got from an API, and the backend answers "not found". In the logs, the ID is off by one in the last digit. Here's what's going on: const text = '{"id": 9007199254740993, "name": "order"}' ; const obj = JSON . parse ( text ) ; console . log ( obj . id ) ; console . log ( Number . MAX_SAFE_INTEGER ) ; console . log ( Number . isSafeInteger ( obj . id ) ) ; console . log ( 9007199254740993 === 9007199254740992 ) ; console . log ( JSON . stringify ( obj ) ) ; On Node.js v26.13.0 this prints: 9007199254740992 9007199254740991 false true {"id":9007199254740992,"name":"order"} The JSON says ...993 , the parsed value is ...992 . No exception, no warning. And when you JSON.stringify it back, the wrong value is what gets sent and saved. With more digits the drift gets bigger: console . log ( JSON . parse ( '{"id": 1234567890123456789}' ) . id ) ; 1234567890123456800 fetch 's res.json() behaves the same way: new Response ( '{"id": 9007199254740993}' ) . json ( ) . then ( o => console . log ( o . id ) ) ; 9007199254740992 Why it happens A JavaScript number is an IEEE 754 double with a 53-bit significand. Every integer is exactly representable only up to ±(2^53 - 1), which is 9007199254740991 , a.k.a. Number.MAX_SAFE_INTEGER . Above that, the gap between representable integers grows to 2, then 4, then 8, and so on. 9007199254740993 falls in a gap, so it's rounded to the nearest representable value, 9007199254740992 . That's why 9007199254740993 === 9007199254740992 is true . The JSON format itself doesn't limit the size of numbers. The loss happens when a JSON number is converted to a JavaScript number . Python's json module, for example, produces an arbitrary-precision int , so the same JSON keeps its value: python -c "import json; d=json.loads('{\"id\": 9007199254740993}'); print(d['id'], type(d['id']).__name__)" 9007199254740993 int That's why this usually shows up as "the ID is fine on the server (Python, a Java long , a database BIGINT ) and broken as soon as it reaches the browser or Node.js". 64-bit IDs such as Snowflake IDs are almost always above the safe range. The fix 1. Send IDs as strings (best option) The most reliable fix is to not send big integers as JSON numbers at all. You don't do arithmetic on IDs, so a string is enough: const obj = JSON . parse ( '{"id": "9007199254740993"}' ) ; console . log ( obj . id , typeof obj . id ) ; console . log ( BigInt ( obj . id ) + 1n ) ; 9007199254740993 string 9007199254740994n If you really need math, convert to BigInt after parsing. APIs that return both a number and a string field (like id and id_str ) are using this same workaround. 2. Use the reviver's context.source on the receiving side If you can't change the API, a JSON.parse reviver can read the original text. Its third argument, context , has a source property with the number's text before rounding: const text = '{"id": 9007199254740993, "price": 12.5}' ; const obj = JSON . parse ( text , ( key , value , context ) => { if ( typeof value === 'number' && ! Number . isSafeInteger ( value ) && Number . isInteger ( value ) ) { return BigInt ( context . source ) ; } return value ; } ) ; console . log ( obj ) ; { id : 9007199254740993n , price : 12.5 } This is a fairly recent feature (JSON.parse source text access). It worked on my Node.js v26.13.0, but if you target older browsers or runtimes, check support first or use a dedicated parser such as json-bigint . 3. Writing BigInt back out JSON.stringify can't serialize a BigInt on its own: JSON . stringify ( obj ) ; TypeError: Do not know how to serialize a BigInt JSON.rawJSON , from the same feature set, lets you emit it as an unquoted number: console . log ( JSON . stringify ( obj , ( k , v ) => typeof v === 'bigint' ? JSON . rawJSON ( v . toString ( ) ) : v ) ) ; { "id" : 9007199254740993 , "price" : 12.5 } In code review 64-bit integer IDs (database BIGINT , Snowflake IDs) returned as JSON numbers. IDs received in the frontend or Node.js and written straight back with PUT / POST . Test data that only uses small IDs. A single value like 9007199254740993 catches this immediately. Places where a Number.isSafeInteger() check belongs. Takeaway A JavaScript number holds integers exactly only up to Number.MAX_SAFE_INTEGER (9007199254740991). Anything bigger is silently rounded by JSON.parse and res.json() , and writing it back corrupts the original data. Have the API send big IDs as strings; on the receiving side, use the reviver's context.source with BigInt , and JSON.rawJSON to write them back. Written with AI assistance.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/guih/jsonparse-silently-changes-large-integer-ids-why-9007199254740993-becomes-992-34k6

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
