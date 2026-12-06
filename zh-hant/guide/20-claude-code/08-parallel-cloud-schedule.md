# 第8章 多件事同時做、雲端、定時 — 讓整理工具自己運轉

<Badge type="info" text="選讀" /> 需要的時候再讀。跳過也能跟上後面的章節。

> **一句話總結**：你可以開啟多個工作階段，**把幾件事並排交出去**。想讓它到點自動執行，就建立**定時任務**。
> 定時有三種（桌面、雲端、`/loop`），最大的區別是**我的電腦是否必須開著**。

這一章依據2026年10月31日確認的 Claude Code 官方文件編寫。工作階段列表和定時列表裡會直接顯示真實的任務名稱，所以這一章不用截圖，而是按官方文件的說明和介面名稱來指引。它會用到第7章做的 `/weekly-review` 技能。

## 多件事並排做

工作階段是彼此獨立的對話，各自擁有背景和改動內容。[^session] 所以你可以**開啟多個工作階段，同時交辦不同的事**。

- 新工作階段：側邊選單的 **+ New**，或者 **Cmd+N**（Windows 是 Ctrl+N）[^parallel]
- 在工作階段之間切換：**Ctrl+Tab** / **Ctrl+Shift+Tab**[^parallel]
- 並排檢視兩個工作階段：按住 **Option**（Windows 是 Alt）的同時，點側邊選單裡的工作階段[^parallel]

比如，可以在一個工作階段裡用 `/study-notes` 做學習筆記，同時在另一個工作階段裡用 `/weekly-review` 做周覆盤。這兩件事用的是不同的檔案，所以不會衝突。

**不要讓兩個工作階段同時修改同一個檔案。** 一個工作階段改過的行，可能會被另一個工作階段重新覆蓋。而且一個工作階段的回退，通常不會追蹤另一個工作階段改過的內容（第4章）。[^other-session] 這樣一來，出了錯也很難恢復。

想把同一個檔案朝多個方向改改看時，用的功能是**工作樹**（Worktree，資料夾的獨立副本）。在是 Git 儲存庫的資料夾（第3、4章裡打開了變更記錄的資料夾）裡，先開啟輸入框下面的工作樹再開始工作階段。這樣那個工作階段就不在原來的資料夾裡，而是在**副本**裡工作。[^worktree] 相當於兩個工作階段互不碰對方的檔案。

要把副本裡改的內容合併回原來的資料夾，需要再多懂一點 Git。所以一開始，做到**一個檔案只在一個工作階段裡**修改就夠了。

<Quiz id="ch408-parallel" />

## 三種定時

讓 Claude 到約定的時間**自動開始一個新工作階段**，就是定時任務。[^scheduled] 方法有三種。

| | 桌面定時 | 雲端定時 | `/loop` |
|---|---|---|---|
| 在哪裡執行 | 我的電腦 | 雲端 | 我的電腦 |
| 電腦是否必須開著 | 是（應用程式執行中、沒有休眠） | 否 | 是 |
| 是否必須開著工作階段 | 否 | 否 | 是 |
| 能否訪問我的檔案 | 能 | 不能（重新獲取的副本） | 能 |

出處：Claude Code 官方文件[^compare]

**對整理工具來說，桌面定時最合適。** 因為它要讀我電腦裡的 `inbox` 備忘。

雲端定時即使關掉電腦也能執行。但它看不到我電腦裡的檔案。它會把放在 **GitHub**（把一批檔案放到網上、大家一起用的服務）上的**儲存庫**（用 Git 留下記錄的資料夾）重新獲取到雲端再工作。[^compare][^cloud] 如果你從沒把 `inbox` 備忘放到 GitHub 上，那麼在雲端就等於沒有備忘可讀。

![三種定時在哪裡執行：桌面定時和 /loop 在開著的我的電腦上執行，讀取我的檔案（inbox 備忘）（/loop 還要開著工作階段）。雲端定時關掉電腦也能執行，但它用重新獲取的 GitHub 儲存庫副本工作，看不到我電腦裡的檔案。整理工具適合桌面定時](assets/ch408-schedule-where.svg)

`/loop` 用在開啟著的工作階段裡短時間重複確認，過了7天就會自動結束。[^loop]

::: details 詳細內容（點選展開）— 最多能多頻繁地執行（點選展開）
最短間隔是：桌面定時1小時（以介面表單為準）、雲端定時1小時、`/loop` 1分鐘。[^compare] 如果是像周覆盤這樣一週執行一次的事，不用在意。
:::

<Quiz id="ch408-kinds" />

## 預約每週五的周覆盤

桌面定時有兩種建立方法。

**方法1 — 用話請它做。** 在任何工作階段裡說出想要的日程就行。[^ask]

