# Chapter 9. Cowork — Handing Off Whole Tasks

<Badge type="info" text="Optional" /> Read this when you need it. You can skip it and still follow the later chapters.

> **In one sentence**: **Cowork** lets you describe the final result you want, and Claude works through multiple steps on its own to bring back finished work.
> You can choose how often it asks for permission (permission mode) and **schedule** tasks to run at set times. Before handing over your files, also read the **safety rules** in [Chapter 10](10-cowork-browser-safety.md).

The screens shown here are from the web version as of October 2026. A new experience that combines chat and Cowork is rolling out gradually, so menu locations and names may vary depending on your screen.

## What Is Cowork — Delegating Work, Not Just Chatting

In a regular chat, you ask one question and get one answer. **Cowork** is different. You describe the outcome you want, step away, and come back to organized documents or finished files.[^cowork]
Claude makes a plan, breaks the work into smaller steps, and runs multiple parts at the same time if needed.[^cowork]

For example, a task like this:

```
Organize my Downloads folder by file type and date.
```

You do not need the black command screen (terminal). You just ask in plain words.[^cowork][^cowork-code]

- It is **only available on paid plans (Pro, Max, Team, and Enterprise)**.[^cowork] Most other features in this chapter are also paid-only. Differences between plans are noted in each section.[^scheduled][^chrome]
- Tasks run in an isolated space on Anthropic's servers. That means **work continues even if you close your laptop.**[^cowork]
- Tasks and files are saved to your account. You can open the same task on another device and pick up where you left off.[^devices]
- You cannot share a task itself with others. You can share artifacts created during a task ([Chapter 4](04-files-artifacts.md)).[^cowork]

### When to Chat, When to Hand Off

There are three ways to work with Claude. In this chapter, we look at two of them.[^academy-desktop]
One is **thinking back and forth together**. This includes tasks where seeing an answer sparks your next question, or polishing writing together.
The other is **handing off a whole task**. You describe the outcome, and Claude plans it, does it, and comes back with the result.

If you are not sure whether to hand a task off, ask yourself these questions:[^academy-desktop]

- Does this task have several steps you normally do in order?
- Should the result be a file saved in your folder?
- Does it need to gather information across multiple apps?
- Does it repeat on a regular schedule?

If the answer to any of these is "yes," it is a task to hand off. When you do, write down the **outcome you want to receive** instead of your first question.[^academy-desktop] If you ask one question at a time, you have to stitch the steps together yourself. If you describe the outcome, Claude takes those steps for you.

- Weak example: "Tell me last quarter's sales numbers." After that, you end up asking for a comparison, then a summary, and then formatting.
- Better example: "Compare the tables in the 'Q3 Sales' folder and save a one-page summary document in the same folder."

There is one difference. The better example says what you want to get at the end.

In the new interface, there is no "Chat" or "Cowork" toggle (see "Getting Started with Cowork" below). So think of "handing off" not as a button, but as **how you ask**. Building software with code is the third way of working. It uses a tool called Claude Code, which we cover in Stage 3 of this guide.[^academy-shapes]

<Quiz id="ch209-what" />

## Getting Started with Cowork

1. Open the web app (claude.ai), desktop app, or mobile app.
2. In the new interface, there is nothing extra to select. Every conversation can take on Cowork tasks.[^cowork] If you see "Chat" and "Cowork" options in the message box, you are still on the older interface. In that case, select "Cowork". To return to regular conversation, select "Chat".[^cowork]
3. Describe what you need done.
4. Review the plan Claude proposes, and let it proceed if it looks good.[^cowork]

The screen we checked for this guide (free plan) also had no "Chat" or "Cowork" selector.[^screen]

::: details If you are using the older interface (click to expand)
Once your account gets the new interface, you cannot switch back to the old one.[^one]
:::

### How to Hand Off Tasks Well

