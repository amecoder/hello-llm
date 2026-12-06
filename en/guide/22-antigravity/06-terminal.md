# Chapter 6. Using It in the Terminal — `agy -p` and Silent Denials

<Badge type="info" text="Optional" /> Read this when you need it. You can skip it and still follow the later chapters.

> **One-line summary**: `agy` is Antigravity's terminal program, and `agy -p "task"` runs once and exits.
> With `-p`, actions that need permission are **silently denied**. Yet the **exit code** (the number a program leaves when it finishes) is still **0 (success)**, so it is easy to mistake an empty result for success.

The **terminal** is a window where you control the computer by typing commands as text. **If you are new to the terminal, you can skip this chapter.** If you want to learn more about the terminal, see [Claude Code Chapter 10](../20-claude-code/10-terminal.md) (optional).

The results in this chapter come from this guide actually running `agy` 1.4.12 on macOS in November 2026. The current version uses a different default execution mode (see "Execution Modes" below), so your results may differ. When you follow along, run **`agy` directly in your terminal**.[^howrun]

## Installing and Getting Started

Here is the install command for macOS and Linux.[^install]

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

This command downloads an installer from the internet and runs it right away. **Check that it matches the official docs (antigravity.google/docs) word for word before you run it.** The command for Windows is also in the official docs.

Move into the organizer folder and type `agy` to open the chat screen.[^tui] The `cd` on the first line below is the command that moves into that folder. If you already signed in on the app, it signs you in right away without opening a browser.[^keyring]

On your first run, it asks **whether you trust this folder** (Workspace trust, the step that registers a folder as trusted).[^trust] You made the organizer folder yourself, so you can answer that you trust it. Answering this way should help you avoid one of the denial pitfalls that come later (our estimate).

```bash
cd ~/hello-ai-practice/organizer
agy
```

<Quiz id="ch606-install" />

## Execution Modes

In interactive `agy`, press Shift+Tab to switch execution modes.[^cycle]

| Mode | File edits | Running commands |
|---|---|---|
| `default` | Shows changes and asks | Ask |
| `accept-edits` | Automatic inside the working folder | Ask |
| `auto` | Automatic inside the working folder | Automatic inside the fence; judged on its own outside |

Source: Antigravity official docs (excerpted)[^modes]

Starting with `agy` 1.5.7, it **starts in `auto` mode** if your account and computer support it.[^auto-default] Auto mode turns on the fence that contains commands automatically. Commands that need to step outside the fence run without asking if they are safe and reversible; otherwise, it asks.[^auto-row]

If auto is not available, it starts in `default` mode. In that case, it asks before writing files, running commands, or using web tools, and the fence is off ([Chapter 4](04-permissions-undo.md)).

<Quiz id="ch606-modes" />

## `agy -p` — Ask Once and Exit

`-p` sends a single request, gets the answer, and exits. Because there is no prompt window, actions that need permission are handled according to preset rules.[^headless] The text a program puts out goes two ways.[^stdout]

- **Standard output** (stdout, "standard out"): the answer itself. For example, the table of files you asked for.
- **Side channel** (stderr, "standard error"): progress and errors. For example, a notice that a shell command was denied.

In the terminal window, you usually see both together. Don't be surprised if the answer and notices look mixed.

If you don't set a mode, `-p` also runs in auto mode from 1.5.7 on. It runs in default mode only when auto is not available.[^headless-auto] In any mode, an action that needs permission it cannot get is **silently denied** (soft-deny). In default mode, shell commands default to "Ask," so they get denied this way.[^policy] A silent denial does not stop the run; it finishes with **exit code 0** and only reports what was blocked to stderr.[^soft]

