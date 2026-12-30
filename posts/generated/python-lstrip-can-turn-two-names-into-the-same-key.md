---
title: "Python lstrip can turn two names into the same key"
slug: "python-lstrip-can-turn-two-names-into-the-same-key"
author: "Egor Sivchik"
source: "devto_python"
published: "Wed, 30 Dec 2026 23:12:08 +0000"
description: "An import needs to turn prod-order into order. Passing "prod-" to Python’s lstrip looks plausible, but it returns er. It returns er for prod-er too. If both ..."
keywords: "prod, order, name, python, prefix, lstrip, one, characters"
generated: "2026-12-30T23:26:39.420506"
---

# Python lstrip can turn two names into the same key

## Overview

An import needs to turn prod-order into order. Passing "prod-" to Python’s lstrip looks plausible, but it returns er. It returns er for prod-er too. If both results become dictionary keys, a later record can replace the first one. This article and its editorial illustrations were generated with AI. The example was run locally in Python 3.12.10. A set of characters can eat part of the name lstrip keeps taking characters from the left as long as each one appears in its argument. After it consumes the characters in prod-, the next two characters in prod-order are o and r. Both belong to the same set, so the method takes them too. Even docs loses its first two letters without ever having the prefix. names = ( "prod-order" , "prod-er" , "docs" , "staging-order" ) for name in names : print ( name , name . lstrip ( "prod-" ) , name . removeprefix ( "prod-" ) ) The lstrip values are er, er, cs and staging-order. With removeprefix, they’re order, er, docs and staging-order. The same four rows go through each version. Only one version returns four distinct names. Made with Meiku Charts The fixture includes a name whose first characters overlap the prefix’s alphabet and a name without a prefix. Both cases belong in a test. Checking that every result is a string would pass even if two rows ended up with the same key. Remove one literal prefix Use removeprefix for an exact leading string in Python 3.9 and later. It removes one matching prefix at the start and leaves unmatched input alone. If an older Python version still runs the import, check startswith first and slice by the prefix length only on a match. Even exact prefix removal can produce a duplicate when the input includes both prod-order and order. If the cleaned name must be unique, check for duplicates before using it as a key, or keep the original name as the identifier. Source notes. Python’s Built-in Types documentation describes lstrip and removeprefix. PEP 616 records the introduction of removeprefix in Python 3.9. The chart counts distinct strings from the fixture.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/meikuio/python-lstrip-can-turn-two-names-into-the-same-key-3nen

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
