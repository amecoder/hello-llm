# Chapter 5. Plans, Schedules, Browser, and Goals — Delegating Work with Slash Commands

<Badge type="info" text="Optional" /> Read this when you need it. You can skip it and still follow the later chapters.

> **One-line summary**: `/plan` makes a plan before changing anything, `/schedule` is a timer that runs **only inside this chat**, and **Automations** are schedules that keep running beyond a single chat.
> `/browser` drives a browser to do web tasks, and `/goal` does not stop until the job is done. Both can use a lot of your quota.

This guide has not yet been tested directly on the app screen. If your screen looks different, follow your screen.[^tested]

## Getting a Plan First — `/plan`

A normal request starts editing files right away. When you use `/plan`, the agent looks through your folder first and shows you a summary of what needs to be decided.[^plan] Once the plan looks good, click **Proceed** to move on to execution.[^proceed]

```
/plan I want to add a 'Date Created' field to the meeting notes, study notes, and weekly review templates. Show me a plan of what needs to change first.
```

If your requirements are still vague, `/grill-me` helps. Before starting, it asks **one question at a time**, along with a recommended answer.[^grill] In effect, the tool draws out what you want by asking questions for you (the same idea as "good delegation habits" in Claude Code Chapter 5).

<Quiz id="ch605-plan" />

## Schedules — `/schedule` and Automations

Antigravity has **two kinds** of schedules.

| | `/schedule` | Automations |
|---|---|---|
| Where it lives | Inside the chat that created it | Outside chats (app sidebar) |
| How long it lasts | While that chat is open | Stays even after restarting the app |
| Each run | Wakes up the same chat | Starts a fresh chat |

Source: Antigravity official docs (excerpted)[^compare]

Starting with app version 2.38.0 (December 3, 2026), you have one more choice. When you create or edit an Automation that runs on your computer, you can pick "Same conversation each run" under **Runs in**.[^runs-in] So "Starts a fresh chat" in the table is now one of the options you can pick.

`/schedule` sets a one-time timer or a repeating schedule, and it does not block your chat while waiting.[^schedule] However, because it belongs to that chat, use **Automations** for ongoing tasks like a **weekly review every Friday**.[^scoped]

![Two kinds of schedules: /schedule lives inside the chat that created it, lasts only while that chat is open, and wakes up the same chat. Automations live outside chats (app sidebar), stay after restarting the app, and under Runs in you choose a fresh chat each run or the same conversation each run (from 2.38.0, for Automations on your computer)](assets/ch605-schedule.svg)

Automations send messages to your agent on a set schedule even while you are away.[^automations] You open them from **Automations** in the app's left sidebar.[^sidebar]

Creating a schedule and testing it are done separately.[^run-now]

- **Create with Prompt**: This is how you create a new schedule. The agent walks you through the setup.
- **Run Now**: This feature runs an existing schedule once right away so you can test it.

For example, in Create with Prompt, try saying something like "Every Friday afternoon, make a weekly review from the review memos in inbox and save it in notes."

This order is safe:

1. Try the same request in a regular chat first.
2. After creating the schedule, test it once with Run Now.
3. If the result looks fine, leave the schedule as it is.

While an agent is working, Antigravity keeps your computer from going to sleep.[^sleep] However, **the official docs do not say whether Automations still run when the app is closed or your computer is asleep.** It is safer to leave the app open and keep your computer awake (recommended by this guide, the same as with desktop schedules in Claude Code and Codex).

::: details More details (click to expand)
- You pick a model tier (Flash Lite, Flash, or Pro) for each run. The default is Flash. At first, you can just leave it at the default.[^tier]
- They do not run on the exact minute. Runs are spread out by up to 10% of the interval, up to 15 minutes.[^jitter]
:::

<Quiz id="ch605-schedule" />

## Browser and Goals — `/browser` and `/goal`

`/browser` hands web tasks over to a **browser subagent**. A subagent (Subagent) is a helper agent that the main agent hands part of the work to. This subagent drives a browser to open pages, click buttons, and take screenshots.[^browser]

Which browser it uses depends on where you use it.[^engine]

- The app on a personal account (2.30.0 and later): the **built-in browser** in the panel beside the app
- The terminal (`agy`), the IDE, and the app on a work account: **Google Chrome** running on your computer

There is also an optional feature that records the session while it works with a page.[^recorded] When it uses Chrome, running scripts on a page asks for your permission by default.[^js]

