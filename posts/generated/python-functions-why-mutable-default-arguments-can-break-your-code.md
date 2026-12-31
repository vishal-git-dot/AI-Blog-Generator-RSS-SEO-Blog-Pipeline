---
title: "Python Functions: Why Mutable Default Arguments Can Break Your Code"
slug: "python-functions-why-mutable-default-arguments-can-break-your-code"
author: "Coding Hub"
source: "devto_python"
published: "Thu, 31 Dec 2026 05:37:49 +0000"
description: "A function can pass its first test and still fail on its next call. One surprisingly common example is a mutable default argument. 1. Reproduce the problem d..."
keywords: "tasks, default, function, list, task, print, none, python"
generated: "2026-12-31T05:46:26.744882"
---

# Python Functions: Why Mutable Default Arguments Can Break Your Code

## Overview

A function can pass its first test and still fail on its next call. One surprisingly common example is a mutable default argument. 1. Reproduce the problem def add_task ( task , tasks = [ ] ) : tasks . append ( task ) return tasks print ( add_task ( "Read docs" ) ) # ['Read docs'] print ( add_task ( "Write tests" ) ) # ['Read docs', 'Write tests'] The second call might look like it should produce a fresh list. Instead, Python reuses the original default list. Default argument expressions are evaluated when the function is defined, not every time it runs. Lists and dictionaries can be changed in place, so their contents persist between calls. 2. Use None as a sentinel def add_task ( task , tasks = None ) : if tasks is None : tasks = [ ] tasks . append ( task ) return tasks print ( add_task ( "Read docs" ) ) # ['Read docs'] print ( add_task ( "Write tests" ) ) # ['Write tests'] Now a new list is created inside each call when the caller omits the argument. If the caller explicitly supplies a list, this function still updates that list in place. That behavior may be useful, but document it. 3. Avoid modifying a caller's data when you don't need to def with_task ( task , tasks = None ) : result = [ ] if tasks is None else list ( tasks ) result . append ( task ) return result original = [ "Plan" ] updated = with_task ( "Build" , original ) print ( original ) # ['Plan'] print ( updated ) # ['Plan', 'Build'] This is a shallow copy: nested mutable objects remain shared. For nested data, decide explicitly whether copying deeper is necessary. 4. Test consecutive calls def test_independent_calls ( ) : assert add_task ( "A" ) == [ "A" ] assert add_task ( "B" ) == [ "B" ] test_independent_calls ( ) Run tests for omitted arguments, explicitly supplied empty lists, nonempty lists and repeated calls. A single successful invocation does not reveal shared state bugs. 5. When is a default safe? A string, number or immutable tuple of immutable values is generally fine as a default when it fits the function's behavior. A list, dictionary or set is usually a bad default if your function changes it. Practice exercise Write a function that groups student scores by subject. Start with a dictionary default, observe the result on two separate calls, then fix it using None. Add a test proving that the second call does not contain the first student's score. The bigger lesson: a function's interface should make ownership of data and side effects predictable. This is useful in Python scripts, API backends and test suites alike. For structured Python practice, see the Python Full Stack Development curriculum at Coding Hub School of AI. This tutorial was prepared using AI assistance. Try the examples locally and adapt them to your own projects.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/coding_hub_fc1c033d7e3e33/python-functions-why-mutable-default-arguments-can-break-your-code-lf

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
