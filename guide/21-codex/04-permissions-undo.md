# 4장. 권한과 되돌리기 — 무엇을 맡기고, 어떻게 되돌리나

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 입력창 아래 **권한 메뉴**에서 Codex가 혼자 할 일과 물어볼 일을 정합니다. 처음에는 **Ask for approval**로 시작하세요.
> 되돌리기는 파일의 변화를 기록하는 도구인 **Git**으로 합니다. Claude Code의 되감기 같은 기능은 공식 문서에서 찾지 못했습니다. 그래서 일을 맡기기 전후로 지금 상태를 기록해 두세요. 이 기록을 **커밋**이라고 합니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서와 이 가이드의 실습을 바탕으로 썼습니다. AI에게 일을 허락하는 범위를 **권한**이라고 합니다. 권한이 왜 필요한지는 [Claude Code 4장](../20-claude-code/04-permissions-undo.md)에서 설명했습니다.

## 권한 메뉴 세 가지

권한 메뉴는 **입력창 아래**에 있습니다.[^menu] 이 가이드의 화면에서는 처음부터 **Ask for approval**이 골라져 있었습니다. 모든 계정에서 처음에 같은 항목이 골라지는지는 확인하지 못했습니다. 메뉴에는 이런 이름이 들어갈 수 있습니다.[^names]

| 화면 이름 | 하는 일 | 언제 |
|---|---|---|
| Ask for approval | 폴더 안은 스스로, 밖은 물어보기 | 대부분의 일 |
| Approve for me | 프로그램이 살펴보고 허락할지 정하기 | 익숙해진 뒤 |
| Full access | 제한 없이 실행 | 거의 쓰지 않음 |

출처: Codex 공식 문서(일부만 옮김)[^names]

공식 문서는 **대부분의 일은 Ask for approval로 시작하라**고 합니다.[^start] 이 가이드에서 비교하면, Claude Code의 「수동」보다 조금 더 맡기는 방식입니다. 폴더 **안**의 파일은 묻지 않고 고칩니다.

**Approve for me**에서는 원래 사람에게 물었을 일만 프로그램이 대신 살펴봅니다. 그리고 사람 대신 허락할지 정합니다. 골라도 Codex가 할 수 있는 범위는 넓어지지 않습니다. 바뀌는 것은 "누가 허락하느냐"뿐입니다.[^same-box][^extra]

**Full access**는 파일과 인터넷의 경계를 모두 없앱니다. 공식 문서도 정말 전부 맡기고 싶을 때만 쓰라고 합니다.[^full] 메모 정리에는 필요 없습니다.

메뉴에 보인다고 골라진 것은 아닙니다. 대화마다 **지금 무엇이 골라져 있는지** 확인하세요.[^check]

<Quiz id="ch504-modes" />

## 울타리와 허락

도서관에서 책을 볼 수 있어도, 밖으로 가져가려면 빌리는 절차를 거쳐야 합니다. Codex도 어디까지 일할지와 언제 물어볼지를 따로 정합니다. 권한은 이렇게 두 장치로 움직입니다.[^two]

- **울타리**(샌드박스, Sandbox): 어떤 파일과 인터넷을 쓰거나 바꿀 수 있는지 정합니다.
- **허락**(Approval): 언제 멈추고 물어볼지 정합니다.

기본 상태에서 Codex는 **인터넷이 꺼진 채** 일합니다. 울타리는 보통 작업 폴더까지입니다.[^default] 그래서 폴더 밖 파일을 고치거나 인터넷에 접속하려면 허락이 필요합니다.[^auto]

**폴더 안이어도 보호되는 곳**이 있습니다. 작업 폴더 안의 `.git`·`.agents`·`.codex` 폴더는 기본 상태에서 읽기만 됩니다.[^protected] `.git`은 Git 기록이 담기는 곳입니다. 그래서 대화로 "기록해 줘"라고 하면 허락을 묻거나 막힐 수 있습니다. 5장에서 넣을 스킬은 AI에게 맡길 일의 방법을 담은 안내입니다. 스킬을 넣을 `.agents` 폴더도 보호되는 곳입니다.

