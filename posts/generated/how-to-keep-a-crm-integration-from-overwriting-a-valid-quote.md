---
title: "How to keep a CRM integration from overwriting a valid quote"
slug: "how-to-keep-a-crm-integration-from-overwriting-a-valid-quote"
author: "Roman Shabliy"
source: "devto_python"
published: "Tue, 15 Dec 2026 09:32:32 +0000"
description: "A sales rep saved a $4,600 estimate yesterday. Today the customer calls and says, “We paid $8,000 last time. I can sign off on $5,000 myself.” What amount sh..."
keywords: "keep, clear, estimate, amount, draft, null, saved, update"
generated: "2026-12-15T09:52:33.828958"
---

# How to keep a CRM integration from overwriting a valid quote

## Overview

A sales rep saved a $4,600 estimate yesterday. Today the customer calls and says, “We paid $8,000 last time. I can sign off on $5,000 myself.” What amount should the integration send to the CRM? I’d leave the amount out of the update. The first number belongs to an earlier order. The second tells us who can approve a purchase. Neither gives the rep a reason to change yesterday’s estimate. Now suppose the transcript parser gets this exactly right. It returns null for the agreed amount. The integration copies that field into the update, the CRM interprets null as a request to clear the field, and the $4,600 disappears. The example comes from a fictional print shop call on my site . The customer also corrects the delivery date during that call, so there’s a real change to save alongside a field that needs to stay untouched. Two inputs that should produce different requests For this example, the CRM leaves omitted fields alone and clears fields sent as null. Check those behaviors against your own API before using this code. In the first case, the draft has no confirmed amount. The rep keeps the estimate. The outgoing update should be an empty object. In the second case, the draft is identical. The rep has checked the record and found that yesterday’s estimate belongs to a different order. They explicitly choose to clear it. This time the update should include the amount field with a null value. Keep that decision in the review interface. The parser supplies a draft. The application gets the rep’s decision separately. A regression test you can run in Python 3 import json def amount_patch ( draft , decision ) : if decision == "keep" : return { } if decision == "clear" : return { "amount_cents" : None } value = draft . get ( "agreed_cents" ) if decision == "replace" and type ( value ) is int and value >= 0 : return { "amount_cents" : value } raise ValueError ( "Review the amount before saving" ) draft = { "agreed_cents" : None } estimate = { "amount_cents" : 460000 } keep = amount_patch ( draft , "keep" ) clear = amount_patch ( draft , "clear" ) assert "amount_cents" not in keep assert json . dumps ( clear ) == '{"amount_cents": null}' saved = estimate . copy ( ) saved . update ( keep ) assert saved [ "amount_cents" ] == 460000 saved . update ( clear ) assert saved [ "amount_cents" ] is None free = amount_patch ( { "agreed_cents" : 0 } , "replace" ) assert free == { "amount_cents" : 0 } The first assertion catches the bug before any network request. A check like keep.get("amount_cents") is None would pass for both an empty dictionary and a dictionary containing an explicit None. Checking membership catches that difference. The last test covers a free replacement order. If you check the amount with if value , Python treats zero as false and silently skips a valid change. One more check belongs in a CRM test account. Save a $4,600 estimate, submit a call note with the amount omitted, then read back the deal. Repeat with an explicit clear. Inspect the outgoing JSON both times. A client library that drops null fields during serialization will make your clear button appear to work while the old estimate stays on the record. An AI agent generated this article from the example on my site. The code passed in Python 3.13. Changing the keep branch to return an explicit null caused the first assertion to fail.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/roman_shabliy_639574927a8/how-to-keep-a-crm-integration-from-overwriting-a-valid-quote-3hb3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
