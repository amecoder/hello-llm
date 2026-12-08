# Chapter 7. Projects — Materials and Instructions in One Place

<Badge type="info" text="Optional" /> Read this when you need it. You can skip it and still follow the later chapters.

> **One-line summary**: Bundle materials and instructions for the same work into a **project**. Every chat you open there starts out knowing those materials and instructions.

The screens shown here are from the web version as of October 2026. A new layout combining chat and Cowork (a feature for handing Claude a whole task, [Chapter 9](09-cowork.md)) is rolling out gradually, so menu locations and names may vary on your screen.
The screenshots in this chapter are from the free web plan. We use the menu names shown in the screenshots. Other names used in the help center are collected in the footnotes.

In this chapter you will use "Projects (프로젝트)" in the side menu.[^screen] It is marked as ③ in the screenshot below.

## Projects — Materials and Instructions in One Place

A **project** is a workspace for a single type of work. Each project has its own chat history and **knowledge** (a place to store reference materials).[^projects]
For example, upload a report template file to a "Company Weekly Report" project. Every chat you open inside it will start already knowing that template.

You can create projects on the free plan too. Free accounts can create up to 5 projects.[^projects-how][^projects-limit]
On the Pro, Max, and Ultra plans, projects are switching to a new version (beta).[^projects] If the "Projects" screen shows "Shall we start a project? (프로젝트를 시작해 볼까요?)," you have the new version. See ["New Version of Projects"](#new-version-of-projects-—-splitting-up-the-work) at the end of this section.[^screen-new-project]

### How to Create and Fill a Project

1. Open ③ "Projects" (`claude.ai/projects`) in the side menu. Click ① "New Project (새 프로젝트)" in the upper right.[^screen][^projects-how][^new-project-name]
2. Enter a name and description. **Claude cannot read** the project name or description. Put anything needed for your work into the project knowledge or instructions.[^projects-how]
3. On the right side of the project screen, click "+" under **Project knowledge (프로젝트 지식)** to upload files or text. Anything you upload here is used across all chats in that project.[^projects-how]
4. In "Set project instructions (프로젝트 지침 설정)," write the rules to follow in this project and click "Save instructions (지침 저장)."[^projects-how]
5. To move an existing chat into the project, click the arrow next to the chat name → "Add to project (프로젝트에 추가)."[^projects-how]

If you only need a file for the current chat, upload it directly to that chat instead of adding it to project knowledge. That keeps your project knowledge from getting cluttered.[^academy-projects]

![The "Projects (프로젝트)" screen. Red numbers mark ① the "New Project (새 프로젝트)" button in the upper right, ② the project list in the center (some marked "Example project (예제 프로젝트)"), and ③ "Projects (프로젝트)" in the side menu](../../../guide/10-claude/assets/shot-10-projects-marked.png)

Project names and chat titles have been replaced with examples in this screenshot (free plan). **The red numbers match the numbered list below.**

- ① "New Project" — Creates a new project
- ② Project list — Shows the projects you made along with their dates
- ③ Side menu "Projects" — Opens this screen

Some items in the list are labeled "Example project (예제 프로젝트)."[^screen] Don't be surprised if you see projects you didn't create.

<!-- Screenshot needed: Project screen. Right-hand "Project knowledge (프로젝트 지식)" section with "+" and "Set project instructions (프로젝트 지침 설정)" button -->

The instructions from [Chapter 5](05-memory.md) apply to all chats. Project instructions apply **only to chats inside that project**.[^personal][^project-instr-free]

### Chats in the Same Project Do Not Automatically Share Their Contents

Even inside the same project, **what you say in one chat does not carry over in full to the next chat.** Put anything that other chats also need to know into the project knowledge.[^projects-how]
For example, if you decided yesterday that "tables should have three columns," a new chat today might know that if memory is turned on. But if it is a rule that must always be followed, write it in the project instructions or knowledge. Then every chat will know it.

Memory is kept separate for each project. Inside a project, Claude uses that project's memory together with your memory from chats outside of projects. It does not use memory from other projects.[^projects-how]
If you want to keep a project completely separate, turn off "Use account memory (계정 메모리 사용)" in the project screen's memory settings.[^projects-how] Memory itself is covered in [Chapter 5](05-memory.md).

### When You Have Lots of Materials — RAG

When you have a lot of materials, try this: give your files clear, easy-to-recognize names, and mention the document name when you ask a question. That helps Claude narrow down where to look.[^rag]

```
From the "2026 Q3 Sales Report" file, pull out only the sales by region in a table.
```

On paid plans, when your project knowledge grows close to the limit, Claude automatically switches to **a method that searches for and reads only the needed parts** (RAG, Retrieval Augmented Generation). There is nothing you need to turn on or off.[^rag]

::: details More details (click to expand)
Once it switches to RAG, the amount you can add to a project expands by up to 10 times.[^rag]
:::

### Tips for Staying Organized

- **Start with one specific task.** Instead of one giant project for everything, start with a narrow project like "Weekly Report." You can always add more materials as you use it.[^academy-projects]
- **Replace old materials from time to time.** If outdated files stay in your project knowledge, you may get outdated answers. Skim through your knowledge list occasionally and update it.[^academy-projects]

::: details Other things to know (click to expand)
- **Star** a project to find it quickly in the side menu.[^projects-how]
- You can **archive** finished projects. You cannot delete an archived project right away. "Unarchive (보관 해제)" it first, then delete it.[^projects-how]
- Sharing projects with other people is only available on Team and Enterprise (company) plans.[^projects]
:::

### Putting a Reusable Template into Project Instructions

In [Stage 1, Chapter 8](../00-common/08-meta-prompting.md#_4-turn-it-into-a-reusable-template), you turned a successful request into a reusable **template** where you only swap out the blanks. Try putting that template into your project instructions. Then you won't have to paste the template into every chat.

```
In chats in this project, organize the work notes I send into a weekly report.
- Make a three-column table: "Done / In Progress / Next Week's Plan"
- Write one line per item
- Do not make up anything not in the notes; mark it as [Needs check]
```

::: details What the reply roughly looks like (Example — click to expand) (click to expand)
This is an example created for this guide. Actual replies vary depending on the service and the moment.

For example, if this week's note is "Sent quotes to two places. Swapping website photos. Client meeting next week," you will get a reply like this:

> | Done | In Progress | Next Week's Plan |
> |---|---|---|
> | Sent quotes to two places | Swapping website photos | Client meeting (date [Needs check]) |

**Check if you got a good result**: Did it come back as a three-column table? Is each item one line? Did anything not in your notes sneak in? Is `[Needs check]` attached to missing details like the date?

:::

Now, in any new chat inside this project, all you need to paste is this week's notes.

<Quiz id="ch207-projects" />

## New Version of Projects — Splitting Up the Work

On the Pro, Max, and Ultra plans, the **new version of Projects** (beta) is opening up gradually. The free plan still has the projects described above.[^projects]

In the new version, **one project is one conversation**. Say what you need as it comes to mind, and Claude splits the work into several strands. Each strand is called a **thread**, and the threads run at the same time in the cloud (computers on the other side of the internet).[^projects]
The threads keep working even if you close your laptop. Claude tells you what is finished and what is waiting for your answer.[^projects] That makes it a good fit for big jobs that take more than a day.

![The new "Projects (프로젝트)" screen after clicking "New Project (새 프로젝트)." The "Shall we start a project? (프로젝트를 시작해 볼까요?)" message shows in the background, and the window in the center has ① "Name (이름)," ② "What would you like to work on? (Optional) (어떤 작업을 하고 싶으신가요? (선택 사항))," ③ "Context (Optional) (컨텍스트 (선택 사항))," and a "Create project (프로젝트 생성)" button](../../../guide/10-claude/assets/shot-new-project-marked.png)

*This is the Ultra plan web screen (2026-12-08). We only opened the window and did not create a project.*[^screen-new-project]

- ① "Name (이름)" — The project name
- ② "What would you like to work on? (어떤 작업을 하고 싶으신가요?)" — Where you write the work to hand off. You can leave it empty
- ③ "Context (컨텍스트)" — Where you add files or folders. Files you add and files Claude makes are collected here[^projects]

Here is what changes from the old version.

- **Instructions and files work the same way.** Every thread starts already knowing the project instructions.[^projects]
- **Old projects are moved over gradually.** Instructions, files, chat history, and scheduled tasks all come along, and nothing is lost. If you used a project in the last 30 days, you get an email before it is moved.[^projects]
- **You cannot share it with other people.**[^projects]
- **Your usage goes down faster.** That is because several threads run at once. Start with one small job first.[^projects]

<Quiz id="ch207-new-version" />

## Watch and Learn More

These are official intro videos made by the company. Screens and feature names may differ from the explanations in this chapter.

> All videos below are in **English**. Click Settings (the gear icon) on the YouTube video → Subtitles/CC → **Auto-translate** to watch with translated subtitles. The videos play right inside this page.

**[Projects are now a conversation with Claude](https://www.youtube.com/watch?v=5qt_aGyAsKk)** · Claude · For those who want to see how Projects have changed (Sep 2026, 1 min)

<YouTube id="5qt_aGyAsKk" title="Projects are now a conversation with Claude" />

This video introduces the new style opened to some users first, in which one project is used as "a single conversation." If your screen looks different from the video, follow the instructions in this chapter.

## Try It Yourself

1. Click "New Project" to create a "Weekly Report" project, and paste the template from earlier into the project instructions. If there is no instructions box, save the template as text and upload it to project knowledge.
2. Open a new chat inside the project, write five rough lines about what you did this week, and send it. Check if the table comes out following your instructions.
3. Open one more new chat inside the project, and before sending your first message, click "+" → turn off "Memory" ([Chapter 5](05-memory.md#turning-off-memory-for-a-single-chat)). Then ask, "What did I say in the previous chat?" Confirm that a chat with memory turned off does not know what was said in the earlier chat.

**Continuing Exercise** ([Preparing a Book Club](../00-common/practice-kit.md)): Before uploading, open `members.csv` to check that there is no real personal information like names or phone numbers. Next, create a "Book Club" project, upload the four sample files (`memo-next-month.txt`, `minutes-last-meeting.txt`, `members.csv`, `fees.csv`) to "Project knowledge," and put the one-line instruction from Chapter 5 into the project instructions. In a new chat inside the project, send only "Write a draft announcement for November" and see if the details from the memo and meeting minutes are included.

## Summary

- A project is a workspace that bundles chats, knowledge, and instructions. Free users can create up to 5 (according to the help center).
- Claude cannot read the project name or description. Even inside the same project, chat contents do not carry over in full, so put anything that all chats need to know into knowledge or instructions.
- On paid plans, when materials grow large, Claude automatically switches to RAG. Give your files easy-to-recognize names.

## Glossary

| Term | One-line meaning |
|---|---|
| Project | A workspace with its own separate chat history and knowledge |
| Project knowledge | Reference materials shared across all chats in a project |
| RAG | A method that searches for and reads only the needed parts instead of all materials |

<ChapterDone :chapter="207" />

Next chapter: [Chapter 8. Connectors, Skills, and Plugins — Adding Other Apps and Your Way of Working](08-connectors-skills.md)

[^screen]: Verified directly on the Claude web screen (free plan, Korean UI). Side menu "Projects (프로젝트)" and "Customize (사용자 지정)" / "New Project (새 프로젝트)" and "Example project (예제 프로젝트)" badge on the "Projects" screen / "Skills," "Add connectors (커넥터 추가)," and "Add plugins (플러그인 추가)" in the "+" menu / "Skills," "Connectors (커넥터)," and "Plugins (플러그인)" tabs, "My items (내 항목)" and "Explore (탐색)," "+ Add (+ 추가)," and "Try (체험)" on the "Customize" screen (checked on 2026-10-26)
[^projects]: Anthropic Help Center, "What are projects?". "Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases." / "For users on Team and Enterprise plans, projects can be shared with other members of your organization" / "Nothing is lost or deleted in the move." / "The new version of projects is rolling out in beta on Pro, Max, and Ultra plans in chat, Cowork, and Claude Code." / "a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud." / "if you close your laptop, the threads keep going." / "Every thread starts with the project's instructions" / "Context collects the files you add and the files Claude produces." / "we’ll email you before we move your projects." / "Projects on the new version (beta) can't be shared with other members." / "running several threads at once uses it faster." https://support.claude.com/en/articles/9517075 (checked on 2026-10-26; new-version details checked on 2026-12-08)
[^projects-how]: Anthropic Help Center, "How can I create and manage projects?". "Free users can create a maximum of five projects." / "Click "+ New Project" in the upper right corner." / "Give your project a name and description (note that Claude will not have access to these details)." / "Anything you upload to this space will be used across all of your chats within that project." / "Claude will use these instructions for all the chats within the project." / "Note: Context is not shared across chats within a project unless the information is added into the project knowledge base." / "While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects." / "There is no way to delete archived projects at this time (you must unarchive it first)." https://support.claude.com/en/articles/9519177 (checked on 2026-10-26)
[^personal]: Anthropic Help Center, "Understanding Claude's personalization features". "These instructions only apply to chats within that project." https://support.claude.com/en/articles/10185728 (checked on 2026-10-26)
[^rag]: Anthropic Help Center, "Retrieval augmented generation (RAG) for projects". "RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)." / "When your project knowledge approaches the context window limit, Claude will automatically enable RAG mode to expand your project's capacity by up to 10x while maintaining quality responses." / "When asking questions, you can reference specific documents by name to help Claude focus its search." https://support.claude.com/en/articles/11473015 (checked on 2026-10-26)
[^academy-projects]: Claude Academy "Claude 101" course, "Introduction to projects". "Simply upload it during the conversation and it stays separate from your project knowledge. It's a perfect way to share context or examples without cluttering the knowledge base." / "Begin with a specific use case rather than trying to create one project for everything. You can always add more content as you go." / "Outdated documents can lead to outdated responses. Review and update your project knowledge periodically." https://academy.claude.com/courses/claude-101/introduction-to-projects (checked on 2026-10-26)
[^projects-limit]: This may differ from what is described on the pricing page, so check your own screen.
[^new-project-name]: In the help center, this appears as "+ New Project (+ 새 프로젝트)."
[^project-instr-free]: Different help articles state differently whether project instructions are available on the free plan.
[^screen-new-project]: Verified directly on the Claude web screen (Ultra plan, Korean UI). Both `claude.ai/projects` and `claude.ai/cowork/projects` show the "Shall we start a project? (프로젝트를 시작해 볼까요?)" screen with the message "Hand Claude a bigger task. Claude splits up the work, runs several threads at once, and keeps working in the background. (Claude에게 더 큰 작업을 맡겨 보세요. Claude가 작업을 나누고, 여러 스레드를 동시에 실행하며, 백그라운드에서 계속 작업합니다.)" / "Name (이름)," "What would you like to work on? (Optional) (어떤 작업을 하고 싶으신가요? (선택 사항))," and "Context (Optional) (컨텍스트 (선택 사항))" in the "New Project (새 프로젝트)" window. The help center says that turning off "Project coordinator" when creating a new project creates an old-version project, but this screen did not have that switch (checked on 2026-12-08)
