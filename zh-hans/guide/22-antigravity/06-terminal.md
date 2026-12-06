# 第6章 在终端里使用——`agy -p` 和悄悄拒绝

<Badge type="info" text="选读" /> 需要的时候再读。跳过也能跟上后面的章节。

> **一句话总结**：`agy` 是 Antigravity 的终端程序，`agy -p "要做的事"` 运行一次就结束。
> 在 `-p` 下，需要许可的事会被**悄悄拒绝**。可是**退出码**（程序结束时留下的编号）仍是 **0（成功）**，所以很容易把空结果误当成成功。

**终端**是用文字输入命令来操作电脑的窗口。**如果你是第一次接触终端，这一章可以跳过。** 想多了解终端，请看 [Claude Code 第10章](../20-claude-code/10-terminal.md)（选读）。

本章的结果，是这本指南在 2026 年 11 月于 macOS 上实际运行 `agy` 1.4.12、12 月 6 日于 Linux 上实际运行 `agy` 1.5.25 得到的。12 月用的电脑不能用 auto 模式，所以没有 auto 模式的结果（见下面的「陷阱」一节）。在你的电脑上结果可能不一样。照着做时，请**直接在终端里**运行 `agy`。[^howrun]

## 安装并开始

macOS·Linux 的安装命令是这样的。[^install]

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

这条命令会直接运行从互联网上下载的安装程序。所以，**请确认和官方文档（antigravity.google/docs）上写的一模一样，再运行。** Windows 用的命令也在官方文档里。

进入整理工具文件夹，输入 `agy`，就会打开对话界面。[^tui] 下面第一行的 `cd` 是进入那个文件夹的命令。如果已经在应用里登录过，就不用浏览器，直接登录。[^keyring]

第一次运行时，会问你**是否信任这个文件夹**（Workspace trust，把文件夹登记为可信的步骤）。[^trust] 整理工具文件夹是你自己建的，回答信任就行。

```bash
cd ~/hello-ai-practice/organizer
agy
```

<Quiz id="ch606-install" />

## 运行模式

在交互式 `agy` 里，用 Shift+Tab 切换运行模式。[^cycle]

| 模式 | 修改文件 | 运行命令 |
|---|---|---|
| `default` | 展示改动内容并确认 | 询问 |
| `accept-edits` | 工作文件夹内自动 | 询问 |
| `auto` | 工作文件夹内自动 | 围栏内自动，围栏外自行判断 |

出处：Antigravity 官方文档（只摘录了一部分）[^modes]

从 `agy` 1.5.7 起，只要我的账号和电脑支持，就会**以 `auto` 模式启动。**[^auto-default] auto 模式会自动打开把命令关在围栏里的沙盒。需要出围栏的命令，如果安全、可以撤回就不问，否则会询问。[^auto-row]

auto 不能用时，会以 `default` 模式启动。这时写文件·命令·网络工具之前都会询问，沙盒是关闭的（[第4章](04-permissions-undo.md)）。这本指南 12 月用的 Linux 电脑也打不开沙盒，所以不能用 auto。[^noauto]

<Quiz id="ch606-modes" />

## `agy -p`——问一次就结束

`-p` 是发出一个请求、拿到回答后就结束的方式。因为没有询问的窗口，需要许可的事会按事先定好的规则处理。[^headless] 程序输出的文字分成两条路。[^stdout]

- **正式输出**（stdout，标准输出）：回答本身。比如我要的文件列表表格。
- **旁路**（stderr，标准错误）：进度和错误。比如告知 shell 命令被拒绝的提示。

在终端界面上，两者通常会一起显示。回答和提示混在一起也不用慌。

