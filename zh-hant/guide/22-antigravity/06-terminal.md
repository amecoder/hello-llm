# 第6章 在終端機裡使用——`agy -p` 和悄悄拒絕

<Badge type="info" text="選讀" /> 需要的時候再讀。跳過也能跟上後面的章節。

> **一句話總結**：`agy` 是 Antigravity 的終端機程式，`agy -p "要做的事"` 執行一次就結束。
> 在 `-p` 下，需要許可的事會被**悄悄拒絕**。可是**退出碼**（程式結束時留下的編號）仍是 **0（成功）**，所以很容易把空結果誤當成成功。

**終端機**是用文字輸入命令來操作電腦的視窗。**如果你是第一次接觸終端機，這一章可以跳過。** 想多瞭解終端機，請看 [Claude Code 第10章](../20-claude-code/10-terminal.md)（選讀）。

本章的結果，是這本指南在 2026 年 11 月於 macOS 上實際執行 `agy` 1.4.12、12 月 6 日於 Linux 上實際執行 `agy` 1.5.25 得到的。12 月用的電腦不能用 auto 模式，所以沒有 auto 模式的結果（見下面的「陷阱」一節）。在你的電腦上結果可能不一樣。照著做時，請**直接在終端機裡**執行 `agy`。[^howrun]

## 安裝並開始

macOS·Linux 的安裝命令是這樣的。[^install]

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

這條命令會直接執行從網際網路上下載的安裝程式。所以，**請確認和官方文件（antigravity.google/docs）上寫的一模一樣，再執行。** Windows 用的命令也在官方文件裡。

進入整理工具資料夾，輸入 `agy`，就會開啟對話介面。[^tui] 下面第一行的 `cd` 是進入那個資料夾的命令。如果已經在應用程式裡登入過，就不用瀏覽器，直接登入。[^keyring]

第一次執行時，會問你**是否信任這個資料夾**（Workspace trust，把資料夾登記為可信的步驟）。[^trust] 整理工具資料夾是你自己建的，回答信任就行。

```bash
cd ~/hello-ai-practice/organizer
agy
```

<Quiz id="ch606-install" />

## 執行模式

在互動式 `agy` 裡，用 Shift+Tab 切換執行模式。[^cycle]

| 模式 | 修改檔案 | 執行命令 |
|---|---|---|
| `default` | 展示改動內容並確認 | 詢問 |
| `accept-edits` | 工作資料夾內自動 | 詢問 |
| `auto` | 工作資料夾內自動 | 圍欄內自動，圍欄外自行判斷 |

出處：Antigravity 官方文件（只摘錄了一部分）[^modes]

從 `agy` 1.5.7 起，只要我的帳號和電腦支援，就會**以 `auto` 模式啟動。**[^auto-default] auto 模式會自動開啟把命令關在圍欄裡的沙盒。需要出圍欄的命令，如果安全、可以撤回就不問，否則會詢問。[^auto-row]

auto 不能用時，會以 `default` 模式啟動。這時寫檔案·命令·網路工具之前都會詢問，沙盒是關閉的（[第4章](04-permissions-undo.md)）。這本指南 12 月用的 Linux 電腦也打不開沙盒，所以不能用 auto。[^noauto]

<Quiz id="ch606-modes" />

## `agy -p`——問一次就結束

`-p` 是發出一個請求、拿到回答後就結束的方式。因為沒有詢問的視窗，需要許可的事會按事先定好的規則處理。[^headless] 程式輸出的文字分成兩條路。[^stdout]

- **正式輸出**（stdout，標準輸出）：回答本身。比如我要的檔案列表表格。
- **旁路**（stderr，標準錯誤）：進度和錯誤。比如告知 shell 命令被拒絕的提示。

在終端機介面上，兩者通常會一起顯示。回答和提示混在一起也不用慌。

