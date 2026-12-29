---
title: "Reverse-Engineering Google Wifi's Private gRPC API to Build a CLI, Desktop App, HACS Integration & MCP Server"
slug: "reverse-engineering-google-wifis-private-grpc-api-to-build-a-cli-desktop-app-hacs-integration-mcp-server"
author: "Edmond Abraham"
source: "devto_python"
published: "Tue, 29 Dec 2026 01:24:11 +0000"
description: "Disclaimer: gwifi is an independent, unofficial open-source project and is not affiliated with, endorsed by, or sponsored by Google LLC. If you own Google Wi..."
keywords: "gwifi, google, api, wifi, local, home, desktop, app"
generated: "2026-12-29T01:38:24.706301"
---

# Reverse-Engineering Google Wifi's Private gRPC API to Build a CLI, Desktop App, HACS Integration & MCP Server

## Overview

Disclaimer: gwifi is an independent, unofficial open-source project and is not affiliated with, endorsed by, or sponsored by Google LLC. If you own Google Wifi or Nest Wifi , you probably know the frustration: there is no desktop app, no official API, and the router's local 192.168.86.1/api/v1/status page is strictly read-only. Want to point DNS to a local Pi-hole/AdGuard Home, add a WireGuard port forward, reserve a static DHCP IP, or check mesh backhaul speeds? You have to tap through the Google Home mobile app. Older open-source Python libraries used to talk to Google's REST /v2/ endpoints, but modern Google Home releases moved almost all router write settings (DNS, port forwarding, static IPs, UPnP, IPv6, WPA3, Guest Wi-Fi, 160 MHz, Family Wi-Fi schedules, Bridge Mode) onto Proto3 gRPC at googlehomefoyer-pa.googleapis.com:443 . I built gwifi ( v0.6.2 ) to bring full, scriptable, cross-platform control back to Google Wifi and Nest Wifi — across a CLI/Python library , a Material Design 3 Web Dashboard (+ Docker) , a native Electron Desktop App , a Home Assistant (HACS) integration , and an MCP server for AI assistants . How the API Mapping Worked Static APK & Raw DEX Analysis: Using JADX on Google Home Android 4.42.29.2 , I mapped the Foyer gRPC services ( NetworkSettingsService , StationsService , UtilityService , FamilyHubService , FrontendMetricsService , InsightsService , OperationsService ). Five obfuscated RPCs overflowed JADX's decompiler, so I decoded their raw DEX bytecode directly to recover 100% of NetworkSettingsService (23/23) and 100% of StationsService (9/9) , including two-step mesh speed testing ( EnableLocalSpeedTest + StartMeshSpeedTest ) and Bridge Mode. Pure-Python Proto3 Wire Codec ( gwifi/proto_wire.py ): Instead of maintaining fragile generated protobuf stubs, gwifi encodes and decodes the exact Proto3 wire payloads in pure Python over grpcio . Every write command validates inputs locally, supports --dry-run (printing the decoded payload + wire hex without touching Google), and supports --wait (polling OperationsService/GetOperation until DONE ). Local Router HTTPS :8443 WAN API ( gwifi/local.py ): WAN mode switching (DHCP / PPPoE / Static IPv4) doesn't go through the cloud — it posts to https://<router_ip>:8443/api/v1/wan-configuration authenticated with the root AP's cast-local-authorization-token fetched via /v2/groups . Five Interfaces Built on One Core Python CLI & Library (PyPI): pip install gwifi (or "gwifi[all]" ). Includes full monitoring, DNS, IPv4/IPv6 port forwarding, static DHCP, Wi-Fi/Guest Wi-Fi, WPA3, 160 MHz, Family Wi-Fi schedules, and WAN config. Local Web Dashboard & Docker ( gwifi ui ): FastAPI + Material Design 3 UI (Light & Dark themes, live mesh status, device controls, usage bars, Dry-Run toggle, and slide-over API payload inspector). Native Electron Desktop App: Installers for Windows ( gwifi-Setup-0.6.2-x64.exe ), macOS ( arm64.dmg ), and Linux ( .AppImage / .deb ) bundling a headless gwifi-server sidecar secured by a per-launch random X-GWIFI-Token . Includes a one-click Google Sign-In popup that automatically captures the EmbeddedSetup oauth_token cookie without touching DevTools, plus a system tray with speed-test shortcuts. Home Assistant Integration (HACS): Add the repo as a HACS custom repository for WAN/traffic/firmware sensors, switches ( UPnP , IPv6 , WPA3 , Guest Wi-Fi ), reboot & speed-test buttons, device_tracker entities, and services. MCP Server ( gwifi-mcp ): 10 read tools + 15 write tools where every write tool defaults to dry_run=True and secrets are redacted automatically. Try It Out GitHub Repo & Docs: https://github.com/gitedmond/google-wifi-api Desktop Installers (Windows / macOS / Linux): https://github.com/gitedmond/google-wifi-api/releases/latest PyPI: https://pypi.org/project/gwifi/ Safe demo mode (zero credentials required): pip install "gwifi[web]" && gwifi ui --demo Feedback, bug reports, and hardware compatibility notes (especially for Nest Wifi Pro) are very welcome in GitHub Issues!

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/gitedmond/reverse-engineering-google-wifis-private-grpc-api-to-build-a-cli-desktop-app-hacs-integration--2n33

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
