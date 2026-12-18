---
title: "Building a 6-Model Browser Physics Lab and Zero-Key Remote MCP Server for Scientific Auditing"
slug: "building-a-6-model-browser-physics-lab-and-zero-key-remote-mcp-server-for-scientific-auditing"
author: "bai yi"
source: "devto_python"
published: "Fri, 18 Dec 2026 21:38:50 +0000"
description: "Most AI developer demos fall into one of two traps: either they wrap a prompt behind a paywall, or they generate visually flashy physics animations whose equ..."
keywords: "mcp, actionbridge, https, github, python, browser, physics, zero"
generated: "2026-12-18T21:45:56.906595"
---

# Building a 6-Model Browser Physics Lab and Zero-Key Remote MCP Server for Scientific Auditing

## Overview

Most AI developer demos fall into one of two traps: either they wrap a prompt behind a paywall, or they generate visually flashy physics animations whose equations are subtly wrong. Today we shipped two free, deterministic developer and educator tools under Yibai Studio × ActionBridge Labs : Interactive 60fps STEM Lab v2.0 — Try live in your browser at yibai2175-ai.github.io/lab (zero login, Dark Cinema ↔ Lecture Paper themes, 1080p PNG & 5-second WebM capture). Public Zero-Key Remote MCP Server ( io.github.yibai2175-ai/actionbridge-mcp v1.3.1) — Connect directly from Claude Code, Cursor, or any Streamable HTTP MCP client in one command. 1. Connect the Remote MCP Server in One Command No API key, no credit card, no local build step: claude mcp add --transport http actionbridge https://actionbridge-mcp-hf3mflzhvq-de.a.run.app/mcp Or add .mcp.json to your workspace: { "mcpServers" : { "actionbridge" : { "type" : "http" , "url" : "https://actionbridge-mcp-hf3mflzhvq-de.a.run.app/mcp" } } } It exposes three 100% deterministic, zero-LLM read-only tools : Tool What It Does diagnose_openapi_mcp_migration Audits retired Custom GPT / Gemini Gem / OpenAPI 3.x specs across 8 OAuth 2.1 & MCP compliance checks with recursive $ref / allOf / oneOf / anyOf resolution. audit_physics_latex Lints physics/math LaTeX drafts for balanced delimiters, symbol drift, \vec vs. \mathbf mixing, italic differentials, missing \label{eq:...} tags, column overflow, and dropped units. autofix_physics_latex Deterministically repairs those LaTeX issues and returns the fixed .tex manuscript plus before/after scores and a change list. Because every tool is pure algorithmic parsing rather than a probabilistic LLM wrapper, running the same input twice always produces byte-identical diagnostics. 2. Exact N = 16 Topological SSH Edge Zero-Modes in the Browser The new 06 · 1D Topological SSH Winding sandbox inside /lab runs an exact real-space symmetric eigensolver (Jacobi rotations) on an open tight-binding chain ( N = 16 sites) with intracell hopping v , intercell hopping w , and staggered sublattice mass m_z : import numpy as np def ssh_open_spectrum ( n_cells : int = 8 , v : float = 0.65 , w : float = 1.45 , mz : float = 0.0 ) : dim = 2 * n_cells H = np . zeros ( ( dim , dim ) , dtype = float ) for j in range ( n_cells ) : a , b = 2 * j , 2 * j + 1 H [ a , a ] = mz H [ b , b ] = - mz H [ a , b ] = H [ b , a ] = v if j + 1 < n_cells : H [ b , a + 2 ] = H [ a + 2 , b ] = w evals , evecs = np . linalg . eigh ( H ) return evals , evecs evals_topo , _ = ssh_open_spectrum ( v = 0.65 , w = 1.45 , mz = 0.0 ) print ( "Two mid-gap edge modes:" , np . round ( evals_topo [ 7 : 9 ] , 6 ) ) When w > v and m_z = 0 , two exponentially localized edge states snap into the gap near E = 0 . Drag v above w in the browser and watch the bulk winding loop (d_x(k), d_y(k)) unwrap around the origin while the edge modes merge back into the bulk bands. 3. Quantum Bloch Sphere & Lindblad Decoherence Model 05 · Open Quantum Systems integrates Rabi precession Ω , energy relaxation γ₁ = 1/T₁ , and pure dephasing γ_φ = 1/T₂* directly in 3D on the canvas while tracking: Purity: Tr(ρ²) = (1 + |r(t)|²) / 2 Coherence: |ρ₀₁(t)| = sqrt(r_x² + r_y²) / 2 You can hit Record 5s WebM right inside the browser to export a 1080p clip for lecture slides or YouTube Shorts without touching After Effects or TeXLive. 4. Free $0+ Starter Pack (Verified Google Colab + Teasers) Want to test the pure-Python pipelines yourself before building a full lecture or course? Free $0+ Python STEM & MCP Starter Pack (Colab + CLI Teasers): https://yibai4.gumroad.com/l/adsbb (Includes a verified Google Colab sampler covering 8×8 DCT Parseval energy conservation, Photonic Time-Reflection Fresnel boundary residuals, and deterministic LaTeX linting — plus 2 MIT Python scripts and launch promo codes.) Studio Hub & Short Links: https://yibai2175-ai.github.io Full Catalog (Packs 01–05, Colab Notebooks & All-Access Bundle $45 w/ BUNDLE45 ): https://yibai2175-ai.github.io/store Open-Source CLI & Registry Repo: https://github.com/yibai2175-ai/actionbridge-mcp Companion Python Physics Animations: https://github.com/yibai2175-ai/python-stem-physics-animations Visual Algorithms in Pure Python: https://github.com/yibai2175-ai/visual-algorithms-python All source packs are maintained by Yibai Studio × ActionBridge Labs ( yibai2175@gmail.com ).

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/yibai2175/building-a-6-model-browser-physics-lab-and-zero-key-remote-mcp-server-for-scientific-auditing-2379

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