`/goal` keeps the agent working without stopping in the middle until it fully achieves the goal.[^goal] There is no cap on how many times it can try, so it keeps going until it decides the job is done or you stop it.[^no-cap] Because this can use a lot of your quota, **write down a clear standard for what "done" means**. Here is an example:

```
/goal Organize all 6 memos in inbox into notes following the template. Definition of done: there is one result file for each memo, and every file has a "Check against original (원본과 대조할 것)" section at the very bottom.
```

Goal mode changes **only how the agent stops**. Your permission and review settings stay the same, so anything that normally asks for your approval will still ask.[^goal-perm]

<Quiz id="ch605-browser-goal" />

## Continuing from Another Device

You don't need this feature for the organizer practice. Read it only if you want to continue from your phone or another computer.

If you turn on **Settings → Application → Enable Remote Control** in the app, you can control Antigravity on your computer from a web browser on another device.[^remote][^any-browser] On the other device, sign in with the **same Google Account as your desktop**.[^same-account]

Even when you use it remotely, the work still happens on **your computer**, using its files, tools, and sign-in info.[^local] As convenient as it is, only turn on remote control on devices you trust.

<Quiz id="ch605-remote" />

## Try It Yourself

1. Use `/plan` to get just the plan for adding the 'Date Created' field above, and read the plan before clicking Proceed.
2. Open Automations in the sidebar (you do not have to create one).
3. If you create a schedule, test it first in a regular chat and with Run Now.
4. If you use `/goal`, include your "definition of done."

**Up next**: In Chapter 6, you will check the same organizer tool using `agy` in the terminal and look at the pitfalls this guide ran into in practice.

## Summary

- `/plan` plans first, and `/grill-me` draws out your requirements one question at a time.
- `/schedule` works only inside that chat; use Automations for tasks that should keep running.
- The docs do not say whether Automations run when the app is closed. It is safer to leave the app open and your computer awake.
- `/browser` drives a browser (the built-in browser in the app on a personal account). `/goal` does not stop on its own, so give it a clear standard for when it is done.
- Remote Control uses the same account, and the work runs on your computer.

## Glossary

| Term | One-line meaning |
|---|---|
| Automations | Schedules that keep running beyond a single chat |
| Subagent | A helper agent that the main agent hands part of a job to |
| Remote Control | Controlling Antigravity on your computer from another device |

<ChapterDone :chapter="605" />

Next chapter: [Chapter 6. Using It in the Terminal](06-terminal.md)

