# 第1章 Antigravity 是什麼，和前面兩個工具有什麼不同

<Badge type="tip" text="必讀" /> 想跟著這個階段學下去，一定要讀這一章。

> **一句話總結**：Antigravity 是 Google 做的、**直接在我電腦的資料夾裡工作**的 AI 工具。有桌面應用程式和終端機程式 `agy`。
> 它和前面兩個工具有兩點不同。**用免費的 Google 帳號也能使用全部功能**，並且它**原樣讀取在 Codex 階段做的 `AGENTS.md` 和 `.agents/skills`。**

這一章依據2026年11月1日確認的 Antigravity 官方文件（antigravity.google/docs）編寫，並在2026年12月6日重新確認，改正了有變化的地方。功能和選單名稱經常變化。

## 四種形態

Antigravity 按使用的地方，有四種形態。[^surfaces]

| 形態 | 作用 | 本指南 |
|---|---|---|
| Antigravity App | 在桌面上把工作交給智慧體，並在旁邊看著 | 從第2章開始 |
| Antigravity CLI（`agy`） | 在終端機裡使用 | 第6章 |
| 編輯器擴充套件·Antigravity IDE | 在程式碼編輯器裡使用 | 不講 |
| SDK | 用 Python 構建智慧體 | 不講 |

出處：Antigravity 官方文件（本指南的整理）[^surfaces][^ide][^sdk]

應用程式和 CLI 執行的是**同一個智慧體**，所以大部分功能在兩邊都能用。[^same] 在一個地方登入後，我電腦上的其他形態也使用同一個登入。[^auth]

![Antigravity 的四種形態：應用程式（桌面）和 CLI agy（終端機）運行同一個智慧體，在一個地方登入後就用同一個登入。編輯器擴充套件·Antigravity IDE 和 SDK 本指南不講](assets/ch601-surfaces.svg)

<Quiz id="ch601-surfaces" />

## 免費也能用全部功能

Antigravity **在所有方案裡都提供全部功能**。定時任務和 CLI 也包括在內。[^all-features] 各方案不同的是**用量**和**可以選擇的模型**。

| 方案 | 用量 |
|---|---|
| 免費（不是 Google AI Pro·Ultra 的帳號） | 每週重新補充 |
| Google AI Pro | 每5小時重新補充，直到週上限 |
| Google AI Ultra | 最充裕，每5小時重新補充 |

出處：Antigravity 官方文件（只摘取了一部分）[^plans]

用量不是按提問的個數，而是按**智慧體做的工作量**減少。工作越簡單，能問的次數越多。[^work]

舉個例子。

- 像「只幫我改掉這個檔案裡的錯別字」這樣的小事，用量只會減少一點。
- 像「把資料夾裡的檔案全部讀一遍並整理好」這樣的大事，一次就會減少很多。

**三個工具裡，能用免費帳號使用全部功能的只有 Antigravity。** Claude Code 需要付費訂閱，Codex 章節以 Plus 以上為準。如果你還沒有付費方案，從這個階段開始實踐也可以。

個人 Google 帳號（例：@gmail.com）可以免費開始使用。[^personal] 不過必須**滿18週歲以上**。[^age]

::: details 詳細說明（點選展開）
- 只能在可使用的國家使用。韓國在名單裡。[^country]
- 由公司、學校管理的帳號不是個人帳號。所以需要管理員允許才能用。[^workspace]
:::

<Quiz id="ch601-plans" />

## 選擇模型

在 Antigravity 裡，除了 Gemini，也可以選其他公司的模型。

還可以決定思考級別（Low·Medium·High）。預設是 Medium。思考級別是決定 AI 在回答之前要想得多深的值。Low 回答得快，適合簡單的修改；High 想得久，適合好幾個步驟交織在一起的難事。[^models]

可以選擇的模型因方案而異。

| 模型 | 免費 | Pro | Ultra |
|---|---|---|---|
| Gemini 4 Hydrogen | ✅ | ✅ | ✅ |
| Gemini 4 Neon | ❌ | ✅ | ✅ |
| Claude Sonnet 5.5 | ❌ | ✅ | ✅ |

出處：Antigravity 官方文件（只摘取了一部分，Pro 的 Gemini 4 Neon 只限付費訂閱或部分裝置的試用，Pro 的 Claude 不含試用版，免費一欄也包括 Google AI Plus）[^model-table]

