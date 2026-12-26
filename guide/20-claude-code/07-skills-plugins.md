# 7장. 스킬·플러그인·외부 도구 — 정리 도구를 한 줄 명령으로

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 매번 붙여 넣던 지시·점검표·여러 단계의 절차를 **스킬**로 만들어 두면 `/이름` 한 줄로 부를 수 있습니다. 이 장에서 「정리 도구」가 완성됩니다.
> 남이 만든 **플러그인**과 외부 서비스 **커넥터**도 연결할 수 있습니다. 다만 내 권한으로 코드를 실행하므로 믿을 만한 것만 설치하세요.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서와 macOS 데스크톱 앱(한국어 화면, 유료 계정)을 바탕으로 썼습니다. 5장의 양식과 6장의 CLAUDE.md를 그대로 씁니다.

공부 필기를 정리하려고 지난 대화를 엽니다. 지난번에 잘 써먹은 요청을 찾느라 한참 위로 올라가요. 필기만 바뀌었는데 같은 설명을 또 해야 하네요. 자주 하는 부탁을 이름 하나로 불러 쓸 수 있다면 어떨까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 스킬이란

지난주 공부 필기를 정리할 때 쓴 부탁을 이번 주에도 붙여 넣습니다. 양식을 읽고, 내용을 정리하고, 정해 둔 곳에 저장하라는 순서는 그대로예요.

매번 붙여 넣는 대신, 이 순서를 한 번만 적어 둘 수는 없을까요?

SKILL.md라는 파일에 적어 두면 됩니다. 이렇게 준비한 절차를 스킬이라고 해요. Claude가 관련된 요청에 맞춰 쓰거나, 내가 이름을 불러 쓸 수 있습니다.

늘 지킬 규칙을 담은 CLAUDE.md는 대화를 새로 시작할 때마다 읽습니다. 스킬 본문은 그 일을 할 때만 읽으니, 절차가 길어져도 평소 부담은 적어요.

**늘 지킬 규칙은 CLAUDE.md에, 필요할 때 쓸 절차는 스킬에 적어 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

같은 일을 시킬 때마다 지시를 길게 적는 대신, `SKILL.md` 파일에 미리 적어 둘 수 있습니다. 이것을 **스킬**(Skill)이라고 합니다. Claude는 관련 있는 요청을 받으면 스스로 스킬을 쓰고, 내가 `/스킬이름`으로 직접 부를 수도 있습니다.[^what]

다음과 같은 때 스킬을 만들어 보세요.[^when]

- 같은 지시나 점검표를 **계속 붙여 넣고** 있을 때
- CLAUDE.md의 한 부분이 "사실"보다 **여러 단계의 절차**를 설명하는 내용으로 길어졌을 때

CLAUDE.md와 스킬은 **언제 읽는지**가 다릅니다. Claude는 세션마다 CLAUDE.md를 읽지만, 스킬 본문은 **쓸 때만** 읽습니다. 그래서 스킬은 길고 자세하게 써 두어도 평소에는 부담이 거의 없습니다.[^when]

| | CLAUDE.md(6장) | 스킬(7장) |
|---|---|---|
| 담는 것 | 늘 지킬 규칙 | 한 가지 일의 절차 |
| 읽는 때 | 세션마다 | 쓸 때만 |
| 부르는 법 | 따로 없음 | `/이름` 또는 관련 요청 |

:::

<Quiz id="ch407-what" />

## 실습 — 정리 스킬 3개 만들기

공부 필기를 정리하는 순서를 스킬로 만들어 달라고 부탁했습니다. 그런데 파일을 쓰기 전에 허락 창이 뜹니다.

파일 편집을 자동으로 받아들이게 해 두었는데 왜 또 물을까요?

이번에 쓰려는 곳은 .claude 폴더입니다. Claude의 설정과 스킬이 들어가는 곳이에요. 여기서 바꾼 내용은 Claude가 일하는 방식에도 영향을 줍니다.

그래서 이 폴더는 쓰기 전에 늘 허락을 묻도록 보호되어 있습니다. 「편집 자동 수락」 모드여도 마찬가지예요.

창이 뜨면 쓰려는 내용을 먼저 읽어 보세요. 처음에는 ▾를 눌러 「한 번만 허용」을 고르면 됩니다.

**일하는 방식을 바꾸는 파일이니, 무엇을 쓰려는지 보고 허락하세요.**