如果沒有事先定好模式，`-p` 從 1.5.7 起也以 auto 模式執行，只有 auto 不能用時才以 default 模式執行。[^headless-auto] 不管哪種模式，需要許可卻拿不到許可的動作，都會被**悄悄拒絕**（soft-deny）。在 default 模式下，shell 命令預設是「詢問」，所以會這樣被拒絕。[^policy] 悄悄拒絕不會中斷執行，而是以**退出碼 0** 結束，只在 stderr 裡告知什麼被攔住了。[^soft]

![agy -p 的流程：請求 → auto 模式（圍欄自動開啟）→ 工作資料夾內讀寫和圍欄內的命令會執行 → 圍欄外的命令如果安全、可以撤回就執行，否則因為沒有詢問的視窗而被悄悄拒絕（soft-deny）→ 執行不中斷，以退出碼 0 結束，回答走 stdout，被拒絕的提示走 stderr](assets/ch606-agy-p.svg)

<Quiz id="ch606-headless" />

## 這本指南遇到的陷阱

這本指南分兩次（11 月、12 月）實際執行過 `agy -p`。2026 年 11 月在 macOS 上用 `agy` 1.4.12，2026 年 12 月 6 日在 Linux 上用 `agy` 1.5.25。12 月建了一個和整理工具資料夾結構相同的暫存資料夾，每個實驗各執行一次。

先說一件要知道的事。12 月用的 Linux 電腦不能用 auto 模式，所以是以 `default` 模式執行的。不加 `--mode` 時，螢幕上沒有任何提示。只有加上 `--mode auto` 時，stderr 才出現「auto 不能用，以 default 模式繼續」的警告。[^noauto] 所以沒能測到 auto 模式下會怎樣。

1. **結果是空的卻顯示成功——現在仍會出現。** 想看資料夾清單的 shell 命令（`ls`，在終端機裡輸入的命令）被拒絕後，它什麼也沒回答，以結束碼 0 結束。1.4.12 出現了三次，1.5.25 四次全都這樣。加上 `--mode accept-edits` 也一樣。1.5.25 在 stderr 裡留下了「shell 命令需要許可，但無法詢問，所以拒絕了」的提示。[^denied]
   - 要做的事：結果是空的，就先讀 stderr 的提示。也要確認結果檔案是否真的產生了。
2. **以前的解決辦法不管用了——有變化。** 在 1.4.12 裡，加上 `--mode accept-edits`，再加一句「不要用 shell 命令，只讀取檔案」，全部成功了。在 1.5.25 裡，同樣的命令沒有出檔案清單的表格。它給出「沒有查看資料夾清單的工具」這個理由，並說只要允許 `ls` 或告訴它檔名，就會做出表格。不加 `--mode`、用同樣的話執行時，也是同樣的回答。兩次的結束碼都是 0。
   - 要做的事：只在這次執行裡允許需要的那一個命令（見下面的命令）。
   - 不要用允許一切的 `--dangerously-skip-permissions` 選項。
3. **在沒有信任的資料夾裡拒絕讀寫——這次沒出現。** 在 1.4.12 裡，練習資料夾裡連讀寫檔案都被拒絕過。在 1.5.25 裡，即使在沒有登記為信任的暫存資料夾裡，讀取檔案和寫新檔案也都成功了（測了一次）。
   - 要做的事：即便如此，也不要在不清楚內容的資料夾裡執行 `agy`。
4. **回答漏掉的檔案——這次沒出現。** 在 1.4.12 裡，notes 資料夾裡整理好的 3 個檔案中，臨時會議的會議記錄從表格裡漏掉了，反而列進了空檔案 `.gitkeep`。在 1.5.25 裡，3 個都正確列出來了（測了一次）。
   - 要做的事：對過一次不代表總是對的。確認範圍要自己數。

1.4.12 和 1.5.25 的差別是版本造成的，還是 macOS 和 Linux 的差別造成的，我們沒能分清。

