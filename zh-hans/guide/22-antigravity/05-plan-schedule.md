# 第5章 计划·定时·浏览器·目标 — 用斜杠命令把事情交出去

<Badge type="info" text="选读" /> 需要的时候再读。跳过也能跟上后面的章节。

> **一句话总结**：`/plan` 是修改之前先做计划，`/schedule` 是**只在这场对话里**运行的定时器，要跨对话持续运行的定时是 **Automations**。
> `/browser` 会操作浏览器来做网页上的事，`/goal` 在完成之前不会停下来。这两个都可能消耗很多用量。

本指南还没有在应用界面上实际练习过。和你的界面不同时，以你的界面为准。[^tested]

## 先要计划 — `/plan`

普通的请求会直接开始修改文件。用了 `/plan`，它会先浏览文件夹，把需要决定的点整理出来给你看。[^plan] 如果计划没问题，就点 **Proceed** 转入执行。[^proceed]

```
/plan 我想在会议纪要·学习总结·每周回顾的模板里加一个“撰写日期”栏。先只给我看需要改什么的计划。
```

如果需求还很模糊，`/grill-me` 会有帮助。开始之前，它会**一次问一个问题**，并附上推荐答案。[^grill] 这相当于由工具通过提问，替你引出你想要的是什么（和 Claude Code 第5章的“怎样把事情交代好”是同一个思路）。

<Quiz id="ch605-plan" />

## 定时 — `/schedule` 和 Automations

Antigravity 里的定时有**两种。**

| | `/schedule` | Automations |
|---|---|---|
| 所在位置 | 创建它的对话里 | 对话之外（应用侧边栏） |
| 持续多久 | 在那场对话期间 | 重新打开应用也保留 |
| 每次 | 唤醒同一场对话 | 以新对话开始 |

出处：Antigravity 官方文档（仅摘录一部分）[^compare]

从应用 2.38.0（2026年12月3日）起，创建或修改在自己电脑上运行的 Automations 时，也可以在 **Runs in** 里选「Same conversation each run」（每次都用同一场对话）。[^runs-in] 所以表里的「以新对话开始」成了可选的方式之一。

`/schedule` 可以建立只响一次的定时器或重复的日程，并且在等待期间不会堵住对话。[^schedule] 但它属于那场对话，所以像**每周五的每周回顾**这样要持续运行的事，要用 **Automations**。[^scoped]

![两种定时：/schedule 在创建它的对话里，只在那场对话期间运行，每次唤醒同一场对话。Automations 在对话之外（应用侧边栏），重新打开应用也保留，可以在 Runs in 里选每次以新对话开始，还是每次用同一场对话（2.38.0 起，在自己电脑上运行的 Automations）](assets/ch605-schedule.svg)

Automations 会在我不在的时候，也按设好的日程向代理发送消息。[^automations] 在应用左侧边栏的 **Automations** 里打开。[^sidebar]

创建的方法和测试的方法是分开的。[^run-now]

- **Create with Prompt**：创建新定时的方法。代理会陪你一步步完成设置。
- **Run Now**：把已经建好的定时立刻运行一次来测试的功能。

比如，在 Create with Prompt 里这样说说看：「每周五下午用 inbox 里的回顾备忘做每周回顾，保存到 notes」。

按这个顺序做比较稳妥。

1. 先在平时的对话里把同样的请求跑一遍。
2. 建好定时后，用 Run Now 试一次。
3. 结果没问题，就保留这个日程。

代理工作期间，会阻止电脑进入睡眠。[^sleep] 但是，**应用关着或电脑睡眠期间 Automations 还会不会运行，官方文档里没有写。** 把应用开着、让电脑保持唤醒会更稳妥（本指南的建议，和 Claude Code·Codex 的桌面定时一样）。

::: details 详细说明（点击展开）
- 每次运行，可以选择模型档次（Flash Lite·Flash·Pro）。默认是 Flash。一开始保持默认值就行。[^tier]
- 不会在准确的那一分钟运行。会在间隔的 10% 以内、最多 15 分钟内分散运行。[^jitter]
:::

<Quiz id="ch605-schedule" />

## 浏览器与目标 — `/browser`·`/goal`

`/browser` 会把网页上的事交给**浏览器专职子代理**。子代理（Subagent）是主代理分出工作交给它做的辅助代理。这个子代理会操作浏览器来打开页面、点击、截图。[^browser]

用的是哪个浏览器，因使用的地方而不同。[^engine]

- 个人账号的应用（2.30.0 以后）：应用旁边面板里的**内置浏览器**
- 终端（`agy`）·IDE·公司账号的应用：在我电脑上打开的 **Google Chrome**

