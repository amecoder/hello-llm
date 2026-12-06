# Chapter 6. Using It in the Terminal — `agy -p` and Silent Denials

<Badge type="info" text="Optional" /> Read this when you need it. You can skip it and still follow the later chapters.

> **One-line summary**: `agy` is Antigravity's terminal program, and `agy -p "task"` runs once and exits.
> With `-p`, actions that need permission are **silently denied**. Yet the **exit code** (the number a program leaves when it finishes) is still **0 (success)**, so it is easy to mistake an empty result for success.

The **terminal** is a window where you control the computer by typing commands as text. **If you are new to the terminal, you can skip this chapter.** If you want to learn more about the terminal, see [Claude Code Chapter 10](../20-claude-code/10-terminal.md) (optional).

The results in this chapter come from this guide actually running `agy` 1.4.12 on macOS in November 2026 and `agy` 1.5.25 on Linux on December 6. The December computer could not use auto mode, so there are no auto-mode results (see "Pitfalls" below). Your results may differ on your computer. When you follow along, run **`agy` directly in your terminal**.[^howrun]

## Installing and Getting Started

Here is the install command for macOS and Linux.[^install]

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

This command downloads an installer from the internet and runs it right away. **Check that it matches the official docs (antigravity.google/docs) word for word before you run it.** The command for Windows is also in the official docs.

Move into the organizer folder and type `agy` to open the chat screen.[^tui] The `cd` on the first line below is the command that moves into that folder. If you already signed in on the app, it signs you in right away without opening a browser.[^keyring]

On your first run, it asks **whether you trust this folder** (Workspace trust, the step that registers a folder as trusted).[^trust] You made the organizer folder yourself, so you can answer that you trust it.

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

If auto is not available, it starts in `default` mode. In that case, it asks before writing files, running commands, or using web tools, and the fence is off ([Chapter 4](04-permissions-undo.md)). The Linux computer this guide used in December could not turn on the fence either, so auto was not available.[^noauto]

<Quiz id="ch606-modes" />

## `agy -p` — Ask Once and Exit

`-p` sends a single request, gets the answer, and exits. Because there is no prompt window, actions that need permission are handled according to preset rules.[^headless] The text a program puts out goes two ways.[^stdout]

- **Standard output** (stdout, "standard out"): the answer itself. For example, the table of files you asked for.
- **Side channel** (stderr, "standard error"): progress and errors. For example, a notice that a shell command was denied.

In the terminal window, you usually see both together. Don't be surprised if the answer and notices look mixed.

If you don't set a mode, `-p` also runs in auto mode from 1.5.7 on. It runs in default mode only when auto is not available.[^headless-auto] In any mode, an action that needs permission it cannot get is **silently denied** (soft-deny). In default mode, shell commands default to "Ask," so they get denied this way.[^policy] A silent denial does not stop the run; it finishes with **exit code 0** and only reports what was blocked to stderr.[^soft]

