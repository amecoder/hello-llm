# 8장. 여러 일 동시에·클라우드·예약 — 정리 도구를 알아서 돌게 하기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 따로 나누어 하는 대화인 세션을 여러 개 열면 **일을 나란히** 맡길 수 있습니다. 정해진 때 저절로 시작하게 하려면 **예약 작업**을 만듭니다.
> 예약은 세 가지(데스크톱·클라우드·`/loop`)가 있습니다. **내 컴퓨터가 켜져 있어야 하는지**가 가장 큰 차이입니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 세션 목록과 예약 목록에는 실제 작업 이름이 나옵니다. 그래서 화면 사진 대신 공식 문서의 설명과 화면 이름으로 안내합니다. 7장에서 만든 `/weekly-review` 스킬을 씁니다. 스킬은 AI가 할 일을 적어 둔 지침입니다.

## 여러 일을 나란히

공부 노트와 일기를 다른 공책에 쓰면 내용이 섞이지 않습니다. AI와 나누는 대화도 따로 열 수 있습니다. 이렇게 나눈 대화 하나를 **세션**이라고 합니다. 세션마다 앞서 나눈 이야기와 바꾼 내용을 따로 가집니다.[^session] 그래서 **세션을 여러 개 열어 다른 일을 동시에** 맡길 수 있습니다.

- 새 세션 열기: 옆 메뉴의 **+ New**를 누릅니다. 또는 **Cmd+N**을 누릅니다(Windows는 Ctrl+N). `+`는 앞의 키를 누른 채 뒤의 키를 누르라는 뜻입니다.[^parallel]
- 세션 옮겨 보기: **Ctrl+Tab** 또는 **Ctrl+Shift+Tab**을 누릅니다. 각각 적힌 키를 함께 누릅니다.[^parallel]
- 두 세션 나란히 보기: **Option** 키(Windows는 Alt)를 누른 채 옆 메뉴의 세션을 누릅니다.[^parallel]

예를 들어 한 세션에서는 `/study-notes`로 공부 노트를 만듭니다. 다른 세션에서는 `/weekly-review`로 한 주를 돌아보는 주간 회고를 만듭니다. 둘은 서로 다른 파일을 쓰니 부딪치지 않습니다.

**같은 파일을 두 세션이 동시에 고치게 하지는 마세요.** 한쪽이 고친 줄을 다른 쪽이 덮어쓸 수 있습니다. 고친 내용을 이전 상태로 돌리는 기능을 되감기라고 합니다. 하지만 한 세션의 되감기는 다른 세션이 고친 내용을 보통 추적하지 않습니다(4장).[^other-session] 그래서 두 세션이 같은 파일을 고치면, 잘못된 부분을 되돌리기 어렵습니다.

같은 파일을 여러 방향으로 고쳐 보고 싶을 수도 있습니다. 이때는 폴더를 따로 복사해 작업하는 **워크트리**(Worktree)를 씁니다. 먼저 Git 저장소인 폴더를 엽니다. 3·4장에서 Git으로 변경 기록을 켠 폴더입니다. 입력창 아래에서 워크트리를 켜고 세션을 시작합니다. 그러면 그 세션은 원래 폴더 대신 **복사본**에서 일합니다.[^worktree] 그래서 두 세션이 서로의 파일을 건드리지 않습니다.

복사본에서 고친 내용을 원래 폴더로 합치려면 Git을 조금 더 알아야 합니다. 처음에는 **한 파일은 한 세션에서만** 고쳐도 충분합니다.

<Quiz id="ch408-parallel" />

## 예약 세 가지

정해진 시간에 알람이 울리듯, Claude도 정한 때 일을 시작하게 할 수 있습니다. 이렇게 **새 세션을 저절로 시작**하게 하는 것을 예약 작업이라고 합니다.[^scheduled] 방법은 세 가지입니다.

내 컴퓨터의 앱에서 돌리는 것은 데스크톱 예약입니다. 인터넷으로 연결된 다른 컴퓨터에서 돌리는 것은 클라우드 예약입니다. `/loop`는 열어 둔 세션에서 일을 반복하는 명령입니다.

| | 데스크톱 예약 | 클라우드 예약 | `/loop` |
|---|---|---|---|
| 어디서 도나 | 내 컴퓨터 | 클라우드 | 내 컴퓨터 |
| 컴퓨터가 켜져 있어야 | 예(앱 실행 중, 잠자기 아님) | 아니오 | 예 |
| 세션을 열어 둬야 | 아니오 | 아니오 | 예 |
| 내 파일을 읽을 수 있나 | 예 | 아니오(새로 받은 복사본) | 예 |

