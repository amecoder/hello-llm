# 4장. 허락과 되돌리기 — 권한 모드, 되감기, Git 기록

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Claude가 묻지 않고 해도 되는 일을 정합니다. 이 설정이 **권한 모드**입니다. 결과가 마음에 안 들면 **되감기**(`/rewind`)로 요청 하나 전으로 돌아갑니다.
> 되감기로 되돌릴 수 없는 것도 있습니다. 그래서 중요한 상태는 **Git 기록**으로도 남겨 둡니다. 지금 상태를 기록으로 하나 남기는 일을 **커밋**이라고 합니다.

이 장은 2026년 10월 31일에 확인한 자료로 썼습니다. Claude Code 공식 문서와 macOS 데스크톱 앱을 살펴봤습니다. 앱은 한국어 화면과 유료 계정으로 확인했습니다. 3장까지 쓴 **정리도구** 폴더를 그대로 씁니다. 파일의 바뀐 모습을 기록하는 Git을 켜 둔 폴더입니다.

## 권한 모드 고르기

심부름을 맡길 때 “다른 물건을 사려면 먼저 물어봐”라고 정할 수 있습니다. Claude에게도 무엇을 먼저 물어볼지 정해 줍니다. 이렇게 허락한 범위를 **권한**이라고 합니다.

입력창 아래 줄 오른쪽의 모드 이름을 누르세요. 이 가이드 화면에서는 「수동」입니다. 누르면 권한 모드 메뉴가 열립니다. **Cmd+Shift+M**으로도 열 수 있습니다. Cmd와 Shift 키를 누른 채 M 키를 누르는 뜻입니다.[^keys]

![권한 모드 메뉴. ① 자동, ② 수동(체크 표시), ③ 편집 자동 수락, ④ 계획, ⑤ 권한 무시(흐리게 「Claude Code 설정에서 활성화」), ⑥ 입력창 아래 줄의 모드 버튼에 빨간 번호가 붙어 있다](assets/shot-12-modes-marked.png)

아래 표의 명령은 컴퓨터에게 일을 시키는 글입니다. 기본 파일 명령에는 파일을 지우는 명령 등이 있습니다. 검사기는 실행할 일이 내 요청과 맞는지 따로 살피는 장치입니다.

| 번호 | 화면 이름 | 공식 문서 이름 | Claude가 묻지 않고 하는 일 |
|---|---|---|---|
| ② | 수동 | Manual | 없음. 고치거나 실행하기 전에 물음 |
| ③ | 편집 자동 수락 | Accept edits | 폴더 안 파일 만들기·고치기와 기본 파일 명령 |
| ④ | 계획 | Plan | 읽고 살펴본 뒤 계획만 제시 |
| ① | 자동 | Auto | 대부분. 검사기가 요청과 맞는지 확인 |
| ⑤ | 권한 무시 | Bypass permissions | 거의 전부. 설정에서 켜야 나타남 |

출처: 화면 이름은 이 가이드의 화면 확인(2026-10-31), 동작은 공식 문서[^modes]

묻는 일이 줄면 편리합니다. 하지만 **내가 하나씩 지켜볼 기회도 줄어듭니다.**[^tradeoff]

**처음에는 「수동」으로 시작하세요.** Claude가 하려는 일을 하나씩 보며 익힐 수 있습니다. 하는 일이 믿음직해지면 「편집 자동 수락」으로 넘어가도 됩니다. 일이 크면 「계획」으로 방법부터 받아 보세요(5장).[^plan-tip]

- 메뉴에서 고른 모드는 **폴더마다 기억됩니다.** 다만 「계획」은 지금 세션에만 쓰입니다. 세션은 지금 이어 가는 한 작업 대화입니다.[^remember]
- 예전 화면에서는 모드 이름이 Ask permissions, Auto accept edits, Plan mode였습니다.[^old-names]

<Quiz id="ch404-modes" />

## 「편집 자동 수락」「자동」「권한 무시」를 조심할 이유

**편집 자동 수락**은 파일을 고칠 때만 쓰이지 않습니다. **파일을 지우는 명령**인 `rm`도 묻지 않고 실행합니다. 다만 작업 폴더 안에서만 그렇습니다.[^accept] 그래서 2장에서 “작은 연습 폴더를 고르라”고 했습니다. 폴더가 작으면 실수가 퍼질 범위도 작습니다.

