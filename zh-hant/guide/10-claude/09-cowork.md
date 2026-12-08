# 第9章 Cowork——把整件事交給它

<Badge type="info" text="選讀" /> 需要的時候再讀。跳過也能跟上後面的章節。

> **一句話總結**：**Cowork** 是這樣一個功能：你只要說出想要的結果，Claude 就會自己走完好幾個步驟，把成品交還給你。
> 你可以選擇它詢問你的方式（許可權模式），也可以**預約**它在固定時間自動執行。把檔案交給它之前，也請讀一讀[第10章](10-cowork-browser-safety.md)的**安全守則**。

畫面以 2026年10月的網頁版為準。把聊天和 Cowork 合在一起的新畫面正在陸續推送，所以選單的位置和名稱可能因畫面而異。

## 什麼是 Cowork——交給它的是事，不是對話

平時的對話是問一次、答一次。**Cowork** 不一樣。你說出想要的結果，然後走開，回來時就能拿到整理好的文件或檔案。[^cowork]
Claude 會制訂計劃，把事情拆成小步驟，需要的話還會同時推進好幾條線。[^cowork]

比如這樣的事。

```
把下載資料夾按型別和日期整理一下。
```

不需要輸入命令的黑色視窗（終端機）。用文字拜託它就行。[^cowork][^cowork-code]

- **只有付費方案（Pro、Max、Team、Enterprise）**能用。[^cowork] 這一章的其他功能也大多是付費專用。各方案的差別，在每一節裡都有寫明。[^scheduled][^chrome]
- 任務在 Anthropic 伺服器上一個獨立的空間裡執行。所以**合上筆記型電腦，它也會繼續做。**[^cowork]
- 任務和檔案儲存在你的帳號裡。在別的裝置上，也可以開啟同一個任務接著看。[^devices]
- 任務本身不能分享給別人。任務過程中做出的工件（artifact）可以分享（[第4章](04-files-artifacts.md)）。[^cowork]

### 適合對話的事，和適合交給它的事

和 Claude 一起工作的方式有三種。這一章看其中兩種。[^academy-desktop]
一種是**邊來回交流邊思考的事**。看了回答又冒出下一個問題，或者一起打磨句子，都屬於這一類。
另一種是**整件事交出去**。你說出結果，Claude 制訂計劃、完成，然後帶著結果回來。

不確定該不該交給它時，問問自己。[^academy-desktop]

- 平時是要依次走好幾個步驟的事嗎？
- 結果必須是儲存在我資料夾裡的檔案嗎？
- 需要彙總好幾個應用程式裡的資料嗎？
- 是固定時間就要重複一次的事嗎？

只要有一個回答是"是"，就適合交給它。這時，請不要寫第一個問題，而是寫下**你想拿到的結果**。[^academy-desktop] 一個一個地提問，步驟就得由你自己接起來。說出結果，這些步驟就由 Claude 來走。

- 不夠好的例子："告訴我上個季度的銷售額數字。"接著你還得再問比較、再問摘要、再問格式。
- 更好的例子："把「第3季度銷售額」資料夾裡的表格做個比較，寫成一頁的摘要文件，儲存到同一個資料夾裡。"

區別只有一個。更好的例子，在最後說明了要拿到什麼。

新畫面裡沒有「Chat」「Cowork」的選擇（見下面的「開始使用 Cowork」）。所以請把"交給它"理解成**一種拜託的方式**，而不是一個按鈕。開發者寫程式碼的事是第三種方式。它用叫 Claude Code 的工具來做，在本指南的第3階段講。[^academy-shapes]

<Quiz id="ch209-what" />

## 開始使用 Cowork

1. 開啟網頁（claude.ai）、桌面應用程式或手機應用程式中的任意一個。
2. 新畫面裡沒有需要另外選的東西。所有對話都可以承擔 Cowork 的工作。[^cowork] 如果輸入框裡能看到「Chat」「Cowork」的選擇，說明還是沒換過來的舊畫面。這時請選「Cowork」。想回到普通對話，就選「Chat」。[^cowork]
3. 說明要做的事。
4. 看 Claude 給出的計劃，沒問題就讓它繼續。[^cowork]

