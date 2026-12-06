# 第4階段 · AI-SDLC 指南

SDLC（軟體開發生命週期）是一個想法變成真正能執行的軟體，所要經過的階段。第4階段裡，我們會和第3階段學過的 AI 工具一起，**把一個小網頁從規劃做到釋出、改進**。
不懂程式碼也沒關係。這個階段要學的不是怎麼寫程式碼，而是**交給 AI 什麼，又拿回什麼來確認**。

> **本指南依據 2026年11月1日確認的 GitHub、Claude Code 官方文件，以及 spec-kit、OpenSpec 儲存庫裡的說明寫成。** 功能和畫面名稱經常變化。
> 有 GitHub 免費帳號就夠了。AI 工具直接用第3階段用過的（Claude Code、Codex、Antigravity）。

| 章 | 閱讀 | 標題 | 你會了解到 |
|---|---|---|---|
| 1 | 必讀 | [和 AI 一起製作是怎麼回事](01-what-is.md) | SDLC 的六個階段、AI 工作的迴圈、人要負責的事 |
| 2 | 必讀 | [建立 GitHub 儲存庫](02-repository.md) | Git、GitHub、儲存庫，公開與私有，README、.gitignore、許可證，克隆 |
| 3 | 必讀 | [規劃與規格說明](03-plan-spec.md) | 接受訪談寫出 SPEC.md，好的規格說明的樣子，規格驅動開發工具 |
| 4 | 必讀 | [製作](04-build.md) | 計劃模式、分支、小提交、閱讀 AI 做出的東西 |
| 5 | 必讀 | [確認與測試](05-test.md) | 確認手段、拿到證據、GitHub Actions |
| 6 | 必讀 | [PR 與審查](06-review.md) | PR，一個人也要審查，`/code-review` 的侷限，合併 |
| 7 | 必讀 | [釋出](07-deploy.md) | GitHub Pages、釋出方法、限額與禁止事項、無法撤回的釋出 |
| 8 | 必讀 | [運營與改進](08-operate.md) | Issue、標籤、看板，`fixes` 關鍵詞，再來一輪 |
| 9 | 必讀 | [安全與責任](09-safety.md) | 機密值的三層防禦、公開檢查、許可證與 AI 產出物、依賴項 |
| 10 | 必讀 | [實踐課題](10-practice.md) | 待辦看板走一輪、從零開始解決我的問題、檢查清單 |

## 接續的示例——街角咖啡館待辦看板

每章末尾的「動手試試」，連線成同一個示例。這是一個把第3階段整理工具生成的會議紀要裡的待辦事項，彙總起來顯示的網頁。待辦事項資料用的是第3階段的成果。

- [第3階段 Claude Code 第2章的會議紀要](/practice/zh-hant/notes/results/ch2-minutes-2026-10-27-weekly.txt)
- [第3階段 Codex 第2章的會議紀要](/practice/zh-hant/notes/results/codex/ch2-minutes-2026-10-27-weekly.txt)

備忘裡的名字（敏智、俊浩、瑞妍）都是編出來的。如果換成自己的備忘來用，請在上傳到公開儲存庫之前，刪掉真實姓名和聯絡方式（第9章）。

**照著本指南的實踐真正做出來的待辦看板，可以在[示例頁面](https://amecoder.github.io/cafe-todo-board/)和[儲存庫](https://github.com/amecoder/cafe-todo-board)裡看到。** 和自己做的樣子不一樣也沒關係。

如果還沒看過第3階段，請先看[第3階段 · Claude Code](../20-claude-code/)。資料夾、許可權、規則檔案、計劃模式，都在那裡講，這個階段透過連結銜接。