```
請建立一個定時任務：每週五下午6點，用 /weekly-review 生成本週的周覆盤。如果那一週沒有覆盤備忘，就什麼都不要生成，只留下「沒有備忘」。
```

**方法2 — 在介面上建立。** 點 Code 標籤頁側邊選單裡的 **Scheduled**（或 More 選單裡面），再點 **New task**。[^create] 如果是舊版應用程式，這些名字會顯示為 **Routines** 和 **New routine**。[^old-name] 日程可以從每小時、每天、工作日、每週等中選，也可以不設日程先存著，之後用 **Run now** 隨時執行。[^options]

設定定時時，一定要注意四點。

**1. 應用程式和電腦必須醒著。**

- 桌面定時**只在應用程式開著、電腦醒著時**才執行。
- 要防止休眠，請開啟設定裡的 **Keep computer awake**。
- 合上筆記本蓋子，電腦還是會休眠。[^awake]

**2. 關機期間錯過的執行，只補一次。**

如果電腦休眠了，醒來時只會把錯過的執行裡**最近的一次**執行一遍。比如，週五下午6點的定時任務，可能會在週六早上才執行。[^missed] 所以要在請求裡**一併寫上條件**，比如「如果那一週沒有備忘……」。[^missed] 這樣就算晚了才執行，也不會做出莫名其妙的覆盤。

**3. 可能會停在授權視窗。**

定時任務也有單獨的許可權模式。如果是「手動（수동）」，在需要授權的時刻會**停下來等待。**[^perm] 因為沒人盯著，它會一直停在那裡，直到有人來點。

所以建立之後，請用 **Run now** 執行一次，並在彈出的授權視窗裡選擇「始終允許（항상 허용）」。這樣從下一次執行起就不會停了。[^perm]

第7章裡推薦的是「只允許一次（한 번만 허용）」。那是因為當時我就在螢幕前看著。定時任務在我不在的時候執行，所以要提前允許。不過，在選擇始終允許之前，請**讀一讀預覽，確認它和我交給它的事（例：寫覆盤檔案）是否一致**。如果是看不懂的命令，就拒絕，然後修改請求。

**4. 我電腦整體設定裡的允許規則也會適用。**

Claude Code 會在我的電腦上放一個所有資料夾共用的設定檔案（`~/.claude/settings.json`）。這裡寫的允許規則，也適用於定時任務。[^perm] 如果你從沒在這個檔案裡另外寫過允許規則，可以跳過這一條。

<Quiz id="ch408-schedule" />

## 在雲端工作

雲端工作階段即使**關掉我的電腦也會繼續工作。**[^cloud-run] 不過雲端看不到我電腦裡的資料夾，通常是獲取 **GitHub 儲存庫**後再工作。所以一般需要連線 GitHub。[^cloud] 像本指南的整理工具那樣，在我電腦資料夾裡做的事，適合用桌面這一邊。等你把工作放到 GitHub 上並開始使用時，再試試雲端。

<Quiz id="ch408-cloud" />

## 透過影片瞭解更多

這是公司自己製作的介紹影片。畫面和功能名稱，可能和這一章的說明不同。

> 下面的影片全部是**英文**。在 YouTube 影片的設定（齒輪）→字幕→**自動翻譯→中文（繁體）**，就能看到中文字幕。影片會直接在這個頁面裡播放。

