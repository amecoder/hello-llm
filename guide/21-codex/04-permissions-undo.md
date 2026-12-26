# 4장. 권한과 되돌리기 — 무엇을 맡기고, 어떻게 되돌리나

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 입력창 아래 **권한 메뉴**에서 Codex가 혼자 해도 되는 일과 먼저 물어봐야 하는 일을 정합니다. 처음에는 **Ask for approval**로 시작하세요.
> 되돌릴 때는 **Git**을 씁니다. Claude Code의 되감기 같은 기능은 공식 문서에서 찾지 못했습니다. 그래서 일을 맡기기 전후로 기록(커밋)을 남겨 두는 습관이 더 중요합니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서와 이 가이드의 실습을 바탕으로 썼습니다. 권한이 왜 필요한지는 [Claude Code 4장](../20-claude-code/04-permissions-undo.md)에서 설명했습니다.

회의록 정리를 맡기려다가 손이 멈춥니다. 내가 써 둔 중요한 문장까지 바뀌면 어쩌지 싶어요. 어디까지 맡길지 정하고, 바뀐 내용을 확인하고, 필요하면 되돌릴 방법을 알아두면 한결 편하게 시작할 수 있습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 권한 메뉴 세 가지

회의록의 날짜 한 줄만 고치려는데, Codex가 파일을 바꿀 때마다 물어봐야 할까요? 아니면 알아서 하도록 맡겨도 될까요?

처음에는 입력창 아래에서 Ask for approval을 골라 보세요. 작업 폴더 안에서는 스스로 일하고, 그 경계를 넘기 전에는 묻는 방식입니다. 대부분의 일을 시작할 때 공식 문서가 권하는 선택이에요.

Approve for me를 고르면 허락할지 말지를 사람 대신 자동 검토가 판단해요. 일을 할 수 있는 범위까지 넓히는 것은 아니에요.

**처음에는 Ask for approval을 고르고, 지금 선택된 항목이 맞는지 확인하세요.**

권한 메뉴는 **입력창 아래**에 있습니다.[^menu] 이 가이드의 실습 화면에는 처음부터 **Ask for approval**이 선택돼 있었습니다. 모든 계정이 같은 설정으로 시작하는지는 확인하지 못했습니다. 메뉴에는 다음과 같은 이름이 나올 수 있습니다.[^names]

| 화면 이름 | 하는 일 | 언제 |
|---|---|---|
| Ask for approval | 폴더 안에서는 스스로, 밖으로 나가기 전에 묻기 | 대부분의 일 |
| Approve for me | 사람 대신 자동 검토로 허락 여부 판단 | 익숙해진 뒤 |
| Full access | 제한 없이 실행 | 거의 쓰지 않음 |

출처: Codex 공식 문서(일부만 옮김)[^names]

::: details 자세히 읽기 (눌러서 펼치기)

공식 문서는 **대부분의 일은 Ask for approval로 시작하라**고 안내합니다.[^start] Claude Code의 「수동」과 비교하면, Codex에 조금 더 맡기는 방식입니다(이 가이드의 비교). 폴더 **안**의 파일은 묻지 않고 고칩니다.

**Approve for me**를 골라도 Codex가 할 수 있는 범위가 넓어지지는 않습니다. 바뀌는 것은 "누가 허락하느냐"뿐입니다.[^same-box][^extra]

:::

**Full access**는 파일과 인터넷 접근 제한을 모두 없앱니다. 공식 문서도 정말 전부 맡기고 싶을 때만 쓰라고 안내합니다.[^full] 메모를 정리하는 데는 필요 없습니다.

::: details 자세히 읽기 (눌러서 펼치기)

메뉴에 이름이 보인다고 그 항목이 선택된 것은 아닙니다. 대화마다 **지금 무엇이 선택돼 있는지** 확인하세요.[^check]

:::

<Quiz id="ch504-modes" />

## 울타리와 허락

회의록은 잘 고쳤는데, 같은 작업 폴더 안의 다른 파일을 바꾸려다 막힐 때가 있어요. 폴더 안이면 다 고칠 수 있는 것 아니었나요?

기본 상태에서는 보통 작업 폴더까지 접근할 수 있습니다. 하지만 그 안의 .git·.agents·.codex 폴더는 읽기만 할 수 있어요. 그래서 Git으로 파일의 변경 기록을 남기거나 다음 장에서 스킬을 넣을 때 Codex가 허락을 구하거나, 작업이 막힐 수 있어요.

접근할 수 있는 파일의 범위와 인터넷을 쓸 수 있는지를 정하는 것이 "샌드박스"이고, 언제 멈춰 물을지 정하는 것이 "허락"입니다.