本指南確認過的畫面（免費方案）裡，也沒有「Chat」「Cowork」的選擇。[^screen]

::: details 如果你用的是舊畫面（點選展開）
新畫面一旦來了，就不能再換回舊畫面。[^one]
:::

### 交代任務的要領

就像把工作交給同事一樣來說明。把想要的結果、格式、需要的資料（檔案、連結、應用程式）一起說出來就行。[^one] 直接用[第1階段第4章](../00-common/04-prompt-basics.md#好提示詞的5個要素)的5個要素就可以。

比較一下不夠好的例子和更好的例子。

```
整理一下收據。
```

```
用「10月收據」資料夾裡的收據做一份報銷報告。
做成日期、商家、金額、用途四列的 Excel 表格，最下面加上合計。
金額模糊、不好讀的收據，另外列一份清單告訴我。
```

::: details 拿到的回答大致是這樣（示例——點選展開）（點選展開）
這是本指南做的示例。實際的回答會因服務和每次的情況而不同。

> 我用「10月收據」資料夾裡的 ○ 張收據做了報銷報告。
>
> | 日期 | 商家 | 金額 | 用途 |
> |---|---|---|---|
> | 10月 ○ 日 | (收據上的商家名稱) | ○○韓元 | 餐費 |
> | 10月 ○ 日 | (收據上的商家名稱) | ○○韓元 | 交通費 |
> | 合計 | | ○○韓元 | |
>
> **難以辨認的收據**
> - (檔名)：金額模糊，沒有放進表格。

**請確認有沒有拿對**：是日期、商家、金額、用途四列的表格嗎？最下面有合計嗎？模糊的收據另外列出來了嗎？表格裡的收據行數（不含合計行）加上另外挑出來的收據數，和資料夾裡的收據數相等嗎？

:::

第二個例子裡，資料、樣子、要檢查的東西都寫全了，所以做完之後不用再問一遍。

交代任務時，請說這三樣。[^academy-loop]

1. **要拿到的成果**——像"一頁的摘要""四列的 Excel 表格"這樣，連樣子和長度都說清楚。
2. **要用的資料**——哪個資料夾、哪個應用程式、哪段時間。
3. **只有我知道的情況**——光看資料，Claude 不會知道的內容。

第三樣就是這樣的一行："去年第3季度新開的三家門店，也請單獨計算。"有了這一行，全做完以後就不用再說"啊，那個也加進去"了。

一開始，你可能覺得比對話還費事。確實是這樣。不過換個角度看，等於把要來回交流的事，放到了最前面一次做完。[^academy-loop]

Claude 在開始之前，可能會反過來問幾個問題。大部分只要在兩三個選項裡選一個就行。沒有合適的選項，就用自己的話回答。[^academy-loop] 它問的這些問題不是打擾。這是在開始做事之前把空缺補上的過程。

### 需要知道的事

- **進行中你也可以插話。** 方向不對的話，請中途糾正。[^cowork]
- **永久刪除檔案之前，一定會問你。** 要按「允許」，它才會刪。[^cowork]
- **用量消耗大。** 執行程式碼、生成檔案、使用應用程式的多步驟任務，比簡短的提問更耗額度。相關的事請合併成一個任務。剩餘額度在設定 →「用量（사용량）」裡看。[^cowork]
- **記憶**：在**雲端**（不是你的電腦，而是 Anthropic 的伺服器）執行的 Cowork 任務，和聊天共用記憶。在你自己電腦上執行的任務不使用記憶。[^memory] 你的任務在哪裡執行，請看下面的「在哪裡執行，各裝置有什麼不同」。想讓這次任務不帶記憶，請在傳送第一條訊息**之前**，在「+」裡把「Memory」（記憶）關掉。開始之後就不能再改了。[^cowork]
- **長期遵守的指示**寫在[第5章](05-memory.md)的指示裡。新畫面裡，這份指示也會用在 Cowork 上。[^cowork][^cowork-instr-old]
- **刪除任務**：點任務旁邊的「⋮」→「Delete」，它會立刻從列表裡消失，並在30天內也從伺服器上刪除。[^cowork]

### 檢查拿到的結果

做完之後，請開啟結果讀一讀。把它當成一個你信任、但還不太瞭解的人交上來的初稿。最開始的幾次，要特別仔細地看。[^academy-loop]

問問自己。[^academy-loop]

- 這是我想要的那個結果嗎？有沒有做出一個相似但有點不同的東西？
- 數字和事實對嗎？
- 有沒有像是編出來的地方？有沒有在我給的資料裡哪兒都找不到的日期、名字、引文？

核對數字時，請先這樣問。

```
告訴我做這份報告時參考了哪些檔案，列成清單。每個數字也註明是從哪個檔案裡取來的。
```

然後親自開啟那些檔案對一對。

修改時，分兩種情況。[^academy-loop]

- **大體是對的**，就只說要改的地方。Claude 記得前面的對話，所以改比從頭重做更快。
- **骨架就錯了**，說明最初的請求裡漏了重要的資料或情況。把漏掉的告訴它，請它改。

<Quiz id="ch209-start" />

## 選擇確認方式——許可權模式

決定 Claude 什麼時候徵求你同意的設定，叫**許可權模式**。點輸入框下方右邊的按鈕（一開始是「手動（수동）」），就能選擇。隨時都可以更改。[^screen][^cowork]

![點輸入框下方的「手動（수동）」按鈕後開啟的「許可權模式（권한 모드）」選單。①「手動（수동）」（有勾選標記），②「自動（자동）」上標有紅色編號](../../../guide/10-claude/assets/shot-04-permission-marked.png)

這是免費方案的畫面。**紅色編號和下面列表的編號指的是同一個地方。**

- ① **「手動」**：在使用新工具或開啟新網站之前，先問你。[^screen]
- ② **「自動」**：自己往下做，遇到看起來不安全的東西，就停下來問你。[^screen]

這個畫面（免費方案）裡，「手動」是初始值。[^screen] 幫助文件說，Pro、Max、Team 的初始值是「自動」，Enterprise 的初始值是「手動」。[^cowork] 如果你的畫面不一樣，以你自己的畫面為準。

- **「自動」**會對每個動作檢查，是不是想把資料偷偷傳出去，是不是被隱藏的指示騙了。判斷為危險的，就會攔下。[^cowork]
- 依方案和畫面不同，可能還有更多選項。比如據說還有一個既不詢問也不檢查的「跳過所有批准」。只有在你完全信任任務用到的所有動作、聯結器、檔案、應用程式時，才能用它。[^cowork]
- 不管哪種模式，**永久刪除檔案之前一定會問。**[^safe]

**什麼時候改成「手動」？** 問問自己。[^safe][^cowork]
- 是第一次用的工具、外掛、網站嗎？
- 是涉及錢的往來、以我的名義發出訊息、或關係到重要檔案的事嗎？
- 是難以挽回的事嗎？

只要有一個是"是"，就設成「手動」，在旁邊盯著它。沒有哪種模式能替代你自己的判斷。

<Quiz id="ch209-modes" />

## 在哪裡執行，各裝置有什麼不同

### 從2026年10月6日起——在雲端

Pro、Max 的**新** Cowork 任務全部在雲端（不是你的電腦，而是 Anthropic 的伺服器）執行。[^devices]

不過，你的資料夾還是在你的電腦上。Claude 只能接觸到你**連線的資料夾**（你允許 Claude 開啟檢視的資料夾）。而且只在桌面應用程式開著的時候才行。[^devices]
- 它只會複製任務需要的檔案。[^devices]
- 刪除任務時，這些副本也會一起刪除。[^devices]

連線資料夾的按鈕在哪裡，本指南沒能在畫面上確認。如果在桌面應用程式裡不好找，可以問問 Claude："這個任務要用我的資料夾，該怎麼連線？"

::: details 詳細說明（點選展開）
- 這個變化從2026年10月6日開始。設定裡原有的"只在我的電腦上"選項沒有了，也不能再改回去。[^devices]
- 在那之前，在你電腦上開始的任務會保留下來，可以做完。[^devices]
- 如果某件事必須只在你的電腦裡執行，請使用桌面應用程式裡的 Claude Code（開發者用的工具，第3階段會講）。[^devices]
:::

### 各裝置的差別

| 能做的事 | 網頁、手機 | 桌面應用程式 |
|---|---|---|
| 開始任務、聯結器、技能 | 可以 | 可以 |
| 預約任務、專案 | 可以 | 可以 |
| 我電腦上的檔案、瀏覽器、使用電腦 | 經由桌面應用程式 | 可以 |

我電腦上的檔案，只有在那臺電腦的桌面應用程式開著時才能接觸到。而且那個任務必須是在桌面上開始的，或者是預約任務。應用程式關著時，任務會繼續執行，但接觸不到我的檔案。[^devices]
任務結束或需要我回答時，手機會收到通知。[^devices]

- 桌面應用程式（Mac、Windows、Linux 測試版）在所有付費方案裡都能用。網頁、手機在 Pro、Max、Team（Team 為測試版）裡可用，Enterprise 要由管理員開啟才能用。[^cowork]
- 在網頁上，到 claude.ai 的「Home」標籤頁裡找。手機、桌面應用程式要更新到最新版才看得到。[^devices]
- 如果想把公司和家裡分開用，請分別建帳號。不支援共用一個帳號登入。[^devices]

<Quiz id="ch209-devices" />

## 到固定時間自動做——預約任務

**預約任務**（scheduled task）是這樣的任務：你說明一次，它就會按設定的週期自動執行。所有付費方案都能用。[^scheduled]
比如用在總結過去24小時的郵件、每週報告、調查關注領域的新聞這類事上。[^scheduled]
預約任務是遠端執行的，所以即使電腦在睡眠，或者桌面應用程式關著，也會按週期執行。[^scheduled] 不過，10月6日之前在你電腦上執行的預約任務，以及需要我的檔案、應用程式的預約任務，可能是例外（見下面）。[^scheduled]

### 建立方法

不必一開始就做成預約。先交給它做一次，看看結果合不合心意。合心意，再把同一件事做成預約任務。[^academy-schedule] 這樣它重複的，就是你確認過的那個方式。

在**新畫面**裡，直接在對話裡拜託它就行。[^scheduled]
1. 說出要做什麼、多久做一次。
2. Claude 問日程或內容時，回答它。
3. 看 Claude 提議的名稱、日程、指示，然後點「Schedule」。

```
每週一早上9點，總結上週我們團隊 Slack 頻道裡的訊息。
```

::: details 如果你用的是舊畫面的 Cowork（點選展開）
在舊畫面的 Cowork 裡，點側邊選單「Scheduled」→右上角的「New task」。選「Create with Claude」，就透過對話來建立；選「Set up manually」，就自己填寫。[^scheduled] 自己填寫時，週期可以在每小時、每天、每週、工作日、手動中選擇。[^scheduled]
:::

建立好的預約任務，在「Scheduled」（預約任務）畫面裡管理。舊畫面裡它在側邊選單的「Scheduled」裡，新畫面裡在側邊選單的「已預約（예약됨）」裡。[^screen-ultra]在這個畫面裡，可以暫停任務、重新開啟、刪除，也可以立刻手動執行一次。[^scheduled]

![點側邊選單「已預約（예약됨）」後開啟的「已預約的任務（예약된 작업）」畫面。① 側邊選單的「已預約（예약됨）」，② 任務卡片上的「⋯」選單（立即執行（지금 실행）、暫停（일시중지）、編輯（편집）、在新分頁中開啟（새 탭에서 열기）、複製連結（링크 복사）、刪除（삭제）），③ 右上角的「新任務（새 작업）」按鈕上標有紅色編號](../../../guide/10-claude/assets/shot-18-scheduled-marked.png)

這是新畫面（Ultra 方案）。任務名稱和內容都換成了範例。**紅色編號和下面列表的編號指的是同一個地方。**

- ① **「已預約」**：開啟預約任務畫面的地方。[^screen-ultra]
- ② **任務卡片上的「⋯」**：「立即執行」「暫停」「刪除」都在這裡。[^screen-ultra]
- ③ **「新任務」**：新建一個預約任務。[^screen-ultra]

> 如果你建立了需要我的檔案的預約任務，請一定要確認第一次執行的結果是否正常送到了。[^scheduled-where]

### 預約什麼好

預約任務執行時，你沒法盯著。所以請**從摘要這類風險低的事開始**。[^safe]
會接觸敏感檔案的事、替你發訊息的事、買東西的事、難以挽回的事，不要預約。[^safe]

```
每週五下午5點，把我們區政府網站公告欄裡本週新發布的活動和報名日程整理成表格。
日期不明確的不要編造，寫"需確認"，並附上出處連結。不要報名，也不要發帖。
```

::: details 現在還不能新開始用的功能（點選展開）
也有 **Dispatch**（用手機交代任務，就會在我的桌面上工作的功能），但它只對部分 Pro、Max 開放，是限定測試版，新使用者不能使用。[^dispatch]
:::

<Quiz id="ch209-scheduled" />

## 透過影片瞭解更多

這是公司自己製作的介紹影片。畫面和功能名稱，可能和這一章的說明不同。

> 下面的影片全部是**英文**。在 YouTube 影片的設定（齒輪）→字幕→**自動翻譯→中文（繁體）**，就能看到中文字幕。影片會直接在這個頁面裡播放。

**[Getting started with Claude Cowork](https://www.youtube.com/watch?v=l9sZFo3TfRo)** · Claude · 適合想看看用 Cowork 處理自己檔案的第一步的人（2026年5月，4分鐘）

<YouTube id="l9sZFo3TfRo" title="Getting started with Claude Cowork" />

**[Scheduled Tasks in Cowork: Set it once, Claude handles the rest](https://www.youtube.com/watch?v=b-ntWZqHF78)** · Claude · 適合想簡單看看預約任務是怎麼執行的人（2026年3月，30秒）

<YouTube id="b-ntWZqHF78" title="Scheduled Tasks in Cowork: Set it once, Claude handles the rest" />

## 動手試試

如果是付費套餐，請試一試。如果是免費套餐，讀一讀就好，直接進入[第10章](10-cowork-browser-safety.md)也可以。

1. 建一個 Claude 專用的練習資料夾，隨便放十個左右的檔案。不要放重要檔案，也不要放含有敏感資訊的檔案。
2. 在讓它整理之前，先讓它讀一遍資料夾。像下面這樣交代，把拿到的報告和我放進去的檔案對一對。Claude 找到我漏掉的東西了嗎？Claude 漏掉或弄錯了什麼？[^academy-setup]

   ```
   把這個資料夾裡的東西都看一遍，簡短地彙報。告訴我有哪些檔案，檔案之間有什麼聯絡，有沒有值得注意的地方。
   ```
3. 把許可權模式設為「手動」，交代"把這個資料夾裡的檔案按型別分到子資料夾裡"。
4. 每次徵求同意時，讀一讀它想做什麼再點。看看有沒有想刪除的檔案。
5. 做完後確認結果。然後像上面的"區政府公告欄"示例那樣，把"去網上查詢、只做摘要"的事做成預約任務試試。
6. 在「Scheduled」畫面裡，把剛才建的任務暫停一下試試。

**連續任務**（[準備讀書會](../00-common/practice-kit.md)）：如果是付費方案，在桌面應用程式裡，往和第1步一樣的練習資料夾裡放六個示例檔案，像第2步那樣先讓它讀資料夾。然後交代"幫我把11月通知、會費彙總表、待辦清單做成檔案。不要傳送，也不要刪除"。用[接續的課題](../00-common/practice-kit.md#最後留下的東西)的檢查清單確認拿到的檔案。

## 總結

- Cowork 是這樣一個功能：你說出結果，它自己走完好幾個步驟，把成品交回來。只限付費方案使用。
- 在新畫面裡，所有對話都能承擔 Cowork 的工作。如果是舊畫面，就在輸入框裡選「Cowork」。
- 許可權模式在畫面上有「手動」「自動」（依方案和畫面，可能還有更多）。第一次用的工具、涉及錢、訊息、重要檔案的事、難以挽回的事，都設為「手動」。
- 從2026年10月6日起，Pro、Max 的新 Cowork 任務在雲端執行。我的檔案、瀏覽器、使用電腦，需要桌面應用程式開著。
- 新的預約任務大多在電腦睡眠時也會執行（需要我的檔案的任務可能是例外）。從摘要這類風險低的事開始交給它，傳送、購買不要預約。

## 術語整理

| 術語 | 中文名稱 | 一句話解釋 |
|---|---|---|
| Cowork | Cowork（協作模式） | 接手多步驟的工作並交回成品的功能 |
| Permission mode | 許可權模式 | 決定 Claude 何時徵求你同意的設定 |
| Scheduled task | 預約任務 | 按設定的週期自動執行的任務 |
| Cloud | 雲端 | 不在我的電腦上，而在公司伺服器上執行 |

<ChapterDone :chapter="209" />

下一章：[第10章 把瀏覽器和電腦交給它，以及安全守則](10-cowork-browser-safety.md)

[^cowork]: Anthropic 幫助文件，「Get started with Claude Cowork」。 "Paid Claude subscription: Cowork is available to paid Claude plans (Pro, Max, Team, Enterprise) only." / "Web and Claude Mobile: Pro, Max, and Team plans (in beta on Team), and Enterprise plans when an owner enables it." / "Claude Cowork uses the same agentic architecture that powers Claude Code, with no terminal required." / "With Cowork, you can describe an outcome, step away, and come back to finished work" / "Work continues if you close your laptop, and you can open the same session from any surface." / "No session sharing: Sessions can't be shared with others, but you can share individual artifacts you create during a session." / "In the message box, select "Cowork."" / "If your message box no longer shows "Chat" and "Cowork" options, you have the new experience, and some steps in this article may look different." / "When using Cowork, Claude requires your explicit permission before permanently deleting any files." / "Multi-step tasks, like ones that run code, create files, or use your connected apps and browser, use more of your usage than a quick question." / "This is set when the task starts and can't be changed later." / "You can give Claude standing instructions that apply to every Cowork session." / "Note: In the new Claude experience, Global instructions are part of Instructions for Claude in Settings > Your Claude (or Settings > Account in the older Settings layout), and they apply to every conversation." / "Your Cowork task will be removed from your task history immediately, and deleted from our backend storage systems within 30 days, in accordance with our data retention periods." / "Cowork has three modes that control when Claude asks your permission before taking an action, like using your connectors." / "Instead, Claude reviews each action for safety (such as checking for data exfiltration or prompt injection) and automatically blocks anything it determines to be unsafe." / "Only use this when you completely trust every action, connector, file, app, etc. involved in the task." / "Note: If you have the new Claude experience, the permission setting in the message box offers Auto (default on Pro, Max, and Team plans) and Manual (default on Enterprise plans)." / "For work with real consequences—money, messages sent as you, important files—stay close and review what Claude does or consider switching back to "Manually approve."" https://support.claude.com/en/articles/13345190 （確認日期 2026-10-26）
[^one]: Anthropic 幫助文件，「Claude Cowork and chat are one Claude」。 "If you're on a Pro or Max plan and your message box still shows "Chat" and "Cowork" options, you don't have it yet." / "Open Claude and describe what you need, the way you'd brief a colleague." / "Once your account has the new experience, you can't switch back to separate "Chat" and "Cowork" options." https://support.claude.com/en/articles/16761823 （確認日期 2026-10-26）
[^safe]: Anthropic 幫助文件，「Use Claude Cowork safely」。 "When something goes wrong, the impact depends almost entirely on two things: what Claude can read and see, and what Claude is allowed to do." / "Write tools inherently carry more risk as they can result in undesired actions." / "A prompt injection attack occurs when malicious instructions are embedded in external content that Claude reads as part of a legitimate task." / "Consider creating a dedicated working folder for Claude rather than granting broad access, and keep backups of important files." / "If something feels off, stop the task immediately." / "Don't schedule tasks that access sensitive files, send messages on your behalf, make purchases, or take other actions that are difficult to undo." / "You're working with a new tool, plugin, or site for the first time." / "Claude always asks before permanently deleting files, in any mode." / "While we've enacted these safety measures to reduce risks, the chances of an attack are still non-zero." / "Block sensitive apps (healthcare portals, banking, dating apps) so Claude doesn't encounter information you'd rather keep private." / "we strongly advise against using either to manage or take actions involving sensitive information." / "You remain responsible for all actions taken by Claude performed on your behalf." / "If Claude suddenly starts discussing unrelated topics, attempts to access unexpected resources, or requests sensitive information unprompted, stop the task and report it" https://support.claude.com/en/articles/13364135 （確認日期 2026-10-26）
[^devices]: Anthropic 幫助文件，「Use Claude Cowork on web, desktop, and mobile」。 "On October 6, 2026, new Cowork tasks on Pro and Max plans run in the cloud." / "For new tasks that run only on your computer, use Claude Code in the desktop app." / "When you delete a session, the copies Claude fetched are deleted too, per our data retention practices." / "Your sessions and files live with your Claude account and go where you go, on any device." / "Web: Go to claude.ai and find the “Home” tab." / "*Local file access, local connectors, browser use, and computer use from web and mobile work through the Claude Desktop app." / "A cloud session can read and write files in folders you've connected on your computer only while the desktop app is open on that computer and the session was started on desktop or is a scheduled task." / "If the app is closed, the session keeps running but can't reach your local files." / "When Claude finishes a task or needs your input, you'll get a notification on your phone." / "If you use Claude at work and at home and want them separate, use a separate account for each. Shared logins aren't supported." https://support.claude.com/en/articles/15520349 （確認日期 2026-10-26）
[^scheduled]: Anthropic 幫助文件，「Schedule recurring tasks in Claude Cowork」。 "Scheduled tasks are available on all paid plans (Pro, Max, Team, and Enterprise), in Claude Cowork and in the new Claude experience." / "Daily briefings: Summarize Slack messages, emails, or calendar events from the past 24 hours." / "Scheduled tasks run remotely, so they run on their cadence even when your computer is asleep or the Claude Desktop app is closed." / "On Pro and Max plans, scheduled tasks you created before October 6 that run on your computer keep running there." / "Note: If a scheduled task requires local files or apps, it will only run locally." / "Describe the task and how often it should run, for example, "Every Monday at 9 AM, summarize last week's messages in my team's Slack channels."" / "Click “New task” in the upper right, then choose "Create with Claude."" / "How frequently the task will run (hourly, daily, weekly, on weekdays, or manually)" / "Run a task on demand" https://support.claude.com/en/articles/13854387 （確認日期 2026-10-26）
[^dispatch]: Anthropic 幫助文件，「Assign tasks from anywhere in Claude Cowork」。 "Dispatch is in limited beta on some Pro and Max plans, and it isn't available to new users." https://support.claude.com/en/articles/13947068 （確認日期 2026-10-26）
[^chrome]: Anthropic 幫助文件，「Get started with Claude in Chrome」。 "Claude in Chrome is a browser extension that allows Claude to read, click, and navigate websites alongside you." / "Claude in Chrome is available on paid plans (Pro, Max, Team, and Enterprise), in the Chrome side panel, Claude Cowork, and Claude Code." / "Note: Claude in Chrome is not supported on other Chromium-based web browsers or mobile devices." / "Click "Add to Chrome" to install the extension." / "Summarize or compare what's open across your tabs." / "The side panel starts in "Automatically approve" mode" https://support.claude.com/en/articles/12012173 （確認日期 2026-10-26）
[^screen]: 在 Claude 網頁畫面（免費方案，韓文介面）上親自確認。 "수동: Claude는 새 도구를 사용하거나 새 사이트를 열기 전에 확인을 요청합니다." / "자동: Claude가 자체적으로 실행되며 안전하지 않아 보이는 것이 있으면 일시 중지하고 확인합니다." （確認日期 2026-10-26）
[^screen-ultra]: 在 Claude 網頁畫面（Ultra 方案，韓文介面，新畫面）上親自確認。側邊選單「예약됨」→「예약된 작업」畫面，任務卡片上的「⋯」選單："지금 실행" / "일시중지" / "편집" / "새 탭에서 열기" / "링크 복사" / "삭제"，右上角的「새 작업」。（確認日期 2026-12-07）
[^memory]: Anthropic 幫助文件，「Use Claude’s chat search and memory to build on previous context」。 "Memory is shared between Chat and Claude Cowork when Cowork runs in the cloud; Cowork sessions that run locally on your computer don't use memory." https://support.claude.com/en/articles/11817273 （確認日期 2026-10-26）
[^academy-shapes]: Claude Academy 「Introduction to Claude Cowork」 課程 「What is Claude Cowork」。 "Chat is for thinking with Claude. Cowork is for delegating to Claude. Code is for building software with Claude." https://academy.claude.com/courses/introduction-to-claude-cowork/what-is-cowork （確認日期 2026-10-26）
[^academy-desktop]: Claude Academy 「Claude 101」 課程 「How you'll work with Claude on your desktop」。 "You describe an outcome — a finished brief, a formatted deliverable, a task that runs every Monday — and Claude plans it, does it, and comes back with the result." / "The task has several steps you'd normally do in sequence." / "The output is finished files, where you need them." / "The work spans your tools." / "It should happen on a schedule, or while you're doing something else." / "If yes to any, it's a hand-off — write down the outcome you'd describe to Claude, not the first question you'd ask." https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code （確認日期 2026-10-26）
[^academy-loop]: Claude Academy 「Introduction to Claude Cowork」 課程 「Hand Claude Cowork your first task」。 "That sentence directs Claude on the type of output you're looking for, and provides key insights from your expertise that Claude might not see." / "If you're used to prompting a chatbot, this will feel like more upfront work — it is." / "Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words." / "Review it the way you'd read a draft from someone you trust but don't yet fully know" / "Start by asking Claude to identify the docs it pulled from, then check them yourself." / "A specific date, name, or quote that you can't trace to an input is a flag, not a feature." / "If the draft is mostly right, tell Claude what to change rather than starting over. Claude remembers the conversation and edits faster than it regenerates." https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop （確認日期 2026-10-26）
[^academy-schedule]: Claude Academy 「Introduction to Claude Cowork」 課程 「What Claude Cowork can do for you」。 "do the task once in Cowork, confirm the output looks right" https://academy.claude.com/courses/introduction-to-claude-cowork/scheduled-tasks （確認日期 2026-10-26）
[^academy-setup]: Claude Academy 「Introduction to Claude Cowork」 課程 「Setting up Claude Cowork」。 "Read the brief and check it against your own knowledge." / "What did Claude catch that you might have missed? What did it miss or get wrong?" https://academy.claude.com/courses/introduction-to-claude-cowork/getting-set-up （確認日期 2026-10-26）
[^cowork-code]: Cowork 把開發者用的工具 Claude Code（本指南第3階段會講）的方式，搬到了程式設計以外的日常工作上。依據是「Get started with Claude Cowork」幫助文件中的 "Claude Cowork uses the same agentic architecture that powers Claude Code"。
[^cowork-instr-old]: 舊畫面裡，寫在設定 →「Cowork」→ 全域性指示的「編輯（편집）」裡。
[^scheduled-where]: 需要我電腦上的檔案或應用程式的預約任務究竟在哪裡執行，不同文件的寫法並不一致。
