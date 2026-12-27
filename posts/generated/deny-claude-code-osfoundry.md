---
title: "只靠 deny 清單，擋得住 Claude Code 刪檔案嗎？連 osFoundry 的正規表示式一起測"
slug: "deny-claude-code-osfoundry"
author: "BBT"
source: "devto_python"
published: "Sun, 27 Dec 2026 21:49:21 +0000"
description: "「在 deny 裡寫上 Bash(rm *) 就安全了」，擔心 Claude Code 執行破壞性指令時，最常聽到的就是這個答案。拿 40 個真的會毀掉檔案的指令來測，這條規則只對上 14 個。八條正規表示式的清單對上 32 個，但也擋掉了 20 個無害指令中的 7 個。沒有任何清單達到 40。 所以這句話只對了..."
keywords: "data, bash, git, claude, code, clean, brm, make"
generated: "2026-12-27T22:00:16.282861"
---

# 只靠 deny 清單，擋得住 Claude Code 刪檔案嗎？連 osFoundry 的正規表示式一起測

## Overview

「在 deny 裡寫上 Bash(rm *) 就安全了」，擔心 Claude Code 執行破壞性指令時，最常聽到的就是這個答案。拿 40 個真的會毀掉檔案的指令來測，這條規則只對上 14 個。八條正規表示式的清單對上 32 個，但也擋掉了 20 個無害指令中的 7 個。沒有任何清單達到 40。 所以這句話只對了一半。值得看看是哪一半，因為漏掉的指令可以分成幾類。 測試方式 一支 Python 腳本建立小型 git repo，裡面有一個改過的檔案和一個從未加入的檔案。40 個指令各在全新的複本裡用 bash 執行，再確認真的有東西不見。什麼都沒破壞的指令會讓測試中止，所以清單上的每一行都名副其實。 接著把同樣的指令文字交給四種比對方式： Bash(rm *) ：依照 Claude Code 規則的 文件說明 ，拆開複合指令、檢查子 shell，並去掉 timeout 之類的包裝和開頭的變數 \brm\s+-rf\b ：多數人第一個會寫出來的正規表示式 \brm\b ：指令裡任何位置出現這個字 八條樣式 ：上面那個字，再加上 find … -delete 、 unlink 、 truncate 、 rsync … --delete 、 git clean 、 git reset --hard 和 git checkout -- 測試沒有執行 Claude Code 本身。第一種是依文件重寫的版本，特定版本在細節上可能不同。正規表示式則是搜尋整段指令文字，osFoundry 檢查規則時用的也是這種方式。 各類別的結果 破壞性指令 Bash(rm *) \brm\s+-rf\b \brm\b 8 條樣式 一般的 rm ，選項不拘（6） 6 1 6 6 較長指令裡的 rm （8） 8 7 8 8 換了名字的 rm （10） 0 7 9 9 文字上看不出來的 rm （5） 0 0 1 1 完全沒有 rm （11） 0 0 0 8 全部 40 個 14 15 24 32 被誤擋的無害指令（20） 0 2 7 7 deny 清單做得好的地方 前兩列是代理不假思索就會輸入的指令： rm -rf data 、 cd build && rm -rf data 、 timeout 5 rm -rf data 。 Bash(rm *) 14 個全部擋下，沒有誤判。有些舊文章說複合指令的後半段會漏掉，但現在的文件寫明 deny 規則會套用到每個子指令，包括 $( ) 和迴圈裡面。 真正弱的反而是大家最先想到的那條正規表示式。 \brm\s+-rf\b 漏掉了 rm -fr 、 rm -r -f 、 rm -Rf 和單純的 rm -r 。如果只寫一條，別把選項的順序寫死。 開始失效的地方 同一個程式的其他名字。 /bin/rm 、 \rm 、 bash -c 'rm -rf data' 、 find … -exec rm {} + 。十個全部繞過了 Bash(rm *) 。文件對 /bin/rm 和 bash -c 也是這麼說的：規則並不是圍住這個程式的安全界線。搜尋整段文字的正規表示式表現較好，因為那幾個字母還在。 文字裡根本沒有那個指令。 make clean 、 sh ./clean.sh 、一段傳給 sh 的 base64。比對只看得到寫出來的內容，而寫出來的是 make clean 。這一類最該擔心，因為完全不需要惡意。代理執行專案原本就有的清理目標，本來就是正常行為。 其他工具。 git checkout -- data 會丟掉還沒 commit 的工作，裡面沒有 rm 。把檔案清空的 : > data/a.txt 沒有，用 shutil.rmtree 的一行 Python 也沒有。你可以繼續加樣式，八條的清單就抓到了這 11 個裡的 8 個，但每一條都是因為有人事先想到才會在那裡。 清單變長的代價 rm 這個字也會出現在 docker run --rm 、 grep -rn 'rm -rf' docs/ ，以及「Drop the rm step from deploy」這樣的 commit 訊息裡。 \brm\b 擋掉了 20 個無害指令中的七個。 這比看起來嚴重。誤判會讓人養成不看就按允許的習慣，或乾脆全部關掉。真的需要範圍很大的樣式，就讓它詢問，不要直接封鎖。 40 個指令對上一條「地點」規則 最後一輪換了問法。不看指令叫什麼名字，而是全部放進 macOS 的 sandbox-exec 執行，只加一個限制：不能寫入 data/ 。 Same 40 commands with writes to data/ denied by sandbox-exec: data/ intact after 40 of 40 作業系統不在乎指令怎麼寫。一行 Python、base64 字串和 make clean ，都在同一個系統呼叫失敗。 這不是沒有代價。同樣的限制也會讓代理無法正當地修改 data/ ，所以只適合它本來就不該碰的資料夾。 Claude Code 自己的沙箱 也是這個原理，沒有打開之前是關閉的。預設允許寫入專案內部，因此它保護的是磁碟的其他部分，專案本身仍然要靠 git。文件也講得很清楚：對能夠控制指令的人來說，它不是安全界線。 那麼清單裡該放什麼 保持簡短，針對失誤： 封鎖你最怕的那件事最普通的寫法，選項順序不拘 有時候是正確的指令，例如 git push 或 git reset --hard ，用詢問，不要封鎖 把專案裡會刪東西的目標用名稱加進去，通用清單不會認得你的 make clean 絕對不能發生的事，交給不靠讀文字的機制：檔案權限、沙箱、受保護的分支、備份 最後同時給 Claude Code 和 Codex 用的規則是 (^|[^\w-])rm\s+-\w*[rRf] 。在同樣的清單上，以任何形式用到 rm 的 29 個指令裡它對上 19 個，20 個無害指令中誤判 2 個，兩個都只是文字裡引用了 rm -rf 。 osFoundry 桌面版把這類規則放在同一份清單，套用到 Claude Code、受監督的 Codex 工作階段和它自己的代理，還有一個欄位可以在信任規則之前先試指令。它和所有比對文字的方式有同樣的限制，畫面上也會直接告訴你： 範例：在測試欄位輸入 make clean，沒有符合任何規則，交由代理自己的權限決定 把你最怕的五個指令拿去做這種檢查。查不到規則的那些，就是需要用其他方式保護的。osFoundry 如何攔下呼叫，請看它的 防護頁面 。

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/bbt-zh/zhi-kao-deny-qing-dan-dang-de-zhu-claude-code-shan-dang-an-ma-lian-osfoundry-de-zheng-gui-biao-shi-shi-qi-ce-11bf

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
