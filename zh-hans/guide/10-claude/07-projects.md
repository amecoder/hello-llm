# 第7章 项目——把资料和指令放在一处

<Badge type="info" text="选读" /> 需要的时候再读。跳过也能跟上后面的章节。

> **一句话总结**：用在同一件事上的资料和指令，请归拢到**项目**里。在项目里开的对话，每次都会带着这些资料和指令开始。

界面以 2026年10月的网页版为准。把聊天和 Cowork（把工作整个交给 Claude 去做的功能，[第9章](09-cowork.md)）合在一起的新界面正在陆续推送，所以菜单位置和名称可能因界面而异。
这一章的截图是免费套餐的网页界面。菜单名称按截图里看到的名称来写。帮助文档里出现的其他名称，集中放在脚注里。

这一章用到的是侧边菜单里的「项目（프로젝트）」。[^screen] 在下面的截图里，标为 ③。

## 项目 — 把资料和指令放在一处

**项目**（project）是为一件事准备的工作空间。每个项目都有各自独立的对话记录和**知识**（knowledge，放参考资料的地方）。[^projects]
比如，在「公司周报」项目里放进汇报模板文件。以后在里面开的对话，每次一开始就知道那个模板。

项目在免费套餐里也可以创建。免费用户最多 5 个。[^projects-how][^projects-limit]
在 Pro·Max·Ultra 套餐里，项目正在换成新版（测试版）。[^projects] 如果「项目」界面上出现「要开始一个项目吗？（프로젝트를 시작해 볼까요?）」，那就是新版。请看下面的[「新版项目」](#新版项目-—-把工作分开交给它)。[^screen-new-project]

### 创建和填充的方法

1. 打开侧边菜单 ③「项目」（claude.ai/projects）。点右上角 ①「新建项目（새 프로젝트）」。[^screen][^projects-how][^new-project-name]
2. 写上名称和说明。名称和说明**Claude 读不到。** 工作需要的内容，请放进知识或指令里。[^projects-how]
3. 在项目界面右边**项目知识**的「+」处上传文件或文字。放在这里的内容，会用在该项目的所有对话里。[^projects-how]
4. 在「设置项目指令（프로젝트 지침 설정）」里写下这个项目要遵守的规则，点「保存指令（지침 저장）」。[^projects-how]
5. 已有的对话，点对话名称旁边的箭头 →「添加到项目（프로젝트에 추가）」就能移过去。[^projects-how]

只在这一次对话里看的资料，不要放进项目知识，直接传到那个对话里。这样知识库不会变得杂乱。[^academy-projects]

![「项目」界面。红色编号标出：① 右上角「新建项目」按钮，② 中间的项目列表（部分带有「示例项目」标记），③ 侧边菜单的「项目」](../../../guide/10-claude/assets/shot-10-projects-marked.png)

项目名称和对话标题是改成示例的界面（免费套餐）。**红色编号和下面列表里的编号是同一个位置。**

- ①「新建项目」 — 创建新项目
- ② 项目列表 — 创建过的项目连同日期一起显示
- ③ 侧边菜单「项目」 — 打开这个界面的地方

列表里也有带「示例项目（예제 프로젝트）」标记的项目。[^screen] 如果看到不是自己创建的项目，请不要惊讶。

<!-- 需要截图：项目界面。右侧的「项目知识」栏和「+」，以及「设置项目指令」按钮 -->

[第5章](05-memory.md)的指令适用于所有对话。项目指令则**只适用于该项目里的对话。**[^personal][^project-instr-free]

### 即使在同一个项目里，对话内容也不会原样共享

即使在同一个项目里，**对话内容也不会整个带到下一次对话。** 在其他对话里也需要知道的内容，请放进项目知识。[^projects-how]
比如，昨天对话里定下的“表格用三列”，如果记忆开着，今天的新对话也许会知道。但如果是一定要遵守的规则，请写在指令或知识里。这样所有对话都会知道。

记忆是每个项目各有一份的。在项目里，会同时使用该项目的记忆和项目之外对话的记忆。不会使用其他项目的记忆。[^projects-how]
如果想让项目完全独立，请把项目界面记忆里的「使用账户记忆（계정 메모리 사용）」关掉。[^projects-how] 记忆本身在[第5章](05-memory.md)里讲。

### 资料变多时 — RAG

资料很多时，可以这样做：把文件名起得容易辨认，提问时指明文档名称。这样 Claude 就能缩小该去哪里找。[^rag]

```
从「2026年第3季度销售报告」文件里，只把各地区的销售额提取成表格。
```

在付费套餐里，当知识接近上限时，会自动切换成**只找出需要的部分来读的方式**（RAG，Retrieval Augmented Generation）。不需要另外打开或关闭。[^rag]

::: details 详细说明（点击展开）
切换成 RAG 后，项目里能放进去的量最多会增加到 10 倍。[^rag]
:::

### 整理时

- **先从一件事开始。** 比起一个装下所有事情的项目，更建议先从「周报」这样范围窄的项目开始。资料可以边用边补充。[^academy-projects]
- **过期的资料偶尔换一换。** 项目知识里如果留着旧资料，答案也可能是旧的内容。偶尔浏览一下知识列表，改一改。[^academy-projects]

::: details 其他要知道的事（点击展开）
- 加上**星标**，就能在侧边菜单里很快找到。[^projects-how]
- 结束的项目可以**归档**。归档的项目不能直接删除。要先「取消归档（보관 해제）」再删。[^projects-how]
- 和别人共享项目的功能，只有 Team·Enterprise（公司套餐）才有。[^projects]
:::

### 把要反复使用的模板放进指令

在[第1阶段第8章](../00-common/08-meta-prompting.md#_4-做成可重复使用的模板)里，你把做得好的请求变成了只换空白处就能反复使用的**模板**。把这个模板放进项目指令试试看。这样不用每次对话都粘贴模板。

```
在这个项目的对话里，把我发来的工作备忘整理成周报。
- 做成“已完成 / 进行中 / 下周计划”三列的表格
- 每个条目写一行
- 备忘里没有的内容不要编造，请标上[需核实]
```

::: details 得到的答案大致是这样（示例 — 点击展开）（点击展开）
这是本指南做的示例。实际的答案会因服务和每次情况而不同。

比如，这周的备忘是“报价单发给了两家。正在更换网站照片。下周与客户开会”，就会得到这样的答案。

> | 已完成 | 进行中 | 下周计划 |
> |---|---|---|
> | 向两家发送报价单 | 更换网站照片 | 与客户开会（日期[需核实]） |

**请确认有没有顺利得到**：是三列表格吗？每个条目是一行吗？有没有混进备忘里没有的内容？备忘里没有的日期之类的空缺处，有没有标上[需核实]？

:::

现在，在项目里的新对话中，只要粘贴这周的备忘就行了。

<Quiz id="ch207-projects" />

## 新版项目 — 把工作分开交给它

在 Pro·Max·Ultra 套餐里，**新版项目**（测试版）正在陆续开放。免费套餐暂时还是上面讲的项目。[^projects]

在新版里，**一个项目就是一场对话。** 想到要做的事就直接说，Claude 会把工作分成好几路。这些分支叫**线程**（thread），它们在云端（网络另一头的电脑）同时运行。[^projects]
就算合上笔记本电脑，线程也会继续工作。Claude 会告诉你哪些已经做完，哪些在等你的回答。[^projects] 所以很适合交给它要花一天以上的大工作。

![在新版「项目」界面点了「新建项目」的样子。后面能看到「要开始一个项目吗？」的提示，中间的窗口里有 ①「名称」、②「你想做什么样的工作？（可选）」、③「上下文（可选）」三栏和「创建项目」按钮](../../../guide/10-claude/assets/shot-new-project-marked.png)

*这是 Ultra 套餐的网页界面（2026-12-08）。没有真的创建项目，只打开窗口截了图。*[^screen-new-project]

- ①「名称（이름）」 — 项目名称
- ②「你想做什么样的工作？（어떤 작업을 하고 싶으신가요?）」 — 写下要交给它的工作。空着也可以
- ③「上下文（컨텍스트）」 — 放文件或文件夹的地方。你放进去的文件和 Claude 做出来的文件都会集中在这里[^projects]

和旧版不同的地方如下。

- **指令和文件照样使用。** 所有线程一开始就知道项目指令。[^projects]
- **旧项目会陆续迁移过去。** 指令、文件、对话记录、定时任务都会一起带过去，不会丢失任何东西。最近 30 天内用过的项目，迁移前会发邮件通知。[^projects]
- **不能和别人共享。**[^projects]
- **用量会减得更快。** 因为会同时运行好几个线程。一开始先从一件小事试起吧。[^projects]

<Quiz id="ch207-new-version" />

## 看视频了解更多

这是公司自己制作的介绍视频。画面和功能名称可能与这一章的说明不同。

> 下面的视频全是**英语**。在 YouTube 视频的设置（齿轮）→ 字幕 → **自动翻译 → 中文（简体）**，就可以看到中文字幕。视频可以直接在这个页面里播放。

**[Projects are now a conversation with Claude](https://www.youtube.com/watch?v=5qt_aGyAsKk)** · Claude · 适合想看看项目变成什么样的人（2026年9月，1分钟）

<YouTube id="5qt_aGyAsKk" title="Projects are now a conversation with Claude" />

这个视频介绍的是先向一部分用户开放的新方式，也就是把一个项目当作“一场对话”来用的样子。如果我的界面和视频不一样，请以这一章的说明为准。

## 亲手试一试

1. 用「新建项目」创建一个「周报」项目，把上面的模板放进项目指令。如果没有指令栏，就把模板写成文字，上传到项目知识里。
2. 在项目里打开一个新对话，随意写五行这周做的事发过去。看看表格是不是按指令生成的。
3. 在项目里再开一个新对话，在发第一条消息之前，把「+」→「记忆」（Memory）关掉（[第5章](05-memory.md#只关闭一个聊天的记忆)）。然后问“刚才的对话里我说了什么？”。确认关掉记忆的对话不知道前一个对话的内容。

**连续任务**（[准备读书会](../00-common/practice-kit.md)）：上传之前，先打开 members.csv，看看里面有没有姓名·联系方式这类个人信息。然后创建「读书会」项目，把四个示例文件（memo-next-month.txt、minutes-last-meeting.txt、members.csv、fees.csv）上传到「项目知识」里，再把第5章的那一行指令放进项目指令。在项目里的新对话中，只发“写一份11月的通知文初稿”，看看备忘和会议纪要的内容有没有被用进去。

## 小结

- 项目是把对话·知识·指令打包在一起的工作空间。免费用户最多创建 5 个（以帮助文档为准）。
- Claude 读不到项目的名称和说明。即使在同一个项目里，对话内容也不会整个带过去，所以需要大家都知道的内容，要放进知识或指令。
- 在付费套餐里，资料变多时会自动切换成 RAG。文件名要起得容易辨认。

## 术语整理

| 术语 | 中文名称 | 一句话解释 |
|---|---|---|
| Project | 项目 | 各自拥有对话记录和知识的工作空间 |
| Project knowledge | 项目知识 | 项目里所有对话共用的参考资料 |
| RAG | 检索增强生成 | 不读全部资料，只找出需要的部分来读的方式 |

<ChapterDone :chapter="207" />

下一章：[第8章 连接器·技能·插件——接上其他应用和你的做事方式](08-connectors-skills.md)

[^screen]: 在 Claude 网页界面（免费套餐，韩语）中亲自确认。侧边菜单「项目（프로젝트）」·「自定义（사용자 지정）」 /「项目」界面的「新建项目（새 프로젝트）」和「示例项目（예제 프로젝트）」标记 /「+」菜单里的「Skills」·「添加连接器（커넥터 추가）」·「添加插件（플러그인 추가）」 /「自定义」界面的「Skills」·「连接器（커넥터）」·「插件（플러그인）」标签页，「我的项目（내 항목）」·「探索（탐색）」，「+ 添加（추가）」，「试用（체험）」（确认日期 2026-10-26）
[^projects]: Anthropic 帮助文档，《What are projects?》。"Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases." / "For users on Team and Enterprise plans, projects can be shared with other members of your organization" / "Nothing is lost or deleted in the move." / "The new version of projects is rolling out in beta on Pro, Max, and Ultra plans in chat, Cowork, and Claude Code." / "a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud." / "if you close your laptop, the threads keep going." / "Every thread starts with the project's instructions" / "Context collects the files you add and the files Claude produces." / "we’ll email you before we move your projects." / "Projects on the new version (beta) can't be shared with other members." / "running several threads at once uses it faster." https://support.claude.com/en/articles/9517075 （确认日期 2026-10-26，新版内容为 2026-12-08）
[^projects-how]: Anthropic 帮助文档，《How can I create and manage projects?》。"Free users can create a maximum of five projects." / "Click "+ New Project" in the upper right corner." / "Give your project a name and description (note that Claude will not have access to these details)." / "Anything you upload to this space will be used across all of your chats within that project." / "Claude will use these instructions for all the chats within the project." / "Note: Context is not shared across chats within a project unless the information is added into the project knowledge base." / "While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects." / "There is no way to delete archived projects at this time (you must unarchive it first)." https://support.claude.com/en/articles/9519177 （确认日期 2026-10-26）
[^personal]: Anthropic 帮助文档，《Understanding Claude's personalization features》。"These instructions only apply to chats within that project." https://support.claude.com/en/articles/10185728 （确认日期 2026-10-26）
[^rag]: Anthropic 帮助文档，《Retrieval augmented generation (RAG) for projects》。"RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)." / "When your project knowledge approaches the context window limit, Claude will automatically enable RAG mode to expand your project's capacity by up to 10x while maintaining quality responses." / "When asking questions, you can reference specific documents by name to help Claude focus its search." https://support.claude.com/en/articles/11473015 （确认日期 2026-10-26）
[^academy-projects]: Claude Academy《Claude 101》课程《Introduction to projects》。"Simply upload it during the conversation and it stays separate from your project knowledge. It's a perfect way to share context or examples without cluttering the knowledge base." / "Begin with a specific use case rather than trying to create one project for everything. You can always add more content as you go." / "Outdated documents can lead to outdated responses. Review and update your project knowledge periodically." https://academy.claude.com/courses/claude-101/introduction-to-projects （确认日期 2026-10-26）
[^projects-limit]: 可能与价格页面的说明不同，请在你自己的界面上确认。
[^new-project-name]: 在帮助文档里写作「+ 새 프로젝트」（+ 新建项目）。
[^project-instr-free]: 免费套餐能否使用项目指令，各份文档的写法不一样。
[^screen-new-project]: 在 Claude 网页界面（Ultra 套餐，韩语）中亲自确认。`claude.ai/projects` 和 `claude.ai/cowork/projects` 都出现「要开始一个项目吗？（프로젝트를 시작해 볼까요?）」界面和 "Claude에게 더 큰 작업을 맡겨 보세요. Claude가 작업을 나누고, 여러 스레드를 동시에 실행하며, 백그라운드에서 계속 작업합니다."（把更大的工作交给 Claude 吧。Claude 会拆分工作，同时运行多个线程，并在后台持续工作。）提示 /「新建项目」窗口里的「이름」（名称）·「어떤 작업을 하고 싶으신가요? (선택 사항)」（你想做什么样的工作？（可选））·「컨텍스트 (선택 사항)」（上下文（可选））。帮助文档写着创建新项目时关掉「Project coordinator」就会创建旧版，但这个界面上没有那个开关（确认日期 2026-12-08）
