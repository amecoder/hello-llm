# 第4章 权限与撤销——四种预设，丢弃要小心

<Badge type="tip" text="必读" /> 想跟着这个阶段学下去，一定要读这一章。

> **一句话总结**：应用的权限用**四个预设**（Request Review、Default、Auto、Turbo）来选。刚开始请从 **Request Review** 或 **Default** 用起。
> Review 窗口里的**丢弃会不经确认直接生效**。终端里有 `/rewind`，但最可靠的安全网仍然是 Git 记录。

**权限**是智能体不经我许可就可以做的事情的范围。比如"改文件夹里的文件不用问，安装程序一定要问"这样的约定。为什么需要权限，在 [Claude Code 第4章](../20-claude-code/04-permissions-undo.md)里讲得更详细（选读）。

本指南还没有在应用界面上实际练习过。和你的界面不同时，以你的界面为准。本章以个人 Google 账号为准。[^tested]

## 四种权限预设

| 预设 | 执行命令 | 什么时候用 |
|---|---|---|
| Request Review | 所有命令都要许可 | 刚开始、需要谨慎的事 |
| Default | 在围栏内不问，要出围栏时才问 | 熟悉之后 |
| Auto | 安全的命令自动执行，只问有风险的命令 | 熟悉之后 |
| Turbo | 不设限制，全部执行 | 几乎不用 |

出处：Antigravity 官方文档（只摘录了一部分）[^presets]

Auto 以前是显示为「Auto (Preview)」的试验功能。从应用 2.30.0 起，这个标记去掉了。[^auto] 只有能用围栏（见下一节）的电脑才能选它，公司、企业账号目前还不能用。[^auto-where]

**Turbo** 没有围栏，可以读写整台电脑。[^turbo] 整理笔记用不着它。

修改的地方有三处。[^where]

- 所有项目：**Settings → General → Global Permissions → Permission Preset**
- 单个项目：**Settings → Projects**
- 当前对话：输入框里的权限选择器

项目默认跟随全局设置（**Inherit Global**），也可以给每个项目单独设定。[^inherit] 意思是，信得过的项目可以放宽，信不过的文件夹可以收紧。[^per-project] 一开始选中的是 **Default**。在不能用围栏的电脑上，会从 Request Review 开始。[^start]

![四个权限预设从严到松：Request Review 所有命令都要许可；Default 在围栏内不问，要出围栏时才问（一开始选中）；Auto 安全的命令自动执行，只问有风险的命令；Turbo 没有围栏，不设限制，全部执行](assets/ch604-presets.svg)

<Quiz id="ch604-presets" />

## 围栏与默认规则

应用里有**终端围栏**（沙箱，Sandbox）。这是把智能体执行的命令能碰到的范围挡起来的装置。官方文档说它**默认是开着的**。[^sandbox]

不过各预设不一样。[^by-preset]

- **开**：Default、Auto
- **关**：Request Review、Turbo

围栏开着时，命令会被这样限制。

- 只能用工作文件夹和临时文件夹。
- **不能上网。**[^no-net]
- `~/.ssh` 或 `.env` 这类敏感文件（装着密码、密钥的文件）也被挡住。[^sensitive]

比如，智能体想用一条从网上下载东西的命令，就得走出围栏。在 Default 下，这时会停下来，征求我的许可。[^outside] 在 Auto 下，应用会自己判断这条命令。安全、能撤回的命令不问就继续。有风险或撤不回的命令会停下来，征求我的许可。[^presets]

不管哪个预设，也有一些默认规则。

- 项目文件夹**内**的文件读写不会询问。**外面**的文件需要许可。[^files]
- 读取和操作网页，默认是"询问"。[^web]
- 规则冲突时，按 拒绝（Deny）> 询问（Ask）> 允许（Allow）的顺序决定。[^order] 比如同时定了"允许读取网页"和"拦截这个网站"，那在这个网站上就是拦截胜出。现在不用急着定规则。

对话中给过的许可可能会保留下来，所以智能体会渐渐学会哪些动作是可以信任的。[^persist] 虽然方便，但请记住自己许可过什么。

**终端（`agy`）另外决定。** 从 `agy` 1.5.7 起，只要我的账号和电脑支持，就会以 **auto 模式**启动，auto 模式会**自动打开围栏。**[^cli-auto] 不能用 auto 时，会以写文件、执行命令、用网页工具之前都询问的方式启动[^cli-ask]，这时围栏是关着的。[^cli-sandbox] 第6章会讲。

<Quiz id="ch604-sandbox" />

## 撤销

**请小心 Review 窗口的丢弃。**「Discard unstaged changes」是丢弃还没用 `git add` 放进待记录清单的改动的按钮。这个按钮会**不经确认直接**生效，甚至把从没记录过的新文件也删掉。[^discard]