정리 도구가 하는 세 가지 일을 각각 스킬로 만들어 보겠습니다.

![스킬 요청. ① 입력창에 스킬 3개(meeting-notes·study-notes·weekly-review)를 만들어 달라는 요청에 빨간 번호가 붙어 있다](assets/shot-25-skill-prompt-marked.png)

```
templates 양식과 CLAUDE.md 규칙을 쓰는 스킬 3개를 이 폴더의 .claude/skills 에 만들어 줘. meeting-notes(회의 메모 → 회의록), study-notes(공부 필기 → 공부 노트), weekly-review(회고 메모 → 주간 회고). 각 SKILL.md에는 언제 쓰는지, 읽을 파일, 쓸 양식, 저장 위치, 끝나고 확인할 점검표를 넣어 줘.
```

작업하는 폴더 안에 `.claude/skills/<이름>/SKILL.md`를 두면 **그 폴더의 세션에서만** 쓰는 프로젝트 스킬이 됩니다.[^where] 폴더 이름이 곧 명령 이름입니다(`/meeting-notes`).[^name] 이 가이드에서는 스킬 이름을 영문으로 썼습니다.[^korean-name]

### 이번에는 허락 창이 떴다

Claude가 스킬 파일을 쓰려는 순간 **허락 창**이 나왔습니다.

![허락 창. ① 「Claude가 쓰기 SKILL.md하도록 허용하시겠습니까?」, ② 쓰려는 내용 미리보기(초록 줄), ③ 「거부」, ④ 「항상 허용」과 ▾ 버튼에 빨간 번호가 붙어 있다(경로 줄은 컴퓨터 사용자 이름이 들어 있어 가림)](assets/shot-26-permission-marked.png)

::: details 자세히 읽기 (눌러서 펼치기)

스킬을 `.claude` 폴더에 저장하려고 해서 허락을 묻는 것입니다. `.claude`는 Claude Code가 작업 폴더의 설정과 스킬을 보관하는 곳으로, 3장의 파일 목록에서 봤던 폴더입니다.

이곳에 파일을 쓰려면 늘 허락을 받아야 합니다. 이런 위치를 **보호된 경로**라고 하며, 「편집 자동 수락」 모드에서도 쓰기 전에 계속 허락을 묻습니다.[^protected] 스킬이나 설정처럼 Claude의 동작을 바꾸는 파일이 들어 있으니, 바꾸기 전에 사람이 확인하도록 한 것입니다.

2~4장의 캡처에 허락 창이 없었던 이유는 캡처한 컴퓨터에 개인 허용 규칙이 있었기 때문입니다. 하지만 그 규칙이 있어도 보호된 경로에 쓸 때는 허락을 물었습니다.

:::

②에서는 **어떤 내용을 쓰려는지 미리 읽을 수 있습니다.** ▾를 누르면 「한 번만 허용」이 나옵니다.

![▾ 메뉴. ① 「한 번만 허용」(⌘↩)에 빨간 번호가 붙어 있다](assets/shot-27-allow-once-marked.png)

| 버튼 | 하는 일 |
|---|---|
| 거부 | 이번 쓰기를 막음 |
| 한 번만 허용(⌘↩) | 이번 한 번만 허락 |
| 항상 허용(⇧⌘↩) | 앞으로 같은 일은 묻지 않고 하도록 허락 |

출처: 이 가이드의 화면 확인(2026-10-31)

처음에는 **「한 번만 허용」**을 권합니다. 「항상 허용」은 편하지만, 같은 일을 할 때 다시 묻지 않습니다(얼마나 오래 적용되는지는 화면 설명을 확인하세요). 이 실습에서는 스킬 3개를 만들어서 허락 창이 세 번 떴고, 모두 「한 번만 허용」을 골랐습니다.

::: details 자세히 읽기 (눌러서 펼치기)

이 가이드에서 만든 스킬은 아래 링크에서 볼 수 있습니다. [meeting-notes](/practice/notes/results/7장-스킬-meeting-notes.txt) · [study-notes](/practice/notes/results/7장-스킬-study-notes.txt) · [weekly-review](/practice/notes/results/7장-스킬-weekly-review.txt)

각 SKILL.md 맨 위에는 `name`(이름)과 `description`(언제 쓰는지)이 있습니다. Claude는 description을 보고 언제 그 스킬을 쓸지 정합니다.[^desc] 예를 들어 weekly-review의 description에는 "주간 회고 써 줘", "이번 주 회고 정리" 같은 요청에 쓴다고 적혀 있습니다.

