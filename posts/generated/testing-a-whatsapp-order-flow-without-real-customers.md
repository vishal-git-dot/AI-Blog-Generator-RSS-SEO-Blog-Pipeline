---
title: "Testing a WhatsApp order flow without real customers"
slug: "testing-a-whatsapp-order-flow-without-real-customers"
author: "Whats360 — WhatsApp Business API & Automation"
source: "devto_webdev"
published: "Wed, 16 Dec 2026 05:40:03 +0000"
description: "Every WhatsApp order flow gets tested the same way the first time: someone places a real order with a real card and waits to see if a message arrives. That t..."
keywords: "message, order, one, test, not, event, whatsapp, store"
generated: "2026-12-16T05:46:12.650752"
---

# Testing a WhatsApp order flow without real customers

## Overview

Every WhatsApp order flow gets tested the same way the first time: someone places a real order with a real card and waits to see if a message arrives. That test proves one message can be sent. It does not prove the flow survives a retry, a duplicate event, or a status that arrives out of order. Separate the event from the message The order event and the notification are two different things, and they fail differently. The event arrives from the store, the message goes out through WhatsApp, and a status comes back. If you test them as one step, a failure tells you nothing about which part broke. Replay the same event twice Send the same order event twice and count the messages. One message means your duplicate guard works. Two messages means it does not exist yet, and the next retry from the store will hit a real customer twice. The guard is usually a stable key: the order id plus the type of message. Build the key before sending, not after, and store it with the message id so a later replay can be checked instead of guessed. One test number, one order Use a single test number that is not a customer, and a test order that is clearly marked as such in the store. Then run three passes: the confirmation, a status change, and a cancellation. Each pass should produce exactly one message, and each message should be traceable back to its order. What to check on every run The message id and the state it ended in. The error code when there is one, stored as a value and not only written into a log line. The timestamp of the event and the timestamp of the send. The order id the message belongs to. Without those four, a support question becomes a search across three dashboards. The two responses that look like success An accepted webhook and an accepted send are both just acceptance. Neither one says the message reached the handset. Meta's webhook reference states that an outgoing message can produce up to three separate status webhooks, one each for sent, delivered and read (developers.facebook.com/docs/whatsapp/cloud-api/webhooks/components), which is the point: the outcome arrives later, as separate events, not in the response to your call. If your test stops at "the request returned 200", you have tested your own code and not the delivery. Two separate bugs usually sit behind that silence, and a field note on silent WhatsApp order notifications walks through both before you start changing code. When to turn it on After one pass survives a replay without a duplicate, and after a failure produces an error code you can look up. Not before. If you want the wiring for this on a real store, how to test the first order without sending a duplicate message walks through a Salla store connected to n8n, including the duplicate key and the three test passes. I work on Whats360 , an independent WhatsApp automation platform. The free plan is enough to run the three passes above.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/mohamedfares/testing-a-whatsapp-order-flow-without-real-customers-f83

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
