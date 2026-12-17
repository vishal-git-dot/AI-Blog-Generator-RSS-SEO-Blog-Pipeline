---
title: "Make a Playwright test fail before trusting it"
slug: "make-a-playwright-test-fail-before-trusting-it"
author: "Don Karter"
source: "devto_webdev"
published: "Thu, 17 Dec 2026 05:18:31 +0000"
description: "A green test can miss a broken cart. If you write or review browser tests, this small fixture lets you see why. If you don't work on tests, you can skip it. ..."
keywords: "test, page, cart, button, fixture, total, playwright, broken"
generated: "2026-12-17T05:21:59.460682"
---

# Make a Playwright test fail before trusting it

## Overview

A green test can miss a broken cart. If you write or review browser tests, this small fixture lets you see why. If you don't work on tests, you can skip it. I work on Octomind at Muvon. This tutorial adapts our original experiment . AI assisted with this article. The experiment used a separate developer agent; the prompt was not run through Octomind. This is a local editorial experiment we ran with a developer agent: one fixture page, two tests, one injected regression, on Node v22.22.2 with @playwright/test 1.66.0 and a cached Chromium. We tested the assertions, not a real checkout or an agent’s success rate. The fixture starts with a $12 mug in the cart. Clicking “Add mug” should change the button to “Added” and show a $24 total. In broken mode, the button still changes, but the total stays at $12 . One test checks only the button; the other checks the total too. Our first draft hid even that: its expected total came from the same switch that broke the fixture, so the expectation moved with the bug and the suite stayed green. The fix was to hardcode $24. Set up a fresh directory You need Node and npm. The original run used Node v22.22.2; the commands below install the same Playwright version and its Chromium browser. Run them in a POSIX shell: mkdir pw-cart && cd pw-cart npm init -y npm install @playwright/test@1.66.0 npx playwright install chromium Save the next files in that directory. The environment variable changes the fixture's behavior, not the expected value. Each test loads the same HTML into its own page and clicks the button by its accessible role and name. cart.spec.js : import { test , expect } from '@playwright/test' ; const total = process . env . BROKEN ? '$12' : '$24' ; const fixture = `<button onclick="this.textContent='Added';document.querySelector('output').textContent='${total}'">Add mug</button><output>$12</output>` ; test ( 'weak: add mug updates button' , async ( { page } ) => { await page . setContent ( fixture ) ; await page . getByRole ( 'button' , { name : 'Add mug' } ) . click ( ) ; await expect ( page . getByRole ( 'button' , { name : 'Added' } ) ) . toBeVisible ( ) ; } ) ; test ( 'strong: add mug updates button and cart total' , async ( { page } ) => { await page . setContent ( fixture ) ; await page . getByRole ( 'button' , { name : 'Add mug' } ) . click ( ) ; await expect ( page . getByRole ( 'button' , { name : 'Added' } ) ) . toBeVisible ( ) ; await expect ( page . locator ( 'output' ) ) . toHaveText ( '$24' ) ; } ) ; cart.config.ts : import { defineConfig } from '@playwright/test' ; export default defineConfig ( { testDir : '.' , timeout : 15000 , use : { browserName : 'chromium' } , workers : 1 } ) ; Run the healthy and broken fixtures unset BROKEN npx playwright test -c cart.config.ts echo "exit code: $?" BROKEN = 1 npx playwright test -c cart.config.ts echo "exit code: $?" In our run, the healthy fixture produced 2 passed , with exit code 0 . The broken fixture produced 1 passed, 1 failed , with exit code 1 . The failure included: Expected: "$24" Received: "$12" The weak test stays green because the button still says “Added.” The strong test fails because its expected total comes from the intended cart behavior, not from the fixture's switch. If the click fails before the total assertion, that failure doesn't tell you whether the total is right; check the page and locator first. The page is deliberately small. The output element stands in for a visible cart total; there is no server, payment, inventory, or persisted order behind it. That makes the broken behavior easy to isolate, but it also limits what the result proves. Passing this example says nothing about whether a real checkout calculates tax, stores a cart, or handles a payment correctly. Use the check on a real test For your own cart, start with known test data and replace page.setContent(fixture) with navigation and setup for an isolated test environment. Establish the expected total independently from the application. Then introduce a controlled defect in that environment, leaving the expectation unchanged, and check that the relevant assertion fails. Restore the behavior and rerun the test. This matters for generated or repaired tests too. Playwright's test agents include a generator that creates tests and a healer that can repair failing tests. Review their assertions against the intended behavior: changing an expected value to match a broken application can make a failing test green without fixing the defect.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/donk8r/make-a-playwright-test-fail-before-trusting-it-1g7b

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