操作页面时，也有把会话录下来保存的功能（可选）。[^recorded] 使用 Chrome 时，在页面里执行脚本的操作，默认会询问许可。[^js]

`/goal` 会让它在达成目标之前，中途不停地工作。[^goal] 它没有重复次数的上限，会一直运行，直到它判断做完了，或者我让它停下。[^no-cap] 相应地可能消耗很多用量，所以请把**“做完了”的标准写清楚。** 例如：

```
/goal 把 inbox 里的 6 份备忘全部按模板整理到 notes。完成标准：每份备忘都有一个结果文件，每个文件最下面有「与原件核对的事项」一节。
```

目标模式**只改变停下的方式。** 权限和审核设置不变，所以平时会询问许可的事，仍然会问。[^goal-perm]

<Quiz id="ch605-browser-goal" />

## 在其他设备上接着看

整理工具的练习用不到这个功能。只有想在手机或别的电脑上接着看时再读。

在应用的 **Settings → Application → Enable Remote Control** 里打开，就可以在其他设备的网页浏览器里操控我电脑上的 Antigravity。[^remote][^any-browser] 在其他设备上，也要用**和桌面端相同的 Google 账号**登录。[^same-account]

即使远程使用，事情也是用**我电脑**里的文件·工具·登录信息来做的。[^local] 虽然方便，但远程操控只请在可信的设备上打开。

<Quiz id="ch605-remote" />

## 亲手试一试

1. 用 `/plan` 只拿上面“撰写日期”栏的计划，在点 Proceed 之前读一读计划。
2. 打开侧边栏的 Automations 看一看（不创建也可以）。
3. 如果要创建定时，先用平时的对话和 Run Now 试一试。
4. 如果用 `/goal`，要把“完成标准”一起写上。

**连续任务**：在第6章里，我们用终端的 `agy` 来确认同一个整理工具，并看看本指南实际遇到过的陷阱。

## 小结

- `/plan` 先做计划，`/grill-me` 一次问一个问题，把需求引出来。
- `/schedule` 只在那场对话里；要持续运行的事用 Automations。
- Automations 在应用关着时还会不会运行，文档里没有写。把应用开着、让电脑保持唤醒更稳妥。
- `/browser` 会操作浏览器（个人账号的应用用内置浏览器）。`/goal` 不会停，所以要给它完成标准。
- 远程操控用同一个账号，事情在我的电脑上做。

## 术语整理

| 术语 | 中文名称 | 一句话解释 |
|---|---|---|
| Automations | 自动化任务 | 跨对话持续运行的定时 |
| Subagent | 子代理 | 主代理把事情分出去交给它的辅助代理 |
| Remote Control | 远程控制 | 在其他设备上操控我电脑上的 Antigravity |

<ChapterDone :chapter="605" />

下一章：[第6章. 在终端里使用](06-terminal.md)

