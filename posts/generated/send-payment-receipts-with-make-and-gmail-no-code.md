---
title: "Send Payment Receipts with Make and Gmail (No Code)"
slug: "send-payment-receipts-with-make-and-gmail-no-code"
author: "Stackscale"
source: "devto_ai"
published: "Tue, 01 Dec 2026 01:25:29 +0000"
description: "Learn how to send payment receipts with make so every customer gets proof the same day they paid. A daily Make scenario watches your sheet for invoices newly..."
keywords: "receipt, customer, paid, email, sent, gmail, invoice, payment"
generated: "2026-12-01T01:34:44.738378"
---

# Send Payment Receipts with Make and Gmail (No Code)

## Overview

Learn how to send payment receipts with make so every customer gets proof the same day they paid. A daily Make scenario watches your sheet for invoices newly marked paid, sends the receipt by Gmail, and marks the row so no customer gets the same receipt twice. What this automation does A payment lands in the sheet, and the receipt never goes out. The customer emails asking for proof, you dig through invoices by hand, and an hour is gone. This workflow finds every invoice newly marked paid, sends the receipt by Gmail the same day, and marks the row receipt sent so no customer is sent the same receipt twice. This is the opposite direction from collecting receipts into a ledger, and it is not a reminder before payment. The customer has already paid, and now you owe them a receipt. All figures in this tutorial are fictional demo data, not real invoices. Prerequisites A Make account A Google Sheet with six columns: invoice , customer , amount , paid_date , email , receipt_status A Gmail account connected to Make Disclosure: Some links below are affiliate links, meaning StackScale may earn a commission at no extra cost to you. Make: https://www.make.com/en/register?pc=stackscale&affiliateSource=devto Google Sheets: https://sheets.google.com Gmail: https://mail.google.com The scenario at a glance You only need three Make modules: Google Sheets, Gmail, and Google Sheets. Google Sheets (Search Rows) — finds rows where the receipt status is blank and a paid date is set. Gmail (Send an Email) — sends the receipt to the customer with the invoice number, amount, and paid date. Google Sheets (Update a Row) — writes receipt sent so the same customer is never sent the same receipt twice. Step 1: Find the newly paid invoices in Sheets Add the Google Sheets module and pick Search Rows . Filter for rows where the receipt status is blank and a paid date is set. With the demo data, that returns three rows: invoice customer amount paid_date email INV-1041 Acme Corp $480.00 2026-11-27 acme@example.com INV-1042 Brightline Ltd $1,150.00 2026-11-28 brightline@example.com INV-1043 Northwind Traders $320.00 2026-11-29 northwind@example.com Step 2: Send the receipt with Gmail Add the Gmail module and pick Send an Email . The email goes to the customer with the invoice number, customer name, amount, and paid date — for example: INV-1041, Acme Corp, $480.00, paid 2026-11-27. Proof of payment, in their inbox the same day. Step 3: Map the fields Map the Sheet row into the Gmail receipt and the status update like this: { "invoice" : "{{1.invoice}}" , "customer" : "{{1.customer}}" , "amount" : "{{1.amount}}" , "paid_date" : "{{1.paid_date}}" , "email" : "{{1.email}}" , "status" : "receipt sent" } Field mapping: Invoice → Email subject and body — {{1.invoice}} (demo value: INV-1041) Customer → Email body — {{1.customer}} (demo value: Acme Corp) Amount → Email body — {{1.amount}} (demo value: $480.00) Paid date → Email body — {{1.paid_date}} (demo value: 2026-11-27) Email → Email recipient — {{1.email}} (demo value: acme@example.com ) Step 4: Test it with the demo data Run the scenario once and check the finished rows: invoice customer amount paid_date status INV-1041 Acme Corp $480.00 2026-11-27 RECEIPT SENT INV-1042 Brightline Ltd $1,150.00 2026-11-28 RECEIPT SENT INV-1043 Northwind Traders $320.00 2026-11-29 RECEIPT SENT Check the arithmetic before you trust the run: 480.00 + 1,150.00 + 320.00 = 1,950.00. Three paid, three receipts sent. The finished result Every invoice newly marked paid gets one receipt sent to its customer the same day, and the sheet records that it was sent. Three invoices paid, three receipts sent, $1,950.00 accounted for. One honest limit This sends receipts — it does not collect payment, and it cannot issue refunds. Match the payment before you send. This is about sending payment receipts after payment with a daily Make check and a Gmail receipt, not collecting receipts into a ledger, and not a reminder before payment. Watch the full tutorial The video at the top walks through the whole build in under three minutes, including the exact module setup and the field mapping. Subscribe to StackScale on YouTube for a new automation tutorial every day.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/stackscale/send-payment-receipts-with-make-and-gmail-no-code-414b

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