다만 아주 위험한 지우기 명령은 어느 모드에서도 자동으로 허락되지 않습니다.[^critical] 예를 들어 `rm -rf ~`는 홈 폴더를 통째로 지우는 명령입니다. 홈 폴더는 내 문서·사진처럼 내 계정의 파일이 모두 든 폴더입니다. 여기서 물결표는 홈 폴더를 가리킵니다. 가운데 -rf는 폴더 속까지 강제로 지우라는 뜻입니다. 이렇게 명령에 붙여 실행 방법을 정하는 글자를 옵션이라고 합니다.

**자동**은 묻는 일을 크게 줄여 줍니다. 대신 명령을 실행하기 전에 따로 살피는 장치가 있습니다. 내 요청과 맞는 일인지 보는 **검사기**입니다.[^modes] 그래도 자동 모드가 **안전을 보장하지는 않습니다.** 허락 창을 줄여 줄 뿐입니다.[^auto] 큰 방향을 믿을 수 있는 일에 쓰세요. 잘못되면 곤란한 일은 직접 살펴봐야 합니다.[^auto]

**권한 무시**는 메뉴에서 흐리게 보입니다. 설정에서 따로 켜야 나타납니다.[^modes] 공식 문서는 이 모드를 **격리된 컨테이너나 가상 머신에서만** 쓰라고 합니다.[^modes] 둘 다 내 컴퓨터와 분리해 둔 안전한 작업 공간입니다. 일반 사용자는 켤 일이 없습니다.

「수동」인데도 허락 창이 뜨지 않을 수 있습니다. 고장이 아닙니다. 글로 명령을 적는 화면을 터미널이라고 합니다. 2장에서 봤듯이 터미널용 Claude Code에 허용 규칙을 정해 둘 수 있습니다. 그러면 앱에도 같은 설정이 쓰입니다.[^same-settings]

이 가이드의 화면도 그런 컴퓨터에서 찍었습니다. 그래서 이 가이드의 그림에는 허락 창이 없습니다. 하지만 내 컴퓨터에서는 허락 창이 뜰 수 있습니다. 그때는 그 창에서 무엇이 바뀔지 볼 수 있습니다. 바꿀 때마다 허락하거나 거절할 수 있습니다.[^modes]

<Quiz id="ch404-auto" />

## 되감기 — 요청 하나 전으로 돌아가기

게임에서 저장해 둔 지점으로 돌아가 본 적이 있나요? Claude Code도 **요청을 보낼 때마다 바로 전 상태를 자동으로 저장합니다.** 이 저장 지점을 **체크포인트**(Checkpoint)라고 부릅니다.[^checkpoint] 그래서 결과가 마음에 안 들면 그 지점으로 돌아갈 수 있습니다.

직접 해 보겠습니다. 새 작업 대화인 세션에서 공부 필기 정리를 맡겼습니다.

```
inbox의 공부 필기를 공부 노트로 정리해 줘. 핵심 내용 / 모르는 말 풀이 / 질문할 것 / 해 볼 것 네 부분으로 나누고, notes 폴더에 새 파일로 저장해 줘. 원본 메모는 고치지 마.
```

공부 노트가 만들어졌습니다(결과: [4장-공부노트-2026-10-28.txt](/practice/notes/results/4장-공부노트-2026-10-28.txt)). 이제 이 노트를 만들기 전으로 돌아가 보겠습니다.

1. 입력창에 `/rewind`를 적으세요. 「세션을 이전 메시지로 되돌리기」라는 제안이 뜹니다. 키보드의 **Enter** 키를 눌러 고르세요. 한 번 더 **Enter**를 누르면 실행됩니다. 화면의 이름이나 순서가 조금 다르면 비슷한 이름을 고르세요.
2. **되감기** 창에 내가 보낸 요청 목록이 나옵니다. 돌아가고 싶은 요청을 누르세요.

![되감기 창. 「세션을 이전 메시지로 복원합니다」 아래 ① 내가 보낸 요청 목록에 빨간 번호가 붙어 있다](assets/shot-13-rewind-marked.png)

3. 확인 창에서 **무엇을 되돌릴지** 고르세요. 그런 다음 **되감기**를 누르세요.

![되감기 확인 창. ① 복원 「코드와 대화」, ② 「파일 1개 · +0 −35」, ③ 「셸 명령으로 적용된 변경 사항은 되돌려지지 않습니다. 커밋은 그대로 유지됩니다.」, ④ 「되감기」 버튼에 빨간 번호가 붙어 있다](assets/shot-14-rewind-confirm-marked.png)