[^tested]: This chapter is based on the Antigravity official docs checked on November 1, 2026, and was updated after we checked them again on December 6, 2026. This guide has not yet been tested directly on the app screen. It also did not actually save any schedules. That is because doing so would expose real work content and use up quota (for the same reason as in [Claude Code Chapter 8](../20-claude-code/08-parallel-cloud-schedule.md)).
[^plan]: Antigravity official docs, "Plan (/plan)". "While standard prompts immediately begin modifying files, `/plan` introduces an intentional planning phase that explores the workspace, identifies dependencies, and surfaces architectural decisions for your review." https://antigravity.google/docs/plan (checked on 2026-11-01)
[^proceed]: Antigravity official docs, "Plan (/plan)". "**Proceed**: Click **Proceed** to transition the agent into execution mode." https://antigravity.google/docs/plan (checked on 2026-11-01)
[^grill]: Antigravity official docs, "Slash commands overview". "The agent asks one question at a time and recommends an answer for each." https://antigravity.google/docs/slash-commands (checked on 2026-11-01)
[^compare]: Antigravity official docs, "Automation command (/automation)". "| **Lifetime** | Persists across sessions and restarts until you turn it off | Current conversation |" / "| **Context** | Starts a fresh agent conversation on each run | Wakes the existing agent with its full conversation history |" https://antigravity.google/docs/commands/automation (checked on 2026-12-06)
[^runs-in]: Antigravity official docs, "Changelog" 2.38.0. "Enabled scheduled automations on your computer to continue in the same conversation across runs" / "Choose Same conversation each run or New conversation each run in the Runs in dropdown" https://antigravity.google/docs/changelog (checked on 2026-12-06)
[^sidebar]: Antigravity official docs, "Antigravity features". "Open them from **Automations** in the left sidebar:" https://antigravity.google/docs/features (checked on 2026-12-06)
[^schedule]: Antigravity official docs, "Schedule command (/schedule)". "Set a one-time timer or a recurring cron schedule that wakes the agent with an instruction, without blocking the conversation while it waits." https://antigravity.google/docs/commands/schedule (checked on 2026-11-01)
[^scoped]: Antigravity official docs, "Schedule command (/schedule)". "**Conversation-scoped**: timers and schedules belong to the conversation that created them. For standing jobs that outlive a session, use a persistent [sidecar or Automation](https://antigravity.google/docs/sidecars) instead." https://antigravity.google/docs/commands/schedule (checked on 2026-11-01)
[^automations]: Antigravity official docs, "Antigravity features". "Automations (previously called scheduled tasks) let you plan ahead with your projects by sending messages to your agents on a schedule, even while you’re away." https://antigravity.google/docs/features (checked on 2026-11-01)
[^tier]: Antigravity official docs, "Antigravity features". "**Model tier**: Each automation runs on the model tier you choose: Flash Lite, Flash (the default), or Pro." https://antigravity.google/docs/features (checked on 2026-11-01)
[^jitter]: Antigravity official docs, "Antigravity features". "Antigravity spreads them out by up to 10% of the interval, and by no more than 15 minutes." https://antigravity.google/docs/features (checked on 2026-11-01)
[^run-now]: Antigravity official docs, "Antigravity features". "**Run on demand**: Run an automation right away with **Run Now** from its menu, or select **Create with Prompt** to have the agent walk you through setting up a new one." https://antigravity.google/docs/features (checked on 2026-11-01)
[^sleep]: Antigravity official docs, "FAQ". "If an agent is running, Antigravity prevents your computer from sleeping." https://antigravity.google/docs/faq (checked on 2026-11-01)
[^browser]: Antigravity official docs, "Browser command (/browser)". "Hand a web task directly to the browser subagent to open pages, interact with your running app," https://antigravity.google/docs/commands/browser (checked on 2026-12-06)
[^engine]: Antigravity official docs, "Browser command (/browser)". "Runs directly inside the App’s built-in side-panel browser with zero external browser setup," / "Antigravity CLI, Antigravity IDE (`v2.6.0+`), and business/enterprise accounts in the Antigravity App" https://antigravity.google/docs/commands/browser (checked on 2026-12-06)
[^recorded]: Antigravity official docs, "Browser command (/browser)". "and optional session recordings when interacting with a page" https://antigravity.google/docs/commands/browser (checked on 2026-12-06)
[^js]: Antigravity official docs, "Browser command (/browser)". "Choose whether the Chrome-based subagent can run custom JavaScript (`evaluate_script`) in the page." This setting is marked "Chrome DevTools MCP only," and its default is "Request Review." https://antigravity.google/docs/commands/browser (checked on 2026-12-06)
[^goal]: Antigravity official docs, "Goal command (/goal)". "The agent keeps working, verifying, and fixing until it’s confident the goal is completely fulfilled, instead of yielding back to you after each intermediate step." https://antigravity.google/docs/commands/goal (checked on 2026-11-01)
[^no-cap]: Antigravity official docs, "Goal command (/goal)". "**Runs until done or cancelled**: there’s no iteration cap." https://antigravity.google/docs/commands/goal (checked on 2026-11-01)
[^goal-perm]: Antigravity official docs, "Goal command (/goal)". "Goal mode changes only the agent’s stopping behavior. It doesn’t change your [tool permissions](https://antigravity.google/docs/permissions) or [artifact review policies](https://antigravity.google/docs/artifact-review), so any approvals you’d normally be asked for still apply." https://antigravity.google/docs/commands/goal (checked on 2026-11-01)
[^remote]: Antigravity official docs, "Antigravity features". "In **Settings**, open **Application** and turn on **Enable Remote Control**." https://antigravity.google/docs/features (checked on 2026-11-01)
[^same-account]: Antigravity official docs, "Remote Control". "Sign in with the same Google Account that you used on your desktop application." https://antigravity.google/docs/remote-control (checked on 2026-11-01)
[^local]: Antigravity official docs, "Antigravity features". "**Keep your local setup**: Agents keep full access to your workstation’s files, toolchains, credentials, and Git worktrees, without a separate environment." https://antigravity.google/docs/features (checked on 2026-11-01)
[^any-browser]: Antigravity official docs, "Remote Control". "Antigravity Remote Control allows you to securely connect to and drive your Antigravity desktop sessions and CLI instances running across your machines from any web browser." https://antigravity.google/docs/remote-control (checked on 2026-11-01)

<!-- GOAL_COMPLETE -->
