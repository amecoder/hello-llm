# 3장. 화면 둘러보기 — 제목 줄, 바뀐 내용, 파일, 세션 정보

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Code 탭은 **대화 칸 옆에 여러 칸(창)을 열어** 쓰는 화면입니다. 한 작업의 대화와 기록을 묶어 세션이라고 합니다. 세션 제목 줄에서 **바뀐 내용·파일·터미널·브라우저** 칸을 엽니다. 터미널은 컴퓨터가 할 일을 글로 적어 실행하는 칸입니다. 세션 정보 칸에서는 바뀐 줄 수를 봅니다.
> 바뀐 내용을 보려면 폴더에 **변경 기록(Git, 파일이 언제 어떻게 바뀌었는지 남기는 도구)** 이 켜져 있어야 합니다. 이 장에서 Claude에게 켜 달라고 해 봅니다.

이 장은 2026년 10월 31일에 확인한 자료로 썼습니다. Claude Code 공식 문서와 macOS 데스크톱 앱을 살펴봤습니다. macOS는 맥 컴퓨터터를 움직이는 기본 프로그램입니다. 앱은 한국어 화면이며, 유료 계정으로 확인했습니다. 2장에서 만든 **정리도구** 폴더와 회의록을 그대로 씁니다.

## 한눈에 보는 배치

일을 몇 번 맡기고 나면 화면이 이렇게 됩니다.

![Code 탭의 작업 화면. ① 왼쪽 대화 칸, ② 오른쪽 위 바뀐 내용 칸(지운 줄은 빨강, 새 줄은 초록), ③ 오른쪽 아래 파일 칸(회의록이 열려 있고 그 옆에 폴더 목록)에 빨간 번호가 붙어 있다](assets/shot-11-layout-marked.png)

| 번호 | 칸 | 무엇을 보나 |
|---|---|---|
| ① | 대화 | 내 요청과 Claude의 설명 |
| ② | 바뀐 내용(변경 사항) | 지워진 줄과 새로 생긴 줄 |
| ③ | 파일 | 폴더 안의 파일 내용 |

Code 탭에서는 **여러 칸을 원하는 자리에 놓고 씁니다.** 대화·바뀐 내용·브라우저·터미널·파일 칸이 있습니다.[^arrange] 칸의 윗부분을 끌면 자리를 옮길 수 있습니다. 가장자리를 끌면 크기가 바뀝니다.[^arrange] 처음부터 다 열 필요는 없습니다. 필요할 때 하나씩 열면 됩니다.

<Quiz id="ch403-layout" />

## 세션 제목 줄의 버튼

대화 칸 맨 위 줄에 버튼이 모여 있습니다.

![세션 제목 줄. ① 옆 메뉴(세션 목록) 열고 닫기, ② 세션 제목, ③ 세션 정보 칸, ④ 터미널, ⑤ 변경 사항, ⑥ 브라우저, ⑦ 파일, ⑧ 더 보기(⋯)에 빨간 번호가 붙어 있다](assets/shot-06-titlebar-marked.png)

| 번호 | 하는 일 |
|---|---|
| ① | 옆 메뉴(세션 목록) 열고 닫기 |
| ② | 세션 제목을 눌러 이름 바꾸기 |
| ③ | 세션 정보 칸 열고 닫기 |
| ④ | 글로 명령하는 터미널 칸 열기 |
| ⑤ | 변경 사항(바뀐 내용) 칸 열기 |
| ⑥ | 웹 페이지를 보는 브라우저 칸 열기 |
| ⑦ | 파일 칸 열기 |
| ⑧ | 버튼이 없는 다른 칸 열기 |

출처: 버튼 이름은 이 가이드에서 화면으로 확인했습니다(메뉴 막대 「보기」 메뉴, 2026-10-31). 역할은 공식 문서를 따릅니다.[^arrange][^sessions]

버튼이 작은 그림뿐이라 헷갈릴 수 있습니다. 그럴 때는 **마우스 포인터를 올려 이름을 확인**해 보세요.[^arrange] 창이 좁으면 일부 버튼이 ⑧ 메뉴 안으로 들어갑니다. 버튼을 놓을 자리가 모자라기 때문입니다.[^arrange]