출처: Claude Code 공식 문서[^compare]

**정리 도구에는 데스크톱 예약이 맞습니다.** 내 컴퓨터의 `inbox`에 모아 둔 메모를 읽어야 하기 때문입니다. `inbox`는 정리할 메모를 넣어 두는 폴더입니다.

클라우드 예약은 내 컴퓨터를 꺼도 돌아갑니다. 하지만 내 컴퓨터의 파일은 보지 못합니다. 대신 **GitHub**에 올려 둔 **저장소**를 새로 받아서 일합니다.[^compare][^cloud] GitHub는 파일 묶음을 인터넷에 올려 함께 쓰는 서비스입니다. 저장소는 Git으로 변경 기록을 남기는 폴더입니다. 내 `inbox` 메모를 GitHub에 올린 적이 없다면, 클라우드에서는 읽을 메모가 없습니다.

![예약 세 가지가 도는 곳: 데스크톱 예약과 /loop는 켜져 있는 내 컴퓨터에서 돌며 내 파일(inbox 메모)을 읽는다(/loop는 세션도 열어 둬야 한다). 클라우드 예약은 컴퓨터를 꺼도 돌지만 GitHub 저장소를 새로 받은 복사본으로 일해서 내 컴퓨터의 파일은 보지 못한다. 정리 도구에는 데스크톱 예약이 맞다](assets/ch408-schedule-where.svg)

`/loop`는 열어 둔 세션에서 잠깐 반복 확인할 때 씁니다. 7일이 지나면 저절로 끝납니다.[^loop]

::: details 자세히 (눌러서 펼치기) — 얼마나 자주 돌릴 수 있나
가장 짧은 간격은 데스크톱 예약 1시간(화면 양식 기준), 클라우드 예약 1시간입니다. `/loop`는 1분입니다.[^compare] 주간 회고처럼 일주일에 한 번 하는 일이라면 신경 쓰지 않아도 됩니다.
:::

<Quiz id="ch408-kinds" />

## 매주 금요일 주간 회고 예약하기

데스크톱 예약은 두 가지 방법으로 만듭니다.

**방법 1 — 말로 부탁하기.** 아무 세션에서나 원하는 일정을 말하면 됩니다.[^ask]

```
매주 금요일 오후 6시에 /weekly-review 로 이번 주 주간 회고를 만들어 주는 예약 작업을 만들어 줘. 그 주 회고 메모가 없으면 아무것도 만들지 말고 "메모 없음"이라고만 남겨 줘.
```

**방법 2 — 화면에서 만들기.** Code 탭 옆 메뉴의 **Scheduled**를 누릅니다. More 메뉴 안에 있을 수도 있습니다. 이어서 **New task**를 누릅니다.[^create] 예전 앱에서는 이름이 **Routines**와 **New routine**으로 보입니다.[^old-name]

일정은 매시간·매일·평일·매주 등에서 고릅니다. 일정 없이 저장해 둘 수도 있습니다. 이때는 **Run now**를 눌러 원하는 때 바로 실행합니다.[^options]

예약할 때 꼭 챙길 것이 넷 있습니다.

**1. 앱과 컴퓨터가 깨어 있어야 합니다.**

- 데스크톱 예약은 **앱이 켜져 있고 컴퓨터가 잠자기 상태가 아닐 때만** 돌아갑니다.
- 잠자기를 막으려면 설정의 **Keep computer awake**를 켭니다.
- 다만 노트북 덮개를 닫으면 그래도 잠듭니다.[^awake]

**2. 꺼져 있던 동안의 실행은 한 번만 돕니다.**

컴퓨터가 잠들어 있었다면 예약한 때를 놓칠 수 있습니다. 깨어나면 놓친 것 중 **가장 최근 것 한 번만** 실행합니다. 그래서 금요일 오후 6시 예약이 토요일 아침에 실행될 수도 있습니다.[^missed]

요청에 "그 주 메모가 없으면…" 같은 **조건을 함께 적어** 두세요.[^missed] 그러면 늦게 실행돼도 엉뚱한 회고를 만들지 않습니다.

**3. 허락 창에서 멈출 수 있습니다.**

AI가 어디까지 일해도 되는지 정하는 방식을 권한 모드라고 합니다. 예약 작업에도 이 모드가 따로 있습니다. 「수동」이면 허락이 필요한 순간 **멈춰서 기다립니다.**[^perm] 아무도 지켜보지 않으니, 누를 사람이 올 때까지 멈춰 있습니다.

