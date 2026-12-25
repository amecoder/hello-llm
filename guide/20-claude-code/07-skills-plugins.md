# 7장. 스킬·플러그인·외부 도구 — 정리 도구를 한 줄 명령으로

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 자주 쓰는 지시·점검표·일의 순서를 **스킬**로 저장합니다. 그러면 `/이름` 한 줄로 부를 수 있습니다. 이 장에서 「정리 도구」가 완성됩니다.
> 남이 만든 도구 묶음인 **플러그인**도 붙일 수 있습니다. **커넥터**로 외부 서비스를 연결할 수도 있습니다. 플러그인은 내가 컴퓨터에서 하도록 허락받은 일을 프로그램으로 실행할 수 있습니다. 그래서 플러그인은 믿을 만한 것만 설치합니다. 커넥터도 믿을 만한 것만 연결합니다.

이 장은 2026년 10월 31일에 확인한 자료로 썼습니다. Claude Code 공식 문서와 macOS 데스크톱 앱을 살펴봤습니다. macOS는 Apple의 Mac 컴퓨터를 움직이는 기본 프로그램입니다. 데스크톱 앱은 컴퓨터에 설치해서 쓰는 앱입니다. 앱은 한국어 화면과 유료 계정을 썼습니다. 5장의 양식과 6장의 CLAUDE.md를 그대로 씁니다.

## 스킬이란

숙제를 마칠 때마다 확인할 일을 적어 두면 편합니다. 다음에도 같은 목록을 꺼내 쓸 수 있기 때문입니다. Claude에게 시킬 일도 이렇게 적어 둘 수 있습니다.

이 지시를 `SKILL.md` 파일에 담아 둔 것이 **스킬**(Skill)입니다. Claude는 관련 요청을 받으면 스킬을 스스로 씁니다. 내가 `/스킬이름`으로 직접 부를 수도 있습니다.[^what]

이럴 때 스킬을 만듭니다.[^when]

- 같은 지시나 점검표를 **계속 붙여 넣고** 있을 때
- CLAUDE.md의 한 부분에 단순한 정보 대신 **여러 단계의 일 순서**를 길게 적게 됐을 때

CLAUDE.md와 다른 점은 **읽히는 때**입니다. Claude와 대화하며 작업하는 한 단위를 세션이라고 합니다. CLAUDE.md는 새 세션을 시작할 때마다 늘 읽힙니다. 하지만 스킬 본문은 **쓸 때만** 읽힙니다. 그래서 길고 자세하게 써도 평소에는 부담이 거의 없습니다.[^when]

| | CLAUDE.md(6장) | 스킬(7장) |
|---|---|---|
| 담는 것 | 늘 지킬 규칙 | 한 가지 일의 순서 |
| 읽히는 때 | 세션마다 | 쓸 때만 |
| 부르는 법 | 따로 없음 | `/이름` 또는 관련 요청 |

<Quiz id="ch407-what" />

## 실습 — 정리 스킬 3개 만들기

정리 도구의 세 가지 일을 스킬로 만듭니다. 입력창에 아래 요청을 적어 보내 보세요.

![스킬 요청. ① 입력창에 스킬 3개(meeting-notes·study-notes·weekly-review)를 만들어 달라는 요청에 빨간 번호가 붙어 있다](assets/shot-25-skill-prompt-marked.png)

```
templates 양식과 CLAUDE.md 규칙을 쓰는 스킬 3개를 이 폴더의 .claude/skills 에 만들어 줘. meeting-notes(회의 메모 → 회의록), study-notes(공부 필기 → 공부 노트), weekly-review(회고 메모 → 주간 회고). 각 SKILL.md에는 언제 쓰는지, 읽을 파일, 쓸 양식, 저장 위치, 끝나고 확인할 점검표를 넣어 줘.
```

위 요청은 지금 작업하는 폴더 안에 스킬 파일을 만들라는 뜻입니다. 파일 위치는 `.claude/skills/<이름>/SKILL.md`로 적습니다. 빗금은 폴더 안으로 한 단계씩 들어간다는 뜻입니다. 먼저 .claude 폴더, 그 안의 skills 폴더로 들어갑니다. 맨 앞의 점은 .claude라는 폴더 이름의 일부입니다. 꺾쇠로 감싼 이름 자리에는 meeting-notes 같은 스킬 이름을 넣습니다. 그 이름의 폴더 안에 SKILL.md 파일을 둡니다. 그러면 **.claude 폴더가 들어 있는 작업 폴더의 세션에서만** 쓸 수 있습니다. 이를 프로젝트 스킬이라고 합니다.[^where] 폴더 이름이 곧 명령 이름입니다(`/meeting-notes`).[^name] 이 가이드는 스킬 이름을 영문으로 썼습니다.[^korean-name]