![Codex의 울타리(샌드박스)는 보통 작업 폴더까지다. 폴더 안 파일은 묻지 않고 고치지만 폴더 안의 .git·.agents·.codex는 읽기만 된다. 폴더 밖 파일을 고치거나 인터넷(기본은 꺼짐)에 접속하려면 허락이 필요하다](assets/ch504-fence.svg)

이 가이드에서 실제로 막혔습니다. 글로 명령을 적는 화면인 터미널에서 스킬을 `.agents/skills`로 복사해 달라고 했습니다. 그러자 Codex는 "`.agents` 경로가 읽기 전용이라 복사가 차단됐다"고 답했습니다. 그 위치에서는 읽기만 할 수 있어 복사를 못 했다는 뜻입니다. 대신 직접 입력할 명령 두 줄을 알려 줬습니다. 막힌 이유와 다른 방법을 함께 알려 주니, 무엇을 허락할지 판단할 수 있었습니다.

<Quiz id="ch504-sandbox" />

## 바뀐 내용 보기

Codex는 바뀐 내용을 한 창에 모아 보여 줍니다. 이 창을 **리뷰 창**(review pane)이라고 합니다. Claude Code의 「변경 사항」 칸과 같은 역할입니다. 리뷰 창도 Git으로 기록을 관리하는 폴더인 Git 저장소에서만 열립니다.[^review-git]

리뷰 창에는 **Codex가 고친 것만 있는 게 아닙니다.** 내가 직접 고친 것과 아직 기록하지 않은 다른 변경도 모두 보입니다.[^includes] 그래서 일을 맡기기 전에 지금까지 고친 내용을 기록해 두세요. 그러면 리뷰 창에 Codex가 고친 내용만 남아 보기 쉽습니다.

리뷰 창 위에서 무엇을 볼지 고를 수 있습니다.[^views]

- **Unstaged**(기본): 아직 `git add`로 기록할 목록에 올리지 않은 변경이 보입니다. `git add`는 기록할 내용을 고르는 명령입니다. 내가 고친 것도 들어갑니다.
- **Last turn**: Codex의 마지막 답 한 번에서 바뀐 것만 보입니다.

처음에는 Last turn이 이해하기 쉽습니다. 방금 맡긴 일의 결과만 보이기 때문입니다.

마음에 안 드는 줄에는 의견을 달 수 있습니다. 그 줄에 마우스를 올리고 **+** 버튼을 누르세요. 이 버튼으로 줄에 의견을 붙입니다. 의견을 적은 뒤 입력창에 "줄 의견대로 고쳐 줘"처럼 보내세요.[^comments]

<Quiz id="ch504-review" />

## 되돌리기 — Git으로

리뷰 창에서 바로 되돌릴 수 있습니다.[^revert]

| 단위 | 어디서 |
|---|---|
| 전체 | 리뷰 창 위쪽의 Revert all |
| 파일 하나 | 그 파일의 되돌리기(revert) |
| 덩어리 하나 | 그 덩어리(hunk)의 되돌리기 |

출처: Codex 공식 문서(일부만 옮김)[^revert]

여기서 덩어리는 바뀐 줄을 묶어 놓은 부분입니다.

**Revert all은 조심하세요.** 리뷰 창에는 내가 고친 것까지 들어 있습니다. 그래서 전부 되돌리면 내가 고친 내용도 사라질 수 있습니다.[^includes] 일부만 버릴 때는 파일이나 덩어리 단위로 되돌리세요.

Claude Code에는 대화를 이전 시점으로 되감는 기능이 있었습니다([Claude Code 4장](../20-claude-code/04-permissions-undo.md)). **Codex 공식 문서에서는 같은 기능을 찾지 못했습니다.** 공식 문서는 대신 **일 전후로 Git 기록을 남기라**고 합니다.[^checkpoint] 자주 기록해 두면 조금씩 되돌릴 수 있습니다.[^often]

그래서 이 단계에서는 다음 순서를 습관으로 만들어 보세요.