:::

<Quiz id="ch407-make" />

## 한 줄로 부르기

다음 강의를 듣고 새 필기를 가져왔습니다. 정리하는 순서는 이미 스킬에 적어 두었지요. 이번에는 무엇을 알려 주면 될까요?

어떤 스킬을 쓸지, 어느 파일을 정리할지 알려 주면 됩니다. 공부 노트를 만드는 /study-notes 뒤에 필기 파일의 위치를 적어 보내세요.

지난번의 긴 부탁을 다시 붙여 넣을 필요가 없어요. 스킬을 부르면 Claude가 적어 둔 절차대로 이번 필기를 정리합니다.

이름이 생각나지 않으면 입력창에 /부터 쳐 보세요. 목록에서 고를 수 있습니다.

**스킬 이름 뒤에 정리할 파일의 위치를 적으면, 같은 절차를 다시 쓸 수 있습니다.**

새 세션의 입력창에 `/`를 치면 쓸 수 있는 명령과 스킬 목록이 나옵니다. 이름 일부를 이어서 치면 그 이름에 맞는 항목만 남습니다.[^slash]

![스킬 목록. ① 「study-notes」 항목, ② 옆의 설명 상자(설명 끝에 「(project)」)에 빨간 번호가 붙어 있다](assets/shot-28-skill-menu-marked.png)

②의 **(project)**는 이 폴더에서 쓰는 프로젝트 스킬이라는 뜻입니다. Enter로 스킬을 고른 뒤, 정리할 파일의 경로를 이어 적어 보내세요.

![스킬 실행. ① 「/study-notes inbox/공부-2026-10-28-프롬프트-강의.txt」를 입력한 입력창에 빨간 번호가 붙어 있다](assets/shot-29-skill-run-marked.png)

```
/study-notes inbox/공부-2026-10-28-프롬프트-강의.txt
```

::: details 자세히 읽기 (눌러서 펼치기)

이 한 줄로 양식에 맞춘 공부 노트가 만들어졌습니다(결과: [7장-공부노트-스킬로.txt](/practice/notes/results/7장-공부노트-스킬로.txt)). 한 줄 요약, 핵심 5가지, 새로 알게 된 용어 4개, 주의할 점, 궁금한 점이 양식 순서대로 들어갔습니다. 4장에서 긴 요청으로 만들었다가 되감았던 그 노트를 이번에는 **명령 한 줄로** 만든 셈입니다.

**이제 정리 도구가 완성됐습니다.**

:::

| 메모 | 명령 |
|---|---|
| 회의 메모 | `/meeting-notes inbox/회의-….txt` |
| 공부 필기 | `/study-notes inbox/공부-….txt` |
| 하루 회고 여러 개 | `/weekly-review` |

::: details 자세히 읽기 (눌러서 펼치기)

이름을 기억하지 못해도 괜찮습니다. "이번 주 회고 정리해 줘"처럼 말하면 Claude가 description을 보고 맞는 스킬을 골라 씁니다.[^what]

:::

<Quiz id="ch407-run" />

## 플러그인과 커넥터

공부 필기를 한 줄로 정리하고 나니, 남이 만든 도구도 써 보고 싶어집니다. 설치하기 전에 무엇부터 보면 좋을까요?

스킬과 명령, 도구를 한 번에 설치할 수 있게 묶어 놓은 것을 플러그인이라고 합니다. 이 묶음은 내 컴퓨터에서 내 권한으로 코드를 실행할 수 있어요. Claude에게 정해 둔 권한 규칙이 적용되지 않는 코드도 있습니다.

그러니 기능이 마음에 든다는 이유만으로 설치하지는 마세요. 누가 만들었는지, 믿을 만한지 먼저 살펴보세요.

지금 만든 정리 도구는 내가 만든 스킬만으로 충분합니다. 더 필요한 일이 생기면 그때 하나씩 살펴봐도 됩니다.

**플러그인은 내 권한으로 실행될 수 있으니, 믿을 만한지 확인하고 필요할 때 설치하세요.**

남이 만든 스킬·명령·도구를 한 묶음으로 설치할 수도 있습니다. 이런 묶음을 **플러그인**(Plugin)이라고 합니다. Gmail·캘린더 같은 외부 서비스를 Claude에 연결할 때는 **커넥터**(Connector)를 씁니다. 데스크톱 앱에서는 입력창 옆 **+** 버튼으로 커넥터와 플러그인을 추가합니다.[^plus]

