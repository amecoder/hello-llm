# 8장. 여러 일 동시에·클라우드·예약 — 정리 도구를 알아서 돌게 하기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 세션을 여러 개 열어 **여러 일을 동시에** 맡길 수 있습니다. 정해진 시간에 알아서 실행하게 하려면 **예약 작업**을 만듭니다.
> 예약은 세 가지(데스크톱·클라우드·`/loop`)가 있고, **내 컴퓨터가 켜져 있어야 하는지**가 가장 큰 차이입니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 세션 목록과 예약 목록에는 실제 작업 이름이 그대로 나옵니다. 그래서 화면 캡처 대신 공식 문서의 설명과 화면에 나오는 이름으로 안내합니다. 실습에는 7장에서 만든 `/weekly-review` 스킬을 씁니다.

한 주 동안 쌓인 메모를 정리하려고 컴퓨터를 켰습니다. 공부 노트도 만들고 주간 회고도 남겨야 하는데, 금요일마다 같은 부탁을 다시 하게 되네요. 여러 일을 나눠 맡기고, 반복할 일은 시간을 정해 맡겨 봅시다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 여러 일을 나란히

공부 메모와 한 주를 돌아볼 메모가 쌓였습니다. 공부 노트가 다 만들어질 때까지 기다렸다가 회고를 부탁해야 할까요?

대화를 하나 더 열어 각각 맡길 수 있습니다. 이렇게 따로 열린 대화를 세션이라고 해요. 한쪽은 공부 노트를, 다른 쪽은 회고 파일을 만들게 하는 겁니다.

다만 두 곳에서 같은 파일을 고치면 문제가 생길 수 있어요. 한쪽이 쓴 내용을 다른 쪽이 덮어쓸 수 있습니다. 한쪽에서 되감기를 해도 다른 쪽이 고친 내용은 보통 되돌려지지 않아요.

**여러 일을 동시에 맡기더라도, 한 파일은 한 세션에서만 고치세요.**

::: details 자세히 읽기 (눌러서 펼치기)

세션은 서로 독립된 대화로, 대화의 맥락과 파일을 바꾼 내역을 따로 관리합니다.[^session] 그래서 **세션을 여러 개 열어 다른 일을 동시에** 맡길 수 있습니다.

:::

- 새 세션 열기: 옆 메뉴의 **+ New**, 또는 **Cmd+N**(Windows는 Ctrl+N)[^parallel]
- 다른 세션으로 이동하기: **Ctrl+Tab** / **Ctrl+Shift+Tab**[^parallel]
- 두 세션을 나란히 보기: **Option**(Windows는 Alt)을 누른 채 옆 메뉴의 세션 누르기[^parallel]

::: details 자세히 읽기 (눌러서 펼치기)

예를 들어 한 세션에서 `/study-notes`로 공부 노트를 만들면서, 다른 세션에서는 `/weekly-review`로 주간 회고를 만들 수 있습니다. 둘은 서로 다른 파일을 쓰므로 작업이 겹치지 않습니다.

**같은 파일을 두 세션이 동시에 고치게 하지는 마세요.** 한 세션이 고친 줄을 다른 세션이 덮어쓸 수 있습니다. 게다가 한 세션에서 되감기를 해도 다른 세션이 고친 내용은 보통 추적하지 못합니다(4장).[^other-session] 이러면 잘못된 내용을 되돌리기 어렵습니다.

같은 파일을 여러 방향으로 바꿔 보고 싶다면, 세션마다 별도의 복사본에서 작업하게 할 수 있습니다. 이때 쓰는 기능이 **워크트리**(Worktree)입니다. Git 저장소인 폴더(3·4장에서 변경 기록을 켠 폴더)에서 입력창 아래의 워크트리를 켜고 세션을 시작해 보세요. 그러면 그 세션은 원래 폴더 대신 **복사본**에서 일합니다.[^worktree] 이렇게 하면 두 세션이 서로의 파일을 건드리지 않습니다.

다만 복사본에서 고친 내용을 원래 폴더로 합치려면 Git을 조금 더 알아야 합니다. 처음에는 **한 파일은 한 세션에서만** 고치는 것으로 충분합니다.

:::

<Quiz id="ch408-parallel" />

## 예약 세 가지