1. 맡기기 전에 지금 상태를 기록합니다. 앱의 Git 기능을 쓰거나 대화로 부탁해도 됩니다. 앱에서 어디를 눌러야 할지 모르겠다면, 입력창에 "지금 상태를 Git에 기록해 줘"라고 적어 보내세요. 대화로 부탁할 때는 바로 아래 설명을 참고하세요.[^commit]
2. 일을 맡깁니다.
3. 리뷰 창에서 Last turn을 골라 바뀐 내용을 봅니다.
4. 좋으면 다시 기록하고, 아니면 되돌립니다.

대화로 "기록해 줘"라고 부탁해도 됩니다. 하지만 위에서 본 것처럼 `.git`은 보호 폴더라 허락을 물을 수 있습니다. 물으면 "Git 기록만 남기는 일"인지 확인하고 허락하세요.

큰 일은 고치기 전에 계획부터 받으세요. 입력창에 `/plan`을 쓰면 Codex가 먼저 조사하고 방법을 제안합니다.[^plan] Claude Code 5장의 「계획」 모드와 같은 역할입니다.

<Quiz id="ch504-undo" />

## 직접 해 보기

1. 입력창 아래 권한 메뉴를 여세요. 무엇이 골라져 있는지 보고, Ask for approval이 아니면 바꾸세요.
2. 앱의 Git 기능으로 지금 상태를 기록하세요. 대화로 부탁한 뒤 허락해도 됩니다. 나중에 되돌릴 수 있도록 남기는 기록입니다.
3. 2장의 회의록에 "맨 위에 '작성일: 오늘 날짜' 한 줄을 추가해 줘"라고 부탁하세요.
4. 리뷰 창에서 Last turn을 고르세요. 방금 바뀐 줄이 보이면 내용을 확인하세요.
5. 그 파일의 되돌리기를 눌러 그 파일만 되돌려 보세요.

**이어지는 과제**: 5장에서는 Claude Code에서 만든 스킬 3개를 Codex로 옮깁니다. 그리고 `$weekly-review` 한 줄로 한 주 동안 한 일을 돌아보는 주간 회고를 만듭니다.

## 정리

- 권한 메뉴는 입력창 아래에 있습니다. 처음에는 Ask for approval로 시작하세요.
- Approve for me는 누가 허락할지만 바꿉니다. 일할 수 있는 범위는 넓어지지 않습니다.
- 기본은 인터넷 꺼짐이며, 울타리는 보통 작업 폴더까지입니다. `.git`·`.agents`·`.codex`는 폴더 안이어도 보호됩니다.
- 리뷰 창은 내가 고친 내용까지 보여 줍니다. 맡기기 전에 기록해 두고, Last turn으로 보세요.
- 되감기 대신 Git으로 되돌립니다. 맡기기 전후로 기록을 남기세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Sandbox | 샌드박스 | Codex가 일할 수 있는 범위를 정하는 울타리 |
| Approval | 어프루벌 | 울타리를 넘기 전에 받는 허락 |
| Review pane | 리뷰 페인 | 바뀐 내용을 보여 주는 창 |
| Revert | 리버트 | 바뀐 내용을 되돌리기 |
| Commit | 커밋 | 지금 상태를 Git에 기록하기 |

<ChapterDone :chapter="504" />

다음 장: [5장. 스킬 옮기기](05-skills.md)

