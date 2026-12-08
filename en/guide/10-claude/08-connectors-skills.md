# Chapter 8. Connectors, Skills, and Plugins — Adding Other Apps and Your Way of Working

<Badge type="info" text="Optional" /> Read this when you need it. You can skip it and still follow the later chapters.

> **One-line summary**: Connect other apps like email and calendar with **connectors**, and save tasks you do the same way every time as **skills**.
> A package that bundles these by job role is a **plugin**. Turn off tools you will not use.

The screens shown here are from the web version as of October 2026. A new layout combining chat and Cowork (a feature for handing Claude a whole task, [Chapter 9](09-cowork.md)) is rolling out gradually, so menu locations and names may vary on your screen.
The screenshots in this chapter are from the free web plan. We use the menu names shown in the screenshots. Other names used in the help center are collected in the footnotes.

In this chapter you will use "Customize (사용자 지정)" in the side menu.[^screen] It is marked as ④ in the "Customize" screenshot.

## Connectors — Connecting Other Apps

A **connector** links Claude to the apps and services you use. Once connected, Claude can bring in data from them and even take actions inside those services.[^connectors]
For example, if you connect Google Calendar, you can ask, "Tell me when I'm free next week." You don't have to copy and paste your schedule.

Connectors are available to all users, including free users, on the web, desktop, and mobile.[^connectors]

### How to Connect

1. Click "+" at the bottom left of the message box and choose ③ "Add connectors (커넥터 추가)."[^screen][^connector-name] You can also go to "Customize" in the side menu → the "Connectors (커넥터)" tab.[^screen]
2. Pick the service you want and click "Connect (연결)" or "Install (설치)." Log in to that service and approve the permissions.[^connectors]
3. In each chat, use "+" → "Connectors" to turn the services you want to use on or off for that chat.[^connectors]

Once connected, test it with a simple request.[^academy-connect]

```
Can you access my Google Calendar? Show me just my schedule for next Monday.
```

If your schedule appears, it is connected properly.

![The menu that opens when you click "+" in the message box. Red numbers mark ① "Upload or add files (파일 업로드 또는 추가)", ② "Skills", ③ "Add connectors (커넥터 추가)", ④ "Design system (디자인 시스템)", ⑤ "Add plugins (플러그인 추가)", and ⑥ "Memory (메모리)"](../../../guide/10-claude/assets/shot-02-plus-menu-marked.png)

This is from the free plan. We use three items from this menu in this chapter:

- ② "Skills" — Opens the skills list
- ③ "Add connectors" — Connects other apps
- ⑤ "Add plugins" — Adds plugins

