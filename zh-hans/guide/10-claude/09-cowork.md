# 第9章 Cowork——把整件事交给它

<Badge type="info" text="选读" /> 需要的时候再读。跳过也能跟上后面的章节。

> **一句话总结**：**Cowork** 是这样一个功能：你只要说出想要的结果，Claude 就会自己走完好几个步骤，把成品交还给你。
> 你可以选择它询问你的方式（权限模式），也可以**预约**它在固定时间自动运行。把文件交给它之前，也请读一读[第10章](10-cowork-browser-safety.md)的**安全守则**。

画面以 2026年10月的网页版为准。把聊天和 Cowork 合在一起的新画面正在陆续推送，所以菜单的位置和名称可能因画面而异。

## 什么是 Cowork——交给它的是事，不是对话

平时的对话是问一次、答一次。**Cowork** 不一样。你说出想要的结果，然后走开，回来时就能拿到整理好的文档或文件。[^cowork]
Claude 会制订计划，把事情拆成小步骤，需要的话还会同时推进好几条线。[^cowork]

比如这样的事。

```
把下载文件夹按类型和日期整理一下。
```

不需要输入命令的黑色窗口（终端）。用文字拜托它就行。[^cowork][^cowork-code]

- **只有付费套餐（Pro、Max、Team、Enterprise）**能用。[^cowork] 这一章的其他功能也大多是付费专用。各套餐的差别，在每一节里都有写明。[^scheduled][^chrome]
- 任务在 Anthropic 服务器上一个独立的空间里运行。所以**合上笔记本电脑，它也会继续做。**[^cowork]
- 任务和文件保存在你的账号里。在别的设备上，也可以打开同一个任务接着看。[^devices]
- 任务本身不能分享给别人。任务过程中做出的工件（artifact）可以分享（[第4章](04-files-artifacts.md)）。[^cowork]

### 适合对话的事，和适合交给它的事

和 Claude 一起工作的方式有三种。这一章看其中两种。[^academy-desktop]
一种是**边来回交流边思考的事**。看了回答又冒出下一个问题，或者一起打磨句子，都属于这一类。
另一种是**整件事交出去**。你说出结果，Claude 制订计划、完成，然后带着结果回来。

不确定该不该交给它时，问问自己。[^academy-desktop]

- 平时是要依次走好几个步骤的事吗？
- 结果必须是保存在我文件夹里的文件吗？
- 需要汇总好几个应用里的资料吗？
- 是固定时间就要重复一次的事吗？

只要有一个回答是"是"，就适合交给它。这时，请不要写第一个问题，而是写下**你想拿到的结果**。[^academy-desktop] 一个一个地提问，步骤就得由你自己接起来。说出结果，这些步骤就由 Claude 来走。

- 不够好的例子："告诉我上个季度的销售额数字。"接着你还得再问比较、再问摘要、再问格式。
- 更好的例子："把「第3季度销售额」文件夹里的表格做个比较，写成一页的摘要文档，保存到同一个文件夹里。"

区别只有一个。更好的例子，在最后说明了要拿到什么。

新画面里没有「Chat」「Cowork」的选择（见下面的「开始使用 Cowork」）。所以请把"交给它"理解成**一种拜托的方式**，而不是一个按钮。开发者写代码的事是第三种方式。它用叫 Claude Code 的工具来做，在本指南的第3阶段讲。[^academy-shapes]

<Quiz id="ch209-what" />

## 开始使用 Cowork

1. 打开网页（claude.ai）、桌面应用或手机应用中的任意一个。
2. 新画面里没有需要另外选的东西。所有对话都可以承担 Cowork 的工作。[^cowork] 如果输入框里能看到「Chat」「Cowork」的选择，说明还是没换过来的旧画面。这时请选「Cowork」。想回到普通对话，就选「Chat」。[^cowork]
3. 说明要做的事。
4. 看 Claude 给出的计划，没问题就让它继续。[^cowork]