如果是免費帳號，可以理解為**用 Gemini 4 Hydrogen 來實踐**。它是免費帳號的預設模型，不用特意去選。[^default-model] 一開始不用為選模型發愁。

::: details 詳細說明（點選展開）
2026年11月1日確認時，本指南把 Gemini 3.8 Flash 當作免費帳號的基準模型來介紹。12月6日再看時，Gemini 3.8 Flash 和 Gemini 4 Argon **只留在企業版（Enterprise）方案裡**了。[^enterprise-only] 模型清單就是這樣經常變化。請以應用程式裡模型選擇選單顯示的名稱為準。
:::

<Quiz id="ch601-models" />

## 和 Claude Code、Codex 有什麼相同和不同

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 桌面端 | Claude 應用程式的 Code 標籤頁 | ChatGPT 應用程式的 Codex | 獨立應用程式 |
| 規則檔案 | `CLAUDE.md` | `AGENTS.md` | `AGENTS.md`·`GEMINI.md` |
| 這個資料夾的技能 | `.claude/skills` | `.agents/skills` | `.agents/skills` |
| 呼叫技能 | `/名稱` | `$名稱` | `/名稱` |
| 終端機 | `claude -p` | `codex exec` | `agy -p` |
| 免費實踐 | 不行 | 有限 | 可以 |

出處：本指南的整理（依據見各章的腳註）

**最大的區別是「不需要搬」。** Antigravity 會讀取資料夾裡的 `AGENTS.md`、`GEMINI.md` 和 `.agents/` 資料夾。[^discovery] 檔名稱和位置，與你在 Codex 階段做的相同。在第3章裡會實際測試。

<Quiz id="ch601-compare" />

## 透過影片瞭解更多

這是公司自己製作的介紹影片。畫面和功能名稱，可能和這一章的說明不同。

> 下面的影片全部是**英文**。在 YouTube 影片的設定（齒輪）→字幕→**自動翻譯→中文（繁體）**，就能看到中文字幕。影片會直接在這個頁面裡播放。