②의 `+0 −35`는 더해지는 줄은 0줄이고, **사라지는 줄은 35줄**이라는 뜻입니다. 더하기 표시는 늘어나는 줄, 빼기 표시는 없어지는 줄을 뜻합니다. 이 실습에서는 새 공부 노트의 35줄이 사라집니다. 버튼을 누르기 전에 숫자로 바뀔 내용을 확인하세요.

①의 복원은 예전 상태로 돌린다는 뜻입니다. 아래 선택지의 코드는 프로그램을 만드는 글을 뜻합니다. 하지만 이 메뉴에서는 공부 노트 같은 파일도 함께 가리킵니다. 다음 세 가지 중에서 고를 수 있습니다.

![복원 선택지. ① 「코드와 대화」(체크), 「대화만」, 「코드만」 목록에 빨간 번호가 붙어 있다](assets/shot-15-restore-options-marked.png)

| 화면 이름 | 하는 일 |
|---|---|
| 코드와 대화 | 파일과 대화를 모두 되돌림 |
| 대화만 | 대화만 되돌림. 파일은 그대로 |
| 코드만 | 파일만 되돌림. 대화는 그대로 |

출처: 화면 이름은 이 가이드의 화면 확인(2026-10-31), 동작은 공식 문서[^restore]

「코드와 대화」로 되감으니 공부 노트 파일이 사라졌습니다. 대화도 비었습니다. 되감은 요청은 **입력창에 다시 들어가 있습니다.** 그래서 고쳐서 다시 보낼 수 있습니다.[^restore-prompt]

![되감기 뒤의 화면. ① 「아직 메시지가 없습니다」, ② 입력창에 되감은 요청이 다시 들어가 있음, ③ 세션 정보 칸에서 결과물·변경 사항 카드가 사라짐에 빨간 번호가 붙어 있다](assets/shot-16-after-rewind-marked.png)

이럴 때 쓰면 좋습니다.

- 정리 형식이 마음에 안 들어 **요청을 고쳐 다시** 해 보고 싶을 때 → 「코드와 대화」
- 파일은 좋은데 **대화가 엉뚱하게 길어졌을 때** → 「대화만」
- 대화의 설명은 남기고 **파일만 원래대로** 돌리고 싶을 때 → 「코드만」

<Quiz id="ch404-rewind" />

## 되감기가 못 되돌리는 것

되감기로 모든 일을 되돌릴 수는 없습니다. 확인 창의 ③ 문장이 그 한계를 알려 줍니다.

- **명령으로 바꾼 파일**: 명령어를 받아 실행하는 프로그램이 셸(Shell)입니다. Claude는 보통 파일 편집 기능으로 파일을 고칩니다. 하지만 가끔 셸에서 명령어를 실행해서 바꾸기도 합니다. Claude Code의 되감기 기능은 명령으로만 바꾼 내용을 기록하지 않습니다.[^limits-bash]
- **내가 직접 고친 파일, 다른 세션이 고친 파일**: 되감기 기능은 이런 변경을 보통 기록하지 않습니다. 지금 세션에서 고친 파일만 기록합니다.[^limits-external]
- **커밋**: Git에 남긴 기록은 그대로 남습니다(확인 창 문구).

공식 문서는 이런 경우 **Git 같은 버전 관리로 되돌리라**고 안내합니다.[^limits-bash] 버전 관리는 파일이 바뀔 때 그 모습을 기록해 두는 일입니다. 그래서 다음 절의 Git 기록이 두 번째 안전망입니다.

::: details 오래된 체크포인트도 사라집니다 (눌러서 펼치기)
체크포인트는 세션마다 최근 100개까지 남습니다. 기본 설정에서는 약 30일 뒤 정리됩니다.[^retention]
:::

<Quiz id="ch404-limits" />

## Git 기록 — 두 번째 안전망

3장에서 폴더에 Git을 켰습니다. 결과가 마음에 들면 그 상태를 **커밋**, 즉 기록 하나로 남겨 두세요. 그러면 되감기로 못 돌아가더라도 그 기록으로 돌아갈 수 있습니다.

세션 정보 칸에서 변경 사항 카드를 보세요. **「변경 사항 커밋」** 버튼이 있습니다(3장). 이 가이드에서 누르니 앱이 Claude에게 대신 요청을 보냈습니다. “지금 바뀐 내용을 커밋해 달라”는 요청이었습니다. 그러자 Claude가 커밋을 남겼습니다. 말로 부탁해도 됩니다.