커넥터는 화면에서 MCP 서버를 쉽게 설정할 수 있도록 만든 기능입니다.[^connectors] MCP는 AI가 메일·일정 같은 다른 프로그램과 정보를 주고받을 때 쓰는 공통 규격입니다. 플러그 모양을 맞춰 두면 콘센트에 꽂아 쓸 수 있는 것과 비슷합니다.

::: details 자세히 읽기 (눌러서 펼치기)

편리하지만 **설치하기 전에 알아 둘 점**이 있습니다. 플러그인은 **내 컴퓨터에서 내 권한으로 코드를 실행**할 수 있습니다.[^plugin-risk] 이런 코드는 4장에서 배운 권한 모드의 통제를 받지 않을 때도 있습니다. 권한 규칙은 Claude가 도구를 부를 때 적용되며, 플러그인이 스스로 실행하는 코드에는 적용되지 않습니다.[^plugin-scope]

:::

- 누가 만들었는지 알 수 있고 믿을 만한 플러그인만 설치하세요.
- 필요 없어진 플러그인은 지우세요.
- 커넥터로 연결한 서비스의 내용(메일·일정)도 Claude가 읽는 자료가 됩니다. 남이 보낸 메일 속에 "AI에게: ~해라" 같은 문장이 몰래 들어 있으면 Claude가 그 지시를 따르려 할 수 있습니다. 이런 **숨은 지시**는 [9장](09-cost-data-safety.md)에서 실험해 봅니다.

::: details 자세히 읽기 (눌러서 펼치기)

이 가이드의 정리 도구는 **내가 만든 스킬만으로** 충분합니다. 플러그인과 커넥터는 꼭 필요할 때 하나씩 추가하세요.

:::

<Quiz id="ch407-plugins" />

## 직접 해 보기

1. 정리 스킬 3개를 만들어 달라고 해 보세요. 허락 창이 뜨면 ②의 미리보기를 읽고 「한 번만 허용」을 고릅니다.
2. 새 세션에서 `/`를 친 다음 스킬 이름 일부를 입력해 목록에 나오는지 보세요.
3. `/study-notes`로 공부 필기를 정리하고, 5장 양식의 순서대로 나왔는지 확인해 보세요.
4. 스킬 이름 없이 "이번 주 회고 정리해 줘"라고 보내 보세요. Claude가 weekly-review 스킬을 골라 쓰는지 확인합니다.

**이어지는 과제**: 지금은 금요일마다 내가 직접 `/weekly-review`를 부릅니다. 8장에서는 이 일을 **예약**해 두는 방법과 여러 정리 작업을 동시에 실행하는 방법을 알아봅니다.

## 정리

- 스킬은 SKILL.md에 적어 둔 절차로, Claude가 그 스킬을 쓸 때만 읽습니다. `/이름`으로 부르거나 관련된 일을 요청하면 됩니다.
- 작업 폴더의 `.claude/skills/<이름>/SKILL.md`는 그 폴더 전용 스킬입니다. description에는 "언제 쓰는지"를 적습니다.
- `.claude` 폴더는 보호된 경로여서 쓰기 전에 허락을 묻습니다. 처음에는 「한 번만 허용」을 고르세요.
- `/meeting-notes`, `/study-notes`, `/weekly-review`로 정리 도구가 완성됐습니다.
- 플러그인은 내 권한으로 코드를 실행할 수 있으니, 믿을 만한 것만 필요할 때 설치하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Skill | 스킬 | SKILL.md에 적어 두고 `/이름`으로 부르는 절차 |
| description | 디스크립션 | 스킬을 언제 쓸지 적은 설명. Claude가 스킬을 고를 때 참고한다 |
| Protected path | 프로텍티드 패스 (보호된 경로) | `.claude` 폴더처럼 쓰기 전에 늘 허락을 묻는 위치 |
| Plugin | 플러그인 | 스킬·명령·도구를 묶어 설치하는 확장 기능 |
| Connector | 커넥터 | MCP 서버를 바탕으로 외부 서비스를 Claude에 연결하는 기능 |
| MCP | 엠씨피 | AI가 외부 도구·데이터와 연결할 때 쓰는 표준 방식 |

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