默认视图里也包含我自己改的内容（[第2章](02-first-task.md)）。所以按下这个按钮，不只是智能体改的，连我改的内容也可能消失。丢弃之前一定要看一下里面有什么。

最可靠的撤销是 **Git 记录**。在这一阶段，也沿用 Codex 第4章的同一个习惯。

1. 交代任务之前：用 Git 把当前状态记录下来。
2. 交代任务。
3. 在 Review 窗口用 Agent Edits，只看改动的部分。
4. 满意就再记录一次，不满意就撤回。

不会 Git 命令也没关系。请智能体"把现在的状态用 Git 记录下来"就行（这是在 Claude Code 里确认过的方法。在 Antigravity 里，本指南还没有确认）。

还有别的撤销功能，但还没确认它们会不会连文件也一起撤销。

::: details 详细说明（点击展开）
- 终端里有 `/rewind`（或 `/undo`），能把对话退回到之前稳定的状态。[^rewind] 名字和 Claude Code 的回退很像，但官方文档只说它撤销的是"对话"。是否连文件也一起撤销，文档里没有写。
- 应用里似乎也有撤销功能。官方更新记录里提到，"Confirm Undo"确认窗口多了一个只撤销对话的选项。[^undo] 不过**没有找到讲解用法的文档**，本指南也没能在应用里确认。
:::

<Quiz id="ch604-undo" />

## 亲自动手试试

1. 在 Settings → General → Global Permissions 里确认当前的预设。如果是第一次，就用 Request Review 或 Default。
2. 用 Git 把整理工具文件夹当前的状态记录下来。
3. 请它在第2章的会议记录"最上面加一行'撰写日期：今天的日期'"。
4. 在 Review 窗口用 Agent Edits 查看，确认改动过的那一行。

**连续任务**：第5章要看计划（`/plan`）、定时（`/schedule`、Automations）、浏览器（`/browser`）、目标（`/goal`）。

## 小结

- 应用权限有四个预设。刚开始用 Request Review 或 Default，不要用 Turbo。
- 应用的围栏在 Default、Auto 预设里是开的，会挡住网络。一开始的预设是 Default。终端从 1.5.7 起，在 auto 模式下会自动打开围栏。
- 项目文件夹里的文件不问，外面的和网页要问。
- Review 窗口的丢弃不经确认直接删除。交代任务之前先用 Git 记录一下。

## 术语解释

| 术语 | 中文名称 | 一句话解释 |
|---|---|---|
| Permission preset | 权限预设 | 一次性定好权限的组合 |
| Sandbox | 沙箱 | 限制命令能动范围的围栏 |
| Discard | 丢弃 | 把改动的内容扔掉 |
| `/rewind` | 回退 | 在终端里把对话退回之前状态的命令 |

<ChapterDone :chapter="604" />

下一章：[第5章. 计划、定时、浏览器、目标](05-plan-schedule.md)