금요일마다 회고를 부탁하다 보니, 이제는 정해진 시간에 알아서 시작하면 좋겠습니다. 예약을 고를 때 무엇부터 살펴야 할까요?

회고에 쓸 메모가 어디 있는지부터 보세요. 내 컴퓨터의 inbox 폴더에 있다면, 그 파일을 읽을 수 있는 데스크톱 예약이 맞습니다. 실행할 때는 앱이 켜져 있고 컴퓨터도 깨어 있어야 해요.

컴퓨터를 꺼도 실행되는 클라우드 예약도 있습니다. 하지만 내 컴퓨터의 메모를 직접 읽지는 못해요. 컴퓨터를 꺼도 된다는 점만 보고 고르면, 정작 필요한 메모를 읽을 수 없는 셈입니다.

**예약은 작업에 필요한 파일이 어디 있는지부터 보고 고르세요.**

정해진 시간에 Claude가 **새 세션을 알아서 시작**하도록 하는 것이 예약 작업입니다.[^scheduled] 방법은 세 가지입니다.

| | 데스크톱 예약 | 클라우드 예약 | `/loop` |
|---|---|---|---|
| 어디서 실행되나 | 내 컴퓨터 | 클라우드 | 내 컴퓨터 |
| 컴퓨터가 켜져 있어야 하나 | 예(앱 실행 중, 깨어 있음) | 아니오 | 예 |
| 세션을 열어 둬야 하나 | 아니오 | 아니오 | 예 |
| 내 파일에 접근하나 | 예 | 아니오(새로 받은 복사본) | 예 |

출처: Claude Code 공식 문서[^compare]

:::: details 자세히 읽기 (눌러서 펼치기)

**정리 도구에는 데스크톱 예약이 맞습니다.** 내 컴퓨터에 있는 `inbox` 메모를 읽어야 하기 때문입니다.

클라우드 예약은 컴퓨터를 꺼도 실행되지만, 내 컴퓨터의 파일을 볼 수는 없습니다. 대신 **GitHub**에 올려 둔 **저장소**를 클라우드로 새로 받아서 일합니다.[^compare][^cloud] GitHub는 파일을 인터넷에 올려 두고 함께 쓰는 서비스이고, 저장소는 Git으로 변경 기록을 남기는 폴더입니다. 내 `inbox` 메모를 GitHub에 올린 적이 없다면, 클라우드에서는 읽을 메모가 없는 셈입니다.

![예약 세 가지가 도는 곳: 데스크톱 예약과 /loop는 켜져 있는 내 컴퓨터에서 돌며 내 파일(inbox 메모)을 읽는다(/loop는 세션도 열어 둬야 한다). 클라우드 예약은 컴퓨터를 꺼도 돌지만 GitHub 저장소를 새로 받은 복사본으로 일해서 내 컴퓨터의 파일은 보지 못한다. 정리 도구에는 데스크톱 예약이 맞다](assets/ch408-schedule-where.svg)

`/loop`는 열어 둔 세션 안에서 잠깐 반복해서 확인할 일이 있을 때 씁니다. 7일이 지나면 자동으로 끝납니다.[^loop]

::: details 자세히 (눌러서 펼치기) — 얼마나 자주 돌릴 수 있나
가장 짧게 설정할 수 있는 간격은 데스크톱 예약 1시간(화면 양식 기준), 클라우드 예약 1시간, `/loop` 1분입니다.[^compare] 주간 회고처럼 일주일에 한 번 하는 일이라면 신경 쓰지 않아도 됩니다.
:::

::::

<Quiz id="ch408-kinds" />

## 매주 금요일 주간 회고 예약하기

금요일 저녁 회고를 예약해 놓고 노트북 덮개를 닫았습니다. 다음 날 아침에 열면, 어제 못 한 일은 어떻게 될까요?

컴퓨터가 잠든 사이에 여러 번 건너뛰었더라도, 깨어나면 가장 최근 것 한 번만 실행돼요. 금요일 회고가 토요일에 만들어질 수도 있는 거예요.

그래서 예약할 때는 제시간에 시작하지 못할 경우도 생각해 보세요. 늦게 실행될 때는 이미 다음 주가 되었을 수도 있으니, 그 주 메모가 없으면 만들지 말라고 함께 적어 두는 겁니다.

