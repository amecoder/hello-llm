# Chapter 2. Installing the App and First Cleanup — Opening a Folder as a Project

<Badge type="tip" text="Required" /> Read this to follow this stage.

> **One-line summary**: Install the Antigravity app, sign in with your Google Account, and open your organizer folder as a **Project**.
> Start by assigning tasks in **Planning mode** (plan first), read the plan, and click **Proceed** to run it.

This guide has not yet been tested on the app screen. Button names on the screen use the exact English names from the official docs. It is fine if your screen looks a little different. Find a button with a similar name and follow along. You can find the results of actually running it in Chapter 3 (running in the terminal).[^tested]

## Installing and Signing In

1. Download the installer for your computer from [antigravity.google/download](https://antigravity.google/download). On macOS, open `Antigravity.dmg` and drag it into the **Applications** folder.[^dmg]
2. Open the app and click **Sign in**. When your browser opens, sign in with your personal Google Account.[^signin]

Your usage limits and available models depend on the plan (Free, Pro, or Ultra) of the account you sign in with ([Chapter 1](01-what-is.md)).

<Quiz id="ch602-install" />

## Opening a Folder as a Project

Agents in the Antigravity app work inside **Projects**. A project defines which folders the agent can touch and what permissions it has.[^projects]

1. Click the **New Project** icon (a folder with a plus sign) in the left sidebar.[^new-project]
2. Click **Add Folder** and choose your organizer folder. A regular folder that is not a Git repository works too.[^new-project]

When you send your first instruction, you choose how the agent works.[^modes]

| Name | What it does |
|---|---|
| Local mode | Work directly in your current folder |
| New worktree mode | Work in a separate, isolated Git workspace |

Source: Antigravity official docs[^modes]

For your organizer folder, choose **Local mode**. It works right in your current folder, so you can find the result files right away.

We cover permissions (what the agent is allowed to do) in Chapter 4. You don't need to change any settings for now.

::: details More details (click to expand)
- New worktree mode only works in a Git repository. You use it when you want a complex task done apart from your current folder.[^worktree]
- A new project starts with **Inherit Global** permissions. In this state, it can read and write all folders in the project.[^inherit]
- On a personal account, the screen layout depends on the role you pick the first time you open the app.[^layout] In the **Knowledge Work** layout, you don't see the Local / New worktree selector, and the agent works right in your current folder.[^knowledge] The Review pane, which shows what changed, does not appear either.[^knowledge-review] To follow this chapter as written, switch to Software Engineering in Settings → General → **Interface Layout**.[^layout]
:::

<Quiz id="ch602-project" />

## Getting a Plan First, Then Proceeding

When you start a new conversation, you choose one of two modes.[^planning]

| Name | What it does | When to use |
|---|---|---|
| Planning mode | Make a plan first, then run it | Tasks you are assigning for the first time |
| Fast mode | Run right away without a plan | Small tasks like renaming a file |

Source: Antigravity official docs (excerpted)[^planning]

At first, we recommend **Planning mode**. When the **Implementation plan** comes out, read it over. If it looks good, click **Proceed** on the plan card in the conversation to continue.[^proceed] This plays the same role as Plan Mode (계획 모드) in Claude Code Chapter 5 and `/plan` in Codex Chapter 4.

When the agent finishes a task, it creates a **Walkthrough** to summarize what changed.[^walkthrough]

![Getting a plan first: request → Planning mode makes a plan first → Implementation plan → read the plan and approve (Proceed on the plan card; with no button, reply proceed) → run → Walkthrough (summary of changes) → check changes in the Review pane](assets/ch602-plan-flow.svg)

At first, it is safe to leave it on **Request review** (waiting for your approval). When the agent makes a plan, it stops and waits until you click Proceed.[^review-mode] You choose how you review work under **Plan Review Policy** in Settings → **General**. On the settings screen, Request review appears as **Always Ask**.[^review-mode]

::: details More details (click to expand)
Even if you pick the opposite option, Always Proceed, the agent will not skip past the plan and start running. The plan card may not have a Proceed button. In that case, reply proceed in the message box to continue.[^always]
:::

<Quiz id="ch602-plan" />

## Assigning Your First Cleanup

Send the same request you used with the previous two tools.

```
Turn the memo in inbox/meeting-2026-10-27-weekly.txt into meeting minutes and save it as a new file in the notes/ folder.
```

If you want to point out a specific file, you can type `@` and pick it. Pointing to a file does not paste its contents into your prompt. Instead, the agent gets the file path and reads the file when it needs to.[^mention]

You can see the result of running this same request from the terminal (`agy`) in [Chapter 3](03-rules-skills.md). The app and the terminal use the same agent ([Chapter 1](01-what-is.md)).

**Compare the result with the original.** Did all 5 action items make it over? Do the owners and due dates match the memo? Did it make up anything that wasn't in the memo?

<Quiz id="ch602-first" />

## Viewing What Changed

The **Review** pane in the app shows changes in your project's Git repository.[^review] The default view is **Uncommitted** (all changes not yet recorded), so edits you made yourself show up alongside the agent's edits. Pick **Agent Edits** to see only the files the agent modified in this conversation.[^views]

**Git** is a tool that keeps a record of when and how files changed. The Review pane compares this record with your current files and shows the difference. That is why it is handy to turn your organizer folder into a Git repository (a folder with Git records turned on) too.

- If you followed Claude Code Chapter 3 or Codex Chapter 2, it is already a Git repository.
- If not, you don't need to know any Git commands. [Claude Code Chapter 3](../20-claude-code/03-screen-tour.md) shows how to ask the agent, "Turn on change history (Git) for this folder" (optional). This method was checked in Claude Code, so this guide could not confirm whether it works the same way in Antigravity.

The official docs do not mention how the Review pane looks in a folder that does not use Git.

<Quiz id="ch602-review" />

## Try It Yourself

1. Install the app and sign in.
2. Open your organizer folder via New Project → Add Folder.
3. Send the request above in Planning mode, read the plan, and click Proceed.
4. Compare the resulting meeting minutes with the original memo, and check the modified files in the Review pane.

**Up next**: In Chapter 3, we test whether Antigravity follows your rules (`AGENTS.md`) and skills without moving them.

## Summary

- Sign in to the app via Sign in → your personal Google Account.
- Open a folder as a project via New Project → Add Folder. Regular folders work too.
- Start with Planning mode and Request review so you can read the plan before clicking Proceed.
- The Review pane shows Git changes. Use Agent Edits to see only the agent's changes.

## Glossary

| Term | One-line meaning |
|---|---|
| Project | A bundle of folders and permissions where an agent works |
| Planning mode | A mode where the agent makes a plan first before running tasks |
| Implementation plan | A work plan created by the agent |
| Walkthrough | A summary report created after finishing a task |

<ChapterDone :chapter="602" />

Next chapter: [Chapter 3. Rules and Skills — No Need to Move Them](03-rules-skills.md)

[^tested]: This chapter is based on the Antigravity official docs checked on November 1, 2026, and was updated after we checked them again on December 6, 2026. This guide has not yet been tested on the app screen.
[^dmg]: Antigravity official docs, "Get started". "Open the downloaded `Antigravity.dmg` disk image and drag **Antigravity** into your **Applications** folder." https://antigravity.google/docs/getting-started (checked on 2026-11-01)
[^signin]: Antigravity official docs, "Authenticate". "Click **Sign in** to open the browser authentication flow." / "Complete the browser-based OAuth flow using your personal Google Account (Free, Pro, or Ultra plan)." https://antigravity.google/docs/install (checked on 2026-11-01)
[^projects]: Antigravity official docs, "Get started". "Agents operate within **Projects**, which define the repository boundaries, file scopes, and security permissions for your workspaces." https://antigravity.google/docs/getting-started (checked on 2026-11-01)
[^new-project]: Antigravity official docs, "Get started". "Click the **New Project** icon (folder with a plus sign) in the left sidebar." / "Click **Add Folder** to select one or more local Git repositories or working directories." https://antigravity.google/docs/getting-started (checked on 2026-11-01)
[^modes]: Antigravity official docs, "Get started". "**Local mode**: The agent operates directly in your active folders." / "**New worktree mode**: The agent operates in an isolated Git worktree." https://antigravity.google/docs/getting-started (checked on 2026-11-01)
[^worktree]: Antigravity official docs, "Projects". "**New worktree mode**: Creates a new Git worktree for the conversation. Best for complex tasks, keeping your active working folder untouched and preventing parallel subagents from conflicting." https://antigravity.google/docs/projects (checked on 2026-11-01)
[^inherit]: Antigravity official docs, "Projects". "**Settings**: When a project is created, it starts with the **Inherit Global** permission preset, following your global permission settings, with read and write access to all of your project’s folders." https://antigravity.google/docs/projects (checked on 2026-11-01)
[^planning]: Antigravity official docs, "Artifact review". "**Planning mode**: The agent plans thoroughly before executing tasks." / "**Fast mode**: The agent executes tasks directly without a dedicated planning phase." https://antigravity.google/docs/artifact-review (checked on 2026-11-01)
[^proceed]: Antigravity official docs, "Implementation plan". "Click **Proceed** on the plan’s card in the conversation to immediately continue with the agent’s plan." https://antigravity.google/docs/implementation-plan (checked on 2026-12-06)
[^review-mode]: Antigravity official docs, "Artifact review". "You can customize the review workflow with Plan Review Policy in Settings > General." / "Shown as Always Ask in Settings." / "The agent always halts and requests your explicit approval before proceeding with proposed changes:" https://antigravity.google/docs/artifact-review (checked on 2026-12-06)
[^always]: Antigravity official docs, "Artifact review". "This setting doesn’t make the agent continue past a plan." / "To approve the plan, reply in the message box, for example with proceed." https://antigravity.google/docs/artifact-review (checked on 2026-12-06)
[^layout]: Antigravity official docs, "Settings". "Antigravity picks an initial layout based on the role you select" / "Switching layouts updates open and new conversations immediately without restarting the app." https://antigravity.google/docs/settings (checked on 2026-12-06)
[^knowledge]: Antigravity official docs, "Projects". "new conversations run directly in your project's folders without showing the worktree selector." https://antigravity.google/docs/projects (checked on 2026-12-06)
[^knowledge-review]: Antigravity official docs, "Settings". "Overview stays hidden until the conversation produces output, omits Review, Terminal, and Customize Sections" https://antigravity.google/docs/settings (checked on 2026-12-06)
[^walkthrough]: Antigravity official docs, "Walkthrough". "The agent creates walkthrough artifacts when it completes task implementation. This type of artifact includes a concise summary of the changes made to remind you of what happened in the active conversation." https://antigravity.google/docs/walkthrough (checked on 2026-11-01)
[^mention]: Antigravity official docs, "Mentions and quoting". "Mentioning a file or folder doesn’t paste its contents into your prompt." / "| A file or folder | Its full path. The agent reads it when it needs to. |" https://antigravity.google/docs/at-mentions (checked on 2026-11-01)
[^review]: Antigravity official docs, "Review changes". "In the Antigravity App, the **Review** pane shows the changes in your project’s Git repository, including the agent’s edits." https://antigravity.google/docs/review-changes (checked on 2026-11-01)
[^views]: Antigravity official docs, "Review changes". "| **Agent Edits** | The files the agent modified in this conversation, whether or not they’re committed. |" / "| **Uncommitted** | Staged and unstaged changes in your working tree, grouped under **Staged Changes** and **Changes**. This is the default. |" https://antigravity.google/docs/review-changes (checked on 2026-11-01)