[^tested]: 本章依据 2026年11月1日确认的 Antigravity 官方文档写成，并在 2026年12月6日重新确认，改正了有变化的地方。本指南还没有在应用界面上实际练习过。公司、企业账号的权限界面不同。[^business]
[^business]: Antigravity 官方文档，「Agent settings」。"Business and enterprise accounts use the following settings instead of the permission presets above." https://antigravity.google/docs/agent-settings （确认日期 2026-11-01）
[^presets]: Antigravity 官方文档，「Agent settings」。"**Request Review** (_“Every command requires approval.”_): The sandbox is off and every terminal command requires approval." / "**Default** (_“Ask before sensitive operations.”_): Commands run without prompting inside the [Terminal sandbox](https://antigravity.google/docs/sandbox); running outside the sandbox requires approval." / **Auto**: "When a command needs to run outside the sandbox, Antigravity automatically evaluates it so safe, reversible commands proceed without prompting while risky or irreversible actions still pause for your approval." https://antigravity.google/docs/agent-settings （确认日期 2026-11-01）
[^turbo]: Antigravity 官方文档，「Agent settings」。"**Turbo** (_“Run all commands without restrictions.”_): All commands run without prompting with no isolation or restrictions, and the agent has full read and write access to your filesystem." https://antigravity.google/docs/agent-settings （确认日期 2026-11-01）
[^auto]: Antigravity 官方文档，「Agent settings」。"Auto (shown as Auto (Preview) in version 2.29.0 and earlier)" https://antigravity.google/docs/agent-settings /「Changelog」2.30.0。"The Auto permission preset is no longer marked Preview." https://antigravity.google/docs/changelog （确认日期 2026-12-06）
[^auto-where]: Antigravity 官方文档，「Agent settings」。"Auto (shown as Auto (Preview) in version 2.29.0 and earlier) is available in v2.23.0+ on macOS and Linux" / "and v2.26.0+ on Windows when the sandbox is available." / "It isn’t currently available for business or enterprise accounts" https://antigravity.google/docs/agent-settings （确认日期 2026-12-06）
[^start]: Antigravity 官方文档，「Agent settings」。"Default is selected by default (Request Review if the Terminal sandbox isn’t available)." https://antigravity.google/docs/agent-settings （确认日期 2026-12-06）
[^where]: Antigravity 官方文档，「Agent settings」。"**For all projects**: Open **Settings** > **General** > **Global Permissions** > **Permission Preset**." / "**From the message box** (`v2.23.0+`): Choose a preset from the permissions picker." / "**For a single project**: Override the global preset under **Settings** > **Projects**. Projects default to **Inherit Global**, which follows your global preset." https://antigravity.google/docs/agent-settings （确认日期 2026-11-01）
[^inherit]: Antigravity 官方文档，「Agent settings」。"Projects default to **Inherit Global**, which follows your global preset." https://antigravity.google/docs/agent-settings （确认日期 2026-11-01）
[^per-project]: Antigravity 官方文档，「Antigravity features」。"This means you can have a more permissive setting for a trusted project and a more restrictive security setting for an untrusted folder." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^sandbox]: Antigravity 官方文档，「Terminal sandbox」。"Antigravity includes a **terminal sandbox**, enabled by default, that isolates shell commands executed by agents." https://antigravity.google/docs/sandbox （确认日期 2026-11-01）
[^no-net]: Antigravity 官方文档，「Agent permissions」。"**Default** (_“Ask before sensitive operations.”_): Terminal commands run inside the isolated **[Terminal sandbox](https://antigravity.google/docs/sandbox)** with access restricted to your workspace and temp directories and **no network access**." https://antigravity.google/docs/permissions （确认日期 2026-11-01）
[^sensitive]: Antigravity 官方文档，「Terminal sandbox」。"Sensitive files such as `~/.ssh` and `.env` are blocked, anything not explicitly mounted is invisible inside the sandbox, and network access is limited to domains you’ve approved." https://antigravity.google/docs/sandbox （确认日期 2026-11-01）
[^outside]: Antigravity 官方文档，「Terminal sandbox」。"**Default**: Requests to run outside the sandbox always pause for your approval" https://antigravity.google/docs/sandbox （确认日期 2026-12-06）
[^files]: Antigravity 官方文档，「Agent permissions」。"**Workspace files**: Reading and writing files inside your active project directory is allowed without prompting, while non-workspace files require approval." https://antigravity.google/docs/permissions （确认日期 2026-11-01）
[^web]: Antigravity 官方文档，「Agent permissions」。"**Web browsing defaults to Ask**: Actions for `read_url` and `execute_url` default to **Ask**." https://antigravity.google/docs/permissions （确认日期 2026-11-01）
[^order]: Antigravity 官方文档，「Agent permissions」。"**Precedence rule**: Conflicting rules are strictly evaluated in priority order: **Deny > Ask > Allow**." https://antigravity.google/docs/permissions （确认日期 2026-11-01）
[^persist]: Antigravity 官方文档，「Antigravity features」。"Permissions manually granted during a conversation can persist, allowing the agent to learn trusted actions over time." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^cli-ask]: Antigravity 官方文档，「Antigravity features」。"The default `request-review` permission asks before the agent writes files, runs shell commands, or uses web tools" https://antigravity.google/docs/features （确认日期 2026-12-06）
[^cli-sandbox]: Antigravity 官方文档，「Antigravity features」。"The terminal sandbox is off by default." / "`auto` mode turns it on automatically." https://antigravity.google/docs/features （确认日期 2026-12-06）
[^cli-auto]: Antigravity 官方文档，「Choose an execution mode」。"Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" / "`auto` mode enables the terminal sandbox automatically" https://antigravity.google/docs/cli/modes （确认日期 2026-12-06）
[^discard]: Antigravity 官方文档，「Review changes」。"**Discard unstaged changes** takes effect immediately, without asking you to confirm. It also deletes untracked files from disk." https://antigravity.google/docs/review-changes （确认日期 2026-11-01）
[^rewind]: Antigravity 官方文档，「CLI best practices」。"Type `/rewind` (or `/undo`) to roll back your conversation thread to a previous stable checkout." https://antigravity.google/docs/cli/best-practices （确认日期 2026-11-01）
[^undo]: Antigravity 官方文档，「Changelog」。"The Confirm Undo dialog now offers an option to revert only the conversation." https://antigravity.google/docs/changelog （确认日期 2026-11-01）
[^by-preset]: Antigravity 官方文档，「Terminal sandbox」。"| **Default** | On | Allowed in sandbox; ask outside |" / "| **Turbo** | Off | Allowed without prompting, unrestricted |" https://antigravity.google/docs/sandbox （确认日期 2026-11-01）