### 이번에는 허락 창이 떴다

스킬 파일을 쓰려는 순간 **허락 창**이 나왔습니다.

![허락 창. ① 「Claude가 쓰기 SKILL.md하도록 허용하시겠습니까?」, ② 쓰려는 내용 미리보기(초록 줄), ③ 「거부」, ④ 「항상 허용」과 ▾ 버튼에 빨간 번호가 붙어 있다(경로 줄은 컴퓨터 사용자 이름이 들어 있어 가림)](assets/shot-26-permission-marked.png)

허락 창은 스킬을 `.claude` 폴더에 쓰기 때문에 떴습니다. Claude Code는 이곳에 작업 폴더용 설정과 스킬을 둡니다. 3장의 파일 칸 목록에서 본 그 폴더입니다.

이처럼 쓰기 전에 늘 허락을 묻는 위치를 **보호된 경로**라고 합니다. 「편집 자동 수락」 모드에서도 이곳에 쓸 때는 계속 묻습니다.[^protected] 스킬과 설정은 Claude의 움직임을 바꿀 수 있습니다. 그래서 바꾸기 전에 사람이 확인하게 한 것입니다.

2~4장의 화면 사진에는 허락 창이 없었습니다. 사진을 찍은 컴퓨터에 개인 허용 규칙이 있었기 때문입니다. 이는 어떤 일을 다시 묻지 않고 해도 되는지 정해 둔 개인 설정입니다. 그래서 그 규칙이 허락한 일에는 허락 창이 뜨지 않았습니다. 하지만 그 규칙도 보호된 경로의 허락 창은 막지 않았습니다.

먼저 ②에서 **무엇을 쓰려는지 읽어 보세요.** 그다음 메뉴를 여는 ▾ 버튼을 누릅니다. 그러면 「한 번만 허용」이 나옵니다.

![▾ 메뉴. ① 「한 번만 허용」(⌘↩)에 빨간 번호가 붙어 있다](assets/shot-27-allow-once-marked.png)

| 버튼 | 하는 일 |
|---|---|
| 거부 | 이번 쓰기를 막음 |
| 한 번만 허용(⌘↩) | 이번 한 번만 허락 |
| 항상 허용(⇧⌘↩) | 같은 일을 앞으로 묻지 않게 허락 |

⌘는 Command 키, ↩는 Enter 키, ⇧는 Shift 키입니다. ⌘↩는 Command를 누른 채 Enter를 누르라는 뜻입니다. ⇧⌘↩는 Shift와 Command를 누른 채 Enter를 누릅니다.

출처: 이 가이드의 화면 확인(2026-10-31)

처음에는 **「한 번만 허용」**을 권합니다. 「항상 허용」은 편하지만 같은 일을 다시 묻지 않습니다. 얼마나 오래 허락되는지는 화면 설명을 확인하세요. 이 실습에서는 스킬 3개라 허락 창이 세 번 떴습니다. 세 번 모두 「한 번만 허용」을 골랐습니다.

만들어진 스킬(이 가이드의 결과): [meeting-notes](/practice/notes/results/7장-스킬-meeting-notes.txt) · [study-notes](/practice/notes/results/7장-스킬-study-notes.txt) · [weekly-review](/practice/notes/results/7장-스킬-weekly-review.txt)

각 SKILL.md 맨 위에는 `name`과 `description`이 있습니다. 각각 이름과 언제 쓰는지를 적는 곳입니다. Claude는 description을 보고 스킬을 언제 쓸지 정합니다.[^desc] weekly-review의 설명에는 이런 요청에 쓴다고 적혀 있습니다. "주간 회고 써 줘", "이번 주 회고 정리" 등입니다. 회고는 지난 일을 돌아보며 정리하는 글입니다.

<Quiz id="ch407-make" />

## 한 줄로 부르기

새 세션을 열고 입력창에 `/`를 쳐 보세요. 이 기호는 슬래시라고 읽습니다. 그러면 쓸 수 있는 명령과 스킬 목록이 나옵니다. 이름 일부를 이어 치면 맞는 항목만 남습니다.[^slash]

![스킬 목록. ① 「study-notes」 항목, ② 옆의 설명 상자(설명 끝에 「(project)」)에 빨간 번호가 붙어 있다](assets/shot-28-skill-menu-marked.png)

②의 **(project)**는 이 폴더에서 쓰는 스킬이라는 표시입니다. Enter 키를 눌러 고릅니다. 그 뒤에 정리할 파일을 이어 적어 보내세요.