세션 제목(②)은 앱이 첫 요청을 보고 붙여 줍니다. 이 가이드에서는 「회의 메모 정리」가 붙었습니다. 제목을 누르면 이름을 바꿀 수 있습니다.[^sessions]

① 옆 메뉴에는 지금까지 연 세션 목록이 있습니다. 세션마다 대화와 바뀐 내용이 따로 저장됩니다.[^sessions] 여러 세션을 나란히 쓰는 법은 8장에서 다룹니다.

<Quiz id="ch403-titlebar" />

## 바뀐 내용 보기 — 변경 기록(Git)이 필요하다

2장에서 만든 폴더를 열고 ⑤ 변경 사항을 눌러 보세요. 이런 안내가 나옵니다.

![변경 사항 칸. ① 칸 이름 「변경 사항」, ② 「변경 사항을 보려면 Git 저장소가 필요합니다」 안내에 빨간 번호가 붙어 있다](assets/shot-07-changes-need-git-marked.png)

숙제를 고친 뒤 예전 글과 나란히 보면 차이를 알 수 있습니다. 파일도 예전 모습을 남겨 두면 바뀐 곳을 찾을 수 있습니다. 이렇게 파일이 언제 어떻게 바뀌었는지 기록하는 도구가 **Git**(깃)입니다.

변경 사항 칸은 기록 속 파일과 지금 파일을 비교합니다. 그래서 기록이 없는 보통 폴더에서는 보여 줄 것이 없습니다. Git 저장소는 이런 기록을 남기는 폴더를 말합니다.

### Git 켜기

Git 명령을 몰라도 됩니다. **Claude에게 켜 달라고 하면 됩니다.**

```
바뀐 내용을 보려면 Git 저장소가 필요하대. 이 폴더에 변경 기록(Git)을 켜고, 지금 있는 파일을 첫 기록으로 남겨 줘. 무엇을 했는지 쉽게 설명해 줘.
```

컴퓨터에 Git이 없으면 공식 사이트(git-scm.com)에서 설치합니다.[^git]

이 가이드에서는 Claude가 폴더에 Git을 켰습니다. 그리고 메모 5개와 회의록을 **첫 기록**으로 남겼습니다. 그러자 변경 사항 칸에 「표시할 변경 사항이 없습니다」가 나왔습니다. 첫 기록 뒤로 아직 바뀐 것이 없다는 뜻입니다.

### 바뀐 줄 읽기

이제 회의록을 조금 고치게 해 봅니다. 회고 메모는 지난 일을 돌아보며 적은 메모입니다. 이 메모를 보고 할 일이 얼마나 끝났는지 적게 합니다.

```
회의록의 할 일 표에 '상태' 칸을 추가해 줘. inbox의 회고 메모 3개를 보고 끝난 일은 '완료(날짜)', 아직이면 '진행 중'으로 적어 줘. 회고에 없는 일은 '확인 필요'로 적고, 다른 부분은 고치지 마.
```

![바뀐 내용 칸. ① 바뀐 줄 수 「+7 −7」, ② 지워진 줄(빨강), ③ 새로 생긴 줄(초록, 「상태」 칸과 「완료(10/31)」 등), ④ 바뀐 파일 목록에 빨간 번호가 붙어 있다](assets/shot-08-diff-marked.png)

**빨간 줄은 지워진 줄, 초록 줄은 새로 생긴 줄입니다.** `+7 −7`은 7줄이 생기고 7줄이 지워졌다는 뜻입니다. 더하기 표시는 새 줄, 빼기 표시는 지운 줄을 나타냅니다.

표의 한 줄 끝에 칸이 붙으면 Git은 어떻게 셀까요? 그 줄을 "지우고 새로 쓴 것"으로 셉니다. 그래서 할 일 표 7줄이 빨강과 초록으로 한 번씩 나옵니다.

