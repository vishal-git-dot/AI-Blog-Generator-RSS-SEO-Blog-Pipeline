---
title: "Migrating to Google Lyria 4 API from lyria-3.5: Five Breaking HTTP 400 Pitfalls"
slug: "migrating-to-google-lyria-4-api-from-lyria-35-five-breaking-http-400-pitfalls"
author: "Sliven"
source: "devto_python"
published: "Mon, 21 Dec 2026 04:49:55 +0000"
description: "2026 年 12 月 15 日 Google DeepMind 同步做了兩件牽動所有音訊開發團隊的大事：發布支援 48 kHz 歌曲藍圖與多輪局部編輯的新模型 lyria-4 ，同時正式關閉實驗期即時串流模型 lyria-realtime-exp 與 BidiGenerateMusic WebSocket 端點..."
keywords: "lyria, api, google, realtime, gemini, exp, genai, http"
generated: "2026-12-21T04:54:33.422882"
---

# Migrating to Google Lyria 4 API from lyria-3.5: Five Breaking HTTP 400 Pitfalls

## Overview

2026 年 12 月 15 日 Google DeepMind 同步做了兩件牽動所有音訊開發團隊的大事：發布支援 48 kHz 歌曲藍圖與多輪局部編輯的新模型 lyria-4 ，同時正式關閉實驗期即時串流模型 lyria-realtime-exp 與 BidiGenerateMusic WebSocket 端點。 許多工程師的第一反應，是在既有的 google-genai 程式碼裡直接把 model="lyria-3.5" 字串取代成 model="lyria-4" ，或者把舊的即時端點導向新模型。但在 Whoops SEO 於 2026 年 12 月 16 日逐條核對 Gemini API 官方音樂生成文件、模型卡與棄用公告後，確認直接字串取代會立刻踩進五個會直接噴 400 或 404 的破壞性變動。 踩坑 1：沒鎖定 v1beta 直接回 404 新版 google-genai SDK 預設連線 v1 ，而 lyria-4 的 Interactions API 端點目前掛在 v1beta 。初始化 genai.Client 時若沒有明確寫進 http_options=types.HttpOptions(api_version="v1beta", timeout=300_000) ，第一次送出請求就會收到 404 。順手把 timeout 拉到 300 秒也很必要，避免長曲運算期間客戶端提前中斷導致重複計費。 踩坑 2：沿用 system_instruction 或思考參數直接 400 習慣寫通用 Gemini 文字／多模態管線的團隊，通常會在請求封裝器裡全域注入 system_instruction 或 thinking_level 。但 lyria-4 明確拒絕 system_instruction 、 thinking_level 、 thinking_summaries 以及不支援的音訊 MIME（如 audio/l16 ），只要封裝層沒把這些欄位清乾淨，API 會直接退回 400 INVALID_ARGUMENT 。 踩坑 3：拿圖片生配樂、或用短於 45 秒的短片流程硬轉 lyria-4 移除了圖片輸入能力，且單曲最短長度約 45 秒。若產品線上既有「上傳封面圖或商品照自動配樂」的功能，送進 lyria-4 會直接報錯，該條路由必須留在 lyria-3.5 （最多支援 10 張圖）；固定 30 秒短影音節拍也應維持路由給 lyria-3-clip-preview 。 踩坑 4：把消費版「上傳哼唱／人聲改歌」直接搬到 API Flow Music 消費端主打上傳哼唱就能成曲，但 Gemini API 為了阻擋未經授權的真人聲音複製，對上傳音檔設有嚴格的人聲偵測。只要參考音檔內含唱歌、說話或哼唱，API 會直接吐出 HTTP 400 與 prohibited_content 。 在 API 流程中，上傳參考音檔只允許 3 至 307 秒純樂器 WAV 或 MP3（風格參考窗約 30 秒）。如果要對含人聲的歌曲做多輪編修，正確路徑是先用 lyria-4 生成人聲曲，再以 previous_interaction_id 接續送出編輯指令，而不是把音檔抓下來重新上傳。 踩坑 5： lyria-realtime-exp 已停服且無自動轉導 lyria-realtime-exp 與 BidiGenerateMusic 已於 2026 年 12 月 15 日正式停服，舊程式碼中的 live.music.connect 不會被自動轉導到 lyria-4 。如果產品確實需要低延遲即時互動串流，應改評估開源的 Magenta RealTime；若系統另一端還同時處理長錄音批次轉逐字稿，則可對照同屬 v1beta Interactions API 家族的 Gemini Transcribe 1 長音訊 API 實戰教學 統一底層封裝。 上線前別忘記檢查計費與無免費層限制 最後提醒兩件事： lyria-4 沒有免費 API 層，付費層按每次請求固定收費 0.10 美元（每一輪局部修改都是獨立一筆 0.10 美元，且不支援 Batch API 或 Context Caching 折扣）；此外 Tier 1 每日請求上限只有 500 次，上線正式流量前務必確認專案已升至 Tier 2（500 RPM、無日限）。 更完整的 Python 兩輪呼叫範例、48 小時 Files API 失效解法、以及台灣 Google AI 帳號於 AI Studio 免 API 費實測細節，全部整理在 Whoops SEO 的 lyria-4 開發者遷移與成本避坑完整指南 。

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/slivenred/migrating-to-google-lyria-4-api-from-lyria-35-five-breaking-http-400-pitfalls-5296

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