本指南确认过的画面（免费套餐）里，也没有「Chat」「Cowork」的选择。[^screen]

::: details 如果你用的是旧画面（点击展开）
新画面一旦来了，就不能再换回旧画面。[^one]
:::

### 交代任务的要领

就像把工作交给同事一样来说明。把想要的结果、格式、需要的资料（文件、链接、应用）一起说出来就行。[^one] 直接用[第1阶段第4章](../00-common/04-prompt-basics.md#好提示词的5个要素)的5个要素就可以。

比较一下不够好的例子和更好的例子。

```
整理一下收据。
```

```
用「10月收据」文件夹里的收据做一份报销报告。
做成日期、商家、金额、用途四列的 Excel 表格，最下面加上合计。
金额模糊、不好读的收据，另外列一份清单告诉我。
```

::: details 拿到的回答大致是这样（示例——点击展开）（点击展开）
这是本指南做的示例。实际的回答会因服务和每次的情况而不同。

> 我用「10月收据」文件夹里的 ○ 张收据做了报销报告。
>
> | 日期 | 商家 | 金额 | 用途 |
> |---|---|---|---|
> | 10月 ○ 日 | (收据上的商家名称) | ○○韩元 | 餐费 |
> | 10月 ○ 日 | (收据上的商家名称) | ○○韩元 | 交通费 |
> | 合计 | | ○○韩元 | |
>
> **难以辨认的收据**
> - (文件名)：金额模糊，没有放进表格。

**请确认有没有拿对**：是日期、商家、金额、用途四列的表格吗？最下面有合计吗？模糊的收据另外列出来了吗？表格里的收据行数（不含合计行）加上另外挑出来的收据数，和文件夹里的收据数相等吗？

:::

第二个例子里，资料、样子、要检查的东西都写全了，所以做完之后不用再问一遍。

交代任务时，请说这三样。[^academy-loop]

1. **要拿到的成果**——像"一页的摘要""四列的 Excel 表格"这样，连样子和长度都说清楚。
2. **要用的资料**——哪个文件夹、哪个应用、哪段时间。
3. **只有我知道的情况**——光看资料，Claude 不会知道的内容。

第三样就是这样的一行："去年第3季度新开的三家门店，也请单独计算。"有了这一行，全做完以后就不用再说"啊，那个也加进去"了。

一开始，你可能觉得比对话还费事。确实是这样。不过换个角度看，等于把要来回交流的事，放到了最前面一次做完。[^academy-loop]

Claude 在开始之前，可能会反过来问几个问题。大部分只要在两三个选项里选一个就行。没有合适的选项，就用自己的话回答。[^academy-loop] 它问的这些问题不是打扰。这是在开始做事之前把空缺补上的过程。

### 需要知道的事

- **进行中你也可以插话。** 方向不对的话，请中途纠正。[^cowork]
- **永久删除文件之前，一定会问你。** 要按「允许」，它才会删。[^cowork]
- **用量消耗大。** 运行代码、生成文件、使用应用的多步骤任务，比简短的提问更耗额度。相关的事请合并成一个任务。剩余额度在设置 →「用量（사용량）」里看。[^cowork]
- **记忆**：在**云端**（不是你的电脑，而是 Anthropic 的服务器）运行的 Cowork 任务，和聊天共用记忆。在你自己电脑上运行的任务不使用记忆。[^memory] 你的任务在哪里运行，请看下面的「在哪里运行，各设备有什么不同」。想让这次任务不带记忆，请在发送第一条消息**之前**，在「+」里把「Memory」（记忆）关掉。开始之后就不能再改了。[^cowork]
- **长期遵守的指示**写在[第5章](05-memory.md)的指示里。新画面里，这份指示也会用在 Cowork 上。[^cowork][^cowork-instr-old]
- **删除任务**：点任务旁边的「⋮」→「Delete」，它会立刻从列表里消失，并在30天内也从服务器上删除。[^cowork]

### 检查拿到的结果

做完之后，请打开结果读一读。把它当成一个你信任、但还不太了解的人交上来的初稿。最开始的几次，要特别仔细地看。[^academy-loop]

问问自己。[^academy-loop]

- 这是我想要的那个结果吗？有没有做出一个相似但有点不同的东西？
- 数字和事实对吗？
- 有没有像是编出来的地方？有没有在我给的资料里哪儿都找不到的日期、名字、引文？

核对数字时，请先这样问。

```
告诉我做这份报告时参考了哪些文件，列成清单。每个数字也注明是从哪个文件里取来的。
```

然后亲自打开那些文件对一对。

修改时，分两种情况。[^academy-loop]

- **大体是对的**，就只说要改的地方。Claude 记得前面的对话，所以改比从头重做更快。
- **骨架就错了**，说明最初的请求里漏了重要的资料或情况。把漏掉的告诉它，请它改。

<Quiz id="ch209-start" />

## 选择确认方式——权限模式

决定 Claude 什么时候征求你同意的设置，叫**权限模式**。点输入框下方右边的按钮（一开始是「手动（수동）」），就能选择。随时都可以更改。[^screen][^cowork]

![点输入框下方的「手动（수동）」按钮后打开的「权限模式（권한 모드）」菜单。①「手动（수동）」（有勾选标记），②「自动（자동）」上标有红色编号](../../../guide/10-claude/assets/shot-04-permission-marked.png)

这是免费套餐的画面。**红色编号和下面列表的编号指的是同一个地方。**

- ① **「手动」**：在使用新工具或打开新网站之前，先问你。[^screen]
- ② **「自动」**：自己往下做，遇到看起来不安全的东西，就停下来问你。[^screen]

这个画面（免费套餐）里，「手动」是初始值。[^screen] 帮助文档说，Pro、Max、Team 的初始值是「自动」，Enterprise 的初始值是「手动」。[^cowork] 如果你的画面不一样，以你自己的画面为准。

- **「自动」**会对每个动作检查，是不是想把资料偷偷传出去，是不是被隐藏的指示骗了。判断为危险的，就会拦下。[^cowork]
- 依套餐和画面不同，可能还有更多选项。比如据说还有一个既不询问也不检查的「跳过所有批准」。只有在你完全信任任务用到的所有动作、连接器、文件、应用时，才能用它。[^cowork]
- 不管哪种模式，**永久删除文件之前一定会问。**[^safe]

**什么时候改成「手动」？** 问问自己。[^safe][^cowork]
- 是第一次用的工具、插件、网站吗？
- 是涉及钱的往来、以我的名义发出消息、或关系到重要文件的事吗？
- 是难以挽回的事吗？

只要有一个是"是"，就设成「手动」，在旁边盯着它。没有哪种模式能替代你自己的判断。

<Quiz id="ch209-modes" />

## 在哪里运行，各设备有什么不同

### 从2026年10月6日起——在云端

Pro、Max 的**新** Cowork 任务全部在云端（不是你的电脑，而是 Anthropic 的服务器）运行。[^devices]

不过，你的文件夹还是在你的电脑上。Claude 只能接触到你**连接的文件夹**（你允许 Claude 打开查看的文件夹）。而且只在桌面应用开着的时候才行。[^devices]
- 它只会复制任务需要的文件。[^devices]
- 删除任务时，这些副本也会一起删除。[^devices]

连接文件夹的按钮在哪里，本指南没能在画面上确认。如果在桌面应用里不好找，可以问问 Claude："这个任务要用我的文件夹，该怎么连接？"

::: details 详细说明（点击展开）
- 这个变化从2026年10月6日开始。设置里原有的"只在我的电脑上"选项没有了，也不能再改回去。[^devices]
- 在那之前，在你电脑上开始的任务会保留下来，可以做完。[^devices]
- 如果某件事必须只在你的电脑里运行，请使用桌面应用里的 Claude Code（开发者用的工具，第3阶段会讲）。[^devices]
:::

### 各设备的差别

| 能做的事 | 网页、手机 | 桌面应用 |
|---|---|---|
| 开始任务、连接器、技能 | 可以 | 可以 |
| 预约任务、项目 | 可以 | 可以 |
| 我电脑上的文件、浏览器、使用电脑 | 经由桌面应用 | 可以 |

我电脑上的文件，只有在那台电脑的桌面应用开着时才能接触到。而且那个任务必须是在桌面上开始的，或者是预约任务。应用关着时，任务会继续运行，但接触不到我的文件。[^devices]
任务结束或需要我回答时，手机会收到通知。[^devices]

- 桌面应用（Mac、Windows、Linux 测试版）在所有付费套餐里都能用。网页、手机在 Pro、Max、Team（Team 为测试版）里可用，Enterprise 要由管理员开启才能用。[^cowork]
- 在网页上，到 claude.ai 的「Home」标签页里找。手机、桌面应用要更新到最新版才看得到。[^devices]
- 如果想把公司和家里分开用，请分别建账号。不支持共用一个账号登录。[^devices]

<Quiz id="ch209-devices" />

## 到固定时间自动做——预约任务

**预约任务**（scheduled task）是这样的任务：你说明一次，它就会按设定的周期自动运行。所有付费套餐都能用。[^scheduled]
比如用在总结过去24小时的邮件、每周报告、调查关注领域的新闻这类事上。[^scheduled]
预约任务是远程运行的，所以即使电脑在睡眠，或者桌面应用关着，也会按周期运行。[^scheduled] 不过，10月6日之前在你电脑上运行的预约任务，以及需要我的文件、应用的预约任务，可能是例外（见下面）。[^scheduled]

### 创建方法

不必一开始就做成预约。先交给它做一次，看看结果合不合心意。合心意，再把同一件事做成预约任务。[^academy-schedule] 这样它重复的，就是你确认过的那个方式。

在**新画面**里，直接在对话里拜托它就行。[^scheduled]
1. 说出要做什么、多久做一次。
2. Claude 问日程或内容时，回答它。
3. 看 Claude 提议的名称、日程、指示，然后点「Schedule」。

```
每周一早上9点，总结上周我们团队 Slack 频道里的消息。
```

::: details 如果你用的是旧画面的 Cowork（点击展开）
在旧画面的 Cowork 里，点侧边菜单「Scheduled」→右上角的「New task」。选「Create with Claude」，就通过对话来创建；选「Set up manually」，就自己填写。[^scheduled] 自己填写时，周期可以在每小时、每天、每周、工作日、手动中选择。[^scheduled]
:::

创建好的预约任务，在「Scheduled」（预约任务）画面里管理。旧画面里它在侧边菜单的「Scheduled」里，新画面里在侧边菜单的「已预约（예약됨）」里。[^screen-ultra]在这个画面里，可以暂停任务、重新开启、删除，也可以立刻手动运行一次。[^scheduled]

![点侧边菜单「已预约（예약됨）」后打开的「已预约的任务（예약된 작업）」画面。① 侧边菜单的「已预约（예약됨）」，② 任务卡片上的「⋯」菜单（立即运行（지금 실행）、暂停（일시중지）、编辑（편집）、在新标签页中打开（새 탭에서 열기）、复制链接（링크 복사）、删除（삭제）），③ 右上角的「新任务（새 작업）」按钮上标有红色编号](../../../guide/10-claude/assets/shot-18-scheduled-marked.png)

这是新画面（Ultra 套餐）。任务名称和内容都换成了示例。**红色编号和下面列表的编号指的是同一个地方。**

- ① **「已预约」**：打开预约任务画面的地方。[^screen-ultra]
- ② **任务卡片上的「⋯」**：「立即运行」「暂停」「删除」都在这里。[^screen-ultra]
- ③ **「新任务」**：新建一个预约任务。[^screen-ultra]

> 如果你创建了需要我的文件的预约任务，请一定要确认第一次运行的结果是否正常送到了。[^scheduled-where]

### 预约什么好

预约任务运行时，你没法盯着。所以请**从摘要这类风险低的事开始**。[^safe]
会接触敏感文件的事、替你发消息的事、买东西的事、难以挽回的事，不要预约。[^safe]

```
每周五下午5点，把我们区政府网站公告栏里本周新发布的活动和报名日程整理成表格。
日期不明确的不要编造，写"需确认"，并附上出处链接。不要报名，也不要发帖。
```

::: details 现在还不能新开始用的功能（点击展开）
也有 **Dispatch**（用手机交代任务，就会在我的桌面上工作的功能），但它只对部分 Pro、Max 开放，是限定测试版，新用户不能使用。[^dispatch]
:::

<Quiz id="ch209-scheduled" />

## 通过视频了解更多

这是公司自己制作的介绍视频。画面和功能名称，可能和这一章的说明不同。

> 下面的视频全部是**英文**。在 YouTube 视频的设置（齿轮）→字幕→**自动翻译→中文（简体）**，就能看到中文字幕。视频会直接在这个页面里播放。

**[Getting started with Claude Cowork](https://www.youtube.com/watch?v=l9sZFo3TfRo)** · Claude · 适合想看看用 Cowork 处理自己文件的第一步的人（2026年5月，4分钟）

<YouTube id="l9sZFo3TfRo" title="Getting started with Claude Cowork" />

**[Scheduled Tasks in Cowork: Set it once, Claude handles the rest](https://www.youtube.com/watch?v=b-ntWZqHF78)** · Claude · 适合想简单看看预约任务是怎么运行的人（2026年3月，30秒）

<YouTube id="b-ntWZqHF78" title="Scheduled Tasks in Cowork: Set it once, Claude handles the rest" />

## 动手试试

如果是付费套餐，请试一试。如果是免费套餐，读一读就好，直接进入[第10章](10-cowork-browser-safety.md)也可以。

1. 建一个 Claude 专用的练习文件夹，随便放十个左右的文件。不要放重要文件，也不要放含有敏感信息的文件。
2. 在让它整理之前，先让它读一遍文件夹。像下面这样交代，把拿到的报告和我放进去的文件对一对。Claude 找到我漏掉的东西了吗？Claude 漏掉或弄错了什么？[^academy-setup]

   ```
   把这个文件夹里的东西都看一遍，简短地汇报。告诉我有哪些文件，文件之间有什么联系，有没有值得注意的地方。
   ```
3. 把权限模式设为「手动」，交代"把这个文件夹里的文件按类型分到子文件夹里"。
4. 每次征求同意时，读一读它想做什么再点。看看有没有想删除的文件。
5. 做完后确认结果。然后像上面的"区政府公告栏"示例那样，把"去网上查找、只做摘要"的事做成预约任务试试。
6. 在「Scheduled」画面里，把刚才建的任务暂停一下试试。

**连续任务**（[准备读书会](../00-common/practice-kit.md)）：如果是付费套餐，在桌面应用里，往和第1步一样的练习文件夹里放六个示例文件，像第2步那样先让它读文件夹。然后交代"帮我把11月通知、会费汇总表、待办清单做成文件。不要发送，也不要删除"。用[接续的课题](../00-common/practice-kit.md#最后留下的东西)的检查清单确认拿到的文件。

## 总结

- Cowork 是这样一个功能：你说出结果，它自己走完好几个步骤，把成品交回来。只限付费套餐使用。
- 在新画面里，所有对话都能承担 Cowork 的工作。如果是旧画面，就在输入框里选「Cowork」。
- 权限模式在画面上有「手动」「自动」（依套餐和画面，可能还有更多）。第一次用的工具、涉及钱、消息、重要文件的事、难以挽回的事，都设为「手动」。
- 从2026年10月6日起，Pro、Max 的新 Cowork 任务在云端运行。我的文件、浏览器、使用电脑，需要桌面应用开着。
- 新的预约任务大多在电脑睡眠时也会运行（需要我的文件的任务可能是例外）。从摘要这类风险低的事开始交给它，发送、购买不要预约。

## 术语整理

| 术语 | 中文名称 | 一句话解释 |
|---|---|---|
| Cowork | Cowork（协作模式） | 接手多步骤的工作并交回成品的功能 |
| Permission mode | 权限模式 | 决定 Claude 何时征求你同意的设置 |
| Scheduled task | 预约任务 | 按设定的周期自动运行的任务 |
| Cloud | 云端 | 不在我的电脑上，而在公司服务器上运行 |

<ChapterDone :chapter="209" />

下一章：[第10章 把浏览器和电脑交给它，以及安全守则](10-cowork-browser-safety.md)

[^cowork]: Anthropic 帮助文档，「Get started with Claude Cowork」。 "Paid Claude subscription: Cowork is available to paid Claude plans (Pro, Max, Team, Enterprise) only." / "Web and Claude Mobile: Pro, Max, and Team plans (in beta on Team), and Enterprise plans when an owner enables it." / "Claude Cowork uses the same agentic architecture that powers Claude Code, with no terminal required." / "With Cowork, you can describe an outcome, step away, and come back to finished work" / "Work continues if you close your laptop, and you can open the same session from any surface." / "No session sharing: Sessions can't be shared with others, but you can share individual artifacts you create during a session." / "In the message box, select "Cowork."" / "If your message box no longer shows "Chat" and "Cowork" options, you have the new experience, and some steps in this article may look different." / "When using Cowork, Claude requires your explicit permission before permanently deleting any files." / "Multi-step tasks, like ones that run code, create files, or use your connected apps and browser, use more of your usage than a quick question." / "This is set when the task starts and can't be changed later." / "You can give Claude standing instructions that apply to every Cowork session." / "Note: In the new Claude experience, Global instructions are part of Instructions for Claude in Settings > Your Claude (or Settings > Account in the older Settings layout), and they apply to every conversation." / "Your Cowork task will be removed from your task history immediately, and deleted from our backend storage systems within 30 days, in accordance with our data retention periods." / "Cowork has three modes that control when Claude asks your permission before taking an action, like using your connectors." / "Instead, Claude reviews each action for safety (such as checking for data exfiltration or prompt injection) and automatically blocks anything it determines to be unsafe." / "Only use this when you completely trust every action, connector, file, app, etc. involved in the task." / "Note: If you have the new Claude experience, the permission setting in the message box offers Auto (default on Pro, Max, and Team plans) and Manual (default on Enterprise plans)." / "For work with real consequences—money, messages sent as you, important files—stay close and review what Claude does or consider switching back to "Manually approve."" https://support.claude.com/en/articles/13345190 （确认日期 2026-10-26）
[^one]: Anthropic 帮助文档，「Claude Cowork and chat are one Claude」。 "If you're on a Pro or Max plan and your message box still shows "Chat" and "Cowork" options, you don't have it yet." / "Open Claude and describe what you need, the way you'd brief a colleague." / "Once your account has the new experience, you can't switch back to separate "Chat" and "Cowork" options." https://support.claude.com/en/articles/16761823 （确认日期 2026-10-26）
[^safe]: Anthropic 帮助文档，「Use Claude Cowork safely」。 "When something goes wrong, the impact depends almost entirely on two things: what Claude can read and see, and what Claude is allowed to do." / "Write tools inherently carry more risk as they can result in undesired actions." / "A prompt injection attack occurs when malicious instructions are embedded in external content that Claude reads as part of a legitimate task." / "Consider creating a dedicated working folder for Claude rather than granting broad access, and keep backups of important files." / "If something feels off, stop the task immediately." / "Don't schedule tasks that access sensitive files, send messages on your behalf, make purchases, or take other actions that are difficult to undo." / "You're working with a new tool, plugin, or site for the first time." / "Claude always asks before permanently deleting files, in any mode." / "While we've enacted these safety measures to reduce risks, the chances of an attack are still non-zero." / "Block sensitive apps (healthcare portals, banking, dating apps) so Claude doesn't encounter information you'd rather keep private." / "we strongly advise against using either to manage or take actions involving sensitive information." / "You remain responsible for all actions taken by Claude performed on your behalf." / "If Claude suddenly starts discussing unrelated topics, attempts to access unexpected resources, or requests sensitive information unprompted, stop the task and report it" https://support.claude.com/en/articles/13364135 （确认日期 2026-10-26）
[^devices]: Anthropic 帮助文档，「Use Claude Cowork on web, desktop, and mobile」。 "On October 6, 2026, new Cowork tasks on Pro and Max plans run in the cloud." / "For new tasks that run only on your computer, use Claude Code in the desktop app." / "When you delete a session, the copies Claude fetched are deleted too, per our data retention practices." / "Your sessions and files live with your Claude account and go where you go, on any device." / "Web: Go to claude.ai and find the “Home” tab." / "*Local file access, local connectors, browser use, and computer use from web and mobile work through the Claude Desktop app." / "A cloud session can read and write files in folders you've connected on your computer only while the desktop app is open on that computer and the session was started on desktop or is a scheduled task." / "If the app is closed, the session keeps running but can't reach your local files." / "When Claude finishes a task or needs your input, you'll get a notification on your phone." / "If you use Claude at work and at home and want them separate, use a separate account for each. Shared logins aren't supported." https://support.claude.com/en/articles/15520349 （确认日期 2026-10-26）
[^scheduled]: Anthropic 帮助文档，「Schedule recurring tasks in Claude Cowork」。 "Scheduled tasks are available on all paid plans (Pro, Max, Team, and Enterprise), in Claude Cowork and in the new Claude experience." / "Daily briefings: Summarize Slack messages, emails, or calendar events from the past 24 hours." / "Scheduled tasks run remotely, so they run on their cadence even when your computer is asleep or the Claude Desktop app is closed." / "On Pro and Max plans, scheduled tasks you created before October 6 that run on your computer keep running there." / "Note: If a scheduled task requires local files or apps, it will only run locally." / "Describe the task and how often it should run, for example, "Every Monday at 9 AM, summarize last week's messages in my team's Slack channels."" / "Click “New task” in the upper right, then choose "Create with Claude."" / "How frequently the task will run (hourly, daily, weekly, on weekdays, or manually)" / "Run a task on demand" https://support.claude.com/en/articles/13854387 （确认日期 2026-10-26）
[^dispatch]: Anthropic 帮助文档，「Assign tasks from anywhere in Claude Cowork」。 "Dispatch is in limited beta on some Pro and Max plans, and it isn't available to new users." https://support.claude.com/en/articles/13947068 （确认日期 2026-10-26）
[^chrome]: Anthropic 帮助文档，「Get started with Claude in Chrome」。 "Claude in Chrome is a browser extension that allows Claude to read, click, and navigate websites alongside you." / "Claude in Chrome is available on paid plans (Pro, Max, Team, and Enterprise), in the Chrome side panel, Claude Cowork, and Claude Code." / "Note: Claude in Chrome is not supported on other Chromium-based web browsers or mobile devices." / "Click "Add to Chrome" to install the extension." / "Summarize or compare what's open across your tabs." / "The side panel starts in "Automatically approve" mode" https://support.claude.com/en/articles/12012173 （确认日期 2026-10-26）
[^screen]: 在 Claude 网页画面（免费套餐，韩文界面）上亲自确认。 "수동: Claude는 새 도구를 사용하거나 새 사이트를 열기 전에 확인을 요청합니다." / "자동: Claude가 자체적으로 실행되며 안전하지 않아 보이는 것이 있으면 일시 중지하고 확인합니다." （确认日期 2026-10-26）
[^screen-ultra]: 在 Claude 网页画面（Ultra 套餐，韩文界面，新画面）上亲自确认。侧边菜单「예약됨」→「예약된 작업」画面，任务卡片上的「⋯」菜单："지금 실행" / "일시중지" / "편집" / "새 탭에서 열기" / "링크 복사" / "삭제"，右上角的「새 작업」。（确认日期 2026-12-07）
[^memory]: Anthropic 帮助文档，「Use Claude’s chat search and memory to build on previous context」。 "Memory is shared between Chat and Claude Cowork when Cowork runs in the cloud; Cowork sessions that run locally on your computer don't use memory." https://support.claude.com/en/articles/11817273 （确认日期 2026-10-26）
[^academy-shapes]: Claude Academy 「Introduction to Claude Cowork」 课程 「What is Claude Cowork」。 "Chat is for thinking with Claude. Cowork is for delegating to Claude. Code is for building software with Claude." https://academy.claude.com/courses/introduction-to-claude-cowork/what-is-cowork （确认日期 2026-10-26）
[^academy-desktop]: Claude Academy 「Claude 101」 课程 「How you'll work with Claude on your desktop」。 "You describe an outcome — a finished brief, a formatted deliverable, a task that runs every Monday — and Claude plans it, does it, and comes back with the result." / "The task has several steps you'd normally do in sequence." / "The output is finished files, where you need them." / "The work spans your tools." / "It should happen on a schedule, or while you're doing something else." / "If yes to any, it's a hand-off — write down the outcome you'd describe to Claude, not the first question you'd ask." https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code （确认日期 2026-10-26）
[^academy-loop]: Claude Academy 「Introduction to Claude Cowork」 课程 「Hand Claude Cowork your first task」。 "That sentence directs Claude on the type of output you're looking for, and provides key insights from your expertise that Claude might not see." / "If you're used to prompting a chatbot, this will feel like more upfront work — it is." / "Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words." / "Review it the way you'd read a draft from someone you trust but don't yet fully know" / "Start by asking Claude to identify the docs it pulled from, then check them yourself." / "A specific date, name, or quote that you can't trace to an input is a flag, not a feature." / "If the draft is mostly right, tell Claude what to change rather than starting over. Claude remembers the conversation and edits faster than it regenerates." https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop （确认日期 2026-10-26）
[^academy-schedule]: Claude Academy 「Introduction to Claude Cowork」 课程 「What Claude Cowork can do for you」。 "do the task once in Cowork, confirm the output looks right" https://academy.claude.com/courses/introduction-to-claude-cowork/scheduled-tasks （确认日期 2026-10-26）
[^academy-setup]: Claude Academy 「Introduction to Claude Cowork」 课程 「Setting up Claude Cowork」。 "Read the brief and check it against your own knowledge." / "What did Claude catch that you might have missed? What did it miss or get wrong?" https://academy.claude.com/courses/introduction-to-claude-cowork/getting-set-up （确认日期 2026-10-26）
[^cowork-code]: Cowork 把开发者用的工具 Claude Code（本指南第3阶段会讲）的方式，搬到了编程以外的日常工作上。依据是「Get started with Claude Cowork」帮助文档中的 "Claude Cowork uses the same agentic architecture that powers Claude Code"。
[^cowork-instr-old]: 旧画面里，写在设置 →「Cowork」→ 全局指示的「编辑（편집）」里。
[^scheduled-where]: 需要我电脑上的文件或应用的预约任务究竟在哪里运行，不同文档的写法并不一致。