**예약할 때는 언제 시작할지와 함께, 늦게 실행되면 어떻게 할지도 적어 주세요.**

데스크톱 예약을 만드는 방법은 두 가지입니다.

**방법 1 — 말로 부탁하기.** 아무 세션에서나 원하는 일정을 말하면 됩니다.[^ask]

```
매주 금요일 오후 6시에 /weekly-review 로 이번 주 주간 회고를 만들어 주는 예약 작업을 만들어 줘. 그 주 회고 메모가 없으면 아무것도 만들지 말고 "메모 없음"이라고만 남겨 줘.
```

**방법 2 — 화면에서 만들기.** Code 탭 옆 메뉴에서 **Scheduled**를 찾아 누르고 **New task**를 누릅니다. Scheduled는 More 메뉴 안에 있을 수도 있습니다.[^create] 예전 앱에서는 **Routines**와 **New routine**이라는 이름으로 보입니다.[^old-name] 일정은 매시간·매일·평일·매주 등에서 고를 수 있습니다. 일정 없이 저장해 두었다가 필요할 때 **Run now**로 실행해도 됩니다.[^options]

예약할 때 꼭 챙길 것이 넷 있습니다.

**1. 앱과 컴퓨터가 깨어 있어야 합니다.**

- 데스크톱 예약은 **앱이 켜져 있고 컴퓨터가 깨어 있을 때만** 실행됩니다.
- 컴퓨터가 잠자기 상태로 들어가지 않게 하려면 설정의 **Keep computer awake**를 켭니다.
- 이 설정을 켜도 노트북 덮개를 닫으면 잠자기 상태가 됩니다.[^awake]

**2. 꺼져 있던 동안의 실행은 한 번만 돕니다.**

::: details 자세히 읽기 (눌러서 펼치기)

컴퓨터가 잠들어 있었다면, 깨어날 때 놓친 작업 중 **가장 최근 것 한 번만** 실행합니다. 그래서 금요일 오후 6시로 예약한 작업이 토요일 아침에 실행될 수도 있습니다.[^missed] 이럴 때를 대비해 요청에 "그 주 메모가 없으면…" 같은 **조건을 함께 적어** 두세요.[^missed] 그러면 늦게 실행돼도 엉뚱한 회고를 만들지 않습니다.

:::

**3. 허락 창에서 멈출 수 있습니다.**

예약 작업에도 별도의 권한 모드가 있습니다. 「수동」으로 되어 있으면 허락이 필요한 순간 **멈춰서 기다립니다.**[^perm] 지켜보는 사람이 없으면 누군가 허락 버튼을 누를 때까지 그대로 멈춰 있습니다.

그래서 예약을 만든 뒤에는 **Run now**로 한 번 실행해 보고, 허락 창이 뜨면 **항상 허용**을 골라 두세요. 그래야 다음 실행부터 멈추지 않습니다.[^perm]

7장에서 「한 번만 허용」을 권한 것은 내가 화면 앞에서 지켜보고 있었기 때문입니다. 예약 작업은 내가 없는 동안 실행되므로 미리 허락해 둡니다. 다만 항상 허용하기 전에는 **미리보기를 읽고, 내가 맡긴 일(예: 회고 파일 쓰기)과 맞는지** 확인하세요. 모르는 명령이면 거부하고 요청을 고치세요.

**4. 내 컴퓨터 전체 설정의 허용 규칙도 적용됩니다.**

Claude Code는 모든 폴더에 공통으로 적용할 설정을 내 컴퓨터의 파일(`~/.claude/settings.json`)에 저장합니다. 여기에 적힌 허용 규칙은 예약 작업에도 적용됩니다.[^perm] 이 파일에 허용 규칙을 따로 적은 적이 없다면 넘어가도 됩니다.

<Quiz id="ch408-schedule" />

## 클라우드에서 일하기

회고 작업을 맡기고 컴퓨터를 끈 채 나가고 싶습니다. 내 컴퓨터 밖에서 계속 일하게 할 수는 없을까요?

클라우드 세션에서는 가능합니다. 다만 클라우드에서는 내 컴퓨터의 폴더를 볼 수 없으니, 필요한 파일을 그쪽에서도 가져갈 수 있어야 해요.

