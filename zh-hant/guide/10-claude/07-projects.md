# 第7章 專案——把資料和指令放在一處

<Badge type="info" text="選讀" /> 需要的時候再讀。跳過也能跟上後面的章節。

> **一句話總結**：用在同一件事上的資料和指令，請歸攏到**專案**裡。在專案裡開的對話，每次都會帶著這些資料和指令開始。

介面以 2026年10月的網頁版為準。把聊天和 Cowork（把工作整個交給 Claude 去做的功能，[第9章](09-cowork.md)）合在一起的新介面正在陸續推送，所以選單位置和名稱可能因介面而異。
這一章的截圖是免費方案的網頁介面。選單名稱按截圖裡看到的名稱來寫。幫助文件裡出現的其他名稱，集中放在腳註裡。

這一章用到的是側邊選單裡的「專案（프로젝트）」。[^screen] 在下面的截圖裡，標為 ③。

## 專案 — 把資料和指令放在一處

**專案**（project）是為一件事準備的工作空間。每個專案都有各自獨立的對話記錄和**知識**（knowledge，放參考資料的地方）。[^projects]
比如，在「公司週報」專案裡放進彙報模板檔案。以後在裡面開的對話，每次一開始就知道那個模板。

專案在免費方案裡也可以建立。免費使用者最多 5 個。[^projects-how][^projects-limit]
在 Pro·Max·Ultra 方案裡，專案正在換成新版（測試版）。[^projects] 如果「專案」介面上出現「要開始一個專案嗎？（프로젝트를 시작해 볼까요?）」，那就是新版。請看下面的[「新版專案」](#新版專案-—-把工作分開交給它)。[^screen-new-project]

### 建立和填充的方法

1. 開啟側邊選單 ③「專案」（claude.ai/projects）。點右上角 ①「新建專案（새 프로젝트）」。[^screen][^projects-how][^new-project-name]
2. 寫上名稱和說明。名稱和說明**Claude 讀不到。** 工作需要的內容，請放進知識或指令裡。[^projects-how]
3. 在專案介面右邊**專案知識**的「+」處上傳檔案或文字。放在這裡的內容，會用在該專案的所有對話裡。[^projects-how]
4. 在「設定專案指令（프로젝트 지침 설정）」裡寫下這個專案要遵守的規則，點「儲存指令（지침 저장）」。[^projects-how]
5. 已有的對話，點對話名稱旁邊的箭頭 →「新增到專案（프로젝트에 추가）」就能移過去。[^projects-how]

只在這一次對話裡看的資料，不要放進專案知識，直接傳到那個對話裡。這樣知識庫不會變得雜亂。[^academy-projects]

![「專案」介面。紅色編號標出：① 右上角「新建專案」按鈕，② 中間的專案列表（部分帶有「示例專案」標記），③ 側邊選單的「專案」](../../../guide/10-claude/assets/shot-10-projects-marked.png)

專案名稱和對話標題是改成示例的介面（免費方案）。**紅色編號和下面列表裡的編號是同一個位置。**

- ①「新建專案」 — 建立新專案
- ② 專案列表 — 建立過的專案連同日期一起顯示
- ③ 側邊選單「專案」 — 開啟這個介面的地方

列表裡也有帶「示例專案（예제 프로젝트）」標記的專案。[^screen] 如果看到不是自己建立的專案，請不要驚訝。

<!-- 需要截圖：專案介面。右側的「專案知識」欄和「+」，以及「設定專案指令」按鈕 -->

[第5章](05-memory.md)的指令適用於所有對話。專案指令則**只適用於該專案裡的對話。**[^personal][^project-instr-free]

### 即使在同一個專案裡，對話內容也不會原樣共享

即使在同一個專案裡，**對話內容也不會整個帶到下一次對話。** 在其他對話裡也需要知道的內容，請放進專案知識。[^projects-how]
比如，昨天對話裡定下的「表格用三列」，如果記憶開著，今天的新對話也許會知道。但如果是一定要遵守的規則，請寫在指令或知識裡。這樣所有對話都會知道。

記憶是每個專案各有一份的。在專案裡，會同時使用該專案的記憶和專案之外對話的記憶。不會使用其他專案的記憶。[^projects-how]
如果想讓專案完全獨立，請把專案介面記憶裡的「使用帳號記憶（계정 메모리 사용）」關掉。[^projects-how] 記憶本身在[第5章](05-memory.md)裡講。

### 資料變多時 — RAG

資料很多時，可以這樣做：把檔名起得容易辨認，提問時指明文件名稱。這樣 Claude 就能縮小該去哪裡找。[^rag]

```
從「2026年第3季度銷售報告」檔案裡，只把各地區的銷售額提取成表格。
```

在付費方案裡，當知識接近上限時，會自動切換成**只找出需要的部分來讀的方式**（RAG，Retrieval Augmented Generation）。不需要另外開啟或關閉。[^rag]

::: details 詳細說明（點選展開）
切換成 RAG 後，專案裡能放進去的量最多會增加到 10 倍。[^rag]
:::

### 整理時

- **先從一件事開始。** 比起一個裝下所有事情的專案，更建議先從「週報」這樣範圍窄的專案開始。資料可以邊用邊補充。[^academy-projects]
- **過期的資料偶爾換一換。** 專案知識裡如果留著舊資料，答案也可能是舊的內容。偶爾瀏覽一下知識列表，改一改。[^academy-projects]

::: details 其他要知道的事（點選展開）
- 加上**星標**，就能在側邊選單裡很快找到。[^projects-how]
- 結束的專案可以**歸檔**。歸檔的專案不能直接刪除。要先「取消歸檔（보관 해제）」再刪。[^projects-how]
- 和別人共享專案的功能，只有 Team·Enterprise（公司方案）才有。[^projects]
:::

### 把要反覆使用的模板放進指令

在[第1階段第8章](../00-common/08-meta-prompting.md#_4-做成可重複使用的模板)裡，你把做得好的請求變成了只換空白處就能反覆使用的**模板**。把這個模板放進專案指令試試看。這樣不用每次對話都貼上模板。

```
在這個專案的對話裡，把我發來的工作備忘整理成周報。
- 做成「已完成 / 進行中 / 下週計劃」三列的表格
- 每個條目寫一行
- 備忘裡沒有的內容不要編造，請標上[需核實]
```

::: details 得到的答案大致是這樣（示例 — 點選展開）（點選展開）
這是本指南做的示例。實際的答案會因服務和每次情況而不同。

比如，這周的備忘是「報價單發給了兩家。正在更換網站照片。下週與客戶開會」，就會得到這樣的答案。

> | 已完成 | 進行中 | 下週計劃 |
> |---|---|---|
> | 向兩家傳送報價單 | 更換網站照片 | 與客戶開會（日期[需核實]） |

**請確認有沒有順利得到**：是三列表格嗎？每個條目是一行嗎？有沒有混進備忘裡沒有的內容？備忘裡沒有的日期之類的空缺處，有沒有標上[需核實]？

:::

現在，在專案裡的新對話中，只要貼上這周的備忘就行了。

<Quiz id="ch207-projects" />

## 新版專案 — 把工作分開交給它

在 Pro·Max·Ultra 方案裡，**新版專案**（測試版）正在陸續開放。免費方案暫時還是上面講的專案。[^projects]

在新版裡，**一個專案就是一場對話。** 想到要做的事就直接說，Claude 會把工作分成好幾路。這些分支叫**執行緒**（thread），它們在雲端（網路另一頭的電腦）同時執行。[^projects]
就算合上筆記型電腦，執行緒也會繼續工作。Claude 會告訴你哪些已經做完，哪些在等你的回答。[^projects] 所以很適合交給它要花一天以上的大工作。

![在新版「專案」介面點了「新建專案」的樣子。後面能看到「要開始一個專案嗎？」的提示，中間的視窗裡有 ①「名稱」、②「你想做什麼樣的工作？（可選）」、③「上下文（可選）」三欄和「建立專案」按鈕](../../../guide/10-claude/assets/shot-new-project-marked.png)

*這是 Ultra 方案的網頁介面（2026-12-08）。沒有真的建立專案，只打開視窗截了圖。*[^screen-new-project]

- ①「名稱（이름）」 — 專案名稱
- ②「你想做什麼樣的工作？（어떤 작업을 하고 싶으신가요?）」 — 寫下要交給它的工作。空著也可以
- ③「上下文（컨텍스트）」 — 放檔案或資料夾的地方。你放進去的檔案和 Claude 做出來的檔案都會集中在這裡[^projects]

和舊版不同的地方如下。

- **指令和檔案照樣使用。** 所有執行緒一開始就知道專案指令。[^projects]
- **舊專案會陸續遷移過去。** 指令、檔案、對話記錄、定時任務都會一起帶過去，不會丟失任何東西。最近 30 天內用過的專案，遷移前會發郵件通知。[^projects]
- **不能和別人共享。**[^projects]
- **用量會減得更快。** 因為會同時執行好幾個執行緒。一開始先從一件小事試起吧。[^projects]

<Quiz id="ch207-new-version" />

## 看影片瞭解更多

這是公司自己製作的介紹影片。畫面和功能名稱可能與這一章的說明不同。

> 下面的影片全是**英語**。在 YouTube 影片的設定（齒輪）→ 字幕 → **自動翻譯 → 中文（簡體）**，就可以看到中文字幕。影片可以直接在這個頁面裡播放。

**[Projects are now a conversation with Claude](https://www.youtube.com/watch?v=5qt_aGyAsKk)** · Claude · 適合想看看專案變成什麼樣的人（2026年9月，1分鐘）

<YouTube id="5qt_aGyAsKk" title="Projects are now a conversation with Claude" />

這個影片介紹的是先向一部分使用者開放的新方式，也就是把一個專案當作「一場對話」來用的樣子。如果我的介面和影片不一樣，請以這一章的說明為準。

## 親手試一試

1. 用「新建專案」建立一個「週報」專案，把上面的模板放進專案指令。如果沒有指令欄，就把模板寫成文字，上傳到專案知識裡。
2. 在專案裡開啟一個新對話，隨意寫五行這周做的事發過去。看看錶格是不是按指令生成的。
3. 在專案裡再開一個新對話，在發第一條訊息之前，把「+」→「記憶」（Memory）關掉（[第5章](05-memory.md#只關閉一個聊天的記憶)）。然後問「剛才的對話裡我說了什麼？」。確認關掉記憶的對話不知道前一個對話的內容。

**連續任務**（[準備讀書會](../00-common/practice-kit.md)）：上傳之前，先開啟 members.csv，看看裡面有沒有姓名·聯絡方式這類個人資訊。然後建立「讀書會」專案，把四個示例檔案（memo-next-month.txt、minutes-last-meeting.txt、members.csv、fees.csv）上傳到「專案知識」裡，再把第5章的那一行指令放進專案指令。在專案裡的新對話中，只發「寫一份11月的通知文初稿」，看看備忘和會議紀要的內容有沒有被用進去。

## 小結

- 專案是把對話·知識·指令打包在一起的工作空間。免費使用者最多建立 5 個（以幫助文件為準）。
- Claude 讀不到專案的名稱和說明。即使在同一個專案裡，對話內容也不會整個帶過去，所以需要大家都知道的內容，要放進知識或指令。
- 在付費方案裡，資料變多時會自動切換成 RAG。檔名要起得容易辨認。

## 術語整理

| 術語 | 中文名稱 | 一句話解釋 |
|---|---|---|
| Project | 專案 | 各自擁有對話記錄和知識的工作空間 |
| Project knowledge | 專案知識 | 專案裡所有對話共用的參考資料 |
| RAG | 檢索增強生成 | 不讀全部資料，只找出需要的部分來讀的方式 |

<ChapterDone :chapter="207" />

下一章：[第8章 聯結器·技能·外掛——接上其他應用程式和你的做事方式](08-connectors-skills.md)

[^screen]: 在 Claude 網頁介面（免費方案，韓語）中親自確認。側邊選單「專案（프로젝트）」·「自定義（사용자 지정）」 /「專案」介面的「新建專案（새 프로젝트）」和「示例專案（예제 프로젝트）」標記 /「+」選單裡的「Skills」·「新增聯結器（커넥터 추가）」·「新增外掛（플러그인 추가）」 /「自定義」介面的「Skills」·「聯結器（커넥터）」·「外掛（플러그인）」標籤頁，「我的專案（내 항목）」·「探索（탐색）」，「+ 新增（추가）」，「試用（체험）」（確認日期 2026-10-26）
[^projects]: Anthropic 幫助文件，《What are projects?》。"Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases." / "For users on Team and Enterprise plans, projects can be shared with other members of your organization" / "Nothing is lost or deleted in the move." / "The new version of projects is rolling out in beta on Pro, Max, and Ultra plans in chat, Cowork, and Claude Code." / "a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud." / "if you close your laptop, the threads keep going." / "Every thread starts with the project's instructions" / "Context collects the files you add and the files Claude produces." / "we’ll email you before we move your projects." / "Projects on the new version (beta) can't be shared with other members." / "running several threads at once uses it faster." https://support.claude.com/en/articles/9517075 （確認日期 2026-10-26，新版內容為 2026-12-08）
[^projects-how]: Anthropic 幫助文件，《How can I create and manage projects?》。"Free users can create a maximum of five projects." / "Click "+ New Project" in the upper right corner." / "Give your project a name and description (note that Claude will not have access to these details)." / "Anything you upload to this space will be used across all of your chats within that project." / "Claude will use these instructions for all the chats within the project." / "Note: Context is not shared across chats within a project unless the information is added into the project knowledge base." / "While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects." / "There is no way to delete archived projects at this time (you must unarchive it first)." https://support.claude.com/en/articles/9519177 （確認日期 2026-10-26）
[^personal]: Anthropic 幫助文件，《Understanding Claude's personalization features》。"These instructions only apply to chats within that project." https://support.claude.com/en/articles/10185728 （確認日期 2026-10-26）
[^rag]: Anthropic 幫助文件，《Retrieval augmented generation (RAG) for projects》。"RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)." / "When your project knowledge approaches the context window limit, Claude will automatically enable RAG mode to expand your project's capacity by up to 10x while maintaining quality responses." / "When asking questions, you can reference specific documents by name to help Claude focus its search." https://support.claude.com/en/articles/11473015 （確認日期 2026-10-26）
[^academy-projects]: Claude Academy《Claude 101》課程《Introduction to projects》。"Simply upload it during the conversation and it stays separate from your project knowledge. It's a perfect way to share context or examples without cluttering the knowledge base." / "Begin with a specific use case rather than trying to create one project for everything. You can always add more content as you go." / "Outdated documents can lead to outdated responses. Review and update your project knowledge periodically." https://academy.claude.com/courses/claude-101/introduction-to-projects （確認日期 2026-10-26）
[^projects-limit]: 可能與價格頁面的說明不同，請在你自己的介面上確認。
[^new-project-name]: 在幫助文件裡寫作「+ 새 프로젝트」（+ 新建專案）。
[^project-instr-free]: 免費方案能否使用專案指令，各份文件的寫法不一樣。
[^screen-new-project]: 在 Claude 網頁介面（Ultra 方案，韓語）中親自確認。`claude.ai/projects` 和 `claude.ai/cowork/projects` 都出現「要開始一個專案嗎？（프로젝트를 시작해 볼까요?）」介面和 "Claude에게 더 큰 작업을 맡겨 보세요. Claude가 작업을 나누고, 여러 스레드를 동시에 실행하며, 백그라운드에서 계속 작업합니다."（把更大的工作交給 Claude 吧。Claude 會拆分工作，同時執行多個執行緒，並在後臺持續工作。）提示 /「新建專案」視窗裡的「이름」（名稱）·「어떤 작업을 하고 싶으신가요? (선택 사항)」（你想做什麼樣的工作？（可選））·「컨텍스트 (선택 사항)」（上下文（可選））。幫助文件寫著建立新專案時關掉「Project coordinator」就會建立舊版，但這個介面上沒有那個開關（確認日期 2026-12-08）