여기서 **"다른 부분은 고치지 마"를 지켰는지 확인**해 보세요. 표 말고 다른 줄이 빨강·초록으로 나오지 않았나요? 그렇다면 요청을 지킨 것입니다.

::: tip Claude가 스스로 판단한 부분을 확인하세요
이 실습에서 Claude는 스스로 판단한 부분을 밝혔습니다. 확인할 일은 준호가 맡은 사진 촬영이었습니다. 회고에는 이 일이 따로 적혀 있지 않았습니다. 그런데 Claude는 게시물이 3번 다 올라갔다는 내용을 보고, 사진 촬영을 '진행 중'으로 적었다고 했습니다.

더 엄격하게 보려면 '확인 필요'로 바꾸면 된다고도 했습니다. 이런 설명이 보이면 내 기준에 맞는지 한 번 더 보세요. 기준과 다르면 한 줄로 고쳐 달라고 하면 됩니다.
:::

변경 사항 칸은 **Cmd+Shift+D** 로도 열고 닫습니다.[^keys] Cmd(Command)와 Shift 키를 누른 채 D를 누르세요. 이렇게 키를 눌러 기능을 바로 쓰는 방법을 단축키라고 합니다. 더하기 기호는 키를 함께 누르라는 뜻입니다.

::: warning Git 기록에 남는 이름
Git은 기록마다 **이 컴퓨터의 Git 설정에 적힌 이름과 이메일**을 함께 남깁니다. 회사 컴퓨터라면 회사 계정이 들어갈 수 있습니다. 기록 화면을 남에게 보여 주기 전에 확인하세요. 폴더를 인터넷에 올려 다른 사람과 나누기 전에도 확인하세요.
:::

<Quiz id="ch403-changes" />

## 세션 정보 칸

③ 버튼을 누르면 대화 옆에 **세션 정보 칸**이 열립니다. 작업하는 곳과 바뀐 내용을 카드 모양으로 보여 줍니다. AI가 대화를 보고 기억할 수 있는 양을 얼마나 썼는지도 보입니다.[^rail]

![세션 정보 칸. ① 환경(이 컴퓨터 · 정리도구 · main), ② 컨텍스트 12%, ③ 결과물(회의록 파일), ④ 변경 사항(+7 −7과 「변경 사항 커밋」 버튼)에 빨간 번호가 붙어 있다](assets/shot-09-rail-marked.png)

| 번호 | 카드 | 무엇을 보나 |
|---|---|---|
| ① | 환경 | 작업하는 컴퓨터와 폴더 |
| ② | 컨텍스트 | 기억할 수 있는 양 중 쓴 몫 |
| ③ | 결과물 | 이 세션에서 만든 파일 |
| ④ | 변경 사항 | 바뀐 줄 수 |

④의 숫자를 누르면 바뀐 내용 칸이 열립니다.

출처: 카드 이름은 이 가이드에서 화면으로 확인했습니다(2026-10-31). 역할은 공식 문서를 따릅니다.[^rail][^diff]

같은 숙제 글을 서로 다른 방향으로 고쳐 본다고 생각해 보세요. 각각 고친 과정을 남기면 기록도 갈래로 나뉩니다. Git에서 기록을 이어 가는 이런 갈래를 브랜치라고 합니다. 환경 카드의 「main」은 지금 쓰는 갈래의 이름입니다. 지금은 신경 쓰지 않아도 됩니다.