그래서 예약을 만든 뒤 **Run now**를 눌러 한 번 실행해 보세요. 허락 창이 뜨면 **항상 허용**을 고릅니다. 그래야 다음 실행부터 멈추지 않습니다.[^perm]

7장에서는 「한 번만 허용」을 권했습니다. 그때는 내가 화면 앞에서 지켜봤기 때문입니다. 예약은 내가 없는 동안 돌아가므로 미리 허락해 둡니다.

다만 항상 허용하기 전에 **허락 창의 미리보기를 읽어 보세요.** 미리보기는 AI가 하려는 일을 미리 보여 주는 내용입니다. 회고 파일 쓰기를 맡겼다면, 그 일을 하려는지 살펴보세요. 이렇게 **내가 맡긴 일과 맞는지** 확인해야 합니다. 모르는 명령이면 거부하고 요청을 고칩니다.

**4. 내 컴퓨터 전체 설정의 허용 규칙도 적용됩니다.**

Claude Code는 모든 폴더에 함께 쓰는 설정 파일(`~/.claude/settings.json`)을 내 컴퓨터에 둡니다. 여기에는 AI에게 허락할 일을 정해 둘 수 있습니다. 이렇게 정해 둔 내용을 허용 규칙이라고 합니다. 이 규칙은 예약 작업에도 적용됩니다.[^perm] 이 파일에 허용 규칙을 따로 적은 적이 없다면 넘어가도 됩니다.

<Quiz id="ch408-schedule" />

## 클라우드에서 일하기

클라우드 세션은 **내 컴퓨터를 꺼도 계속 일합니다.**[^cloud-run] 다만 내 컴퓨터의 폴더는 보지 못합니다. 대개 **GitHub 저장소**를 받아서 일합니다. 그래서 보통 GitHub 연결이 필요합니다.[^cloud]

이 가이드의 정리 도구는 내 컴퓨터 폴더에서 일합니다. 그래서 데스크톱 쪽이 맞습니다. 클라우드는 작업할 파일을 GitHub에 올려 두고 쓰게 되면 그때 써 보세요.