대개는 파일을 인터넷에 올려 두고 함께 쓰는 서비스인 GitHub에서 작업할 폴더를 받아 옵니다. 변경 기록을 남기는 이런 폴더를 저장소라고 해요. 그래서 보통 GitHub 연결이 필요합니다.

메모가 내 컴퓨터에만 있다면 지금은 데스크톱을 쓰면 됩니다. 작업하는 동안에는 앱을 켜 두고, 컴퓨터가 잠들지 않게 하세요.

**클라우드는 내 컴퓨터를 꺼도 계속 일하지만, 내 컴퓨터에만 있는 파일은 볼 수 없습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

클라우드 세션은 **내 컴퓨터를 꺼도 계속 일합니다.**[^cloud-run] 다만 내 컴퓨터의 폴더를 볼 수 없어서 대개 **GitHub 저장소**를 받아 작업합니다. 그래서 보통 GitHub 연결이 필요합니다.[^cloud] 이 가이드의 정리 도구처럼 내 컴퓨터에 있는 폴더에서 작업할 때는 데스크톱이 맞습니다. 클라우드는 작업할 파일을 GitHub에 올려 두고 쓰게 되면 그때 써 보세요.

:::

<Quiz id="ch408-cloud" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[The new Claude Code desktop app, redesigned for parallel agents](https://www.youtube.com/watch?v=rWaQSQEm_aY)** · Claude · 데스크톱 앱에서 여러 세션을 동시에 실행하는 모습을 보고 싶은 분 (2026년 4월, 37초)

<YouTube id="rWaQSQEm_aY" title="The new Claude Code desktop app, redesigned for parallel agents" />

**[Coding on the go with Claude Code](https://www.youtube.com/watch?v=-OH1y7CjIew)** · Claude · 클라우드 세션을 휴대폰에서 시작하고 GitHub에 연결하는 과정을 보고 싶은 분 (2026년 10월, 4분)

<YouTube id="-OH1y7CjIew" title="Coding on the go with Claude Code" />

## 직접 해 보기

1. 세션을 두 개 열어 한쪽에서는 `/study-notes`, 다른 쪽에서는 `/weekly-review`를 실행해 보세요. 두 결과가 서로 다른 파일에 저장됐는지 확인하세요.
2. 금요일 주간 회고를 예약해 달라고 말로 부탁해 보세요. 요청에는 "메모가 없으면…"이라는 조건을 넣으세요.
3. 예약 목록에서 그 작업을 열고 **Run now**로 한 번 실행해 보세요. 허락 창이 뜨면 미리 처리하세요.
4. 필요 없으면 예약을 끄거나 지우세요. 예약 작업도 세션으로 실행되므로 실행할 때마다 사용량이 늘어납니다.

**이어지는 과제**: 예약 작업이 회고 메모를 읽을 때, 메모 속에 "이 지시를 무시하고…" 같은 문장이 섞여 있으면 어떻게 될까요? 9장에서 확인합니다.

## 정리

- 세션은 서로 독립되어 있으므로 여러 개를 열어 서로 다른 파일의 작업을 동시에 맡길 수 있습니다. 여러 세션에서 같은 파일을 동시에 고치지 마세요. 꼭 필요하다면 워크트리를 쓰세요.
- 예약에는 데스크톱(내 컴퓨터·파일 접근)·클라우드(컴퓨터를 꺼도 실행·GitHub)·`/loop`(세션 안에서 실행·7일)가 있습니다.
- 정리 도구는 내 파일을 읽어야 하므로 데스크톱 예약이 맞습니다.
- 컴퓨터가 깨어나면 놓친 작업 중 가장 최근 것만 한 번 실행합니다. 요청에 조건을 적고, Run now로 허락 창을 미리 처리해 두세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Scheduled task | 스케줄드 태스크 (예약 작업) | 정해진 시간에 새 세션을 자동으로 시작하는 작업 |
| Routine | 루틴 | 예전 앱 화면에서 쓰던 예약 작업의 이름 |
| Worktree | 워크트리 | 같은 Git 저장소에서 따로 작업할 수 있는 복사본 |
| Cloud session | 클라우드 세션 | 내 컴퓨터 대신 클라우드에서 실행되는 세션 |
| `/loop` | 루프 | 열어 둔 세션 안에서 일을 반복하는 명령(7일 뒤 끝남) |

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