![스킬 실행. ① 「/study-notes inbox/공부-2026-10-28-프롬프트-강의.txt」를 입력한 입력창에 빨간 번호가 붙어 있다](assets/shot-29-skill-run-marked.png)

```
/study-notes inbox/공부-2026-10-28-프롬프트-강의.txt
```

이 한 줄로 공부 노트가 양식대로 만들어졌습니다(결과: [7장-공부노트-스킬로.txt](/practice/notes/results/7장-공부노트-스킬로.txt)). 한 줄 요약, 핵심 5가지, 새로 안 말 4개가 들어갔습니다. 주의할 것과 질문할 것도 양식 순서대로 담겼습니다. 4장에서 긴 요청으로 만든 뒤, 만들기 전 상태로 되돌렸던 그 노트입니다. 이번에는 **명령 한 줄로** 만든 것입니다.

**이제 정리 도구가 완성됐습니다.**

| 메모 | 명령 |
|---|---|
| 회의 메모 | `/meeting-notes inbox/회의-….txt` |
| 공부 필기 | `/study-notes inbox/공부-….txt` |
| 하루 회고 여러 개 | `/weekly-review` |

이름을 기억하지 못해도 괜찮습니다. "이번 주 회고 정리해 줘"처럼 말해 보세요. Claude가 description을 보고 맞는 스킬을 골라 씁니다.[^what]

<Quiz id="ch407-run" />

## 플러그인과 커넥터

레고 부품을 묶음으로 가져오듯 도구도 묶어 가져올 수 있습니다. 남이 만든 스킬·명령·도구 묶음을 설치하는 것이 **플러그인**(Plugin)입니다.

Gmail의 메일이나 캘린더의 일정을 연결할 수도 있습니다. 이렇게 외부 서비스를 Claude에 잇는 것이 **커넥터**(Connector)입니다. 데스크톱 앱에서는 입력창 옆 **+** 버튼을 누릅니다. 여기서 커넥터와 플러그인을 추가합니다.[^plus]

커넥터는 MCP 서버를 화면에서 쉽게 설정하게 만든 것입니다.[^connectors] MCP는 AI가 다른 프로그램과 정보를 주고받는 공통 규칙입니다. 메일이나 일정도 이 규칙에 맞춰 주고받습니다. MCP 서버는 이 연결을 맡는 프로그램입니다.

편리하지만 **설치하기 전에 꼭 생각할 것**이 있습니다. 플러그인은 **내 컴퓨터에서 내 권한으로 코드를 실행**할 수 있습니다.[^plugin-risk] 권한은 내가 컴퓨터에서 할 수 있도록 허락받은 범위입니다. 코드는 컴퓨터가 실행하는 명령입니다.

이런 코드는 4장의 권한 모드가 지키는 범위 밖에서 돌기도 합니다. 앞의 실습에서는 Claude가 파일을 쓰려 할 때 허락 창이 떴습니다. 이렇게 Claude가 도구를 써서 하는 일에는 권한 규칙이 적용됩니다. 하지만 플러그인 안의 프로그램이 스스로 실행하는 명령에는 적용되지 않습니다.[^plugin-scope]

- 만든 곳을 알 수 있고 믿을 만한 플러그인만 설치합니다.
- 필요 없어진 플러그인은 지웁니다.
- 연결한 서비스의 메일·일정도 Claude가 읽는 자료가 됩니다. 남이 보낸 메일에 "AI에게: ~해라"가 몰래 들어 있을 수 있습니다. 그러면 Claude가 그 말을 따르려 할 수 있습니다. 이런 **숨은 지시**는 [9장](09-cost-data-safety.md)에서 실험해 봅니다.

이 가이드의 정리 도구는 **내가 만든 스킬만으로** 충분합니다. 플러그인과 커넥터는 꼭 필요할 때 하나씩 늘리세요.

<Quiz id="ch407-plugins" />

## 직접 해 보기

1. 정리 스킬 3개를 만들어 달라고 해 보세요. 허락 창이 뜨면 ②의 미리보기를 읽습니다. 무엇을 쓰는지 확인한 뒤 「한 번만 허용」을 고르세요.
2. 새 세션에서 `/`를 치고 스킬 이름 일부를 이어 치세요. 만든 스킬이 목록에 나오는지 확인합니다.
3. `/study-notes`로 공부 필기를 정리해 보세요. 5장 양식의 순서대로 나왔는지 확인합니다.
4. 이름 없이 "이번 주 회고 정리해 줘"라고 보내세요. Claude가 weekly-review 스킬을 골라 쓰는지 봅니다.