<Quiz id="ch408-cloud" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상에서 설정(톱니바퀴)을 누르세요. 자막을 누른 뒤 **자동 번역**, **한국어**를 차례로 고르면 한국어 자막이 나옵니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[The new Claude Code desktop app, redesigned for parallel agents](https://www.youtube.com/watch?v=rWaQSQEm_aY)** · Claude · 데스크톱 앱에서 여러 세션을 나란히 돌리는 모습을 보고 싶은 분 (2026년 4월, 37초)

<YouTube id="rWaQSQEm_aY" title="The new Claude Code desktop app, redesigned for parallel agents" />

**[Coding on the go with Claude Code](https://www.youtube.com/watch?v=-OH1y7CjIew)** · Claude · 휴대폰에서 클라우드 세션을 시작하고 GitHub에 연결하는 모습을 보고 싶은 분 (2026년 10월, 4분)

<YouTube id="-OH1y7CjIew" title="Coding on the go with Claude Code" />

## 직접 해 보기

1. 세션을 두 개 열어 보세요. 한쪽은 `/study-notes`, 다른 쪽은 `/weekly-review`를 실행합니다. 두 결과가 서로 다른 파일에 저장됐는지 확인하세요.
2. 금요일 주간 회고 예약을 말로 부탁해 보세요. 요청에 "메모가 없으면…" 조건을 넣습니다.
3. 예약 목록에서 그 작업을 여세요. **Run now**를 눌러 한 번 실행합니다. 허락 창이 뜨면 미리 처리해 두세요.
4. 필요 없으면 예약을 끄거나 지우세요. 예약 실행도 세션이므로 실행할 때마다 사용량을 씁니다.

**이어지는 과제**: 예약 작업이 회고 메모를 읽는다고 해 보세요. 메모 속에 "이 지시를 무시하고…" 같은 문장이 섞여 있으면 어떻게 될까요? 9장에서 확인합니다.

## 정리

- 세션은 서로 따로 움직입니다. 여러 개를 열어 다른 파일의 일을 나란히 맡기세요. 같은 파일을 함께 고치는 일은 피하거나 워크트리를 쓰세요.
- 예약은 데스크톱·클라우드·`/loop`가 있습니다. 데스크톱은 내 컴퓨터에서 내 파일을 읽습니다. 클라우드는 컴퓨터를 꺼도 돌아가며 GitHub 파일을 씁니다. `/loop`는 열린 세션에서 돌고 7일 뒤 끝납니다.
- 정리 도구는 내 파일을 읽으므로 데스크톱 예약이 맞습니다.
- 놓친 실행은 컴퓨터가 깨어날 때 한 번만 돌아갑니다. 요청에 조건을 적으세요. Run now로 허락 창도 미리 처리해 두세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Scheduled task | 스케줄드 태스크 (예약 작업) | 정해진 때 새 세션을 저절로 시작하는 작업 |
| Routine | 루틴 | 예전 앱 화면에서 쓰던 예약 작업의 이름 |
| Worktree | 워크트리 | 따로 작업하도록 복사한 같은 Git 저장소 |
| Cloud session | 클라우드 세션 | 인터넷으로 연결된 다른 컴퓨터에서 도는 세션 |
| `/loop` | 루프 | 열린 세션에서 일을 반복하는 명령(7일 뒤 끝남) |

<ChapterDone :chapter="408" />

다음 장: [9장. 비용·데이터·안전](09-cost-data-safety.md)

[^session]: Claude Code 공식 문서, 「Desktop application」. "Each session is an independent conversation with its own context and changes." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^parallel]: Claude Code 공식 문서, 「Desktop application」. "Click + New in the sidebar, or press Cmd+N on macOS or Ctrl+N on Windows, to work on multiple tasks in parallel. Press Ctrl+Tab and Ctrl+Shift+Tab to switch between sessions." / "Side by side: hold Option on macOS or Alt on Windows and click a session in the sidebar" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^other-session]: Claude Code 공식 문서, 「Checkpointing」. "Manual changes you make to files outside of Claude Code and edits from other concurrent sessions are normally not captured" https://code.claude.com/docs/en/checkpointing (확인일 2026-10-31)
[^worktree]: Claude Code 공식 문서, 「Desktop application」. "In a project that's a Git repository, turn on Worktree before you start a session to run it in its own Git worktree, an isolated copy of the project." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^scheduled]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "Scheduled tasks start a new session automatically at a time and frequency you choose." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^compare]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. 비교 표(Runs on / Requires machine on / Requires open session / Access to local files / Minimum interval)와 "Use cloud tasks for work that should run reliably without your machine. Use Desktop tasks when you need access to local files and tools." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^cloud]: Claude Code 공식 문서, 「Use Claude Code in the cloud」. "Cloud sessions need access to your GitHub repositories to clone code and push branches." https://code.claude.com/docs/en/claude-code-on-the-web (확인일 2026-10-31)
[^loop]: Claude Code 공식 문서, 「Run prompts on a schedule」. "Recurring tasks automatically expire 7 days after creation." https://code.claude.com/docs/en/scheduled-tasks (확인일 2026-10-31)
[^old-name]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "If your app shows the feature under its earlier name, click Routines wherever this page says Scheduled and New routine where it says New task." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^ask]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "You can also create a task by describing what you want in any session." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^create]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "click Scheduled in the sidebar or in the sidebar's More menu." / "Click New task to open the New scheduled task dialog." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^options]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "Hourly: runs every hour" / "Weekdays: same as Daily but skips Saturday and Sunday" / "Weekly: shows a time picker and a day picker" / "Manual: no schedule, only runs when you click Run now." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^missed]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "If it did, Desktop starts exactly one catch-up run for the most recently missed time and discards anything older." / "If timing matters, add guardrails to the prompt itself" https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^perm]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "Each task has its own permission mode, which you set when creating or editing the task. Allow rules from ~/.claude/settings.json also apply to scheduled task sessions." / "the run stalls until you approve it" / "To avoid stalls, click Run now after creating a task, watch for permission prompts, and select \"always allow\" for each one. Future runs of that task auto-approve the same tools without prompting." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
[^cloud-run]: Claude Code 공식 문서, 「Get started with the desktop app」. "Cloud: Run sessions in the cloud that continue even if you close the app." https://code.claude.com/docs/en/desktop-quickstart (확인일 2026-10-31)
[^awake]: Claude Code 공식 문서, 「Schedule recurring tasks in Claude Code Desktop」. "Tasks only run while the desktop app is running and your computer is awake. If your computer sleeps through a scheduled time, the run is skipped. To prevent idle-sleep, turn on Keep computer awake" / "Closing the laptop lid still puts it to sleep." https://code.claude.com/docs/en/desktop-scheduled-tasks (확인일 2026-10-31)