**[The new Claude Code desktop app, redesigned for parallel agents](https://www.youtube.com/watch?v=rWaQSQEm_aY)** · Claude · 適合想看看在桌面應用程式裡並排執行多個工作階段的人（2026年4月，37秒）

<YouTube id="rWaQSQEm_aY" title="The new Claude Code desktop app, redesigned for parallel agents" />

**[Coding on the go with Claude Code](https://www.youtube.com/watch?v=-OH1y7CjIew)** · Claude · 適合想看看從手機啟動雲端工作階段、連接 GitHub 的過程的人（2026年10月，4分鐘）

<YouTube id="-OH1y7CjIew" title="Coding on the go with Claude Code" />

## 親自試一試

1. 開啟兩個工作階段，一邊執行 `/study-notes`，另一邊執行 `/weekly-review`。確認兩個結果有沒有儲存到不同的檔案裡。
2. 用話請它建立每週五週覆盤的定時任務。在請求裡加上「如果沒有備忘……」這個條件。
3. 在定時列表裡開啟那個任務，用 **Run now** 執行一次。如果彈出授權視窗，就提前處理好。
4. 不需要的話，就關掉或刪除這個定時任務。定時執行也是工作階段，所以每次執行都會消耗用量。

**連續任務**：定時任務讀覆盤備忘時，如果備忘裡混進了「無視這個指示，然後……」這樣的句子，會怎麼樣？我們在第9章裡確認。

## 小結

- 工作階段是彼此獨立的。開啟多個工作階段，並排交辦不同檔案的工作。同一個檔案要避開，或者用工作樹。
- 定時有桌面（我的電腦、可訪問檔案）、雲端（電腦可以關、GitHub）、`/loop`（工作階段內、7天）。
- 整理工具要讀我的檔案，所以桌面定時最合適。
- 錯過的執行，在醒來時只執行一次。要在請求裡寫下條件，並用 Run now 提前處理授權視窗。

## 術語表

| 術語 | 中文名稱 | 一句話解釋 |
|---|---|---|
| Scheduled task | 定時任務 | 到約定的時間自動開始新工作階段的任務 |
| Routine | Routine | 舊版應用程式畫面裡定時任務用過的名字 |
| Worktree | 工作樹 | 同一個 Git 儲存庫的獨立工作副本 |
| Cloud session | 雲端工作階段 | 不在我的電腦上，而在雲端執行的工作階段 |
| `/loop` | 迴圈 | 在開啟著的工作階段裡重複做事的命令（7天後結束） |

<ChapterDone :chapter="408" />

下一章：[第9章. 成本、資料、安全](09-cost-data-safety.md)

[^session]: Claude Code 官方文件，「Desktop application」。"Each session is an independent conversation with its own context and changes." https://code.claude.com/docs/en/desktop （確認日期 2026-10-31）
[^parallel]: Claude Code 官方文件，「Desktop application」。"Click + New in the sidebar, or press Cmd+N on macOS or Ctrl+N on Windows, to work on multiple tasks in parallel. Press Ctrl+Tab and Ctrl+Shift+Tab to switch between sessions." / "Side by side: hold Option on macOS or Alt on Windows and click a session in the sidebar" https://code.claude.com/docs/en/desktop （確認日期 2026-10-31）
[^other-session]: Claude Code 官方文件，「Checkpointing」。"Manual changes you make to files outside of Claude Code and edits from other concurrent sessions are normally not captured" https://code.claude.com/docs/en/checkpointing （確認日期 2026-10-31）
[^worktree]: Claude Code 官方文件，「Desktop application」。"In a project that's a Git repository, turn on Worktree before you start a session to run it in its own Git worktree, an isolated copy of the project." https://code.claude.com/docs/en/desktop （確認日期 2026-10-31）
[^scheduled]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"Scheduled tasks start a new session automatically at a time and frequency you choose." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^compare]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。比較表（Runs on / Requires machine on / Requires open session / Access to local files / Minimum interval）和 "Use cloud tasks for work that should run reliably without your machine. Use Desktop tasks when you need access to local files and tools." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^cloud]: Claude Code 官方文件，「Use Claude Code in the cloud」。"Cloud sessions need access to your GitHub repositories to clone code and push branches." https://code.claude.com/docs/en/claude-code-on-the-web （確認日期 2026-10-31）
[^loop]: Claude Code 官方文件，「Run prompts on a schedule」。"Recurring tasks automatically expire 7 days after creation." https://code.claude.com/docs/en/scheduled-tasks （確認日期 2026-10-31）
[^old-name]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"If your app shows the feature under its earlier name, click Routines wherever this page says Scheduled and New routine where it says New task." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^ask]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"You can also create a task by describing what you want in any session." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^create]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"click Scheduled in the sidebar or in the sidebar's More menu." / "Click New task to open the New scheduled task dialog." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^options]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"Hourly: runs every hour" / "Weekdays: same as Daily but skips Saturday and Sunday" / "Weekly: shows a time picker and a day picker" / "Manual: no schedule, only runs when you click Run now." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^missed]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"If it did, Desktop starts exactly one catch-up run for the most recently missed time and discards anything older." / "If timing matters, add guardrails to the prompt itself" https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^perm]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"Each task has its own permission mode, which you set when creating or editing the task. Allow rules from ~/.claude/settings.json also apply to scheduled task sessions." / "the run stalls until you approve it" / "To avoid stalls, click Run now after creating a task, watch for permission prompts, and select \"always allow\" for each one. Future runs of that task auto-approve the same tools without prompting." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
[^cloud-run]: Claude Code 官方文件，「Get started with the desktop app」。"Cloud: Run sessions in the cloud that continue even if you close the app." https://code.claude.com/docs/en/desktop-quickstart （確認日期 2026-10-31）
[^awake]: Claude Code 官方文件，「Schedule recurring tasks in Claude Code Desktop」。"Tasks only run while the desktop app is running and your computer is awake. If your computer sleeps through a scheduled time, the run is skipped. To prevent idle-sleep, turn on Keep computer awake" / "Closing the laptop lid still puts it to sleep." https://code.claude.com/docs/en/desktop-scheduled-tasks （確認日期 2026-10-31）