如果没有事先定好模式，`-p` 从 1.5.7 起也以 auto 模式运行，只有 auto 不能用时才以 default 模式运行。[^headless-auto] 不管哪种模式，需要许可却拿不到许可的动作，都会被**悄悄拒绝**（soft-deny）。在 default 模式下，shell 命令默认是“询问”，所以会这样被拒绝。[^policy] 悄悄拒绝不会中断运行，而是以**退出码 0** 结束，只在 stderr 里告知什么被拦住了。[^soft]

![agy -p 的流程：请求 → auto 模式（围栏自动打开）→ 工作文件夹内读写和围栏内的命令会执行 → 围栏外的命令如果安全、可以撤回就执行，否则因为没有询问的窗口而被悄悄拒绝（soft-deny）→ 运行不中断，以退出码 0 结束，回答走 stdout，被拒绝的提示走 stderr](assets/ch606-agy-p.svg)

<Quiz id="ch606-headless" />

## 这本指南遇到的陷阱

这本指南分两次（11 月、12 月）实际运行过 `agy -p`。2026 年 11 月在 macOS 上用 `agy` 1.4.12，2026 年 12 月 6 日在 Linux 上用 `agy` 1.5.25。12 月建了一个和整理工具文件夹结构相同的临时文件夹，每个实验各运行一次。

先说一件要知道的事。12 月用的 Linux 电脑不能用 auto 模式，所以是以 `default` 模式运行的。不加 `--mode` 时，屏幕上没有任何提示。只有加上 `--mode auto` 时，stderr 才出现“auto 不能用，以 default 模式继续”的警告。[^noauto] 所以没能测到 auto 模式下会怎样。

1. **结果是空的却显示成功——现在仍会出现。** 想看文件夹列表的 shell 命令（`ls`，在终端里输入的命令）被拒绝后，它什么也没回答，以退出码 0 结束。1.4.12 出现了三次，1.5.25 四次全都这样。加上 `--mode accept-edits` 也一样。1.5.25 在 stderr 里留下了“shell 命令需要许可，但无法询问，所以拒绝了”的提示。[^denied]
   - 要做的事：结果是空的，就先读 stderr 的提示。也要确认结果文件是否真的生成了。
2. **以前的解决办法不管用了——有变化。** 在 1.4.12 里，加上 `--mode accept-edits`，再加一句“不要用 shell 命令，只读取文件”，全部成功了。在 1.5.25 里，同样的命令没有出文件列表的表格。它给出“没有查看文件夹列表的工具”这个理由，并说只要允许 `ls` 或告诉它文件名，就会做出表格。不加 `--mode`、用同样的话运行时，也是同样的回答。两次的退出码都是 0。
   - 要做的事：只在这次运行里允许需要的那一个命令（见下面的命令）。
   - 不要用允许一切的 `--dangerously-skip-permissions` 选项。
3. **在没有信任的文件夹里拒绝读写——这次没出现。** 在 1.4.12 里，练习文件夹里连读写文件都被拒绝过。在 1.5.25 里，即使在没有登记为信任的临时文件夹里，读取文件和写新文件也都成功了（测了一次）。
   - 要做的事：即便如此，也不要在不清楚内容的文件夹里运行 `agy`。
4. **回答漏掉的文件——这次没出现。** 在 1.4.12 里，notes 文件夹里整理好的 3 个文件中，临时会议的会议记录从表格里漏掉了，反而列进了空文件 `.gitkeep`。在 1.5.25 里，3 个都正确列出来了（测了一次）。
   - 要做的事：对过一次不代表总是对的。确认范围要自己数。

1.4.12 和 1.5.25 的差别是版本造成的，还是 macOS 和 Linux 的差别造成的，我们没能分清。

::: details 详细说明（点击展开）
- 官方文档建议自动运行时用 `--mode` 把模式定下来。[^pin] 不过在 12 月的 Linux 电脑上，就算定了 `--mode auto`，也会带着警告以 default 模式运行。[^noauto]
- 在 1.5.25 里加上 `--mode default`，会出现“不认识的值”的警告。`--mode` 能用的值是 `accept-edits`、`auto`、`plan`。
- 我们没有用允许一切的 `--dangerously-skip-permissions`。官方文档也建议用缩小了范围的允许规则。[^skip]
:::