::: details 詳細說明（點選展開）
- 官方文件建議自動執行時用 `--mode` 把模式定下來。[^pin] 不過在 12 月的 Linux 電腦上，就算定了 `--mode auto`，也會帶著警告以 default 模式執行。[^noauto]
- 在 1.5.25 裡加上 `--mode default`，會出現「不認識的值」的警告。`--mode` 能用的值是 `accept-edits`、`auto`、`plan`。
- 我們沒有用允許一切的 `--dangerously-skip-permissions`。官方文件也建議用縮小了範圍的允許規則。[^skip]
:::

照著做時請用這個命令。12 月在暫存資料夾裡用 `agy` 1.5.25 執行了同樣的請求。

```bash
cd ~/hello-ai-practice/organizer
agy -p "列出 notes 資料夾的檔案，並用一行告訴我每個檔案是用哪個模板（templates 裡的哪一個）寫的。不要修改檔案。回答要簡短，只用表格。" --settings '{"permissions":{"allow":["command(ls)"]}}'
```

- 像這樣以 `--` 開頭的字叫作**選項**。加在命令後面，改變執行方式。
- `--settings '…'` 是只給這次執行加設定的選項。不會儲存到設定檔裡。[^settings]
- 裡面的 `"allow":["command(ls)"]` 意思是只允許以 `ls` 開頭的命令，不用詢問。[^perm] 在 default 模式下，其他 shell 命令仍然需要許可（這本指南沒有另外測這種組合）。

結果：[agy -p 輸出（1.5.25，Linux）](/practice/zh-hant/notes/results/antigravity/ch6-agy-p-output-1.5.25.txt)（暫存資料夾的路徑換成了 `<暫存資料夾>`）· [11 月的結果（1.4.12，macOS）](/practice/zh-hant/notes/results/antigravity/ch6-agy-p-output.txt)（用 `--mode accept-edits` 和「不要用 shell 命令」這句話執行，我電腦裡的路徑換成了 `~`）

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 執行一次 | `claude -p` | `codex exec` | `agy -p` |
| 預設寫檔案 | 需要許可 | 只讀 | 工作資料夾內自動（文件） |
| 被攔住時 | 拒絕 | 暫停 | 悄悄拒絕，退出碼 0 |

出處：這本指南的整理（各個工具的終端機章節和實踐）

<Quiz id="ch606-pitfalls" />

## 繼續對話和用量

終端機裡的對話記錄是**按執行時所在的資料夾**分開的。[^per-folder] 用 `agy -c` 可以直接接上那個資料夾的最後一次對話，也可以用 `/resume` 選擇後接著做。[^resume] `/rewind`（或 `/undo`）會把對話退回到前面的訊息（[第4章](04-permissions-undo.md)）。檔案會不會也跟著退回，官方文件裡沒有寫，所以檔案請相信 Git 的記錄。

用量用 `/usage` 檢視。[^usage]

<Quiz id="ch606-resume" />

## 透過影片瞭解更多

這是公司自己製作的介紹影片。畫面和功能名稱，可能和這一章的說明不同。

> 下面的影片全部是**英文**。在 YouTube 影片的設定（齒輪）→字幕→**自動翻譯→中文（繁體）**，就能看到中文字幕。影片會直接在這個頁面裡播放。