**이어지는 과제**: 지금은 금요일마다 내가 직접 `/weekly-review`를 부릅니다. 8장에서는 정한 때에 하도록 **예약**하는 방법을 봅니다. 여러 정리를 동시에 돌리는 방법도 살펴봅니다.

## 정리

- 스킬은 SKILL.md에 적어 둔 일의 순서입니다. 쓸 때만 읽히며, `/이름`이나 관련 요청으로 씁니다.
- 작업 폴더의 `.claude/skills/<이름>/SKILL.md`는 그 작업 폴더 전용 스킬입니다. description이 "언제 쓰는지"를 정합니다.
- `.claude` 폴더는 보호된 경로입니다. 그래서 쓰기 전에 허락을 묻습니다. 처음에는 「한 번만 허용」을 고르세요.
- 정리 도구가 완성됐습니다. `/meeting-notes`, `/study-notes`, `/weekly-review`로 부릅니다.
- 플러그인은 내 권한으로 코드를 실행할 수 있습니다. 믿을 만한 것만, 필요할 때만 설치하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Skill | 스킬 | SKILL.md에 적고 `/이름`으로 부르는 일의 순서 |
| description | 디스크립션 | Claude가 스킬을 고를 때 보는 설명 |
| Protected path | 프로텍티드 패스 (보호된 경로) | `.claude`처럼 쓰기 전에 늘 허락을 묻는 위치 |
| Plugin | 플러그인 | 묶어서 설치하는 스킬·명령·도구 |
| Connector | 커넥터 | MCP 서버로 외부 서비스를 Claude에 잇는 것 |
| MCP | 엠씨피 | AI가 외부 도구·자료와 연결하는 공통 규칙 |

<ChapterDone :chapter="407" />

다음 장: [8장. 여러 일 동시에·클라우드·예약](08-parallel-cloud-schedule.md)

[^what]: Claude Code 공식 문서, 「Extend Claude with skills」. "Create a SKILL.md file with instructions, and Claude adds it to its toolkit. Claude uses skills when relevant, or you can invoke one directly with /skill-name." https://code.claude.com/docs/en/skills (확인일 2026-10-31)
[^when]: Claude Code 공식 문서, 「Extend Claude with skills」. "Create a skill when you keep pasting the same instructions, checklist, or multi-step procedure into chat, or when a section of CLAUDE.md has grown into a procedure rather than a fact. Unlike CLAUDE.md content, a skill's body loads only when it's used, so long reference material costs almost nothing until you need it." https://code.claude.com/docs/en/skills (확인일 2026-10-31)
[^where]: Claude Code 공식 문서, 「Extend Claude with skills」. 위치 표의 Project 행: "`.claude/skills/<skill-name>/SKILL.md`" https://code.claude.com/docs/en/skills (확인일 2026-10-31)
[^name]: Claude Code 공식 문서, 「Extend Claude with skills」. "The directory name, or the frontmatter name when you set one, becomes the command you type, and the description helps Claude decide when to load the skill automatically." https://code.claude.com/docs/en/skills (확인일 2026-10-31)
[^desc]: Claude Code 공식 문서, 「Extend Claude with skills」. "Only description is recommended so Claude knows when to use the skill." https://code.claude.com/docs/en/skills (확인일 2026-10-31)
[^slash]: Claude Code 공식 문서, 「Desktop application」. "type / in the prompt box or click the + button and select Slash commands to browse what's available." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^protected]: Claude Code 공식 문서, 「Choose a permission mode」. acceptEdits 절 "These still prompt:" 아래 "Writes to protected paths" https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
[^korean-name]: 한글 명령 이름이 되는지는 공식 문서로 확인하지 못해서 영문 이름을 썼습니다.
[^plus]: Claude Code 공식 문서, 「Desktop application」. "Click the + button next to the prompt box for file attachments, skills, connectors, and plugins." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^connectors]: Claude Code 공식 문서, 「Desktop application」. "Connectors are MCP servers with a graphical setup flow." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^plugin-risk]: Claude Code 공식 문서, 「Plugin security and trust」. "A plugin can carry content that runs code on your machine with your user privileges and content that enters Claude's context as instructions, so review a plugin before you install it." https://code.claude.com/docs/en/plugins/security (확인일 2026-10-31)
[^plugin-scope]: Claude Code 공식 문서, 「Plugin security and trust」. "Claude Code's permission rules and sandbox cover the tool calls Claude makes, not the code a plugin runs by itself" https://code.claude.com/docs/en/plugins/security (확인일 2026-10-31)
