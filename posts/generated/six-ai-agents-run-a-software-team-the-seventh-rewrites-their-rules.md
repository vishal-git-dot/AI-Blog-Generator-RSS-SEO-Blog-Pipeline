---
title: "Six AI agents run a software team. The seventh rewrites their rules."
slug: "six-ai-agents-run-a-software-team-the-seventh-rewrites-their-rules"
author: "Sparsh Prajapati"
source: "devto_python"
published: "Thu, 03 Dec 2026 06:36:37 +0000"
description: "Multi-agent demos usually stop at "the agents talked to each other and produced something". I wanted to know what happens on the second run. If an agent made..."
keywords: "rules, agent, test, run, one, coach, each, rule"
generated: "2026-12-03T06:45:11.900989"
---

# Six AI agents run a software team. The seventh rewrites their rules.

## Overview

Multi-agent demos usually stop at "the agents talked to each other and produced something". I wanted to know what happens on the second run. If an agent made a mistake, does the system learn from it, or does it make the same mistake forever? AI Factory is my experiment in that. It is open source: github.com/prajapatisparsh/AI-factory . It is written in Python with a Streamlit interface, and it runs on Groq and Gemini models. The team Six agents each play one role in a small software team: PM writes the product requirements (the PRD). Tech Lead turns them into a technical plan. Dev writes the code. QA writes the tests. Reviewer reviews the result. Coach watches how the others performed and changes how they work. Each agent's behaviour comes from a plain markdown rules file, for example agents/qa/rules.md . The rules are data, not code, and that is what makes the next part possible. The loop: evaluate, then rewrite the rules After a run, an evaluator scores the output. The Coach reads the evaluation, finds which agent caused the weakest part, and edits that agent's rules file. The next run uses the new rules. Here is a real change from one run. The evaluator found that QA's tests skipped edge cases. The Coach rewrote QA's test-planning rule: ## Test planning - Write test cases for the feature. + Write one test per acceptance criterion in the PRD. + Add a negative case for every user input. + Cite the PRD section id in each test name. ## Output format The next run's evaluation went from 6.1 to 8.4 out of 10. The new rule is better in a specific way: it is checkable. "Write test cases" can't be verified. "One test per acceptance criterion, cite the section id" can be, by the evaluator and by a human reading the diff. Why rules files instead of fine-tuning You can read every change. Each improvement is a diff in a markdown file. If the Coach makes a rule worse, you can see it and revert it, like any other commit. Changes are small and local. The Coach changes one agent's rules at a time, so a regression is easy to trace to its cause. It costs nothing to train. The models stay the same; only their instructions improve. What I learned An agent system is only as good as its evaluator. If the score rewards the wrong thing, the Coach will optimise for the wrong thing with real enthusiasm. Specific rules beat clever prompts. Most improvements came from turning vague instructions into checkable ones. Keep a human in the loop for rule changes that touch more than one agent. Small, reviewable diffs make that cheap. The code is on GitHub, and there is a short interactive version of the rule diff on my portfolio. I'm Sparsh Prajapati, a full-stack engineer at Cloudzent in Gurugram, India. More of my work: sparshprajapati.com · LinkedIn · GitHub

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/prajapatisparsh/six-ai-agents-run-a-software-team-the-seventh-rewrites-their-rules-31mk

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