[^tested]: 这一章依据 2026年11月1日确认的 Antigravity 官方文档编写，并在 2026年12月6日重新确认，改正了有变化的地方。本指南还没有在应用界面上实际练习过。也没有真正保存定时。因为会暴露实际的工作内容，而且会消耗用量（和 [Claude Code 第8章](../20-claude-code/08-parallel-cloud-schedule.md)是同样的原因）。
[^plan]: Antigravity 官方文档，《Plan (/plan)》。"While standard prompts immediately begin modifying files, `/plan` introduces an intentional planning phase that explores the workspace, identifies dependencies, and surfaces architectural decisions for your review." https://antigravity.google/docs/plan （确认日期 2026-11-01）
[^proceed]: Antigravity 官方文档，《Plan (/plan)》。"**Proceed**: Click **Proceed** to transition the agent into execution mode." https://antigravity.google/docs/plan （确认日期 2026-11-01）
[^grill]: Antigravity 官方文档，《Slash commands overview》。"The agent asks one question at a time and recommends an answer for each." https://antigravity.google/docs/slash-commands （确认日期 2026-11-01）
[^compare]: Antigravity 官方文档，《Automation command (/automation)》。"| **Lifetime** | Persists across sessions and restarts until you turn it off | Current conversation |" / "| **Context** | Starts a fresh agent conversation on each run | Wakes the existing agent with its full conversation history |" https://antigravity.google/docs/commands/automation （确认日期 2026-12-06）
[^runs-in]: Antigravity 官方文档，《Changelog》2.38.0。"Enabled scheduled automations on your computer to continue in the same conversation across runs" / "Choose Same conversation each run or New conversation each run in the Runs in dropdown" https://antigravity.google/docs/changelog （确认日期 2026-12-06）
[^sidebar]: Antigravity 官方文档，《Antigravity features》。"Open them from **Automations** in the left sidebar:" https://antigravity.google/docs/features （确认日期 2026-12-06）
[^schedule]: Antigravity 官方文档，《Schedule command (/schedule)》。"Set a one-time timer or a recurring cron schedule that wakes the agent with an instruction, without blocking the conversation while it waits." https://antigravity.google/docs/commands/schedule （确认日期 2026-11-01）
[^scoped]: Antigravity 官方文档，《Schedule command (/schedule)》。"**Conversation-scoped**: timers and schedules belong to the conversation that created them. For standing jobs that outlive a session, use a persistent [sidecar or Automation](https://antigravity.google/docs/sidecars) instead." https://antigravity.google/docs/commands/schedule （确认日期 2026-11-01）
[^automations]: Antigravity 官方文档，《Antigravity features》。"Automations (previously called scheduled tasks) let you plan ahead with your projects by sending messages to your agents on a schedule, even while you’re away." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^tier]: Antigravity 官方文档，《Antigravity features》。"**Model tier**: Each automation runs on the model tier you choose: Flash Lite, Flash (the default), or Pro." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^jitter]: Antigravity 官方文档，《Antigravity features》。"Antigravity spreads them out by up to 10% of the interval, and by no more than 15 minutes." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^run-now]: Antigravity 官方文档，《Antigravity features》。"**Run on demand**: Run an automation right away with **Run Now** from its menu, or select **Create with Prompt** to have the agent walk you through setting up a new one." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^sleep]: Antigravity 官方文档，《FAQ》。"If an agent is running, Antigravity prevents your computer from sleeping." https://antigravity.google/docs/faq （确认日期 2026-11-01）
[^browser]: Antigravity 官方文档，《Browser command (/browser)》。"Hand a web task directly to the browser subagent to open pages, interact with your running app," https://antigravity.google/docs/commands/browser （确认日期 2026-12-06）
[^engine]: Antigravity 官方文档，《Browser command (/browser)》。"Runs directly inside the App’s built-in side-panel browser with zero external browser setup," / "Antigravity CLI, Antigravity IDE (`v2.6.0+`), and business/enterprise accounts in the Antigravity App" https://antigravity.google/docs/commands/browser （确认日期 2026-12-06）
[^recorded]: Antigravity 官方文档，《Browser command (/browser)》。"and optional session recordings when interacting with a page" https://antigravity.google/docs/commands/browser （确认日期 2026-12-06）
[^js]: Antigravity 官方文档，《Browser command (/browser)》。"Choose whether the Chrome-based subagent can run custom JavaScript (`evaluate_script`) in the page." 这个设置标注为「Chrome DevTools MCP only」，默认值是 "Request Review"。https://antigravity.google/docs/commands/browser （确认日期 2026-12-06）
[^goal]: Antigravity 官方文档，《Goal command (/goal)》。"The agent keeps working, verifying, and fixing until it’s confident the goal is completely fulfilled, instead of yielding back to you after each intermediate step." https://antigravity.google/docs/commands/goal （确认日期 2026-11-01）
[^no-cap]: Antigravity 官方文档，《Goal command (/goal)》。"**Runs until done or cancelled**: there’s no iteration cap." https://antigravity.google/docs/commands/goal （确认日期 2026-11-01）
[^goal-perm]: Antigravity 官方文档，《Goal command (/goal)》。"Goal mode changes only the agent’s stopping behavior. It doesn’t change your [tool permissions](https://antigravity.google/docs/permissions) or [artifact review policies](https://antigravity.google/docs/artifact-review), so any approvals you’d normally be asked for still apply." https://antigravity.google/docs/commands/goal （确认日期 2026-11-01）
[^remote]: Antigravity 官方文档，《Antigravity features》。"In **Settings**, open **Application** and turn on **Enable Remote Control**." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^same-account]: Antigravity 官方文档，《Remote Control》。"Sign in with the same Google Account that you used on your desktop application." https://antigravity.google/docs/remote-control （确认日期 2026-11-01）
[^local]: Antigravity 官方文档，《Antigravity features》。"**Keep your local setup**: Agents keep full access to your workstation’s files, toolchains, credentials, and Git worktrees, without a separate environment." https://antigravity.google/docs/features （确认日期 2026-11-01）
[^any-browser]: Antigravity 官方文档，《Remote Control》。"Antigravity Remote Control allows you to securely connect to and drive your Antigravity desktop sessions and CLI instances running across your machines from any web browser." https://antigravity.google/docs/remote-control （确认日期 2026-11-01）