**작업 폴더 안에 있어도 보호되는 폴더는 마음대로 고칠 수 없습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

Codex의 권한을 정할 때는 두 가지를 함께 봅니다.[^two]

- **울타리**(샌드박스, Sandbox): 접근할 수 있는 파일의 범위와 인터넷 사용 여부를 정합니다.
- **허락**(Approval): 언제 멈추고 물어볼지 정합니다.

기본 상태에서 Codex는 **인터넷에 접속하지 못한 채** 일하며, 파일에 접근할 수 있는 범위는 보통 작업 폴더까지입니다.[^default] 폴더 밖의 파일을 고치거나 인터넷에 접속하려면 허락이 필요합니다.[^auto]

**폴더 안에도 보호되는 곳**이 있습니다. 작업 폴더 안의 `.git`·`.agents`·`.codex` 폴더는 기본 상태에서 읽기만 할 수 있습니다.[^protected] `.git`에는 Git 기록이 담기므로, Codex에게 대화로 "기록해 줘"라고 하면 Codex가 허락을 구하거나 작업이 막힐 수 있습니다. 5장에서 스킬을 넣을 `.agents` 폴더도 보호 대상입니다.

![Codex의 울타리(샌드박스)는 보통 작업 폴더까지다. 폴더 안 파일은 묻지 않고 고치지만 폴더 안의 .git·.agents·.codex는 읽기만 된다. 폴더 밖 파일을 고치거나 인터넷(기본은 꺼짐)에 접속하려면 허락이 필요하다](assets/ch504-fence.svg)

이 가이드의 실습에서도 실제로 작업이 막혔습니다. 터미널에서 스킬을 `.agents/skills`로 복사해 달라고 하자, Codex는 "`.agents` 경로가 읽기 전용이라 복사가 차단됐다"고 답했습니다. 그러면서 직접 입력할 명령 두 줄을 알려 줬습니다. 막힌 이유와 다른 방법을 함께 알려 주니, 무엇을 허락할지 판단할 수 있었습니다.

:::

<Quiz id="ch504-sandbox" />

## 바뀐 내용 보기

회의록에 날짜 한 줄을 넣어 달라고 했는데, 바뀐 내용을 보니 여러 줄이 나옵니다. 내가 아까 고친 문장도 섞여 있어요. Codex가 방금 한 일은 어디서 봐야 할까요?

바뀐 내용을 보여 주는 리뷰 창에는 아직 기록하지 않은 내 수정도 함께 나옵니다. 이 창은 Git을 쓰는 폴더에서만 열려요. Git은 파일의 변경 기록을 관리하는 도구예요.

창 위에서 Last turn을 고르면 Codex가 마지막으로 답하면서 바꾼 부분만 볼 수 있습니다. 날짜 한 줄이 제대로 들어갔는지 확인하기 쉬워지지요.

**방금 맡긴 일의 결과를 보려면 리뷰 창에서 Last turn을 고르세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Codex는 바뀐 내용을 **리뷰 창**(review pane)에 보여 줍니다. Claude Code의 「변경 사항」 칸과 같은 역할을 하며, Git 저장소에서만 열립니다.[^review-git]

리뷰 창에는 **Codex가 고친 것만 나오는 게 아닙니다.** 내가 직접 고친 내용과 아직 기록하지 않은 다른 변경도 모두 보입니다.[^includes] 그래서 일을 맡기기 전에 지금까지 바꾼 내용을 기록(커밋)해 두면, 리뷰 창에 Codex가 바꾼 것만 남아 확인하기 쉽습니다.

리뷰 창 위에서는 어떤 변경을 볼지 고를 수 있습니다.[^views]

- **Unstaged**(기본): 아직 `git add`로 기록할 목록에 올리지 않은 변경이 보입니다. 내가 고친 내용도 포함됩니다.
- **Last turn**: Codex가 마지막으로 답하면서 바꾼 내용만 보입니다.

처음에는 Last turn으로 보는 편이 이해하기 쉽습니다. 방금 맡긴 일의 결과만 볼 수 있기 때문입니다.

:::

마음에 들지 않는 줄에는 의견을 달 수 있습니다. 그 줄에 마우스를 올려 **+**를 누르고 의견을 적으세요. 그런 다음 입력창에 "줄 의견대로 고쳐 줘"라고 보내면 됩니다.[^comments]

<Quiz id="ch504-review" />

## 되돌리기 — Git으로

새로 넣은 날짜가 마음에 들지 않습니다. 전부 되돌리는 Revert all을 누르면 간단할 것 같아요.