```
지금 바뀐 내용을 커밋해 줘. 기록 이름은 무엇을 바꿨는지 알 수 있게 한국어로 적어 줘.
```

나중에 그 기록으로 돌아가고 싶으면 이렇게 부탁하세요.

```
마지막 커밋 뒤로 바뀐 파일이 무엇인지 먼저 보여 줘. 내가 확인하면 그 커밋 상태로 되돌려 줘.
```

**되돌리기 전에 “무엇이 사라지는지” 먼저 보여 달라고 하세요.** Git으로 되돌리면 커밋 뒤에 한 일이 사라질 수 있습니다. 그래서 먼저 확인하면 실수로 지울 일이 줄어듭니다.

| | 되감기(체크포인트) | Git 기록(커밋) |
|---|---|---|
| 언제 저장되나 | 요청을 보낼 때마다 자동 | 내가(또는 Claude가) 남길 때 |
| 무엇을 되돌리나 | 이 세션에서 Claude가 고친 파일과 대화 | 커밋해 둔 파일들 |
| 얼마나 남나 | 최근 100개, 약 30일 | 기록을 지우기 전까지 |

출처: 공식 문서[^checkpoint][^retention], Git 열은 이 가이드의 정리

<Quiz id="ch404-git" />

## 직접 해 보기

1. 입력창 아래 줄의 모드 버튼을 누르세요. 권한 모드 메뉴가 열리면 다섯 모드의 설명을 읽어 보세요. 지금은 「수동」으로 두세요.
2. 공부 필기 정리 요청을 보내세요. 만들어진 노트를 원본 필기와 맞춰 보세요. 앞에서 나눠 달라고 한 네 부분을 차례로 확인합니다. 핵심 내용에는 요령 5가지가 잘 담겼는지 보세요. 모르는 말 풀이, 질문할 것 1개, 해 볼 것 1개도 확인하세요. 원본 필기에 없는 내용이 들어갔다면 어디서 가져왔는지도 살펴보세요. 이 가이드의 실습에서 Claude는 공부 필기 외에 회고 메모까지 읽었습니다. 회고 메모는 지난 일을 돌아보며 적은 글입니다. Claude는 그 메모를 보고 “해 볼 것: 해 봄(10/30)”을 채웠습니다. 이처럼 읽어 달라고 하지 않은 파일을 보고 쓴 부분은 그 파일의 내용이 맞는지 따로 확인하세요.
3. `/rewind`로 그 요청 전으로 되감으세요. 확인 창의 `+0 −N` 숫자를 먼저 확인하세요. N 자리의 숫자는 사라질 줄 수입니다.
4. 입력창에 돌아온 요청에서 형식 하나를 바꿔 보세요. 예를 들어 “모르는 말 풀이는 표로”라고 고쳐 다시 보내세요.
5. 마음에 드는 결과가 나오면 「변경 사항 커밋」으로 기록을 남기세요.

**이어지는 과제**: 2장의 회의록과 4장의 공부 노트를 나란히 놓으세요. 두 문서에 함께 쓰고 싶은 규칙을 세 줄로 적어 보세요. 날짜 쓰는 법이나 할 일 표 모양 등이 있습니다. 6장에서 이 규칙을 CLAUDE.md라는 파일에 저장합니다.

## 정리

- 권한 모드에는 수동 · 편집 자동 수락 · 계획 · 자동 · 권한 무시가 있습니다. 처음엔 수동으로 시작하세요.
- 편집 자동 수락은 폴더 안 파일을 지우는 명령도 묻지 않습니다. 자동은 안전을 보장하지 않습니다. 권한 무시는 컴퓨터와 분리된 환경에서만 쓰세요.
- 요청마다 저장 지점인 체크포인트가 남습니다. `/rewind`로 코드와 대화·대화만·코드만 골라 되감으세요.
- 되감기는 명령으로만 바꾼 파일, 내가 직접 고친 파일, 커밋을 보통 되돌리지 않습니다.
- 좋은 상태는 커밋으로도 남겨 두세요. 되돌리기 전에는 무엇이 사라지는지 먼저 확인하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Permission mode | 퍼미션 모드 (권한 모드) | Claude가 묻지 않고 해도 되는 일의 범위 |
| Accept edits | 억셉트 에딧츠 (편집 자동 수락) | 폴더 안 파일 고치기와 기본 파일 명령을 묻지 않는 모드 |
| Plan mode | 플랜 모드 (계획) | 파일을 고치지 않고 살펴본 뒤 계획만 내놓는 모드 |
| Checkpoint | 체크포인트 | 요청을 보낼 때마다 자동으로 남는 저장 지점 |
| Rewind | 리와인드 (되감기) | 체크포인트로 돌아가는 기능 |
| Commit | 커밋 | Git에 지금 상태를 기록으로 남기는 일 |