[^menu]: Codex 공식 문서, 「Permissions」. "Use the permissions control below the composer in the ChatGPT desktop app or IDE extension." https://learn.chatgpt.com/docs/permission-modes (확인일 2026-11-01)
[^names]: Codex 공식 문서, 「Sandbox」. "Depending on your configuration, the menu can include **Ask for approval**, **Approve for me** for eligible approval requests, **Full access**, and named or custom permissions profiles." https://learn.chatgpt.com/docs/sandboxing (확인일 2026-11-01)
[^start]: Codex 공식 문서, 「Permissions」. "For most work, start with **Ask for approval**. It lets ChatGPT work within the current workspace and pauses before reaching beyond that boundary." https://learn.chatgpt.com/docs/permission-modes (확인일 2026-11-01)
[^same-box]: Codex 공식 문서, 「Permissions」. "Changing who reviews a request doesn't expand the sandbox." https://learn.chatgpt.com/docs/permission-modes (확인일 2026-11-01)
[^extra]: 자동 검토는 모델을 한 번 더 부르므로 사용량이 늘 수 있습니다(8장). Codex 공식 문서, 「Agent approvals & security」. "Automatic review uses extra model calls, so it can add to Codex usage." https://learn.chatgpt.com/docs/agent-approvals-security (확인일 2026-11-01)
[^full]: Codex 공식 문서, 「Sandbox」. "This removes the filesystem and network boundaries and should be used only when you want the agent to act with full access." https://learn.chatgpt.com/docs/sandboxing (확인일 2026-11-01)
[^check]: Codex 공식 문서, 「Permissions」. "Check the selected mode for the current chat; having a mode available doesn't mean it's selected." https://learn.chatgpt.com/docs/permission-modes (확인일 2026-11-01)
[^two]: Codex 공식 문서, 「Permissions」. "The **sandbox** defines which files and network resources ChatGPT can access." / "**Approvals** determine when ChatGPT pauses before an action or sends the request to automatic review." https://learn.chatgpt.com/docs/permission-modes (확인일 2026-11-01)
[^default]: Codex 공식 문서, 「Agent approvals & security」. "By default, the agent runs with network access turned off." https://learn.chatgpt.com/docs/agent-approvals-security (확인일 2026-11-01)
[^auto]: Codex 공식 문서, 「Agent approvals & security」. "Codex asks for approval to edit files outside the workspace or to run commands that require network access." https://learn.chatgpt.com/docs/agent-approvals-security (확인일 2026-11-01)
[^protected]: Codex 공식 문서, 「Agent approvals & security」. "`<writable_root>/.git` is protected as read-only whether it appears as a directory or file." / "`<writable_root>/.agents` is protected as read-only when it exists as a directory." / "`<writable_root>/.codex` is protected as read-only when it exists as a directory." / "Protection is recursive, so everything under those paths is read-only." https://learn.chatgpt.com/docs/agent-approvals-security (확인일 2026-11-01)
[^review-git]: Codex 공식 문서, 「Code review」. "The review pane requires a project inside a Git repository." https://learn.chatgpt.com/docs/code-review (확인일 2026-11-01)
[^includes]: Codex 공식 문서, 「Code review」. "It includes changes made by Codex, changes you made yourself, and any other uncommitted changes in the repository." https://learn.chatgpt.com/docs/code-review (확인일 2026-11-01)
[^views]: Codex 공식 문서, 「Code review」. "By default, the review pane shows **Unstaged** changes." / "**Last turn** for the most recent assistant turn" https://learn.chatgpt.com/docs/code-review (확인일 2026-11-01)
[^comments]: Codex 공식 문서, 「Code review」. "Inline comments let you attach feedback directly to specific lines in the diff." https://learn.chatgpt.com/docs/code-review (확인일 2026-11-01)
[^revert]: Codex 공식 문서, 「Code review」. "**Entire diff**: Use the action buttons in the review header, such as **Stage all** or **Revert all**." / "**Per file**: Stage, unstage, or revert an individual file." / "**Per hunk**: Stage, unstage, or revert a single hunk." / "Use staging when you want to accept part of the work, and revert when you want to discard it." https://learn.chatgpt.com/docs/code-review (확인일 2026-11-01)
[^checkpoint]: Codex 공식 문서, 「Codex CLI」. "Create Git checkpoints before and after a task so you can revert changes." https://learn.chatgpt.com/docs/codex/cli (확인일 2026-11-01)
[^often]: Codex 공식 문서, 「Agent approvals & security」. "Commit frequently so you can roll back in small increments." https://learn.chatgpt.com/docs/agent-approvals-security (확인일 2026-11-01)
[^plan]: Codex 공식 문서, 「Prompting」. "For a multi-step task, enter `/plan` in the app composer when you want Codex to investigate and propose an approach before editing." https://learn.chatgpt.com/docs/prompting (확인일 2026-11-01)
[^commit]: Codex 공식 문서, 「Local environments」. "You can stage or revert individual chunks, stage or revert entire files, commit changes, push a branch, and create a pull request without leaving the app." https://learn.chatgpt.com/docs/environments/local-environment (확인일 2026-11-01)