照着做时请用这个命令。12 月在临时文件夹里用 `agy` 1.5.25 运行了同样的请求。

```bash
cd ~/hello-ai-practice/organizer
agy -p "列出 notes 文件夹的文件，并用一行告诉我每个文件是用哪个模板（templates 里的哪一个）写的。不要修改文件。回答要简短，只用表格。" --settings '{"permissions":{"allow":["command(ls)"]}}'
```

- 像这样以 `--` 开头的字叫作**选项**。加在命令后面，改变运行方式。
- `--settings '…'` 是只给这次运行加设置的选项。不会保存到设置文件里。[^settings]
- 里面的 `"allow":["command(ls)"]` 意思是只允许以 `ls` 开头的命令，不用询问。[^perm] 在 default 模式下，其他 shell 命令仍然需要许可（这本指南没有另外测这种组合）。

结果：[agy -p 输出（1.5.25，Linux）](/practice/zh-hans/notes/results/antigravity/ch6-agy-p-output-1.5.25.txt)（临时文件夹的路径换成了 `<临时文件夹>`）· [11 月的结果（1.4.12，macOS）](/practice/zh-hans/notes/results/antigravity/ch6-agy-p-output.txt)（用 `--mode accept-edits` 和“不要用 shell 命令”这句话运行，我电脑里的路径换成了 `~`）

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 运行一次 | `claude -p` | `codex exec` | `agy -p` |
| 默认写文件 | 需要许可 | 只读 | 工作文件夹内自动（文档） |
| 被拦住时 | 拒绝 | 暂停 | 悄悄拒绝，退出码 0 |

出处：这本指南的整理（各个工具的终端章节和实践）

<Quiz id="ch606-pitfalls" />

## 继续对话和用量

终端里的对话记录是**按运行时所在的文件夹**分开的。[^per-folder] 用 `agy -c` 可以直接接上那个文件夹的最后一次对话，也可以用 `/resume` 选择后接着做。[^resume] `/rewind`（或 `/undo`）会把对话退回到前面的消息（[第4章](04-permissions-undo.md)）。文件会不会也跟着退回，官方文档里没有写，所以文件请相信 Git 的记录。

用量用 `/usage` 查看。[^usage]

<Quiz id="ch606-resume" />

## 通过视频了解更多

这是公司自己制作的介绍视频。画面和功能名称，可能和这一章的说明不同。

> 下面的视频全部是**英文**。在 YouTube 视频的设置（齿轮）→字幕→**自动翻译→中文（简体）**，就能看到中文字幕。视频会直接在这个页面里播放。

