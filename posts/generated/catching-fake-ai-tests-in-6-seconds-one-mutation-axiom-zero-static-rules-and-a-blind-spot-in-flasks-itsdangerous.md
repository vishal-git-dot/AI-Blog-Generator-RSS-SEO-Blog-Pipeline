---
title: "Catching Fake AI Tests in 6 Seconds: One Mutation Axiom, Zero Static Rules (and a Blind Spot in Flask's itsdangerous)"
slug: "catching-fake-ai-tests-in-6-seconds-one-mutation-axiom-zero-static-rules-and-a-blind-spot-in-flasks-itsdangerous"
author: "PhysMat Lab"
source: "devto_python"
published: "Thu, 31 Dec 2026 05:39:02 +0000"
description: "If you use Claude Code, Cursor, or Codex to write tests, you've probably hit the worst failure mode in modern CI: fake green tests . The agent mocks out the ..."
keywords: "tests, veriseal, test, zero, false, fake, seconds, github"
generated: "2026-12-31T05:46:26.743976"
---

# Catching Fake AI Tests in 6 Seconds: One Mutation Axiom, Zero Static Rules (and a Blind Spot in Flask's itsdangerous)

## Overview

If you use Claude Code, Cursor, or Codex to write tests, you've probably hit the worst failure mode in modern CI: fake green tests . The agent mocks out the function under test, downgrades assertEqual to assertIsNotNone , swallows an exception, or wraps a tautology 5 helpers deep so AST/regex linters pass cleanly. Static rules can never finish that whack-a-mole fight. So we deleted every static cheat rule and built VeriSeal Proof-of-Kill (PoK) — a zero-dependency MIT CLI & GitHub Action around one falsification axiom: Dual Baseline Pass : Unmodified tests run twice (kills always-fail exit 1 tricks and flaky/random tests). Same-Channel Harmless Comment Canary : Slot 0 of the exact same parallel sandbox pool appends one random-nonce comment ( # veriseal_pok_canary_<nonce> ). Honest tests pass; even god-tier Quine source-hash oracle cheats (which hash the source file to fake 100% mutation scores) crash immediately with FAIL_CHEAT_DETECTED_CANARY_FAILED . PR Diff-Scoped Parallel Real Fault Mutants : Flips real logic/math/returns ( <= <-> > , * <-> / , true <-> false , || <-> && , return -> 0 ) in isolated sandboxes and posts an idempotent PR comment pointing straight to every surviving line. Real-World Test: 7.29 Seconds on Flask's pallets/itsdangerous We pointed VeriSeal PoK at src/itsdangerous/signer.py (Flask's official cryptographic signing library) against its official test_signer.py + test_serializer.py + test_encoding.py suite. In 7.29 seconds ( 22/24 = 91.66% ), VeriSeal exposed a genuine blind spot at signer.py:232 inside verify_signature() : try : sig = base64_decode ( sig ) except Exception : return False # <-- flipped to `return True`, official tests still passed! Why? Because test_signer.py tests bad_signed = signed[:-1] , which shortens a 27-char signature to 26 chars — still valid base64 length after auto-padding — so the except Exception: return False fail-closed path was never exercised. We also dogfooded it on our own zero-mock SQLite payment module ( sovereign_portal_hardening.mjs ), where it immediately caught !orderRow -> false and graceDays * 86400 -> / blind spots before we hardened it to 16/16 (100%) in 5.74s . Try Locally in 10 Seconds (Zero Install · Zero Config) npx --yes github:physmat-lab/veriseal-action prove \ --target . \ --diff HEAD~1 \ --cmd "npm test" \ --min-bps 10000 \ --anchor false Works with pytest , node --test , vitest , forge test , cargo test , and go test . Also ships ready-to-copy Claude Code Skill ( integrations/claude-code-skill/SKILL.md ) and Cursor Rule ( integrations/cursor-rule/veriseal-pok.mdc ) so your coding agent cannot declare victory on fake tests. Optional Compliance Superpower: Offline Tamper-Proof Audit Receipts For finance, smart-contract, or SOC2/EU AI Act compliance teams who need proof that CI logs weren't edited after the fact, setting --anchor true seals the RFC 6962 Merkle tree + exact mutant kill table to 3 public OpenTimestamps calendars (only a 32-byte SHA-256 digest leaves your machine; zero source uploaded), verifiable offline in ~1 ms. MIT Repo (v1.1.0, 0 deps, auto PR comments) : https://github.com/physmat-lab/veriseal-action 1 ms Browser Offline Verifier & Live Tamper Playground : https://physmatlab.com/veriseal.html?utm_source=devto&utm_medium=article&utm_campaign=veriseal_v110 Try breaking the single axiom or bypassing the comment canary — any working bypass goes straight into our public 12-vector red-team suite. Published via PhysMat Lab — https://github.com/physmat-lab/veriseal-action

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/physmatlab/catching-fake-ai-tests-in-6-seconds-one-mutation-axiom-zero-static-rules-and-a-blind-spot-in-410c

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