![How agy -p runs: request → auto mode (the fence turns on) → reads and writes in the folder and commands inside the fence run → a command outside the fence runs if it is safe and reversible; otherwise there is no prompt window, so it is silently denied (soft-deny) → the run doesn't stop and ends with exit code 0, with the answer on stdout and the denial notice on stderr](assets/ch606-agy-p.svg)

<Quiz id="ch606-headless" />

## Four Pitfalls We Ran Into

Here is what actually happened while running `agy -p` several times in the organizer folder with `agy` 1.4.12 in November 2026. Back then, the default mode was `default`. In auto mode, the default in the current version, safe commands just run inside the fence, so denials like item 1 may happen less often (this guide has not measured it again).

1. **Empty result, yet success.** The agent tried to run a shell command (`ls`, a command you type in the terminal) to see the folder list and got denied. Then **it finished without creating anything.** The exit code was 0. This happened three times.
   - What to do: Always check whether the output file was actually created.
2. **Reading and writing also denied in an untrusted folder.** In the practice folder, even writing and reading files were denied at one point. The likely cause is that this folder had not yet been registered as a "trusted folder" (our estimate).[^trusted]
   - What to do: Open interactive `agy` once and answer that you trust the folder.[^trusted]
3. **The fix: one mode flag + one sentence (as of 1.4.12).** Adding `--mode accept-edits` at the end of the command and putting "Do not use shell commands; only read and write files" at the end of the request made every run succeed.
   - In the current version, adding `--mode accept-edits` may actually block shell commands more than the default auto mode does. accept-edits asks before running commands, so in `-p` shell commands get quietly denied.[^modes] The official docs only recommend that you set the mode with `--mode` when you run it automatically.[^pin]
   - Do not use the `--dangerously-skip-permissions` option, which approves everything.
   - Text like this that starts with `--` is called an **option**. You add it after a command to change how it runs. `--mode accept-edits` means "run in the `accept-edits` mode from the table above." You can see it at the very end of the command below.
4. **A file missing from the answer.** In read-only mode, we asked for a table of the files in the notes folder. There were 3 organized files (weekly meeting notes, ad-hoc meeting notes, weekly retrospective). But **the ad-hoc meeting notes were missing** from the table and the empty file `.gitkeep` was listed instead.
   - What to do: Count the items yourself to verify the scope.

::: details More details (click to expand)
- Item 2: The official docs say files inside the working folder are allowed automatically. Yet they were denied, so we guessed, as above, that registering a trusted folder was the cause.[^trusted]
- Item 3: We did not use `--dangerously-skip-permissions`, which approves everything. The official docs also recommend narrowly scoped allow rules.[^skip]
:::

Here is the actual command we ran (`agy` 1.4.12).

```bash
cd ~/hello-ai-practice/organizer
agy -p "Show the list of files in the notes folder, and tell me in one line each which template (from templates) each file uses. Do not modify any files. Keep the answer short, as a table only. Do not use shell commands; only read files." --mode accept-edits
```

Result: [agy -p output](/practice/en/notes/results/antigravity/ch6-agy-p-output.txt) (paths on our computer replaced with `~`)

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| One-shot run | `claude -p` | `codex exec` | `agy -p` |
| Default file writes | Needs permission | Read-only | Automatic in working folder (per docs) |
| When blocked | Denies | Stops | Silently denies, exit code 0 |

Source: Summary from this guide (each tool's terminal chapter and hands-on runs)

<Quiz id="ch606-pitfalls" />

## Resuming and Checking Usage

Chat history in the terminal is kept **separately for each folder where you ran `agy`**.[^per-folder] Use `agy -c` to immediately continue the last conversation in that folder, or `/resume` to pick one from a list.[^resume] `/rewind` (or `/undo`) rolls the conversation back to an earlier message ([Chapter 4](04-permissions-undo.md)). The official docs do not say whether files are also rolled back, so rely on your Git history for files.

Check your usage with `/usage`.[^usage]

<Quiz id="ch606-resume" />

## Watch and Learn More

These are official intro videos made by the company. The screens and feature names may differ from the explanations in this chapter.

> All the videos below are in **English**. If you need subtitles in another language, click Settings (gear icon) on the YouTube video → Subtitles/CC → **Auto-translate**. The videos play right inside this page.

**[Google Antigravity CLI Full Walkthrough](https://www.youtube.com/watch?v=am0lg5-ofvQ)** · Google Antigravity · For those who want a full walk-through of the Antigravity CLI used in the terminal (May 2026, 7 min)

<YouTube id="am0lg5-ofvQ" title="Google Antigravity CLI Full Walkthrough" />

## Try It Yourself

1. Check that the install command above matches the official docs, then install it (or run `agy --version` if you already have it).
2. Open interactive `agy` once in the organizer folder and confirm that you trust the folder when asked.
3. Run the read-only `agy -p` command above and count whether the number of files in the table matches the notes folder.
4. If the result is empty, read the denial notice in stderr to see what was blocked.

**Up next**: In Chapter 7, we cover cost, data, and safety, and decide how to use the three tools together.

## Summary

- `agy` is interactive; `agy -p` runs once and exits. Chat history is kept per folder.
- In `-p`, actions that need permission are silently denied with exit code 0. Always check the output files yourself.
- From 1.5.7 on, the default execution mode is auto. The fence turns on automatically, and safe commands run without asking.
- In 1.4.12, file actions were also blocked in an untrusted folder. Register the folder as trusted ahead of time.
- Adding the sentence "Do not use shell commands" reduced stops caused by denials. Count the scope of the answer yourself.

## Glossary

| Term | One-line meaning |
|---|---|
| Headless | Running once without an interactive chat screen |
| Soft-deny | Silently denying just that action without stopping the run |
| Workspace trust | The step where you register that you trust this folder |
| Exit code | The success or failure number a program leaves when it finishes |

<ChapterDone :chapter="606" />

Next chapter: [Chapter 7. Cost, Data, Safety, and Choosing Among the Three Tools](07-safety-choose.md)

[^howrun]: This chapter is based on the Antigravity official docs checked on November 1, 2026, and results from running `agy` 1.4.12 on macOS. It was updated after we checked the official docs again on December 6, 2026. For this guide's hands-on practice, `agy` was called from inside another AI tool. On November 1, 2026, the official FAQ said this kind of use was not supported on individual plans. When we checked again on December 6, calling an unmodified `agy` from another tool had become allowed ([Chapter 7](07-safety-choose.md)).
[^install]: Antigravity official docs, "Get started". "curl -fsSL https://antigravity.google/cli/install.sh | bash" https://antigravity.google/docs/getting-started (checked on 2026-11-01)
[^tui]: Antigravity official docs, "Get started". "| `agy` | Launches the interactive TUI in the current directory. |" https://antigravity.google/docs/getting-started (checked on 2026-11-01)
[^keyring]: Antigravity official docs, "Authenticate". "If a valid token profile is found, the CLI authenticates your session silently without opening a browser." https://antigravity.google/docs/install (checked on 2026-11-01)
[^trust]: Antigravity official docs, "Get started". "**Workspace trust**: Confirm that you trust the repository directory before the agent begins file indexing." https://antigravity.google/docs/getting-started (checked on 2026-11-01)
[^cycle]: Antigravity official docs, "Choose an execution mode". "Press Shift + Tab inside the prompt box to cycle through the active sequence: `default` > `accept-edits` > `auto` > `plan` > `default`." https://antigravity.google/docs/cli/modes (checked on 2026-11-01)
[^modes]: Antigravity official docs, "Choose an execution mode". "| `default` | Pauses for interactive diff review before modifying or creating files, and asks before running terminal commands. | Standard development, reviewing sensitive code changes, and careful refactoring. |" / "| `accept-edits` | Automatically approves file creations and edits inside your workspace, but still asks before running terminal commands. | Rapid prototyping, iterating on trusted code, and reducing file-edit interruptions. |" https://antigravity.google/docs/cli/modes (checked on 2026-11-01)
[^auto-default]: Antigravity official docs, "Choose an execution mode". "Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" https://antigravity.google/docs/cli/modes (checked on 2026-12-06)
[^auto-row]: Antigravity official docs, "Choose an execution mode". "Automatically approves workspace file edits" / "`auto` mode enables the terminal sandbox automatically" / "Any command that needs to run outside the terminal sandbox is automatically evaluated before execution." / "Safe, reversible commands (such as workspace build, test, lint, and format commands) run automatically" https://antigravity.google/docs/cli/modes (checked on 2026-12-06)
[^headless]: Antigravity official docs, "Headless mode". "Headless mode (also called print mode) sends a single prompt to the agent, streams or returns the response, and exits." / "There is no interactive prompt in headless mode, so tools that would normally ask for confirmation are handled by policy." https://antigravity.google/docs/cli/headless (checked on 2026-11-01)
[^stdout]: Antigravity official docs, "Headless mode". "Diagnostics—errors, authentication prompts, progress, and permission notices—go to `stderr`." https://antigravity.google/docs/cli/headless (checked on 2026-11-01)
[^policy]: Antigravity official docs, "Headless mode". "In `default` mode, actions such as shell commands default to **Ask**" https://antigravity.google/docs/cli/headless (checked on 2026-12-06)
[^headless-auto]: Antigravity official docs, "Headless mode". "if `agentMode` isn't set, `agy -p` runs in `auto` mode where `auto` mode is available, and in `default` mode otherwise" https://antigravity.google/docs/cli/headless (checked on 2026-12-06)
[^pin]: Antigravity official docs, "Headless mode". "pass `--mode` or set `agentMode` to pin a mode in CI pipelines." https://antigravity.google/docs/cli/headless (checked on 2026-12-06)
[^soft]: Antigravity official docs, "Headless mode". "Any tool action that requires approval it can't obtain in headless mode is soft-denied" / "the run continues, exits `0`, and prints a notice to `stderr`" https://antigravity.google/docs/cli/headless (checked on 2026-12-06)
[^skip]: Antigravity official docs, "Headless mode". "**Warning:** `--dangerously-skip-permissions` approves all tool calls, including file writes and command execution. Prefer scoped `permissions.allow` rules unless you fully trust the prompt and environment." https://antigravity.google/docs/cli/headless (checked on 2026-11-01)
[^per-folder]: Antigravity official docs, "Managing conversations". "When you launch `agy` from a specific directory, the agent only displays and resumes sessions associated with that specific local repository or subdirectory." https://antigravity.google/docs/cli/conversations (checked on 2026-11-01)
[^resume]: Antigravity official docs, "Managing conversations". "Antigravity CLI supports both an interactive **Session Picker** TUI overlay and direct command-line flags (`agy -c` / `agy --continue`) to resume threads instantly based on your active workspace." https://antigravity.google/docs/cli/conversations (checked on 2026-11-01)
[^usage]: Antigravity official docs, "Model quotas (/usage)". "Antigravity CLI provides the `/usage` command (alias `/quota`) to help you monitor your resource consumption." https://antigravity.google/docs/cli/commands/usage (checked on 2026-11-01)
[^trusted]: Antigravity official docs, "CLI commands". "| **`trustedWorkspaces`** | string\[\] | `[]` | Folders you chose to trust when the CLI asked. The CLI adds entries for you. |" https://antigravity.google/docs/cli/reference (checked on 2026-11-01)