**[Google Antigravity CLI Full Walkthrough](https://www.youtube.com/watch?v=am0lg5-ofvQ)** · Google Antigravity · 适合想从头浏览一遍在终端里用的 Antigravity CLI 的人（2026年5月，7分钟）

<YouTube id="am0lg5-ofvQ" title="Google Antigravity CLI Full Walkthrough" />

## 亲自试一试

1. 确认官方文档的安装命令和上面的命令一样之后再安装（已经有的话，运行 `agy --version`）。
2. 在整理工具文件夹里打开一次交互式 `agy`，被问到是否信任文件夹时回答。
3. 运行上面的 `agy -p`（只允许 `ls`），把表里的文件数和 notes 文件夹对着数一数。
4. 如果结果是空的，读 stderr 里的拒绝提示，确认是什么被拦住了。

**连续任务**：第7章会整理费用·数据·安全，并决定怎么搭配使用三个工具。

## 整理

- `agy` 是交互式，`agy -p` 是运行一次就结束。对话记录按文件夹分开。
- 在 `-p` 下，需要许可的事会被悄悄拒绝，退出码是 0。要亲自确认结果文件。
- 从 1.5.7 起，默认运行模式是 auto。围栏会自动打开，安全的命令不会询问。
- auto 不能用时，会以 default 模式运行。在这本指南的 Linux 电脑（1.5.25）上，不加 `--mode` 就没有任何提示。
- shell 命令被拦住时，用 `--settings` 只在这次运行里允许需要的那一个命令。回答的范围要自己数。

## 术语整理

| 术语 | 中文名称 | 一句话解释 |
|---|---|---|
| Headless | 无界面模式 | 不打开对话界面，运行一次的方式 |
| Soft-deny | 软拒绝 | 不中断运行，只悄悄拒绝那个动作 |
| Workspace trust | 工作区信任 | 把这个文件夹登记为信任的步骤 |
| Exit code | 退出码 | 程序结束时留下的成功·失败编号 |

<ChapterDone :chapter="606" />

下一章：[第7章. 费用·数据·安全，以及选择三个工具](07-safety-choose.md)

[^howrun]: 这一章是根据 2026 年 11 月 1 日确认的 Antigravity 官方文档，以及在 macOS 上运行 `agy` 1.4.12 的结果写的。2026 年 12 月 6 日又重新确认了官方文档，改正了有变化的地方。这本指南是在另一个实践用的 AI 工具里调用并运行了 `agy`。2026 年 11 月 1 日时，官方 FAQ 说个人套餐不支持这种用法；12 月 6 日再看时，从其他工具调用未经修改的 `agy` 已经改为允许（[第7章](07-safety-choose.md)）。同一天，我们在 Linux 上用 `agy` 1.5.25 重新做了「陷阱」一节的实验。
[^install]: Antigravity 官方文档，《Get started》。"curl -fsSL https://antigravity.google/cli/install.sh | bash" https://antigravity.google/docs/getting-started （确认日期 2026-11-01）
[^tui]: Antigravity 官方文档，《Get started》。"| `agy` | Launches the interactive TUI in the current directory. |" https://antigravity.google/docs/getting-started （确认日期 2026-11-01）
[^keyring]: Antigravity 官方文档，《Authenticate》。"If a valid token profile is found, the CLI authenticates your session silently without opening a browser." https://antigravity.google/docs/install （确认日期 2026-11-01）
[^trust]: Antigravity 官方文档，《Get started》。"**Workspace trust**: Confirm that you trust the repository directory before the agent begins file indexing." https://antigravity.google/docs/getting-started （确认日期 2026-11-01）
[^cycle]: Antigravity 官方文档，《Choose an execution mode》。"Press Shift + Tab inside the prompt box to cycle through the active sequence: `default` > `accept-edits` > `auto` > `plan` > `default`." https://antigravity.google/docs/cli/modes （确认日期 2026-11-01）
[^modes]: Antigravity 官方文档，《Choose an execution mode》。"| `default` | Pauses for interactive diff review before modifying or creating files, and asks before running terminal commands. | Standard development, reviewing sensitive code changes, and careful refactoring. |" / "| `accept-edits` | Automatically approves file creations and edits inside your workspace, but still asks before running terminal commands. | Rapid prototyping, iterating on trusted code, and reducing file-edit interruptions. |" https://antigravity.google/docs/cli/modes （确认日期 2026-11-01）
[^auto-default]: Antigravity 官方文档，《Choose an execution mode》。"Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" https://antigravity.google/docs/cli/modes （确认日期 2026-12-06）
[^auto-row]: Antigravity 官方文档，《Choose an execution mode》。"Automatically approves workspace file edits" / "`auto` mode enables the terminal sandbox automatically" / "Any command that needs to run outside the terminal sandbox is automatically evaluated before execution." / "Safe, reversible commands (such as workspace build, test, lint, and format commands) run automatically" https://antigravity.google/docs/cli/modes （确认日期 2026-12-06）
[^headless]: Antigravity 官方文档，《Headless mode》。"Headless mode (also called print mode) sends a single prompt to the agent, streams or returns the response, and exits." / "There is no interactive prompt in headless mode, so tools that would normally ask for confirmation are handled by policy." https://antigravity.google/docs/cli/headless （确认日期 2026-11-01）
[^stdout]: Antigravity 官方文档，《Headless mode》。"Diagnostics—errors, authentication prompts, progress, and permission notices—go to `stderr`." https://antigravity.google/docs/cli/headless （确认日期 2026-11-01）
[^policy]: Antigravity 官方文档，《Headless mode》。"In `default` mode, actions such as shell commands default to **Ask**" https://antigravity.google/docs/cli/headless （确认日期 2026-12-06）
[^headless-auto]: Antigravity 官方文档，《Headless mode》。"if `agentMode` isn't set, `agy -p` runs in `auto` mode where `auto` mode is available, and in `default` mode otherwise" https://antigravity.google/docs/cli/headless （确认日期 2026-12-06）
[^pin]: Antigravity 官方文档，《Headless mode》。"pass `--mode` or set `agentMode` to pin a mode in CI pipelines." https://antigravity.google/docs/cli/headless （确认日期 2026-12-06）
[^soft]: Antigravity 官方文档，《Headless mode》。"Any tool action that requires approval it can't obtain in headless mode is soft-denied" / "the run continues, exits `0`, and prints a notice to `stderr`" https://antigravity.google/docs/cli/headless （确认日期 2026-12-06）
[^skip]: Antigravity 官方文档，《Headless mode》。"**Warning:** `--dangerously-skip-permissions` approves all tool calls, including file writes and command execution. Prefer scoped `permissions.allow` rules unless you fully trust the prompt and environment." https://antigravity.google/docs/cli/headless （确认日期 2026-11-01）
[^per-folder]: Antigravity 官方文档，《Managing conversations》。"When you launch `agy` from a specific directory, the agent only displays and resumes sessions associated with that specific local repository or subdirectory." https://antigravity.google/docs/cli/conversations （确认日期 2026-11-01）
[^resume]: Antigravity 官方文档，《Managing conversations》。"Antigravity CLI supports both an interactive **Session Picker** TUI overlay and direct command-line flags (`agy -c` / `agy --continue`) to resume threads instantly based on your active workspace." https://antigravity.google/docs/cli/conversations （确认日期 2026-11-01）
[^usage]: Antigravity 官方文档，《Model quotas (/usage)》。"Antigravity CLI provides the `/usage` command (alias `/quota`) to help you monitor your resource consumption." https://antigravity.google/docs/cli/commands/usage （确认日期 2026-11-01）
[^noauto]: 这是这本指南 2026 年 12 月 6 日在 Linux 上运行 `agy` 1.5.25 的结果。加上 `--mode auto` 后，stderr 出现了 `warning: --mode auto is not available: AppArmor restricts unprivileged user namespaces (…); continuing in the default mode.`。不加 `--mode` 时，屏幕上什么也没出现，只有 `agy` 的记录文件里留下了 `auto mode is unavailable because the terminal sandbox is unavailable, falling back to default`。
[^denied]: 这是这本指南 2026 年 12 月 6 日在 Linux 上运行 `agy` 1.5.25 的结果。stdout 是空的，stderr 出现了 `jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied. Add an allow-rule under permissions.allow in settings.json (e.g. command(<target>)).`。退出码是 0。
[^settings]: `agy --help`（1.5.25）里 `--settings` 的说明。`Settings for this session only, never saved: a JSON object of settings.json keys, inline or as a file path`（确认日 2026-12-06）
[^perm]: Antigravity 官方文档，《Permissions》。"Every sensitive operation the agent performs is represented as a **permission resource** formatted as `action(target)`." / "Matches command prefixes word-by-word literally by default on POSIX shells." https://antigravity.google/docs/permissions （确认日 2026-12-06）