![How agy -p runs: request → auto mode (the fence turns on) → reads and writes in the folder and commands inside the fence run → a command outside the fence runs if it is safe and reversible; otherwise there is no prompt window, so it is silently denied (soft-deny) → the run doesn't stop and ends with exit code 0, with the answer on stdout and the denial notice on stderr](assets/ch606-agy-p.svg)

<Quiz id="ch606-headless" />

## Pitfalls We Ran Into

This guide has actually run `agy -p` on two occasions (November and December). In November 2026 we used `agy` 1.4.12 on macOS, and on December 6, 2026 we used `agy` 1.5.25 on Linux. In December we made a temporary folder shaped like the organizer folder and ran each experiment once.

One thing to know first. On the Linux computer we used in December, auto mode was not available, so `agy` ran in `default` mode. Without `--mode`, nothing on screen said so. Only when we added `--mode auto` did a warning appear on stderr saying auto was unavailable and it would continue in default mode.[^noauto] So we could not measure what happens in auto mode.

1. **Empty result, yet success — still happens.** When a shell command (`ls`, a command you type in the terminal) for listing the folder was denied, `agy` gave no answer at all and ended with exit code 0. This happened three times on 1.4.12 and in all four tries on 1.5.25. Adding `--mode accept-edits` did not change it. On 1.5.25, stderr carried a notice saying a shell command needed permission it could not ask for, so it was denied.[^denied]
   - What to do: If the result is empty, read the notice on stderr first. Also check whether the output file was actually created.
2. **The old fix no longer works — changed.** On 1.4.12, adding `--mode accept-edits` and the sentence "Do not use shell commands; only read files" made every run succeed. On 1.5.25 the same command produced no file-list table. Instead it gave the reason that there was no tool for listing a folder, and said it would make the table if we allowed `ls` or gave the file names. Running the same sentence without `--mode` gave the same answer. Both times the exit code was 0.
   - What to do: Allow just the one command you need, for this run only (command below).
   - Do not use the `--dangerously-skip-permissions` option, which approves everything.
3. **Reads and writes denied in an untrusted folder — not seen this time.** On 1.4.12, even reading and writing files in the practice folder were denied once. On 1.5.25, reading a file and writing a new one succeeded even in a temporary folder we had not registered as trusted (measured once).
   - What to do: Still, don't run `agy` in a folder whose contents you don't know.
4. **A file missing from the answer — not seen this time.** On 1.4.12, out of the 3 organized files in the notes folder, the ad-hoc meeting notes were missing from the table and the empty file `.gitkeep` was listed instead. On 1.5.25 all 3 came out correctly (measured once).
   - What to do: Being right once doesn't mean it will always be right. Count the items yourself to verify the scope.

We could not tell whether the differences between 1.4.12 and 1.5.25 come from the version or from macOS versus Linux.

::: details More details (click to expand)
- The official docs recommend setting the mode with `--mode` when you run it automatically.[^pin] But on the December Linux computer, even `--mode auto` ran in default mode, with a warning.[^noauto]
- On 1.5.25, adding `--mode default` printed an "unrecognized value" warning. The values `--mode` accepts are `accept-edits`, `auto`, and `plan`.
- We did not use `--dangerously-skip-permissions`, which approves everything. The official docs also recommend narrowly scoped allow rules.[^skip]
:::

Use this command when you follow along. In December we ran the same request in a temporary folder with `agy` 1.5.25.

```bash
cd ~/hello-ai-practice/organizer
agy -p "Show the list of files in the notes folder, and tell me in one line each which template (from templates) each file uses. Do not modify any files. Keep the answer short, as a table only." --settings '{"permissions":{"allow":["command(ls)"]}}'
```

- Text like this that starts with `--` is called an **option**. You add it after a command to change how it runs.
- `--settings '…'` adds settings for this run only. They are not saved to the settings file.[^settings]
- The `"allow":["command(ls)"]` inside it means "allow, without asking, only commands that start with `ls`."[^perm] In default mode, other shell commands still need permission (this guide did not measure this combination separately).

Result: [agy -p output (1.5.25, Linux)](/practice/en/notes/results/antigravity/ch6-agy-p-output-1.5.25.txt) (the temporary folder path replaced with `<temp folder>`) · [November result (1.4.12, macOS)](/practice/en/notes/results/antigravity/ch6-agy-p-output.txt) (run with `--mode accept-edits` and the "Do not use shell commands" sentence; paths on our computer replaced with `~`)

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
3. Run the `agy -p` command above (allowing only `ls`) and count whether the number of files in the table matches the notes folder.
4. If the result is empty, read the denial notice in stderr to see what was blocked.

**Up next**: In Chapter 7, we cover cost, data, and safety, and decide how to use the three tools together.

## Summary

- `agy` is interactive; `agy -p` runs once and exits. Chat history is kept per folder.
- In `-p`, actions that need permission are silently denied with exit code 0. Always check the output files yourself.
- From 1.5.7 on, the default execution mode is auto. The fence turns on automatically, and safe commands run without asking.
- If auto is not available, `agy` runs in default mode. On this guide's Linux computer (1.5.25), nothing told us so unless we added `--mode`.
- If a shell command is blocked, use `--settings` to allow just the one command you need, for this run only. Count the scope of the answer yourself.

## Glossary

| Term | One-line meaning |
|---|---|
| Headless | Running once without an interactive chat screen |
| Soft-deny | Silently denying just that action without stopping the run |
| Workspace trust | The step where you register that you trust this folder |
| Exit code | The success or failure number a program leaves when it finishes |

<ChapterDone :chapter="606" />

Next chapter: [Chapter 7. Cost, Data, Safety, and Choosing Among the Three Tools](07-safety-choose.md)

[^howrun]: This chapter is based on the Antigravity official docs checked on November 1, 2026, and results from running `agy` 1.4.12 on macOS. It was updated after we checked the official docs again on December 6, 2026. For this guide's hands-on practice, `agy` was called from inside another AI tool. On November 1, 2026, the official FAQ said this kind of use was not supported on individual plans. When we checked again on December 6, calling an unmodified `agy` from another tool had become allowed ([Chapter 7](07-safety-choose.md)). The same day, we reran the experiments in the "Pitfalls" section with `agy` 1.5.25 on Linux.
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
[^noauto]: Result of this guide running `agy` 1.5.25 on Linux on December 6, 2026. With `--mode auto`, stderr showed `warning: --mode auto is not available: AppArmor restricts unprivileged user namespaces (…); continuing in the default mode.` Without `--mode`, nothing appeared on screen, and only `agy`'s log file recorded `auto mode is unavailable because the terminal sandbox is unavailable, falling back to default`.
[^denied]: Result of this guide running `agy` 1.5.25 on Linux on December 6, 2026. stdout was empty and stderr showed `jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied. Add an allow-rule under permissions.allow in settings.json (e.g. command(<target>)).` The exit code was 0.
[^settings]: The `--settings` description in `agy --help` (1.5.25). `Settings for this session only, never saved: a JSON object of settings.json keys, inline or as a file path` (checked 2026-12-06)
[^perm]: Antigravity official docs, "Permissions". "Every sensitive operation the agent performs is represented as a **permission resource** formatted as `action(target)`." / "Matches command prefixes word-by-word literally by default on POSIX shells." https://antigravity.google/docs/permissions (checked 2026-12-06)