Explain the work the way you would brief a colleague. Include the outcome you want, the format, and the materials needed (files, links, apps).[^one] You can use the exact same 5 elements from [Stage 1, Chapter 4](../00-common/04-prompt-basics.md#the-5-elements-of-a-good-prompt).

Compare a weak example with a better one.

```
Organize my receipts.
```

```
Create an expense report from the receipts in the "October Receipts" folder.
Make an Excel table with four columns: Date, Store, Amount, and Purpose, with a total at the bottom.
Give me a separate list of any receipts where the amount is too blurry to read.
```

::: details What the reply roughly looks like (Example — click to expand) (click to expand)
This is an example created for this guide. Actual replies vary depending on the service and situation.

> I created an expense report from X receipts in the "October Receipts" folder.
>
> | Date | Store | Amount | Purpose |
> |---|---|---|---|
> | Oct X | (Store name on receipt) | XX KRW | Meals |
> | Oct X | (Store name on receipt) | XX KRW | Transit |
> | Total | | XX KRW | |
>
> **Receipts that were hard to read**
> - (File name): The amount was blurry, so I left it out of the table.

**Check if you got what you asked for**: Is it a four-column table with Date, Store, Amount, and Purpose? Is there a total at the bottom? Are blurry receipts listed separately? Does the number of receipt rows in the table (excluding the total row) plus the separately listed receipts equal the number of receipts in the folder?

:::

The second prompt includes the source materials, format, and edge cases to check, so you do not have to ask follow-up questions when it finishes.

When handing off a task, include three things:[^academy-loop]

1. **The deliverable you want back** — Include the shape and length, like "a one-page summary" or "a four-column Excel table."
2. **The materials to use** — Which folder, which app, and what time period.
3. **Context only you know** — Details Claude would not know just by looking at the files.

The third item is a single sentence like this: "Calculate the three new stores opened in Q3 last year separately." Having that one line saves you from having to say "Oh, include that too" and running the task all over again after it finishes.

At first, this feels like more work upfront than a regular chat. And it is. In exchange, you get the back-and-forth out of the way at the very beginning.[^academy-loop]

Claude may ask a few clarifying questions before it starts. Most of the time, you just pick from two or three options. If none of them fit, answer in your own words.[^academy-loop] Clarifying questions are not interruptions. They are how Claude fills in the blanks before starting the work.

### Good to Know

- **You can step in while it is running.** If it is heading in the wrong direction, correct it midway.[^cowork]
- **Claude always asks before permanently deleting files.** You have to click "Allow (허용)" before it deletes anything.[^cowork]
- **It uses more of your usage limit.** Multi-step tasks that run code, create files, or use apps consume more of your limit than a quick question. Batch related work into a single task. You can check your remaining limit in Settings → "Usage (사용량)".[^cowork]
- **Memory**: Cowork tasks running in the **cloud** (on Anthropic's servers, not your computer) share memory with your regular chats. Tasks running locally on your computer do not use memory.[^memory] To see where your task runs, check "Where Tasks Run and How Devices Differ" below. To run just your current task without memory, turn off "Memory (메모리)" under "+" **before** sending your first message. You cannot change this after the task starts.[^cowork]
- **Standing instructions** go into your instructions from [Chapter 5](05-memory.md). In the new interface, those instructions apply to Cowork as well.[^cowork][^cowork-instr-old]
- **Deleting a task**: Click "⋮" next to a task → "Delete". It disappears from your list right away and is deleted from the servers within 30 days.[^cowork]

### Reviewing the Result

When it finishes, open the result and read through it. Treat it like a draft from someone you trust, but do not know well yet. Check especially carefully the first few times.[^academy-loop]

Ask yourself:[^academy-loop]

- Is this the exact result I wanted? Did it make something similar but slightly off?
- Are the numbers and facts right?
- Does anything look made up? Are there dates, names, or quotes that do not exist anywhere in the materials I gave it?

When checking numbers, ask this first:

```
Give me a list of which files you used to make this report. Next to each number, note which file it came from.
```

Then open those files yourself and verify them.

When making edits, split them into two cases:[^academy-loop]

- **If it is mostly right**, just say what to change. Claude remembers the earlier conversation, so editing is faster than starting over from scratch.
- **If the structure itself is wrong**, your initial request was missing key materials or context. Give Claude what was missing and ask it to redo the work.

<Quiz id="ch209-start" />

## Choosing How It Asks — Permission Modes

The setting that controls when Claude asks for your permission is called **permission mode**. You can choose it by clicking the button on the bottom right of the message box (initially set to "Manual (수동)"). You can change it at any time.[^screen][^cowork]

![The Permission mode (권한 모드) menu that opens when you click the Manual (수동) button below the message box. Red numbers mark ① Manual (수동) (checked) and ② Auto (자동)](../../../guide/10-claude/assets/shot-04-permission-marked.png)

This is the free plan screen. **The red numbers match the numbered list below.**

- ① **Manual (수동)**: Claude asks before using a new tool or opening a new site.[^screen]
- ② **Auto (자동)**: Claude runs on its own, pausing to ask if something looks unsafe.[^screen]

On this screen (free plan), "Manual" was the default.[^screen] The official help docs state that "Auto" is the default on Pro, Max, and Team plans, while "Manual" is the default on Enterprise plans.[^cowork] If your screen differs, go by what you see on your screen.

- **Auto** checks each action to see if data is being leaked or if Claude is being tricked by hidden instructions. It automatically blocks anything it judges to be unsafe.[^cowork]
- Depending on your plan and screen, you may see more options. For example, there is said to be an option that skips all approvals without asking or checking. Only use that when you completely trust every action, connector, file, and app involved in the task.[^cowork]
- In any mode, **Claude always asks before permanently deleting files.**[^safe]

**When should you switch to "Manual"?** Ask yourself:[^safe][^cowork]
- Are you using a tool, plugin, or site for the first time?
- Does the task involve money, sending messages under your name, or important files?
- Would the action be hard to undo?

If the answer to any of these is "yes," set it to "Manual" and watch closely. No mode can replace your own judgment.

<Quiz id="ch209-modes" />

## Where Tasks Run and How Devices Differ

### Starting October 6, 2026 — In the Cloud

All **new** Cowork tasks on Pro and Max plans run in the cloud (on Anthropic's servers, not your computer).[^devices]

Your folders still stay on your computer. Claude can only reach the **folders you connected** (folders you have allowed Claude to open). And only while the desktop app is open.[^devices]
- It copies only the files needed for the task.[^devices]
- When you delete the task, those copies are deleted too.[^devices]

We could not confirm on screen where the button for connecting a folder is. If you have trouble finding it in the desktop app, ask Claude: "How do I connect my folder to use it for this task?"

::: details More details (click to expand)
- This change took effect on October 6, 2026. The "on my computer only" option in settings is gone, and you cannot switch back.[^devices]
- Tasks you started on your computer before then remain there so you can finish them.[^devices]
- If you have work that must run strictly inside your computer, use Claude Code in the desktop app (a tool for developers, covered in Stage 3).[^devices]
:::

### Differences by Device

| What you can do | Web & Mobile | Desktop App |
|---|---|---|
| Start tasks, connectors, skills | Yes | Yes |
| Scheduled tasks, projects | Yes | Yes |
| Local files, browser, computer use | Through the desktop app | Yes |

Claude can only reach files on your computer while the desktop app is open on that computer. Also, the task must have been started on the desktop or be a scheduled task. If the app is closed, the task keeps running, but it cannot reach your local files.[^devices]
When a task finishes or needs your input, you get a notification on your phone.[^devices]

- The desktop app (Mac, Windows, and Linux beta) is available on all paid plans. Web and mobile are available on Pro, Max, and Team (beta on Team), and on Enterprise if an administrator enables it.[^cowork]
- On the web, find it in the "Home" tab on claude.ai. On mobile and desktop, update your app to the latest version to see it.[^devices]
- If you want to keep work and home separate, use separate accounts. Sharing a single login across people is not supported.[^devices]

<Quiz id="ch209-devices" />

## Running Automatically on Time — Scheduled Tasks

A **scheduled task** is a task you explain once so it runs automatically on a set schedule. It is available on all paid plans.[^scheduled]
For example, people use it for summarizing emails from the past 24 hours, weekly reports, or tracking news in their field.[^scheduled]
Because scheduled tasks run remotely, they run on schedule even when your computer is asleep or the desktop app is closed.[^scheduled] However, scheduled tasks created before October 6 that ran on your computer, and scheduled tasks that need your local files or apps, may be exceptions (see below).[^scheduled]

### How to Create One

You do not have to make a task scheduled right from the start. Hand it off once first and see if you like the result. Once you are happy with it, turn that same task into a scheduled task.[^academy-schedule] It will repeat the exact way you already verified.

In the **new interface**, just ask in the chat.[^scheduled]
1. Say what to do and how often to do it.
2. Answer if Claude asks about the schedule or details.
3. Review the name, schedule, and instructions Claude suggests, then click "Schedule".

```
Every Monday at 9 AM, summarize last week's messages in our team's Slack channel.
```

::: details If you are using Cowork in the older interface (click to expand)
In the older Cowork interface, click "Scheduled" in the side menu → "New task" in the upper right. Choose "Create with Claude" to build it through conversation, or "Set up manually" to fill it out yourself.[^scheduled] When filling it out manually, choose a frequency from hourly, daily, weekly, weekdays, or manual.[^scheduled]
:::

You manage the scheduled tasks you create on the "Scheduled" screen. In the older interface, it is "Scheduled" in the side menu; in the new interface, it is "Scheduled (예약됨)" in the side menu.[^screen-ultra] On this screen, you can pause a task, turn it back on, delete it, or run it once right away.[^scheduled]

![The "Scheduled tasks (예약된 작업)" screen opened by clicking "Scheduled (예약됨)" in the side menu. Red numbers mark ① "Scheduled (예약됨)" in the side menu, ② the "⋯" menu on a task card (Run now (지금 실행), Pause (일시중지), Edit (편집), Open in new tab (새 탭에서 열기), Copy link (링크 복사), Delete (삭제)), and ③ the "New task (새 작업)" button in the upper right](../../../guide/10-claude/assets/shot-18-scheduled-marked.png)

This is the new interface (Ultra plan). Task names and contents were replaced with examples. **The red numbers match the numbered list below.**

- ① **Scheduled (예약됨)**: Opens the scheduled tasks screen.[^screen-ultra]
- ② **The "⋯" on a task card**: "Run now (지금 실행)", "Pause (일시중지)", and "Delete (삭제)" are here.[^screen-ultra]
- ③ **New task (새 작업)**: Creates a new scheduled task.[^screen-ultra]

> If you created a scheduled task that needs your local files, make sure to check that the first run came through properly.[^scheduled-where]

### What to Schedule

You cannot watch a scheduled task while it runs. So **start with low-risk tasks like summaries.**[^safe]
Do not schedule tasks that touch sensitive files, send messages on your behalf, buy things, or do anything hard to undo.[^safe]

```
Every Friday at 5 PM, check the notices page on our district office website and make a table of new events and registration dates posted this week.
If a date is unclear, do not make one up—mark it as "Needs check" and attach the source link. Do not submit any applications or post anything.
```

::: details Features you cannot newly use right now (click to expand)
There is also **Dispatch** (a feature where you assign tasks from your phone and Claude works on your desktop), but it is a limited beta open only to some Pro and Max users and is not available to new users.[^dispatch]
:::

<Quiz id="ch209-scheduled" />

## Watch and Learn More

These are official intro videos made by the company. The screens and feature names may differ from the explanations in this chapter.

> All the videos below are in **English**. If you need subtitles in another language, click Settings (gear icon) on the YouTube video → Subtitles/CC → **Auto-translate**. The videos play right inside this page.

**[Getting started with Claude Cowork](https://www.youtube.com/watch?v=l9sZFo3TfRo)** · Claude · For those who want to see the first steps of working on local files with Cowork (May 2026, 4 min)

<YouTube id="l9sZFo3TfRo" title="Getting started with Claude Cowork" />

**[Scheduled Tasks in Cowork: Set it once, Claude handles the rest](https://www.youtube.com/watch?v=b-ntWZqHF78)** · Claude · For those who want a quick look at how scheduled tasks run (March 2026, 30 sec)

<YouTube id="b-ntWZqHF78" title="Scheduled Tasks in Cowork: Set it once, Claude handles the rest" />

## Try It Yourself

Try this if you are on a paid plan. If you are on the free plan, you can just read along and move on to [Chapter 10](10-cowork-browser-safety.md).

1. Create a practice folder just for Claude and put about ten random files in it. Do not put important files or files with sensitive information inside.
2. Before asking Claude to organize it, have it read the folder first. Give it the prompt below, and compare its report against the files you put in. Did Claude catch anything you missed? What did Claude miss or get wrong?[^academy-setup]

   ```
   Look through everything in this folder and give me a short report. Tell me what files are here, how they relate to each other, and anything that stands out.
   ```
3. Set the permission mode to "Manual (수동)" and ask: "Sort the files in this folder into subfolders by file type."
4. Each time it asks for permission, read what it wants to do before clicking. Check whether it is trying to delete any files.
5. When it finishes, check the result. Next, create a scheduled task that only searches the web and summarizes, like the "district office notices" example above.
6. Go to the "Scheduled" screen and pause the task you just created.

**Ongoing project** ([Preparing a Book Club](../00-common/practice-kit.md)): If you are on a paid plan, put the six sample files into a practice folder like step 1 in the desktop app, and have Claude read the folder first like in step 2. Then ask: "Create the November announcement, dues summary table, and to-do list as files. Do not send or delete anything." Check the files you receive against the checklist in the [ongoing project](../00-common/practice-kit.md#what-you-will-have-at-the-end).

## Summary

- Cowork is a feature where you describe the outcome you want, and Claude works through multiple steps on its own to return finished work. It is for paid plans only.
- In the new interface, every chat can handle Cowork tasks. In the older interface, select "Cowork" in the message box.
- Permission modes on screen include "Manual (수동)" and "Auto (자동)" (more options may appear depending on your plan and screen). Use "Manual" for new tools, money, messages, important files, and actions that are hard to undo.
- Starting October 6, 2026, new Cowork tasks on Pro and Max run in the cloud. Using local files, the browser, or computer use requires the desktop app to be open.
- Most new scheduled tasks run even when your computer is asleep (tasks that need local files may be an exception). Start with low-risk work like summaries, and never schedule sending or buying.

## Glossary

| Term | One-line meaning |
|---|---|
| Cowork | A feature that takes on multi-step tasks and returns finished work |
| Permission mode | The setting that controls when Claude asks for your permission |
| Scheduled task | A task that runs automatically on a set schedule |
| Cloud | Running on the company's servers instead of your own computer |

<ChapterDone :chapter="209" />

Next chapter: [Chapter 10. Handing Off the Browser and Computer, and Staying Safe](10-cowork-browser-safety.md)

[^cowork]: Anthropic Help Center, "Get started with Claude Cowork". "Paid Claude subscription: Cowork is available to paid Claude plans (Pro, Max, Team, Enterprise) only." / "Web and Claude Mobile: Pro, Max, and Team plans (in beta on Team), and Enterprise plans when an owner enables it." / "Claude Cowork uses the same agentic architecture that powers Claude Code, with no terminal required." / "With Cowork, you can describe an outcome, step away, and come back to finished work" / "Work continues if you close your laptop, and you can open the same session from any surface." / "No session sharing: Sessions can't be shared with others, but you can share individual artifacts you create during a session." / "In the message box, select "Cowork."" / "If your message box no longer shows "Chat" and "Cowork" options, you have the new experience, and some steps in this article may look different." / "When using Cowork, Claude requires your explicit permission before permanently deleting any files." / "Multi-step tasks, like ones that run code, create files, or use your connected apps and browser, use more of your usage than a quick question." / "This is set when the task starts and can't be changed later." / "You can give Claude standing instructions that apply to every Cowork session." / "Note: In the new Claude experience, Global instructions are part of Instructions for Claude in Settings > Your Claude (or Settings > Account in the older Settings layout), and they apply to every conversation." / "Your Cowork task will be removed from your task history immediately, and deleted from our backend storage systems within 30 days, in accordance with our data retention periods." / "Cowork has three modes that control when Claude asks your permission before taking an action, like using your connectors." / "Instead, Claude reviews each action for safety (such as checking for data exfiltration or prompt injection) and automatically blocks anything it determines to be unsafe." / "Only use this when you completely trust every action, connector, file, app, etc. involved in the task." / "Note: If you have the new Claude experience, the permission setting in the message box offers Auto (default on Pro, Max, and Team plans) and Manual (default on Enterprise plans)." / "For work with real consequences—money, messages sent as you, important files—stay close and review what Claude does or consider switching back to "Manually approve."" https://support.claude.com/en/articles/13345190 (checked on 2026-10-26)
[^one]: Anthropic Help Center, "Claude Cowork and chat are one Claude". "If you're on a Pro or Max plan and your message box still shows "Chat" and "Cowork" options, you don't have it yet." / "Open Claude and describe what you need, the way you'd brief a colleague." / "Once your account has the new experience, you can't switch back to separate "Chat" and "Cowork" options." https://support.claude.com/en/articles/16761823 (checked on 2026-10-26)
[^safe]: Anthropic Help Center, "Use Claude Cowork safely". "When something goes wrong, the impact depends almost entirely on two things: what Claude can read and see, and what Claude is allowed to do." / "Write tools inherently carry more risk as they can result in undesired actions." / "A prompt injection attack occurs when malicious instructions are embedded in external content that Claude reads as part of a legitimate task." / "Consider creating a dedicated working folder for Claude rather than granting broad access, and keep backups of important files." / "If something feels off, stop the task immediately." / "Don't schedule tasks that access sensitive files, send messages on your behalf, make purchases, or take other actions that are difficult to undo." / "You're working with a new tool, plugin, or site for the first time." / "Claude always asks before permanently deleting files, in any mode." / "While we've enacted these safety measures to reduce risks, the chances of an attack are still non-zero." / "Block sensitive apps (healthcare portals, banking, dating apps) so Claude doesn't encounter information you'd rather keep private." / "we strongly advise against using either to manage or take actions involving sensitive information." / "You remain responsible for all actions taken by Claude performed on your behalf." / "If Claude suddenly starts discussing unrelated topics, attempts to access unexpected resources, or requests sensitive information unprompted, stop the task and report it" https://support.claude.com/en/articles/13364135 (checked on 2026-10-26)
[^devices]: Anthropic Help Center, "Use Claude Cowork on web, desktop, and mobile". "On October 6, 2026, new Cowork tasks on Pro and Max plans run in the cloud." / "For new tasks that run only on your computer, use Claude Code in the desktop app." / "When you delete a session, the copies Claude fetched are deleted too, per our data retention practices." / "Your sessions and files live with your Claude account and go where you go, on any device." / "Web: Go to claude.ai and find the “Home” tab." / "*Local file access, local connectors, browser use, and computer use from web and mobile work through the Claude Desktop app." / "A cloud session can read and write files in folders you've connected on your computer only while the desktop app is open on that computer and the session was started on desktop or is a scheduled task." / "If the app is closed, the session keeps running but can't reach your local files." / "When Claude finishes a task or needs your input, you'll get a notification on your phone." / "If you use Claude at work and at home and want them separate, use a separate account for each. Shared logins aren't supported." https://support.claude.com/en/articles/15520349 (checked on 2026-10-26)
[^scheduled]: Anthropic Help Center, "Schedule recurring tasks in Claude Cowork". "Scheduled tasks are available on all paid plans (Pro, Max, Team, and Enterprise), in Claude Cowork and in the new Claude experience." / "Daily briefings: Summarize Slack messages, emails, or calendar events from the past 24 hours." / "Scheduled tasks run remotely, so they run on their cadence even when your computer is asleep or the Claude Desktop app is closed." / "On Pro and Max plans, scheduled tasks you created before October 6 that run on your computer keep running there." / "Note: If a scheduled task requires local files or apps, it will only run locally." / "Describe the task and how often it should run, for example, "Every Monday at 9 AM, summarize last week's messages in my team's Slack channels."" / "Click “New task” in the upper right, then choose "Create with Claude."" / "How frequently the task will run (hourly, daily, weekly, on weekdays, or manually)" / "Run a task on demand" https://support.claude.com/en/articles/13854387 (checked on 2026-10-26)
[^dispatch]: Anthropic Help Center, "Assign tasks from anywhere in Claude Cowork". "Dispatch is in limited beta on some Pro and Max plans, and it isn't available to new users." https://support.claude.com/en/articles/13947068 (checked on 2026-10-26)
[^chrome]: Anthropic Help Center, "Get started with Claude in Chrome". "Claude in Chrome is a browser extension that allows Claude to read, click, and navigate websites alongside you." / "Claude in Chrome is available on paid plans (Pro, Max, Team, and Enterprise), in the Chrome side panel, Claude Cowork, and Claude Code." / "Note: Claude in Chrome is not supported on other Chromium-based web browsers or mobile devices." / "Click "Add to Chrome" to install the extension." / "Summarize or compare what's open across your tabs." / "The side panel starts in "Automatically approve" mode" https://support.claude.com/en/articles/12012173 (checked on 2026-10-26)
[^screen]: Verified directly on the Claude web interface (free plan, Korean). "수동: Claude는 새 도구를 사용하거나 새 사이트를 열기 전에 확인을 요청합니다." / "자동: Claude가 자체적으로 실행되며 안전하지 않아 보이는 것이 있으면 일시 중지하고 확인합니다." (checked on 2026-10-26)
[^screen-ultra]: Verified directly on the Claude web interface (Ultra plan, Korean, new interface). Side menu 「예약됨」 → 「예약된 작업」 screen; "⋯" menu on a task card: "지금 실행" / "일시중지" / "편집" / "새 탭에서 열기" / "링크 복사" / "삭제"; 「새 작업」 in the upper right. (checked on 2026-12-07)
[^memory]: Anthropic Help Center, "Use Claude’s chat search and memory to build on previous context". "Memory is shared between Chat and Claude Cowork when Cowork runs in the cloud; Cowork sessions that run locally on your computer don't use memory." https://support.claude.com/en/articles/11817273 (checked on 2026-10-26)
[^academy-shapes]: Claude Academy "Introduction to Claude Cowork" course, lesson "What is Claude Cowork". "Chat is for thinking with Claude. Cowork is for delegating to Claude. Code is for building software with Claude." https://academy.claude.com/courses/introduction-to-claude-cowork/what-is-cowork (checked on 2026-10-26)
[^academy-desktop]: Claude Academy "Claude 101" course, lesson "How you'll work with Claude on your desktop". "You describe an outcome — a finished brief, a formatted deliverable, a task that runs every Monday — and Claude plans it, does it, and comes back with the result." / "The task has several steps you'd normally do in sequence." / "The output is finished files, where you need them." / "The work spans your tools." / "It should happen on a schedule, or while you're doing something else." / "If yes to any, it's a hand-off — write down the outcome you'd describe to Claude, not the first question you'd ask." https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code (checked on 2026-10-26)
[^academy-loop]: Claude Academy "Introduction to Claude Cowork" course, lesson "Hand Claude Cowork your first task". "That sentence directs Claude on the type of output you're looking for, and provides key insights from your expertise that Claude might not see." / "If you're used to prompting a chatbot, this will feel like more upfront work — it is." / "Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words." / "Review it the way you'd read a draft from someone you trust but don't yet fully know" / "Start by asking Claude to identify the docs it pulled from, then check them yourself." / "A specific date, name, or quote that you can't trace to an input is a flag, not a feature." / "If the draft is mostly right, tell Claude what to change rather than starting over. Claude remembers the conversation and edits faster than it regenerates." https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop (checked on 2026-10-26)
[^academy-schedule]: Claude Academy "Introduction to Claude Cowork" course, lesson "What Claude Cowork can do for you". "do the task once in Cowork, confirm the output looks right" https://academy.claude.com/courses/introduction-to-claude-cowork/scheduled-tasks (checked on 2026-10-26)
[^academy-setup]: Claude Academy "Introduction to Claude Cowork" course, lesson "Setting up Claude Cowork". "Read the brief and check it against your own knowledge." / "What did Claude catch that you might have missed? What did it miss or get wrong?" https://academy.claude.com/courses/introduction-to-claude-cowork/getting-set-up (checked on 2026-10-26)
[^cowork-code]: Cowork brings the way Claude Code (a tool for developers, covered in Stage 3 of this guide) works into everyday tasks outside of coding. The basis is the "Get started with Claude Cowork" help article: "Claude Cowork uses the same agentic architecture that powers Claude Code".
[^cowork-instr-old]: In the older interface, you enter them in Settings → "Cowork" → Global instructions "Edit (편집)".
[^scheduled-where]: Official docs differ on where scheduled tasks run when they require local files or apps on your computer.