그런데 아까 내가 다듬은 회의록 문장도 아직 기록하지 않았습니다. 리뷰 창에는 그 수정도 들어 있으니, 함께 사라질 수 있어요. 날짜를 넣은 부분만 되돌리는 편이 낫겠지요.

다음부터는 일을 맡기기 전에 지금 상태를 Git에 기록해 보세요. 이런 기록을 "커밋"이라고 합니다. 결과를 확인한 뒤에도 기록해 두면, 나중에 조금씩 나누어 되돌릴 수 있어요.

**전부 되돌리기 전에 내 수정도 섞여 있는지 살피고, 필요한 부분만 되돌리세요.**

리뷰 창에서 바뀐 내용을 바로 되돌릴 수 있습니다.[^revert]

| 단위 | 어디서 |
|---|---|
| 전체 | 리뷰 창 위쪽의 Revert all |
| 파일 하나 | 그 파일의 되돌리기(revert) |
| 덩어리 하나 | 그 덩어리(hunk)의 되돌리기 |

출처: Codex 공식 문서(일부만 옮김)[^revert]

::: details 자세히 읽기 (눌러서 펼치기)

**Revert all은 조심해서 쓰세요.** 리뷰 창에는 내가 고친 내용도 있으므로, 전부 되돌리면 내가 바꾼 내용까지 사라질 수 있습니다.[^includes] 일부만 되돌리고 싶다면 파일이나 덩어리 단위로 되돌리세요.

Claude Code에는 대화를 앞선 시점으로 되감는 기능이 있었습니다([Claude Code 4장](../20-claude-code/04-permissions-undo.md)). **Codex 공식 문서에서는 같은 기능을 찾지 못했습니다.** 대신 공식 문서는 **작업 전후로 Git 기록을 남기라**고 안내합니다.[^checkpoint] 자주 기록해 두면 조금씩 되돌릴 수 있습니다.[^often]

그래서 이 단계부터는 다음 순서대로 작업하는 습관을 들여 보세요.

1. 맡기기 전: 지금 상태를 기록(커밋)한다. 앱의 Git 기능을 써도 되고, 대화로 부탁해도 된다(바로 아래 참고).[^commit]
2. 일을 맡긴다.
3. 리뷰 창에서 Last turn을 골라 바뀐 내용만 본다.
4. 괜찮으면 다시 기록하고, 아니면 되돌린다.

:::

대화로 "기록해 줘"라고 부탁해도 됩니다. 다만 앞에서 본 것처럼 `.git`은 보호되는 폴더라 Codex가 허락을 구할 수 있습니다. 이때는 "Git 기록만 남기는 일"인지 확인하고 허락하세요.

큰 작업을 맡길 때는 고치기 전에 계획부터 받아 보세요. 입력창에 `/plan`을 쓰면 Codex가 먼저 조사한 뒤 방법을 제안합니다.[^plan] Claude Code 5장의 「계획」 모드와 같은 역할입니다.

<Quiz id="ch504-undo" />

## 직접 해 보기

1. 입력창 아래 권한 메뉴를 열어 무엇이 선택돼 있는지 확인한다. Ask for approval이 아니면 바꾼다.
2. 앱의 Git 기능으로 지금 상태를 기록한다. 대화로 부탁한 뒤 허락해도 된다.
3. 2장의 회의록을 두고 "맨 위에 '작성일: 오늘 날짜' 한 줄을 추가해 줘"라고 부탁한다.
4. 리뷰 창에서 Last turn을 골라 바뀐 줄을 확인한다.
5. 그 파일만 되돌려 본다.

**이어지는 과제**: 5장에서는 Claude Code에서 만든 스킬 3개를 Codex로 옮기고, `$weekly-review` 한 줄로 주간 회고를 만듭니다.

## 정리

- 권한 메뉴는 입력창 아래에 있습니다. 처음에는 Ask for approval로 시작합니다.
- Approve for me는 누가 허락하는지만 바꿉니다. 작업할 수 있는 범위가 넓어지지는 않습니다.
- 기본 상태에서는 인터넷에 접속할 수 없고, 파일 접근 범위는 작업 폴더까지입니다. `.git`·`.agents`·`.codex`는 폴더 안에 있어도 보호됩니다.
- 리뷰 창에는 내가 바꾼 내용도 보입니다. 일을 맡기기 전에 기록해 두고, Last turn으로 확인합니다.
- 되감기 대신 Git으로 되돌립니다. 일을 맡기기 전후로 기록을 남깁니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Sandbox | 샌드박스 | Codex가 접근할 수 있는 범위를 제한하는 장치 |
| Approval | 어프루벌 | 정해진 범위를 넘기 전에 받는 허락 |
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
