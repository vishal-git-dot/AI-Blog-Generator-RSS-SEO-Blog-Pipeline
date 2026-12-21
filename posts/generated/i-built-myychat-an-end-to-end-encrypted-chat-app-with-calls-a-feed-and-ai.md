---
title: "I built MYYCHAT: an end-to-end encrypted chat app with calls, a feed and AI"
slug: "i-built-myychat-an-end-to-end-encrypted-chat-app-with-calls-a-feed-and-ai"
author: "MUHAMMAD YOUSAF"
source: "devto_webdev"
published: "Mon, 21 Dec 2026 04:52:21 +0000"
description: "What is MYYCHAT? MYYCHAT is a WhatsApp-style messaging app that runs in the browser. I built it as a student project for my Web Technologies course (BS Compu..."
keywords: "app, calls, one, built, chat, end, encrypted, messages"
generated: "2026-12-21T04:54:33.425680"
---

# I built MYYCHAT: an end-to-end encrypted chat app with calls, a feed and AI

## Overview

What is MYYCHAT? MYYCHAT is a WhatsApp-style messaging app that runs in the browser. I built it as a student project for my Web Technologies course (BS Computer Science, 5th semester). It puts private chat, calls, a social feed and an AI assistant in one place. Live demo: https://myy475855.netlify.app Source code: https://github.com/MYY189/MYYCHAT1 Why I built it Most people use one app for chat, another for calls, another for posting and another for AI help. Many of them can also read your messages on their servers. I wanted one web app that does all of this and keeps messages private. Features End-to-end encrypted one-to-one and group chat Real-time messaging with delivery and presence updates Voice calls, video calls and meetings Photo, video and file sharing with a built-in viewer and editor Live location sharing, polls, voice notes and reminders Social feed, public channels and group spaces Private notes Built-in AI assistant Email one-time-code sign-in with CAPTCHA Random link codes for chats, posts and notes, so internal IDs are never exposed Fully responsive, with light and dark themes Tech stack Part Technology Frontend React 18, TypeScript, Vite Backend Django 5, Django REST Framework, Channels Real time WebSockets Calls WebRTC Encryption TweetNaCl in the browser Database SQLite, or PostgreSQL Hosting Netlify (frontend), PythonAnywhere or Render (backend) How the encryption works Each user has a key pair created in the browser. Messages and attachments are encrypted on the sender's device before they are sent. The server stores only encrypted content and cannot read it. Only the people in the chat can decrypt it. What I learned Free hosting has limits. Netlify cannot proxy WebSockets, and free PythonAnywhere does not support them. On that setup the app falls back to checking the server every few seconds. For instant messages the backend needs a host with WebSocket support, such as Render. CSS can break dialogs. A parent element with backdrop-filter becomes the containing block for position: fixed children, which made popups stick to the bottom bar. Rendering dialogs through a portal fixed it. Hide internal IDs. Chats and posts use random link codes instead of /chats/1 , so people cannot guess other users' links. Screenshots (Drag your screenshots here.) What's next Push notifications Better group admin tools Offline message queue Feedback and ideas are welcome. If you find a bug, open an issue on GitHub.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/muhammadyousaf/i-built-myychat-an-end-to-end-encrypted-chat-app-with-calls-a-feed-and-ai-4j6j

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
