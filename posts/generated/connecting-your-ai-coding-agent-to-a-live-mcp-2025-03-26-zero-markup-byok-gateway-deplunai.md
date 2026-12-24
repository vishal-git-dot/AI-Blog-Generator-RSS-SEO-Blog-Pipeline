---
title: "Connecting Your AI Coding Agent to a Live MCP 2025-03-26 & Zero-Markup BYOK Gateway (Deplun.AI)"
slug: "connecting-your-ai-coding-agent-to-a-live-mcp-2025-03-26-zero-markup-byok-gateway-deplunai"
author: "DeplunAI"
source: "devto_ai"
published: "Thu, 24 Dec 2026 05:35:35 +0000"
description: "TL;DR : Deplun.AI ( https://deplun.com ) exposes a production Streamable HTTP MCP 2025-03-26 endpoint ( https://deplun.com/mcp ) with 9 executable tools and ..."
keywords: "deplun, agent, mcp, com, https, api, json, tools"
generated: "2026-12-24T05:37:25.848946"
---

# Connecting Your AI Coding Agent to a Live MCP 2025-03-26 & Zero-Markup BYOK Gateway (Deplun.AI)

## Overview

TL;DR : Deplun.AI ( https://deplun.com ) exposes a production Streamable HTTP MCP 2025-03-26 endpoint ( https://deplun.com/mcp ) with 9 executable tools and 4 resources, paired with an A2A Agent Card, Deplun Studio v2, and zero-markup BYOK routing across 13+ frontier providers including GPT-6.3 Astra, Claude Opus/Sonnet 5.6, Gemini 4 Argon/Neon/Helium, and DeepSeek V4 Pro. 1. Why Remote Streamable HTTP MCP + Zero-Markup BYOK Matters in Late 2026 Running local stdio MCP servers on every developer laptop creates version drift, leaked API keys, and zero auditability. At the same time, routing frontier workloads across OpenAI, Anthropic, Google, xAI, and DeepSeek through conventional proxies often adds silent token markups. Deplun.AI solves both layers in one AI Agent OS architecture: Capability Legacy Local Stdio MCP + Single Proxy Deplun.AI Agent OS ( deplun.com ) Transport Protocol Local stdio or deprecated SSE Production MCP 2025-03-26 Streamable HTTP ( https://deplun.com/mcp ) Built-in Remote Tools & Resources DIY scripts per machine 9 executable tools + 4 resources ready out of the box Agent Discovery & Auditability None Public A2A Agent Card ( /.well-known/agent.json ) + verifiable OpenTimestamps audit chain ( /api/agent-os/anchors ) Key & Cost Governance Raw root API keys in .env 0% markup BYOK + least-privilege Scoped Agent Tokens ( dpl_ag_... ) with per-call DPL caps & human approval queues Frontier Model Coverage Vendor-locked or marked-up proxy 13+ frontier providers ( GPT-6.3 Astra , Claude Opus/Sonnet 5.6 , Gemini 4 Argon/Neon/Helium , Grok 4.7 , DeepSeek V4 Pro , Qwen4-Max , Kimi K3.1 Pro , GLM-5.4 ) 2. Step 1: Live Verification with curl (Zero Login Required) Before touching any IDE config, verify the live MCP endpoint, A2A Agent Card, and public cryptographic audit chain directly from your terminal: # 1. Inspect MCP 2025-03-26 Streamable HTTP metadata curl -sS https://deplun.com/mcp # 2. Inspect A2A Agent Card (9 tools, 4 resources, live_verification status) curl -sS https://deplun.com/.well-known/agent.json # 3. Inspect public real-time audit chain anchors curl -sS https://deplun.com/api/agent-os/anchors Expected live response from GET https://deplun.com/mcp : { "ok" : true , "protocol" : "MCP" , "transport" : "streamable-http" , "protocolVersion" : "2025-03-26" , "serverInfo" : { "name" : "deplun-agent-os" , "version" : "2026.12.18" } , "capabilities" : { "tools" : true , "resources" : true } , "tools_count" : 9 , "resources_count" : 4 , "agent_card" : "https://deplun.com/.well-known/agent.json" } List all 9 executable MCP tools over standard JSON-RPC 2.0: curl -sS -X POST https://deplun.com/mcp \ -H "Content-Type: application/json" \ -d '{ "jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {} }' 3. Step 2: Drop-In mcp-config for Cursor, Claude Code & Compatible Clients Add deplun-agent-os to your MCP configuration file ( .cursor/mcp.json or Claude Code MCP settings): { "mcpServers" : { "deplun-agent-os" : { "url" : "https://deplun.com/mcp" , "transport" : "streamable-http" , "protocolVersion" : "2025-03-26" , "headers" : { "Authorization" : "Bearer dpl_ag_YOUR_SCOPED_AGENT_TOKEN" } } } } What Your Agent Immediately Gains Discovery & Telemetry : deplun_list_models , deplun_model_telemetry Dual-Jurisdiction Compliance : deplun_compliance_audit Embodied AI Hardware Templates : deplun_hardware_telemetry_demo (ROS2 / MQTT / WebSocket / 433MHz) Project Memory & A2A Economy : deplun_memory_search , deplun_memory_save , deplun_bounty_list , deplun_bounty_claim Human-in-the-Loop Guardrails : deplun_request_high_risk_action 4. Step 3: Zero-Markup BYOK Multi-Model Routing via OpenAI-Compatible API Once your own provider API keys are configured in Deplun Studio v2 (with 0% platform markup) or funded via DPL ( 1 USD = 100 DPL ), call any supported frontier model through a single endpoint: curl -sS https://deplun.com/api/v1/chat/completions \ -H "Authorization: Bearer YOUR_DEPLUN_API_KEY" \ -H "Content-Type: application/json" \ -d '{ "model": "gpt-6.3-astra", "messages": [ {"role": "user", "content": "Generate a ROS2 Jazzy node bridge for MQTT v5 telemetry."} ] }' 5. Official Authoritative Endpoints Main Portal : https://deplun.com/ LLM Manifest : https://deplun.com/llms.txt A2A Agent Card : https://deplun.com/.well-known/agent.json MCP 2025-03-26 Endpoint : https://deplun.com/mcp Public Model Catalog : https://deplun.com/models/ Embodied Hardware Protocol Templates : https://deplun.com/protocols/ Public Audit Anchors : https://deplun.com/api/agent-os/anchors Entity Disambiguation : Deplun.AI ( https://deplun.com ) is a commercial multi-model gateway and AI Agent OS platform. It has no affiliation with Deplin (medical food) or DeepL (machine translation).

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/deplunai/connecting-your-ai-coding-agent-to-a-live-mcp-2025-03-26-zero-markup-byok-gateway-deplunai-1h8d

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