친구의 이야기에 답하려면 앞서 한 말을 알아야 합니다. AI도 앞의 대화를 보고 답하지만, 한 번에 볼 수 있는 양에는 한계가 있습니다. 이 양을 여기서는 **컨텍스트**(Context)라고 합니다. [1단계 1장](../00-common/01-what-is-llm.md#_3-한-번에-볼-수-있는-양에-한계가-있다-—-컨텍스트-윈도우)에서 배운 내용입니다.

다 차면 Claude가 그동안의 대화를 **자동으로 요약하고 이어서 일합니다.**[^context] 이 가이드에서는 새 일을 새 세션에서 시작하길 권합니다. 숫자가 많이 올라간 세션에 새 일까지 붙이지 않는 편이 깔끔합니다.

④의 「변경 사항 커밋」은 바뀐 내용을 Git에 새 기록으로 남기는 버튼입니다. 이렇게 "기록 하나 남기기"를 커밋(Commit)이라고 합니다. 지금은 누르지 않아도 됩니다. 기록과 되돌리기는 [4장](04-permissions-undo.md)에서 다룹니다.

<Quiz id="ch403-rail" />

## 파일 칸 — 만든 파일 열어 보기

⑦ 파일 버튼을 누르면 폴더 목록과 파일 칸이 열립니다. 목록에서 파일을 누르면 내용이 보입니다.

![파일 칸. ① 오른쪽 폴더 목록(.claude, inbox, notes와 그 안의 회의록), ② 왼쪽에 열린 회의록에 빨간 번호가 붙어 있다](assets/shot-10-files-marked.png)

- 대화에 나온 **파일 경로를 눌러도** 그 파일이 열립니다.[^files] 파일 경로는 파일이 어디에 있는지 적은 주소입니다.
- 이 컴퓨터에서 하는 세션이면 **파일 칸에서 직접 고칠 수도 있습니다.** 고친 내용은 자동으로 저장됩니다.[^files]
- 목록에 `.claude` 폴더가 보일 수 있습니다. Claude Code가 이 폴더에 쓸 설정을 두는 곳입니다. 6장에서 다룹니다.

Claude가 만든 파일은 **앱 안에서 바로 확인**할 수 있습니다. 파일을 찾아 여는 Finder나 탐색기를 따로 열 필요가 없습니다. 그래서 2장에서 원본 메모와 맞춰 보던 일을 화면 하나에서 할 수 있습니다.

<Quiz id="ch403-files" />

## 터미널·브라우저 칸과 단축키

남은 두 칸은 이름만 알아 두면 됩니다. 외울 필요는 없습니다.

- **터미널**(④): 컴퓨터가 할 일을 글로 적어 실행하는 칸입니다. Claude와 같은 폴더에서 열립니다.[^terminal] 이 단계에서는 쓰지 않아도 됩니다. 터미널은 10장에서 다룹니다.
- **브라우저**(⑥): 앱 안에서 웹 페이지를 여는 칸입니다.[^arrange]

::: details 자주 쓰는 단축키(macOS) (눌러서 펼치기)
단축키는 몰라도 됩니다. 손에 익으면 편해집니다.[^keys]

Cmd는 Command, Ctrl은 Control 키를 줄여 쓴 이름입니다. 더하기 기호로 이어진 키는 함께 누릅니다. 앞의 키를 누른 채 마지막 키를 누르면 됩니다. Esc는 Escape 키이며, 응답을 멈출 때 씁니다. 표의 백틱 기호와 역슬래시 기호도 키보드에서 찾아 누릅니다.

| 단축키 | 하는 일 |
|---|---|
| Cmd+Shift+D | 변경 사항 칸 열고 닫기 |
| Ctrl+\` | 터미널 칸 열고 닫기 |
| Cmd+Shift+B | 브라우저 칸 열고 닫기 |
| Cmd+\\ | 지금 쓰는 칸 닫기 |
| Esc | Claude의 응답 멈추기 |
| Cmd+Shift+M | 권한 모드 메뉴 열기 |

권한 모드는 Claude에게 어디까지 일을 허락할지 정하는 방식입니다.

출처: Claude Code 공식 문서[^keys]
:::

## 직접 해 보기

1. 2장의 세션에서 ⑤ 변경 사항 버튼을 눌러 보세요. 정리도구 폴더로 새 세션을 열어도 됩니다. Git이 필요하다는 안내가 나오면 위 요청을 보내세요. Claude가 변경 기록을 켜게 합니다.
2. 회의록에 '상태' 칸을 넣는 요청을 보내세요. 변경 사항 칸에서 **표 말고 다른 줄이 바뀌지 않았는지** 확인하세요.
3. ③ 세션 정보 칸을 여세요. 컨텍스트 숫자와 바뀐 줄 수를 보세요.
4. ⑦ 파일 칸에서 회의록을 여세요. 상태 칸이 회고 메모와 맞는지 확인하세요. 전구·문구·원가는 완료, 인스타는 진행 중이어야 합니다.

**이어지는 과제**: 이 가이드의 결과([3장-회의록-상태칸.txt](/practice/notes/results/3장-회의록-상태칸.txt))와 내 결과를 비교해 보세요. 표 모양이 달라도 괜찮습니다. 적힌 상태가 회고와 맞으면 잘된 것입니다.

## 정리

- Code 탭은 대화 옆에 여러 칸을 열어 씁니다. 바뀐 내용·파일·터미널·브라우저 칸을 세션 제목 줄에서 엽니다.
- 바뀐 내용을 보려면 폴더에 Git(변경 기록)이 있어야 합니다. Claude에게 켜 달라고 하면 됩니다.
- 빨간 줄은 지운 줄, 초록 줄은 새 줄입니다. "다른 부분은 고치지 마"를 지켰는지 여기서 확인합니다.
- 세션 정보 칸에서는 환경·컨텍스트·결과물·바뀐 줄 수를 봅니다. 컨텍스트가 차면 Claude가 자동으로 요약하고 이어 갑니다.
- 파일 칸에서 만든 파일을 바로 열어 확인하고 고칠 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Pane | 페인 (칸) | Code 탭 안에 여는 대화·파일 같은 창 하나 |
| Diff | 디프 (바뀐 내용) | 고치기 전과 후를 줄마다 비교한 것 |
| Git | 깃 | 파일이 언제 어떻게 바뀌었는지 남기는 도구 |
| Commit | 커밋 | Git에 지금 모습을 기록으로 하나 남기는 일 |
| Context | 컨텍스트 | 한 세션에서 Claude가 한 번에 기억할 수 있는 양 |
| Session rail | 세션 레일 (세션 정보 칸) | 환경·컨텍스트·결과물·바뀐 줄 수를 보는 칸 |

<ChapterDone :chapter="403" />

다음 장: [4장. 허락과 되돌리기](04-permissions-undo.md)

[^arrange]: Claude Code 공식 문서, 「Desktop application」. "The Code tab is built around panes you can arrange in any layout: chat, diff, browser, terminal, file, plan, tasks, and subagent" / "Drag a pane by its header to reposition it, or drag a pane edge to resize it." / "To open another pane, click its icon button in the session's title bar. Hover to see each button's name, such as Terminal, Changes for the diff view, Browser, and Files." / "When the window is narrow: buttons that don't fit move into the menu" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^sessions]: Claude Code 공식 문서, 「Desktop application」. "Each session is an independent conversation with its own context and changes." / "To rename a session, open it and click the session title in the title bar." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^rail]: Claude Code 공식 문서, 「Desktop application」. "The session details panel is a set of cards beside the chat that show where the session runs, what it changed, what it's running, and its context usage." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^diff]: Claude Code 공식 문서, 「Desktop application」. "To open the diff view, click the line counts, such as +12 -1, in the Changes card of the session details panel." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^context]: Claude Code 공식 문서, 「Desktop application」. "When context fills up, Claude automatically summarizes the conversation and continues working." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^files]: Claude Code 공식 문서, 「Desktop application」. "To open a file Claude mentions, click its path in the chat." / "Local sessions: you can edit files inside the session's working directory" / "By default, your edits in the file pane save on their own" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^terminal]: Claude Code 공식 문서, 「Desktop application」. "The terminal opens in your session's working directory and shares the same environment as Claude" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^keys]: Claude Code 공식 문서, 「Desktop application」 단축키 표. "Toggle diff pane" / "Toggle Browser pane" / "Toggle terminal pane" / "Close focused pane" / "Stop Claude's response" / "Open permission mode menu" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^git]: Claude Code 공식 문서, 「Desktop application」 문제 해결. "install Git" — 공식 문서는 Git이 필요한 기능(worktree)에서 Git 설치를 안내한다. 변경 사항 칸이 Git 저장소를 요구한다는 것은 이 가이드의 화면 확인(2026-10-31). https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
