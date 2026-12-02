---
title: "An n8n workflow example: from Airtable to finished Shopify products"
slug: "an-n8n-workflow-example-from-airtable-to-finished-shopify-products"
author: "Dinnes D."
source: "devto_ai"
published: "Wed, 02 Dec 2026 01:41:02 +0000"
description: "Most n8n workflow examples stop at "send a Slack message when a form is filled". This one was built for a jewellery brand on Shopify. Two n8n workflows, 67 n..."
keywords: "google, product, collection, airtable, one, workflow, research, shopify"
generated: "2026-12-02T01:49:19.509227"
---

# An n8n workflow example: from Airtable to finished Shopify products

## Overview

Most n8n workflow examples stop at "send a Slack message when a form is filled". This one was built for a jewellery brand on Shopify. Two n8n workflows, 67 nodes between them, take a collection from a row in Airtable to finished, categorised Shopify products with images on every variant. The job it replaces A jewellery catalogue is mostly variants. One collection is dozens of products, each with metals, sizes and stones, and each needs a title that does not collide with another, a description in the brand's voice, a Google product category and images attached to every variant. Done by hand that is a day per collection, and the twentieth product gets less care than the first. The research underneath has the same problem: what competitors call a moonstone ring, what buyers say about aquamarine, and which keywords Google Shopping rewards. Nobody does that consistently for every collection by hand. Two workflows, two jobs Splitting the work in two keeps each workflow readable and lets the research run once per collection, not once per product. Workflow one: The collection doc generator, 29 nodes. Reads the collection from Airtable, runs four Perplexity research passes in parallel, and has Gemini write a brand doc and Google Shopping title rules into Google Docs. Workflow two: The master collection builder, 38 nodes. Loops one product at a time: gathers images, writes the copy with Gemini, creates the Shopify product and updates Airtable with the result. Workflow one: research written once It reads the collection row from Airtable, then runs four Perplexity deep research passes in parallel: the competitor landscape, the materials, customer sentiment and Google Shopping keywords. The four results merge, and Gemini writes two documents from them: a brand identity doc and a set of title directives for Google Merchant Center. Both are saved in Google Drive as Google Docs, and their IDs go back onto the Airtable row. The output is a reusable brief, not a one-off answer. Every product in the collection is written from the same research. Workflow two: one product at a time It reads the collections marked ready in Airtable and loops one product at a time. Images come from either source: if the row points at Canva, it triggers a Canva export, polls the export status and waits for the files; if it points at a Google Drive folder, it lists the images there instead. It then pulls the brand doc and title directives back out of Google Docs and hands everything to Gemini for the product copy. Titles that cannot collide Before anything is created, the workflow builds a title query, checks the existing product titles in Shopify and resolves a unique one. This is the step people skip. Two products with the same title is a support problem later and a Merchant Center problem immediately. Then it builds the Shopify payload, creates the product, waits for it to settle and assigns the image to every variant rather than only the first. It makes sure the variant set is complete, sets the Google product category and writes the result back to Airtable, so a rerun knows what is already done. What to copy for your own workflows One source of record. Airtable holds the state, so every run reads and writes the same place and a rerun skips finished work. Research once. Expensive AI research runs per collection and is saved as a document, not repeated per product. Code nodes for logic. 25 Code nodes hold the field mapping, deduplication and payload shaping, which read more clearly as JavaScript than as a chain of Set nodes. Waits and retries. The Canva export and the Shopify create are slower than the rest of the flow, so they get their own wait and retry handling. Check before you create. Look up what already exists, such as titles, before writing anything new. The stack is n8n, self-hosted, with Airtable as the source of record, Canva and Google Drive for images, Google Docs for the generated briefs, Perplexity for research, Google Gemini for the copy and the Shopify Admin API for the writes. The full case study for this n8n pipeline has the build details. If you have a repetitive store task like this, see my AI and workflow automation service or book a call . I am Dinnes, a full-stack developer and automation engineer working with clients in the US, Europe and Australia. More of my work is at deeve.info .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/deevetechdev/an-n8n-workflow-example-from-airtable-to-finished-shopify-products-361

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
