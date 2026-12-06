# 第2章 安装应用与第一次整理——把文件夹打开为项目

<Badge type="tip" text="必读" /> 想跟着这个阶段学下去，一定要读这一章。

> **一句话总结**：安装 Antigravity 应用，用 Google 账号登录，然后把整理工具文件夹作为**项目**打开。
> 一开始用 **Planning mode**（先做计划）来交代任务，读完计划后点 **Proceed** 继续。

本指南还没有在应用界面上实际练习过。界面上的按钮名称，原样写了官方文档里的英文名称。和你的界面有点不一样也没关系。找一个名称相近的按钮，跟着做就行。实际运行的结果在第3章（用终端运行）里。[^tested]

## 安装并登录

1. 在 [antigravity.google/download](https://antigravity.google/download) 下载适合你电脑的安装文件。如果是 macOS，打开 `Antigravity.dmg`，把它拖进 **Applications** 文件夹。[^dmg]
2. 打开应用，点 **Sign in**。浏览器打开后，用个人 Google 账号登录。[^signin]

用量和可用的模型，由登录账号的套餐（免费、Pro、Ultra）决定（[第1章](01-what-is.md)）。

<Quiz id="ch602-install" />

## 把文件夹打开为项目

Antigravity 应用里的智能体（Agent），在**项目**（Projects）里干活。项目决定智能体可以动哪些文件夹，以及拥有什么权限。[^projects]

1. 点左侧边栏的 **New Project** 图标（带加号的文件夹）。[^new-project]
2. 用 **Add Folder** 选择整理工具文件夹。不是 Git 仓库的普通文件夹也可以。[^new-project]

发出第一条指令时，要选一种工作方式。[^modes]

| 名称 | 作用 |
|---|---|
| Local mode | 直接在当前文件夹里工作 |
| New worktree mode | 在单独分出来的 Git 工作空间里工作 |

出处：Antigravity 官方文档[^modes]

整理工具请选 **Local mode**。它直接在当前文件夹里工作，所以结果文件马上就能找到。

权限（智能体可以做什么）在第4章讲。现在不用改设置。

::: details 详细说明（点击展开）
- New worktree mode 只能在 Git 仓库里使用。想让复杂的工作和当前文件夹分开进行时用它。[^worktree]
- 新项目一开始用 **Inherit Global** 权限。这是可以读写项目文件夹里全部内容的状态。[^inherit]
- 个人账号的界面布局，会按第一次启动时选择的职业来决定。[^layout] 在 **Knowledge Work** 布局里，看不到选择 Local·New worktree 的地方，会直接在当前文件夹里工作。[^knowledge] 显示改动内容的 Review 窗口也看不到。[^knowledge-review] 想照着本章做，请在 Settings → General → **Interface Layout** 里改成 Software Engineering。[^layout]
:::

<Quiz id="ch602-project" />

## 先拿到计划，再继续

开始新对话时，要从两种方式里选一种。[^planning]

| 名称 | 作用 | 什么时候用 |
|---|---|---|
| Planning mode | 先做计划再执行 | 第一次交代的事 |
| Fast mode | 不做计划，直接执行 | 改名字这类小事 |

出处：Antigravity 官方文档（只摘录了一部分）[^planning]

刚开始，建议用 **Planning mode**。计划书（Implementation plan）出来后读一读，没问题就点对话里出现的计划卡片上的 **Proceed**，继续往下做。[^proceed] 它和 Claude Code 第5章的「计划（계획）」模式、Codex 第4章的 `/plan` 起同样的作用。

任务完成后，智能体会生成**整理报告**（Walkthrough），概括改了什么。[^walkthrough]

![先拿计划再继续的流程：请求 → Planning mode 先做计划 → Implementation plan（计划书）→ 读完计划后批准（点计划卡片上的 Proceed，没有按钮就输入 proceed）→ 执行 → Walkthrough（整理报告）→ 在 Review 窗口查看改动](assets/ch602-plan-flow.svg)

刚开始，设成 **Request review**（等我批准的方式）比较安全。智能体做出计划后会停下来，一直等到我点 Proceed。[^review-mode] 审阅方式在 Settings → **General** 的 **Plan Review Policy** 里选择。在设置界面里，Request review 显示为 **Always Ask**。[^review-mode]

::: details 详细说明（点击展开）
即使选了另一头的 Always Proceed，智能体也不会跳过计划直接执行。计划卡片上可能没有 Proceed 按钮，这时在输入框里回复 proceed，就会继续往下做。[^always]
:::

<Quiz id="ch602-plan" />

## 交代第一次整理

发送和前面两个工具一样的请求。

```
把 inbox/meeting-2026-10-27-weekly.txt 这份笔记整理成会议记录，作为新文件保存到 notes/ 文件夹里。
```

想指定文件的话，也可以输入 `@` 来选。指定文件并不会把内容粘贴进去，而是把文件路径传给智能体，需要时它再去读那个文件。[^mention]

本指南用终端（`agy`）运行同样请求得到的结果，在[第3章](03-rules-skills.md)里。应用和终端用的是同一个智能体（[第1章](01-what-is.md)）。

**请把结果和原件对一对。** 5个待办都搬过来了吗？负责人和截止日期和笔记一样吗？有没有编造笔记里没有的内容？

<Quiz id="ch602-first" />

## 查看改动内容

应用的 **Review** 窗口会显示项目 Git 仓库里的改动。[^review] 默认视图是所有还没有记录的改动（**Uncommitted**），所以我自己改的内容也会一起显示。选 **Agent Edits**，就只看这次对话里智能体改过的文件。[^views]

**Git** 是把文件什么时候、怎样改动的记录下来的工具。Review 窗口会把这些记录和现在的文件对比后显示出来。所以把整理工具文件夹也做成 Git 仓库（开启了 Git 记录的文件夹）会比较方便。

- 如果你跟着 Claude Code 第3章或 Codex 第2章做过，它已经是 Git 仓库了。
- 如果还不是，也不需要懂 Git 命令。拜托智能体「给这个文件夹开启改动记录（Git）」的方法，写在 [Claude Code 第3章](../20-claude-code/03-screen-tour.md)里（选读）。这是在 Claude Code 里确认过的方法，在 Antigravity 里是否同样可行，本指南没能确认。

在不是 Git 的文件夹里，Review 窗口是什么样子，官方文档里没有写。

<Quiz id="ch602-review" />

## 亲自动手试试

1. 安装应用并登录。
2. 用 New Project → Add Folder 打开整理工具文件夹。
3. 用 Planning mode 发送上面的请求，读完计划后点 Proceed。
4. 把生成的会议记录和原始笔记对一对，并在 Review 窗口里查看改动过的文件。

**连续任务**：第3章要测试，不用搬运规则（`AGENTS.md`）和技能，它是否也会遵守。

## 小结

- 应用：Sign in → 用个人 Google 账号登录。
- 用 New Project → Add Folder 把文件夹打开为项目。普通文件夹也行。
- 刚开始，用 Planning mode 和 Request review，读完计划再 Proceed。
- Review 窗口显示 Git 改动。用 Agent Edits 可以只看智能体的改动。

## 术语解释

| 术语 | 中文名称 | 一句话解释 |
|---|---|---|
| Project | 项目 | 智能体干活的文件夹与权限的组合 |
| Planning mode | 计划模式 | 先做计划再执行的方式 |
| Implementation plan | 实施计划 | 智能体做出的工作计划书 |
| Walkthrough | 完成报告 | 任务做完后的整理报告 |

<ChapterDone :chapter="602" />

下一章：[第3章. 规则与技能——不用搬运也行](03-rules-skills.md)

[^tested]: 本章依据 2026年11月1日确认的 Antigravity 官方文档写成，并在 2026年12月6日重新确认，改正了有变化的地方。本指南还没有在应用界面上实际练习过。
[^dmg]: Antigravity 官方文档，「Get started」。"Open the downloaded `Antigravity.dmg` disk image and drag **Antigravity** into your **Applications** folder." https://antigravity.google/docs/getting-started （确认日期 2026-11-01）
[^signin]: Antigravity 官方文档，「Authenticate」。"Click **Sign in** to open the browser authentication flow." / "Complete the browser-based OAuth flow using your personal Google Account (Free, Pro, or Ultra plan)." https://antigravity.google/docs/install （确认日期 2026-11-01）
[^projects]: Antigravity 官方文档，「Get started」。"Agents operate within **Projects**, which define the repository boundaries, file scopes, and security permissions for your workspaces." https://antigravity.google/docs/getting-started （确认日期 2026-11-01）
[^new-project]: Antigravity 官方文档，「Get started」。"Click the **New Project** icon (folder with a plus sign) in the left sidebar." / "Click **Add Folder** to select one or more local Git repositories or working directories." https://antigravity.google/docs/getting-started （确认日期 2026-11-01）
[^modes]: Antigravity 官方文档，「Get started」。"**Local mode**: The agent operates directly in your active folders." / "**New worktree mode**: The agent operates in an isolated Git worktree." https://antigravity.google/docs/getting-started （确认日期 2026-11-01）
[^worktree]: Antigravity 官方文档，「Projects」。"**New worktree mode**: Creates a new Git worktree for the conversation. Best for complex tasks, keeping your active working folder untouched and preventing parallel subagents from conflicting." https://antigravity.google/docs/projects （确认日期 2026-11-01）
[^inherit]: Antigravity 官方文档，「Projects」。"**Settings**: When a project is created, it starts with the **Inherit Global** permission preset, following your global permission settings, with read and write access to all of your project’s folders." https://antigravity.google/docs/projects （确认日期 2026-11-01）
[^planning]: Antigravity 官方文档，「Artifact review」。"**Planning mode**: The agent plans thoroughly before executing tasks." / "**Fast mode**: The agent executes tasks directly without a dedicated planning phase." https://antigravity.google/docs/artifact-review （确认日期 2026-11-01）
[^proceed]: Antigravity 官方文档，「Implementation plan」。"Click **Proceed** on the plan’s card in the conversation to immediately continue with the agent’s plan." https://antigravity.google/docs/implementation-plan （确认日期 2026-12-06）
[^review-mode]: Antigravity 官方文档，「Artifact review」。"You can customize the review workflow with Plan Review Policy in Settings > General." / "Shown as Always Ask in Settings." / "The agent always halts and requests your explicit approval before proceeding with proposed changes:" https://antigravity.google/docs/artifact-review （确认日期 2026-12-06）
[^always]: Antigravity 官方文档，「Artifact review」。"This setting doesn’t make the agent continue past a plan." / "To approve the plan, reply in the message box, for example with proceed." https://antigravity.google/docs/artifact-review （确认日期 2026-12-06）
[^layout]: Antigravity 官方文档，「Settings」。"Antigravity picks an initial layout based on the role you select" / "Switching layouts updates open and new conversations immediately without restarting the app." https://antigravity.google/docs/settings （确认日期 2026-12-06）
[^knowledge]: Antigravity 官方文档，「Projects」。"new conversations run directly in your project's folders without showing the worktree selector." https://antigravity.google/docs/projects （确认日期 2026-12-06）
[^knowledge-review]: Antigravity 官方文档，「Settings」。"Overview stays hidden until the conversation produces output, omits Review, Terminal, and Customize Sections" https://antigravity.google/docs/settings （确认日期 2026-12-06）
[^walkthrough]: Antigravity 官方文档，「Walkthrough」。"The agent creates walkthrough artifacts when it completes task implementation. This type of artifact includes a concise summary of the changes made to remind you of what happened in the active conversation." https://antigravity.google/docs/walkthrough （确认日期 2026-11-01）
[^mention]: Antigravity 官方文档，「Mentions and quoting」。"Mentioning a file or folder doesn’t paste its contents into your prompt." / "| A file or folder | Its full path. The agent reads it when it needs to. |" https://antigravity.google/docs/at-mentions （确认日期 2026-11-01）
[^review]: Antigravity 官方文档，「Review changes」。"In the Antigravity App, the **Review** pane shows the changes in your project’s Git repository, including the agent’s edits." https://antigravity.google/docs/review-changes （确认日期 2026-11-01）
[^views]: Antigravity 官方文档，「Review changes」。"| **Agent Edits** | The files the agent modified in this conversation, whether or not they’re committed. |" / "| **Uncommitted** | Staged and unstaged changes in your working tree, grouped under **Staged Changes** and **Changes**. This is the default. |" https://antigravity.google/docs/review-changes （确认日期 2026-11-01）