**[Google Antigravity CLI Full Walkthrough](https://www.youtube.com/watch?v=am0lg5-ofvQ)** · Google Antigravity · 適合想從頭瀏覽一遍在終端機裡用的 Antigravity CLI 的人（2026年5月，7分鐘）

<YouTube id="am0lg5-ofvQ" title="Google Antigravity CLI Full Walkthrough" />

## 親自試一試

1. 確認官方文件的安裝命令和上面的命令一樣之後再安裝（已經有的話，執行 `agy --version`）。
2. 在整理工具資料夾裡開啟一次互動式 `agy`，被問到是否信任資料夾時回答。
3. 執行上面的 `agy -p`（只允許 `ls`），把表裡的檔案數和 notes 資料夾對著數一數。
4. 如果結果是空的，讀 stderr 裡的拒絕提示，確認是什麼被攔住了。

**連續任務**：第7章會整理費用·資料·安全，並決定怎麼搭配使用三個工具。

## 整理

- `agy` 是互動式，`agy -p` 是執行一次就結束。對話記錄按資料夾分開。
- 在 `-p` 下，需要許可的事會被悄悄拒絕，退出碼是 0。要親自確認結果檔案。
- 從 1.5.7 起，預設執行模式是 auto。圍欄會自動開啟，安全的命令不會詢問。
- auto 不能用時，會以 default 模式執行。在這本指南的 Linux 電腦（1.5.25）上，不加 `--mode` 就沒有任何提示。
- shell 命令被攔住時，用 `--settings` 只在這次執行裡允許需要的那一個命令。回答的範圍要自己數。

## 術語整理

| 術語 | 中文名稱 | 一句話解釋 |
|---|---|---|
| Headless | 無介面模式 | 不開啟對話介面，執行一次的方式 |
| Soft-deny | 軟拒絕 | 不中斷執行，只悄悄拒絕那個動作 |
| Workspace trust | 工作區信任 | 把這個資料夾登記為信任的步驟 |
| Exit code | 退出碼 | 程式結束時留下的成功·失敗編號 |

<ChapterDone :chapter="606" />

下一章：[第7章. 費用·資料·安全，以及選擇三個工具](07-safety-choose.md)

[^howrun]: 這一章是根據 2026 年 11 月 1 日確認的 Antigravity 官方文件，以及在 macOS 上執行 `agy` 1.4.12 的結果寫的。2026 年 12 月 6 日又重新確認了官方文件，改正了有變化的地方。這本指南是在另一個實踐用的 AI 工具裡呼叫並執行了 `agy`。2026 年 11 月 1 日時，官方 FAQ 說個人方案不支援這種用法；12 月 6 日再看時，從其他工具呼叫未經修改的 `agy` 已經改為允許（[第7章](07-safety-choose.md)）。同一天，我們在 Linux 上用 `agy` 1.5.25 重新做了「陷阱」一節的實驗。
[^install]: Antigravity 官方文件，《Get started》。"curl -fsSL https://antigravity.google/cli/install.sh | bash" https://antigravity.google/docs/getting-started （確認日期 2026-11-01）
[^tui]: Antigravity 官方文件，《Get started》。"| `agy` | Launches the interactive TUI in the current directory. |" https://antigravity.google/docs/getting-started （確認日期 2026-11-01）
[^keyring]: Antigravity 官方文件，《Authenticate》。"If a valid token profile is found, the CLI authenticates your session silently without opening a browser." https://antigravity.google/docs/install （確認日期 2026-11-01）
[^trust]: Antigravity 官方文件，《Get started》。"**Workspace trust**: Confirm that you trust the repository directory before the agent begins file indexing." https://antigravity.google/docs/getting-started （確認日期 2026-11-01）
[^cycle]: Antigravity 官方文件，《Choose an execution mode》。"Press Shift + Tab inside the prompt box to cycle through the active sequence: `default` > `accept-edits` > `auto` > `plan` > `default`." https://antigravity.google/docs/cli/modes （確認日期 2026-11-01）
[^modes]: Antigravity 官方文件，《Choose an execution mode》。"| `default` | Pauses for interactive diff review before modifying or creating files, and asks before running terminal commands. | Standard development, reviewing sensitive code changes, and careful refactoring. |" / "| `accept-edits` | Automatically approves file creations and edits inside your workspace, but still asks before running terminal commands. | Rapid prototyping, iterating on trusted code, and reducing file-edit interruptions. |" https://antigravity.google/docs/cli/modes （確認日期 2026-11-01）
[^auto-default]: Antigravity 官方文件，《Choose an execution mode》。"Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" https://antigravity.google/docs/cli/modes （確認日期 2026-12-06）
[^auto-row]: Antigravity 官方文件，《Choose an execution mode》。"Automatically approves workspace file edits" / "`auto` mode enables the terminal sandbox automatically" / "Any command that needs to run outside the terminal sandbox is automatically evaluated before execution." / "Safe, reversible commands (such as workspace build, test, lint, and format commands) run automatically" https://antigravity.google/docs/cli/modes （確認日期 2026-12-06）
[^headless]: Antigravity 官方文件，《Headless mode》。"Headless mode (also called print mode) sends a single prompt to the agent, streams or returns the response, and exits." / "There is no interactive prompt in headless mode, so tools that would normally ask for confirmation are handled by policy." https://antigravity.google/docs/cli/headless （確認日期 2026-11-01）
[^stdout]: Antigravity 官方文件，《Headless mode》。"Diagnostics—errors, authentication prompts, progress, and permission notices—go to `stderr`." https://antigravity.google/docs/cli/headless （確認日期 2026-11-01）
[^policy]: Antigravity 官方文件，《Headless mode》。"In `default` mode, actions such as shell commands default to **Ask**" https://antigravity.google/docs/cli/headless （確認日期 2026-12-06）
[^headless-auto]: Antigravity 官方文件，《Headless mode》。"if `agentMode` isn't set, `agy -p` runs in `auto` mode where `auto` mode is available, and in `default` mode otherwise" https://antigravity.google/docs/cli/headless （確認日期 2026-12-06）
[^pin]: Antigravity 官方文件，《Headless mode》。"pass `--mode` or set `agentMode` to pin a mode in CI pipelines." https://antigravity.google/docs/cli/headless （確認日期 2026-12-06）
[^soft]: Antigravity 官方文件，《Headless mode》。"Any tool action that requires approval it can't obtain in headless mode is soft-denied" / "the run continues, exits `0`, and prints a notice to `stderr`" https://antigravity.google/docs/cli/headless （確認日期 2026-12-06）
[^skip]: Antigravity 官方文件，《Headless mode》。"**Warning:** `--dangerously-skip-permissions` approves all tool calls, including file writes and command execution. Prefer scoped `permissions.allow` rules unless you fully trust the prompt and environment." https://antigravity.google/docs/cli/headless （確認日期 2026-11-01）
[^per-folder]: Antigravity 官方文件，《Managing conversations》。"When you launch `agy` from a specific directory, the agent only displays and resumes sessions associated with that specific local repository or subdirectory." https://antigravity.google/docs/cli/conversations （確認日期 2026-11-01）
[^resume]: Antigravity 官方文件，《Managing conversations》。"Antigravity CLI supports both an interactive **Session Picker** TUI overlay and direct command-line flags (`agy -c` / `agy --continue`) to resume threads instantly based on your active workspace." https://antigravity.google/docs/cli/conversations （確認日期 2026-11-01）
[^usage]: Antigravity 官方文件，《Model quotas (/usage)》。"Antigravity CLI provides the `/usage` command (alias `/quota`) to help you monitor your resource consumption." https://antigravity.google/docs/cli/commands/usage （確認日期 2026-11-01）
[^noauto]: 這是這本指南 2026 年 12 月 6 日在 Linux 上執行 `agy` 1.5.25 的結果。加上 `--mode auto` 後，stderr 出現了 `warning: --mode auto is not available: AppArmor restricts unprivileged user namespaces (…); continuing in the default mode.`。不加 `--mode` 時，螢幕上什麼也沒出現，只有 `agy` 的記錄檔裡留下了 `auto mode is unavailable because the terminal sandbox is unavailable, falling back to default`。
[^denied]: 這是這本指南 2026 年 12 月 6 日在 Linux 上執行 `agy` 1.5.25 的結果。stdout 是空的，stderr 出現了 `jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied. Add an allow-rule under permissions.allow in settings.json (e.g. command(<target>)).`。結束碼是 0。
[^settings]: `agy --help`（1.5.25）裡 `--settings` 的說明。`Settings for this session only, never saved: a JSON object of settings.json keys, inline or as a file path`（確認日 2026-12-06）
[^perm]: Antigravity 官方文件，《Permissions》。"Every sensitive operation the agent performs is represented as a **permission resource** formatted as `action(target)`." / "Matches command prefixes word-by-word literally by default on POSIX shells." https://antigravity.google/docs/permissions （確認日 2026-12-06）