**[Google Antigravity, Redesigned](https://www.youtube.com/watch?v=jYWQtG8BBSY)** · Google Antigravity · 適合想先透過官方介紹影片瞭解 Antigravity 是什麼工具的人（2026年11月，4分鐘）

<YouTube id="jYWQtG8BBSY" title="Google Antigravity, Redesigned" />

## 這個階段要做的事

把已經學完 Codex 第5章的整理工具資料夾，**原樣**用 Antigravity 開啟。如果你跳過了 Codex，可以在[第3階段 Antigravity 目錄](./)的「練習資料（연습 자료）」裡，拿到同樣的起點檔案。

1. 第2章：安裝應用程式，把資料夾作為專案開啟，交辦第一次整理。
2. 第3章：測試不搬規則和技能，它會不會遵守。
3. 第4~5章：一邊和 Claude Code、Codex 對比，一邊看許可權、撤銷、計劃、定時。
4. 第6章：熟悉終端機 `agy -p` 和它的陷阱。
5. 第7章：整理成本、資料、安全，並決定怎樣一起使用這三個工具。

## 小結

- Antigravity 有應用程式、CLI、編輯器、SDK 四種形態。應用程式和 CLI 是同一個智慧體。
- 所有方案都有全部功能。不同的是用量和模型。免費版按周重新補充。
- 滿18週歲以上、使用個人 Google 帳號，就可以免費開始。
- 它按和 Codex 相同的名稱、位置，讀取 `AGENTS.md` 和 `.agents/skills`。

## 術語表

| 術語 | 中文名稱 | 一句話解釋 |
|---|---|---|
| Antigravity | Antigravity | Google 的程式設計智慧體工具 |
| `agy` | agy | Antigravity 的終端機程式 |
| Quota | 配額 | 在規定期間內可以使用的用量 |
| GEMINI.md | GEMINI.md | Antigravity 讀取的另一個規則檔名稱 |

<ChapterDone :chapter="601" />

下一章：[第2章. 安裝應用程式與第一次整理](02-first-task.md)

[^surfaces]: Antigravity 官方文件，「Choose your Antigravity」。"Evolved from the Agent Manager into a standalone desktop command center (Antigravity App) alongside native terminal, editor, and programmatic SDK interfaces, Antigravity supports both synchronous interactive pair-programming and asynchronous background agent workflows independent of a single IDE." https://antigravity.google/docs/overview （確認日期 2026-11-01）
[^ide]: Antigravity 官方文件，「Get started」。"Install the official Google Antigravity extension for your preferred editor, or download the standalone **Antigravity IDE**:" https://antigravity.google/docs/getting-started （確認日期 2026-11-01）
[^sdk]: Antigravity 官方文件，「Google Antigravity SDK」。"The Google Antigravity SDK is a Python SDK for building autonomous AI agents powered by Antigravity and Gemini." https://antigravity.google/docs/sdk/overview （確認日期 2026-11-01）
[^same]: Antigravity 官方文件，「Antigravity features」。"The Antigravity App and the Antigravity CLI run the same agent, so most features work on both." https://antigravity.google/docs/features （確認日期 2026-11-01）
[^auth]: Antigravity 官方文件，「Authenticate」。"Signing in on one local surface shares your credentials across your local environment." https://antigravity.google/docs/install （確認日期 2026-11-01）
[^all-features]: Antigravity 官方文件，「Plans」。"All plans receive the following baseline features:" / "Access to all product features, such as scheduled tasks and the CLI" https://antigravity.google/docs/plans （確認日期 2026-11-01）
[^plans]: Antigravity 官方文件，「Plans」。"The highest, most generous quota, refreshed every five hours" / "A high, generous quota, refreshed every five hours until the weekly limit is reached" / "A meaningful quota, refreshed weekly" https://antigravity.google/docs/plans （確認日期 2026-11-01）
[^work]: Antigravity 官方文件，「Plans」。"As a result, you receive more prompts when your tasks are straightforward and the agent can complete the work quickly, while more complex tasks consume more quota." https://antigravity.google/docs/plans （確認日期 2026-11-01）
[^personal]: Antigravity 官方文件，「FAQ」。"Personal Google Accounts (such as `@gmail.com` addresses) can use Google Antigravity on any plan, including the free tier." https://antigravity.google/docs/faq （確認日期 2026-11-01）
[^age]: Antigravity 官方文件，「FAQ」。"Currently, Antigravity is unavailable to users under 18." https://antigravity.google/docs/faq （確認日期 2026-11-01）
[^workspace]: Antigravity 官方文件，「FAQ」。"Work or school accounts managed by an organization, such as Google Workspace accounts, aren’t personal Google Accounts." https://antigravity.google/docs/faq （確認日期 2026-11-01）
[^models]: Antigravity 官方文件，「Choose a model」。"Most adjustable Gemini models offer `Low`, `Medium` (default), and `High` thinking levels." https://antigravity.google/docs/models （確認日期 2026-12-06）
[^model-table]: Antigravity 官方文件，「Choose a model」。"| Model | Free & Google AI Plus | Google AI Pro | Google AI Ultra | Enterprise |" / "| Gemini 4 Hydrogen | ✅ | ✅ | ✅ | ✅ |" / "| Gemini 4 Neon | ❌ | ✅† | ✅ | ✅ |" / "† Available with paid Google AI Pro plans or on trial with eligible premium devices." / "\*\* Available on Google AI Pro for non-trial subscriptions only." https://antigravity.google/docs/models （確認日期 2026-12-06）
[^default-model]: Antigravity 官方文件，「Choose a model」。Gemini 4 Hydrogen "is the default model for Free, Google AI Plus, and standard Google AI Pro trial accounts." https://antigravity.google/docs/models （確認日期 2026-12-06）
[^enterprise-only]: Antigravity 官方文件，「Choose a model」。"| Gemini 3.8 Flash | ❌ | ❌ | ❌ | ✅ |" / "| Gemini 4 Argon | ❌ | ❌ | ❌ | ✅ |" https://antigravity.google/docs/models （確認日期 2026-12-06）
[^discovery]: Antigravity 官方文件，「Customization discovery」。"**Workspace**: the `.agents/` folder in your project, plus `AGENTS.md` and `GEMINI.md` files." https://antigravity.google/docs/customization-discovery （確認日期 2026-11-01）
[^country]: Antigravity 官方文件，「FAQ」。"Google Antigravity is available in the following countries and territories." / "South Korea" https://antigravity.google/docs/faq （確認日期 2026-11-01）