⑥ "Memory (메모리)" is covered in [Chapter 5](05-memory.md#turning-off-memory-for-a-single-chat).

![The screen when hovering over "Add connectors (커넥터 추가)" in the "+" menu of the message box. Next to it, "Browse connectors (커넥터 둘러보기)" and a grayed-out "Add custom connector (커스텀 커넥터 추가)" appear](../../../guide/10-claude/assets/shot-17-connectors-menu.png)

*This is a free account screen with no connectors connected yet. Because of that, only "Browse connectors (커넥터 둘러보기)" appears instead of on/off switches for each service. "Add custom connector (커스텀 커넥터 추가)" was grayed out and could not be clicked.*[^screen-connectors]

Installing connectors on a phone is still in beta. If you connect them on the web or desktop first, you can use them as-is the next time you log in to the mobile app.[^connectors]

### What to Know Before Connecting

- **Connect only services you trust, and only what you need.** When you connect a service, Claude can read and even change data within your account's permissions.[^connectors] Ask yourself before connecting: Is this a trustworthy service? Do I really need it for this task?
- **Connecting doesn't let you see things you couldn't see before.** If you don't have permission to open a file in that service, the connector can't open it either.[^connectors]
- **To disconnect or view permissions**, go to "Customize" → "Connectors."[^connectors]
- **Data from connected apps is not used to train models.** Connected apps cannot see your other conversations.[^suggest] Training settings as a whole are covered in [Chapter 11](11-privacy.md).

### Common Examples — Google and Microsoft 365

The **Gmail, Google Calendar, and Google Drive** connectors are available to all users on the web and desktop.[^google]
- By default, Claude **asks you first every time** before sending or replying to emails, or sharing, moving, or trashing Drive files.[^google]
- If you want a Google Doc, say the name clearly. If you just say "document," Claude creates a downloadable file instead.[^google]
- Claude cannot read the contents of Gmail attachments. In Drive documents, it reads only text and does not process images.[^google]
- Data brought in through a connector is stored along with that chat. If you delete the chat, that data is deleted too.[^google]

Compare a weak example with a better one:

```
Organize the meeting notes into a document.
```

```
Create a Google Doc from these notes. Title it "October Team Meeting Minutes."
```

You need to say "Google Doc" like in the second example for a Google Doc to be created in Drive.

The **Microsoft 365** connector works on all plans, including Free. However, **only work or school accounts** can be connected. Personal accounts like `@outlook.com` do not work.[^m365] Your company administrator also needs to grant consent first.[^m365]

### Connectors That Open a Screen Inside the Chat

An **interactive connector** opens that app's interface right inside your chat. For example, if you ask about project status, an Asana task board opens inside the conversation. You can check off tasks right there.[^interactive] Connectors labeled "Interactive (대화형)" in the connector list work this way.[^interactive]

Claude may also bring up a connected app on its own when it fits, even if you don't mention the app by name.[^suggest]
- If two or more apps fit, Claude won't quietly pick one behind the scenes. You choose which one to use.[^suggest]
- There are no ads or paid placements in app suggestions.[^suggest]
- Before booking or buying anything on your behalf, Claude checks with you first.[^suggest]

> A **custom connector** lets you link directly via URL to a service that Anthropic has not verified. Free users can add up to 1. Only connect sources you trust.[^connectors] For most people, the connectors in the directory are plenty.

<Quiz id="ch208-connectors" />

## Tool Permissions — What and How Much Should You Let Claude Use?

A single connector contains several **tools** (individual actions the connector can perform, such as "read email" or "send email").

### Turn Off Tools You Won't Use

You can turn off specific tools in the "Search and tools (검색 및 도구)" menu inside a chat.[^interactive]
For example, if you only want Claude to read and summarize your emails, turn off the "send" tool. That prevents any email from being sent by mistake (our tip).

Be careful if you see "Allow always (항상 허용)" when a custom connector asks for permission. Only click it for tools you trust enough to run without you watching.[^custom]

### When You Have Many Connectors — "Tool access"

There is a limit to how much text Claude can read at once in a single conversation (the context window from [Stage 1, Chapter 1](../00-common/01-what-is-llm.md)). In this chapter, we call this **conversation space**.
Each connector takes up some of this conversation space. So the more connectors you keep turned on, the less room Claude has for your actual work.[^tools]
You can choose how connectors are loaded in "+" → "Connectors" → "Tool access (도구 액세스)."[^tools]

| Option | When to use |
|---|---|
| "Auto (default) (자동(기본값))" | Most of the time. Claude chooses automatically |
| "Always available (항상 사용 가능)" | When you have fewer than 10 connectors you use all the time |
| "On demand (필요할 때)" | When you have 10 or more connectors, or when chats get long |

"Always available" uses more conversation space right from the start. "On demand" may take one extra step to find the right connector.[^tools] This choice applies **only to that chat**.[^tools]

### When Using Research

Research (covered in [Chapter 6](06-search.md)) uses tools from your enabled connectors **without asking each time**.[^research] Before starting Research, leave on only the connectors you want it to use. Narrowing down what Claude can read ahead of time keeps unrelated materials from getting mixed in (our tip).

<Quiz id="ch208-tool-access" />

## Skills — Saving Your Way of Working

A **skill** is a bundle of instructions and materials that makes Claude do a specific task the same way every time.[^skills]
For example, if you save the rule "Company reports use this order and this font" as a skill, Claude will follow that method every time you make a report.
You can try making one yourself below in "Making Your Own Skill."

Skills are available on Free, Pro, Max, Team, and Enterprise plans. However, **file creation must be turned on**. Go to Settings (설정) → "Capabilities (기능)" and turn on "Code execution and file creation (코드 실행 및 파일 생성)."[^create-name][^skills][^skills-use]

### Built-in Skills and Your Own Skills

- **Built-in skills** included by Anthropic (creating Excel, Word, PowerPoint, and PDF files) are used automatically without you having to call them by name.[^skills-use] These are what Claude uses when creating files in [Chapter 4](04-files-artifacts.md).
- You can turn skills on or off in the side menu under "Customize" → the "Skills" tab.[^screen] Claude will not use skills that are turned off.[^skills-use]
- Simple skills can be made with plain text alone, no coding required.[^skills] A skill is a single folder that holds instruction text and material files. You bundle this folder into a **ZIP file** (a compressed file that packs several files into one) and upload it with "Upload skill (스킬 업로드)."[^skills-use][^skill-upload-name] On the screen shown in this chapter, there is an "+ Add (+ 추가)" button in the upper right of "Customize."[^screen] You don't need to make the folder yourself. Just ask Claude to make it for you, as shown below.
- Skills installed from the skills directory cannot be edited.[^directory]

If Claude doesn't seem to be using a skill, ask for it by name.[^skills-use]

```
Use my "Company Report Template" skill to turn these notes into a presentation.
```

If a skill you made keeps getting ignored, try editing the skill's **description**. Claude reads this description to decide when to use the skill.[^skills-make]

- Write specifically when the skill should be used.[^skills-make]
- Include the words you normally use when making a request—like "organize meeting minutes" or "summarize meeting notes" (our tip).
- Descriptions can be up to 200 characters long.[^skills-make]

### Making Your Own Skill — Just Ask in Plain Words

If you find yourself repeating the same explanation every time you do a task, that explanation is a great candidate for your first skill.[^academy-layers] For example, if you always say, "Put meeting minutes in the order of decisions, action items, and owners."

You don't have to write a skill file by yourself. Open a new chat and ask Claude to build it with you.[^academy-skills]

```
I want to make a skill that organizes meeting minutes. Ask me one question at a time about what you need.
```

Claude will ask you a few questions—like what this skill should do, what a good result looks like, and when you use it. Answer as specifically as you can. If you have a good example or a template file, upload it too. Seeing a real example helps Claude understand what you want much more accurately.[^academy-skills]

How you save a finished skill may vary depending on your screen. If you don't see a save button, ask Claude to zip the skill folder for you. Then upload that ZIP file using "Upload skill" above.[^skills-use] If you want to change something later, just ask Claude in plain words. You can also highlight the text you want to change in the skill file open beside the chat and click "Edit with Claude (Claude로 편집)."[^skills-make]

### How Skills Differ from Instructions, Projects, and Connectors

| Feature | When it is used |
|---|---|
| Instructions | Always, in every chat |
| Project | Always, inside that project |
| Skill | Only when doing related work |
| Connector | When Claude needs to reach another app |

Instructions apply broadly to all your chats, while a skill is loaded only when relevant.[^skills] A project is background knowledge that is always loaded inside that project.[^skills] If a connector lets Claude **reach** a tool, a skill teaches Claude **how to use that tool well**.[^skills]
Because skills are loaded only when needed, having many skills saved takes up less room in your chat.[^skills]

In short, a project holds **the materials to know**, and a skill holds **the steps to follow**.[^academy-skills] You can use both together—for instance, keeping client records in a project and the steps for preparing a consultation in a skill.

### Things to Watch Out For

- **Only install skills from sources you trust.** The biggest risks with skills are **prompt injection** (hidden instructions that manipulate Claude) and **data exfiltration** (leaking your data outside).[^skills-use] You learned about prompt injection in [Stage 1, Chapter 9](../00-common/09-safety.md#_4-hidden-instructions-—-prompt-injection).
- **You can also create a skill by recording your screen.** Record yourself doing a task, and Claude builds a skill from it. This works only in Cowork (the feature for handing off whole tasks, which you will learn in [Chapter 9](09-cowork.md)) on the Mac app for Pro, Max, and Team plans, and recordings can run for about 10 minutes.[^skills-make] Do not show passwords or sensitive screens while recording.

<Quiz id="ch208-skills" />

## Plugins — Bundles by Job Role

A **plugin** bundles skills, connectors, and **sub-agents** (helper Claudes that handle part of a larger job on the side) into a single package.[^plugins]
Plugins are ready for different types of work, such as sales, finance, legal, marketing, and HR.[^plugins] Instead of finding and connecting everything one by one, you add a whole set that fits your job at once.

Here is an analogy for the three features in this chapter (our analogy): connectors are the **hands** that reach other apps, skills are the **know-how** for doing the work, and plugins are the **work kit** that bundles both together.

Plugins are available on **paid plans** (Pro, Max, Team, and Enterprise) only.[^plugins]

### How to Add and Use Plugins

1. Open ④ "Customize" in the side menu.[^screen] You can find skills, connectors, and plugins together in one directory here.[^directory]
2. Go to the ① "Plugins (플러그인)" tab → ② "Explore (탐색)," pick a plugin, and click "Add (추가)."[^screen][^discover-name]
3. Type `/` or click "+" in chat or Cowork to see the skills included in your plugins. Pick one to use it.[^plugins]

A plugin you install comes with a general way of handling tasks. Your team's templates and steps may be different.[^academy-plugins] If you click "Customize (커스터마이징)" in the upper right when viewing an installed plugin, a Cowork task (one job handed to Claude) opens to edit that plugin. Click "Let's go (시작하기)" to adjust it together with Claude.[^plugins] Menu names may vary by screen. Show Claude real examples of what you use and ask it to adapt the plugin:

```
I uploaded three quotes our team sent last month. Update the quote skill in this plugin to follow this template and tone.
```

The more you tailor a plugin to your actual work, the more useful it becomes.[^academy-plugins]

![The "Customize (사용자 지정)" screen. Red numbers mark ① the "Skills", "Connectors (커넥터)", and "Plugins (플러그인)" tabs, ② "My items (내 항목)" and "Explore (탐색)", ③ "+ Add (+ 추가)" in the upper right, and ④ "Customize (사용자 지정)" in the side menu. In the center, items made by Anthropic appear with "Add (추가)" and "Try (체험)" buttons](../../../guide/10-claude/assets/shot-10-customize-marked.png)

This is from the free plan. **The red numbers match the numbered list below.**

- ① "Skills," "Connectors," "Plugins" — Tabs to choose what to view
- ② "My items (내 항목)," "Explore" — What you have already added and new items to browse
- ③ "+ Add" — Button to add a new item
- ④ Side menu "Customize" — Opens this screen

Under "Explore," you can see skills and plugins made by Anthropic, along with a "Try (체험)" button.[^screen]
On the free plan screen, the "Plugins" tab and "Add plugins" in the "+" menu are also visible.[^screen] However, the help center lists plugins as a paid-plan feature.[^plugins]

- Added plugins are saved to your account. You can use them in web chat, the Chat tab in the desktop app, and Cowork.[^plugins]
- Some features (such as sub-agents) do not run in regular chat and appear grayed out there. They run in Cowork, which is covered in [Chapter 9](09-cowork.md).[^plugins]
- **Only install plugins from sources you trust.** Depending on the plugin, parts of it may run on your computer with the same permissions as other programs.[^plugins]

<Quiz id="ch208-plugins" />

## Watch and Learn More

These are official intro videos made by the company. Screens and feature names may differ from the explanations in this chapter.

> All videos below are in **English**. Click Settings (the gear icon) on the YouTube video → Subtitles/CC → **Auto-translate** to watch with translated subtitles. The videos play right inside this page.

**[Creating custom Skills with Claude](https://www.youtube.com/watch?v=kS1MJFZWMq4)** · Anthropic · For those who want to see an example of Claude asking questions to build a skill for you (Oct 2025, 1 min)

<YouTube id="kS1MJFZWMq4" title="Creating custom Skills with Claude" />

## Try It Yourself

1. Go to "Customize" → the "Connectors" tab → "Explore" and browse what services are available. If you connected one, try turning off a tool you won't use under "Search and tools."
2. Go to "Customize" → the "Skills" tab → "My items" and check if the built-in skills are turned on.

## Summary

- A connector links Claude to other apps. Only connect services you trust, and remember that connecting doesn't let Claude see anything you couldn't already see.
- Turn off tools you won't use under "Search and tools," and switch "Tool access" to "On demand" when you have many connectors.
- A skill is a bundle that holds your way of working. It loads only when relevant, and you should only install skills from sources you trust.
- A plugin is a work kit that bundles skills, connectors, and sub-agents, and is available only on paid plans.

## Glossary

| Term | One-line meaning |
|---|---|
| Connector | A connection that links Claude to other apps and services |
| Tool | Each individual action a connector can perform |
| Tool access | A setting that decides when connectors are loaded into a chat |
| Skill | A bundle of instructions that makes Claude do a specific task the same way |
| Plugin | A job-specific package bundling skills, connectors, and sub-agents |
| Sub-agent | A helper Claude that handles part of a larger job on the side |
| Prompt injection | An attack that tricks AI using instructions hidden inside materials |

<ChapterDone :chapter="208" />

Next chapter: [Chapter 9. Cowork — Handing Off Whole Tasks](09-cowork.md)

[^screen]: Verified directly on the Claude web screen (free plan, Korean UI). Side menu "Projects (프로젝트)" and "Customize (사용자 지정)" / "New Project (새 프로젝트)" and "Example project (예제 프로젝트)" badge on the "Projects" screen / "Skills," "Add connectors (커넥터 추가)," and "Add plugins (플러그인 추가)" in the "+" menu / "Skills," "Connectors (커넥터)," and "Plugins (플러그인)" tabs, "My items (내 항목)" and "Explore (탐색)," "+ Add (+ 추가)," and "Try (체험)" on the "Customize" screen (checked on 2026-10-26)
[^connectors]: Anthropic Help Center, "Use connectors to extend Claude's capabilities". "Connectors let Claude access your apps and services, retrieve your data, and take actions within connected services." / "Web connectors are available for all users on Claude, Cowork, Claude Desktop, and Claude Mobile (iOS and Android)." / "If someone can't access a specific file, channel, or record in the source system, the connector can't reach it from Claude either." / "Only connect services you trust and need for your workflows." / "Installing connectors on mobile is currently in beta—Claude Desktop and web remain the primary path for custom connectors." / "Free users are limited to one custom connector." https://support.claude.com/en/articles/11176164 (checked on 2026-10-26)
[^suggest]: Anthropic Help Center, "How Claude suggests connected apps". "Your data from that app isn’t used to train Claude’s models, and the connected app can’t see your other conversations." / "Claude doesn’t silently default to one over the other; you choose which app to use, and Claude proceeds from there." / "There are no sponsored rankings, no paid placements, and no advertising." / "Before Claude books, buys, or reserves something on your behalf, it checks with you first." https://support.claude.com/en/articles/14730684 (checked on 2026-10-26)
[^google]: Anthropic Help Center, "Use Google Workspace connectors". "By default, Claude asks for your approval before each of these actions." / "Asking for a generic "doc" or "deck" without naming Google creates a local file instead." / "Attachment content is not directly accessible through Gmail (metadata only)." / "This data is retained with its associated chat, so you can delete any retrieved data by deleting the chat." https://support.claude.com/en/articles/10166901 (checked on 2026-10-26)
[^m365]: Anthropic Help Center, "Connect to Microsoft 365". "The Microsoft 365 connector is available on all Claude plans: Free, Pro, Max, Team, and Enterprise." / "Personal Microsoft accounts (such as @outlook.com, @hotmail.com, or @live.com) can't be used." / "In every tenant, a Microsoft Entra Global Administrator also needs to grant a one-time consent." https://support.claude.com/en/articles/15183774 (checked on 2026-10-26)
[^interactive]: Anthropic Help Center, "Use interactive connectors in Claude". "You can check off tasks, update statuses, and keep chatting with Claude—all in one place." / "Individual users: You can disable specific connector tools via the "Search and tools" menu in your conversation." https://support.claude.com/en/articles/13454812 (checked on 2026-10-26)
[^custom]: Anthropic Help Center, "Get started with custom connectors using remote MCP". "only click "Allow always" when using a server and tool that you trust to run unsupervised." https://support.claude.com/en/articles/11175166 (checked on 2026-10-26)
[^tools]: Anthropic Help Center, "Manage Claude’s tool access". "Each connector takes up space in a conversation." / "Best for: Fewer than 10 connectors you use constantly." / "Trade-off: Claude may take an extra step to find the right connector before using it." / "Your selection only applies to that conversation. You can change it at any time." https://support.claude.com/en/articles/13730515 (checked on 2026-10-26)
[^research]: Anthropic Help Center, "Use research on Claude". "During research, Claude can use tools from your connectors automatically, without asking for approval each time." https://support.claude.com/en/articles/11088861 (checked on 2026-10-26)
[^skills]: Anthropic Help Center, "What are skills?". "Skills are available for users on Free, Pro, Max, Team, and Enterprise plans. This feature requires code execution to be enabled." / "Anyone can create skills by writing instructions in Markdown—no coding required for simple skills" / "Custom instructions apply broadly to all your conversations. Skills are task-specific and only load when relevant" / "Projects provide static background knowledge that's always loaded when you start chats within them." / "MCP connections give Claude access to tools, while skills teach Claude how to use those tools effectively." / "Claude determines which skills are relevant and loads the information it needs to complete that task, helping to prevent context window overload." https://support.claude.com/en/articles/12512176 (checked on 2026-10-26)
[^skills-use]: Anthropic Help Center, "Use skills in Claude". "Navigate to Settings > Capabilities and ensure that Code execution and file creation (called Create and edit files in the updated Settings layout) is enabled." / "You don't need to explicitly invoke them—Claude determines when each skill is needed based on your request." / "Toggle any skill on or off using the switch next to it. Disabled skills won't be available to Claude." / "Upload a ZIP file containing your skill folder." / "Try being more explicit in your request (e.g., "Use my brand guidelines skill to create a presentation")." / "The most significant risks are prompt injection, which allows Claude to be manipulated to execute unintended actions, and data exfiltration" https://support.claude.com/en/articles/12512180 (checked on 2026-10-26)
[^skills-make]: Anthropic Help Center, "How to create custom skills". "Recording a skill is available on Pro, Max, and Team plans, in Cowork in Claude for Mac." / "A recording can run for about 10 minutes." / "This is critical—Claude uses this to determine when to invoke your skill (200 characters maximum)." / "Write clear descriptions: Claude uses descriptions to decide when to invoke your skill. Be specific about when it applies." / "Iterate on the description if Claude isn't using it when expected." / "When you're iterating on a skill with Claude in chat, you can edit the skill files directly where they open beside the conversation. Highlight the text you want changed, click "Edit with Claude," and type your request." https://support.claude.com/en/articles/12512198 (checked on 2026-10-26)
[^directory]: Anthropic Help Center, "Browse skills, connectors, and plugins in one directory". "Our unified directory brings skills, connectors, and plugins together in one place" / "Skills you install from the directory are view-only." https://support.claude.com/en/articles/14328846 (checked on 2026-10-26)
[^plugins]: Anthropic Help Center, "Use plugins in Claude". "Plugins are available to all paid plans (Pro, Max, Team, Enterprise)." / "Each plugin bundles skills, connectors, and sub-agents into a single package" / "Claude includes a growing library of plugins for common knowledge work—including sales, finance, legal, marketing, HR, engineering, design, operations, data analysis, and more." / "Select the plugin you want, then click "Add."" / "Type "/" or click the "+" button to see the available skills from your plugins, in chat and in Cowork." / "You can add and use plugins in chat on the web, the Chat tab in Claude Desktop, and Claude Cowork." / "Hooks and sub-agents run in Cowork and Claude Code, not in chat, so they appear grayed out in chat." / "Only install plugins from sources you trust." / "This opens a new Cowork task with a prompt asking Claude to customize the plugin you chose." / "Click “Let's go” to start working with Claude to adjust the plugin's Skills and connectors to match how you work." The Korean help center writes this as "Customize (커스터마이징)" → "Let's go (시작하기)." https://support.claude.com/en/articles/13837440 (checked on 2026-10-26)
[^academy-connect]: Claude Academy "Claude 101" course, "Connecting your tools". "Return to Claude and try a simple request, like "Can you access my [tool name]?"" https://academy.claude.com/courses/claude-101/connecting-your-tools (checked on 2026-10-26)
[^academy-layers]: Claude Academy "Introduction to Claude Cowork" course, "Get better results faster". "If you find you're explaining the same workflows to Claude multiple times, those will be the right opportunities for your first skills." https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale (checked on 2026-10-26)
[^academy-skills]: Claude Academy "Claude 101" course, "Working with skills". "The easiest way to create a custom Skill is through conversation with Claude itself." / "Claude will interview you about your workflow, asking things like: What should this skill do? What makes good output for this type of work? Can you give examples of when you'd use this skill?" / "Templates, style guides, brand assets, or examples of work you're proud of all help Claude understand exactly what you're looking for." / "projects store knowledge, skills perform tasks" https://academy.claude.com/courses/claude-101/working-with-skills (checked on 2026-10-26)
[^academy-plugins]: Claude Academy "Introduction to Claude Cowork" course, "Plugins: Encode your team's expertise". "A plugin from the marketplace is a strong default, not a final answer." / "The more you shape it to your team's actual work, the more leverage it produces." https://academy.claude.com/courses/introduction-to-claude-cowork/plugins-cowork-as-a-specialist (checked on 2026-10-26)
[^connector-name]: In the help center, this appears as "Connectors (커넥터)" → "Manage connectors (커넥터 관리)," and it also notes that you can type `/`.
[^create-name]: In the updated Settings layout, this is called "Create and edit files (파일 생성 및 편집)."
[^discover-name]: In the help center, this appears as the "Discover (발견)" tab.
[^skill-upload-name]: In the help center, this appears as "+ Create skill (+ 스킬 만들기)" → "Upload skill (스킬 업로드)."
[^screen-connectors]: Verified directly in the message box "+" → "Add connectors (커넥터 추가)" submenu. Items are "Browse connectors (커넥터 둘러보기)" and "Add custom connector (커스텀 커넥터 추가)" (grayed out) (checked on 2026-10-28, web, Free plan)