<ChapterDone :chapter="404" />

다음 장: [5장. 잘 맡기는 법](05-delegate-well.md)

[^keys]: Claude Code 공식 문서, 「Desktop application」 단축키 표. "Open permission mode menu" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^modes]: Claude Code 공식 문서, 「Desktop application」. "Claude asks before editing files or running commands. You see a diff and can accept or reject each change." / "Claude auto-accepts file edits and common filesystem commands like mkdir, touch, and mv, but still asks before running other terminal commands." / "Claude reads files and runs commands to explore, then proposes a plan without editing your source code." / "Claude runs without routine prompts; before actions such as shell commands and network requests run, a background classifier checks that they align with your request." / "On Pro, Max, and Ultra plans, enable "Allow bypass permissions mode" in Settings > Code or Settings > Claude Code." / "Only use this in sandboxed containers or VMs." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^tradeoff]: Claude Code 공식 문서, 「Choose a permission mode」. "Each mode makes a different tradeoff between convenience and oversight." https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
[^plan-tip]: Claude Code 공식 문서, 「Desktop application」. "Start complex tasks in Plan so Claude maps out an approach before making changes." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^remember]: Claude Code 공식 문서, 「Desktop application」. "A mode you pick in the selector is remembered per folder and takes precedence over defaultMode for that folder, except Plan, which applies to the current session only." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^old-names]: Claude Code 공식 문서, 「Desktop application」. "Earlier versions of the Code tab labeled these modes Ask permissions, Auto accept edits, and Plan mode." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^accept]: Claude Code 공식 문서, 「Choose a permission mode」. "acceptEdits mode auto-approves common filesystem Bash commands: mkdir, touch, rm, rmdir, mv, cp, and sed." / "Like file edits, auto-approval applies only to paths inside your working directory or additionalDirectories." https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
[^auto]: Claude Code 공식 문서, 「Choose a permission mode」. "Auto mode reduces permission prompts but does not guarantee safety. Use it for tasks where you trust the general direction, not as a replacement for review on sensitive operations." https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
[^same-settings]: Claude Code 공식 문서, 「Desktop application」. "The desktop app reads the same settings files as the CLI." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^checkpoint]: Claude Code 공식 문서, 「Checkpointing」. "Claude Code automatically tracks Claude's file edits as you work, allowing you to quickly undo changes and rewind to previous states if anything gets off track." / "Every prompt you send that starts a turn creates a new checkpoint" https://code.claude.com/docs/en/checkpointing (확인일 2026-10-31)
[^restore]: Claude Code 공식 문서, 「Checkpointing」. "Restore code and conversation: revert both code and conversation to that point" / "Restore conversation: rewind to that message while keeping current code" / "Restore code: revert file changes while keeping the conversation" https://code.claude.com/docs/en/checkpointing (확인일 2026-10-31)
[^restore-prompt]: Claude Code 공식 문서, 「Checkpointing」. "After restoring the conversation or choosing Summarize from here, the original prompt from the selected message is restored into the input field so you can re-send or edit it." https://code.claude.com/docs/en/checkpointing (확인일 2026-10-31)
[^limits-bash]: Claude Code 공식 문서, 「Checkpointing」. "A file that only Bash commands changed isn't tracked and stays as it is. To revert it, use version control, such as Git." https://code.claude.com/docs/en/checkpointing (확인일 2026-10-31)
[^limits-external]: Claude Code 공식 문서, 「Checkpointing」. "Checkpointing only tracks files that have been edited within the current session. Manual changes you make to files outside of Claude Code and edits from other concurrent sessions are normally not captured" https://code.claude.com/docs/en/checkpointing (확인일 2026-10-31)
[^retention]: Claude Code 공식 문서, 「Checkpointing」. "Claude Code keeps file snapshots for the 100 most recent checkpoints in a session." / "by default about 30 days after the session last saved one" https://code.claude.com/docs/en/checkpointing (확인일 2026-10-31)
[^critical]: Claude Code 공식 문서, 「Choose a permission mode」. "Claude Code doesn't auto-approve the following in any mode, including bypassPermissions" / "Recognized rm and rmdir critical-path removals, which no allow rule or PreToolUse hook "allow" approves" https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
