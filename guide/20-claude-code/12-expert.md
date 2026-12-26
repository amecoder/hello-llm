# 12장. 전문가처럼 쓰기 — 일에 맞게 고르고, 필요할 때 하나씩 쌓기

<Badge type="warning" text="심화" /> 앞 장을 익힌 뒤 더 잘 쓰고 싶을 때 읽으세요.

> **한 줄 요약**: 전문가는 기능을 많이 쓰는 사람이 아니라, **일의 크기에 맞는 기능을 고르는** 사람입니다. 처음부터 다 설정하지 말고, **같은 불편이 반복될 때** 하나씩 더하세요.
> 이 장에서는 3단계에서 만든 「정리 도구」를 매주 어떻게 쓰면 좋을지 살펴보며 가이드를 마무리합니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 어느 AI에나 통하는 "전문가처럼 쓰기" 원리는 [1단계 11장](../00-common/11-expert.md)에 있습니다. 여기서는 Claude Code에서 일에 맞는 기능을 고르고, 필요할 때 하나씩 더하는 법을 다룹니다.

정리 도구를 만들고 나니 배운 기능이 꽤 많습니다. 막상 메모를 정리하려고 앉으면 무엇부터 써야 할지 망설여져요. 이제는 새 기능을 더 배우기보다, 내 일에 필요한 것을 골라 써 볼 차례입니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 일의 크기에 맞게 고르기

금요일 저녁, 이번 주 메모를 펼쳤습니다. 지난주처럼 한 일을 모으고, 아쉬운 점을 적고, 다음 주 할 일을 정하려고 해요.

매번 같은 순서라면 그 절차를 저장해 두면 어떨까요? 필요할 때 불러 쓰도록 만든 것이 스킬입니다.

그런데 금요일마다 직접 시작하는 것까지 번거롭다면요? 정해진 때 실행하는 예약 작업을 쓸 수 있습니다. 절차를 정하는 일과 실행할 때를 정하는 일은 서로 다르지요.

물론 메모 한 편을 다듬는 데 이 모두가 필요한 것은 아닙니다.

**같은 절차를 되풀이하면 스킬을, 정해진 때 실행하려면 예약 작업을 고르세요.**

| 이런 일이면 | 이걸 쓴다 | 배운 곳 |
|---|---|---|
| 질문 하나, 글 한 편 | 채팅(Claude 앱의 Chat) | [2단계](../10-claude/) |
| 내 폴더의 파일을 읽고 고치는 일 | Code 탭 세션 | [2장](02-install.md) |
| 규모가 크고 방법도 여러 가지인 일 | 「계획」 모드로 방법부터 | [5장](05-delegate-well.md) |
| 매번 다시 말하는 규칙 | CLAUDE.md | [6장](06-claude-md.md) |
| 같은 절차를 자주 하는 일 | 스킬(`/이름`) | [7장](07-skills-plugins.md) |
| 정해진 때 저절로 할 일 | 예약 작업 | [8장](08-parallel-cloud-schedule.md) |
| 한 줄로 확인하거나 자동화할 일 | 터미널의 `claude -p` | [10장](10-terminal.md) |
| 잘못되면 되돌려야 하는 일 | 되감기 + Git 기록 | [4장](04-permissions-undo.md) |

::: details 자세히 읽기 (눌러서 펼치기)

공식 문서도 기능을 "세션마다 늘 보이는 것(CLAUDE.md)", "필요할 때 부르는 것(스킬)", "정해진 때 저절로 실행되는 것"으로 나눠 설명합니다.[^match] 기능이 강력할수록 할 수 있는 일이 늘지만, 그만큼 확인할 것도 많아집니다.

:::

내 일 하나를 떠올려 위 표에서 맞는 줄을 찾아보세요. 예를 들어 "매주 금요일 저녁에 이번 주 회고 만들기"는 「정해진 때 저절로 할 일」이니 예약 작업을 쓰면 됩니다. 맞는 줄이 없다면 대개 채팅이나 Code 탭 세션 하나로 충분합니다.

<Quiz id="ch412-choose" />

## 한 번에 다 만들지 말고 쌓아 가기

한 주 뒤 다시 회고를 준비하다 보니 지난번에 쓴 요청을 또 붙여 넣고 있습니다. 그전 주에도 같은 글을 썼던 게 떠올라요.

이럴 때가 기능을 하나 더할 때입니다. 되풀이하는 요청을 스킬로 저장하면 매번 다시 적는 수고를 줄일 수 있어요.

처음부터 무엇이 필요할지 모두 알기는 어렵습니다. 직접 써 봐야 자주 하는 일도, 자꾸 틀리는 부분도 드러나지요.

Claude가 이미 적어 둔 규칙을 또 놓친다면 그 규칙을 담은 CLAUDE.md를 살펴보세요. 기능을 새로 더하는 대신, 있는 것을 고쳐야 할 때도 있습니다.

**같은 불편이 반복되면, 그 불편을 줄일 기능 하나를 더하거나 고쳐 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**처음부터 모든 것을 설정할 필요는 없습니다.** 공식 문서에는 어떤 불편이 생겼을 때 어떤 기능을 더하면 좋을지 나와 있습니다.[^build]

:::

| 이런 일이 생기면 | 이걸 더한다 |
|---|---|
| 같은 규칙이나 명령을 두 번 틀린다 | CLAUDE.md에 적기 |
| 같은 요청으로 일을 자꾸 시작한다 | 스킬로 저장하기 |
| 같은 절차를 세 번째 붙여 넣는다 | 스킬로 저장하기 |
| 브라우저에서 자료를 자꾸 복사해 온다 | 그 서비스를 커넥터로 연결하기 |
| 따로 요청하지 않아도 매번 해야 할 일이 있다 | 훅(정해진 순간에 자동으로 실행되는 명령) |

출처: Claude Code 공식 문서(일부만 옮김)[^build]

::: details 자세히 읽기 (눌러서 펼치기)

표의 마지막 두 줄에 나오는 기능은 이 가이드에서 깊이 다루지 않았습니다.

- **커넥터**는 Gmail·캘린더 같은 외부 서비스를 Claude에 연결하는 기능입니다([7장](07-skills-plugins.md)). 연결하면 내가 복사해 붙여 넣지 않아도 Claude가 그 내용을 읽습니다.
- **훅**(Hook)은 "파일을 고칠 때마다"처럼 정해진 순간에 자동으로 실행되는 명령입니다. 예를 들어 Claude가 파일을 고칠 때마다 맞춤법 검사를 하게 만들 수 있습니다. 같은 일이 반복돼 훅이 필요해지면 그때 공식 문서를 찾아보세요.

이 가이드의 정리 도구도 이렇게 조금씩 만들었습니다. 2장의 긴 요청에서 시작해 5장의 양식, 6장의 CLAUDE.md, 7장의 스킬로 이어졌습니다. **불편을 먼저 겪고, 그다음에 도구를 만든** 것입니다.

**이미 만든 것을 고칠 때**도 마찬가지입니다. 같은 실수가 또 나오면 채팅에서 한 번 고치고 끝내지 말고 CLAUDE.md를 고쳐 보세요. 매번 손으로 고쳐야 하는 절차가 있다면 스킬을 고치면 됩니다.[^update]

:::

<Quiz id="ch412-build" />

## 이제 안 해도 되는 습관

Claude가 정리한 회고 메모를 보니 지켜 달라고 한 규칙 하나를 놓쳤습니다. 다음에는 놓치지 않게 "중요"라는 말을 여러 번 붙이고 싶어져요.

강조를 늘리면 더 잘 지킬까요? 오히려 그 규칙을 지나치게 적용할 수 있습니다. 먼저 원하는 일을 평범한 한 줄로 짧게 적어 보세요.

꼭 지켜야 하는 규칙이라면 문장을 세게 쓰는 것만으로는 부족합니다. Claude에게 허용할 행동을 정하는 권한 모드를 살펴보세요. 변경 내용을 남기는 Git 기록도 활용하면 잘못 고쳤을 때 되돌리는 데 도움이 됩니다.

**규칙은 짧고 분명하게 쓰고, 꼭 지켜야 할 일에는 권한 모드와 Git 기록도 활용하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

인터넷에서 AI 사용 요령을 읽다 보면 아래와 같은 방법을 볼 수 있습니다. 예전 모델에는 필요했지만, 지금은 오히려 방해가 되기도 합니다. 처음 쓰는 사람이라면 **따라 하지 않아도 된다**는 것만 알아 두세요. 공식 문서에 나온 요령 가운데 이 가이드 독자에게 필요한 내용만 옮겼습니다.[^stop]

:::

| 예전 요령 | 지금은 |
|---|---|
| 중요한 지시에 "중요!"나 대문자를 붙인다 | 평범한 한 줄도 따른다. 거듭 강조하면 규칙을 지나치게 적용한다 |
| "멈추지 말고 끝까지 해"라고 다그친다 | 합의한 일은 대개 끝까지 한다. 대신 확인 기준(5장)을 준다 |
| 폴더 구조를 CLAUDE.md에 길게 적는다 | 폴더는 Claude가 직접 읽는다. 폴더에 없는 것만 적는다 |

출처: Claude Code 공식 문서[^stop]

::: details 자세히 읽기 (눌러서 펼치기)

**꼭 지켜야 하는 규칙**이라면 말로 강조하기보다 다른 장치를 쓰세요. 공식 문서는 반드시 지켜야 할 규칙을 훅이나 거부 규칙으로 바꾸라고 합니다.[^stop] 이 가이드 독자라면 우선 4장에서 배운 권한 모드와 Git 기록을 활용하는 것으로 충분합니다.

:::

<Quiz id="ch412-stop" />

## 매주 정리 루틴

이번 금요일에도 정리된 메모를 읽다가 지난주와 같은 부분을 고쳐 달라고 했습니다. 이번 결과만 고치면 다음 주에도 같은 말을 하게 될 수 있어요.

그렇다면 어디를 바꿔야 할까요? 늘 적용할 규칙은 CLAUDE.md에, 반복할 절차는 스킬에 반영해 보세요.

그래서 매주 정리는 결과를 받았다고 끝나지 않습니다. 원본과 맞춰 보고 기록한 뒤, 반복해서 불편했던 점 하나까지 고치는 거예요.

처음부터 완벽하게 만들 필요는 없습니다. 이번 주에 발견한 불편 하나면 고칠 곳을 정하기에 충분해요.

**같은 지적을 되풀이했다면, 이번 결과와 함께 다음에 쓸 규칙이나 절차도 고치세요.**

3단계에서 만든 도구를 매주 이렇게 써 보세요.

1. **모으기**: 회의·공부·하루 회고 메모를 그때그때 `inbox`에 넣습니다. 개인 정보는 지웁니다.
2. **정리하기**: `/meeting-notes`, `/study-notes`를 쓰고, 금요일엔 `/weekly-review`를 실행하거나 예약해 둡니다.
3. **확인하기**: Claude가 보여 준 **점검 결과와 "확인이 필요한 점"**을 읽고, 숫자·담당·기한을 원본과 맞춰 봅니다.
4. **기록하기**: 마음에 들면 커밋으로 남깁니다(4장).
5. **고치기**: 같은 지적을 두 번 했다면 CLAUDE.md나 스킬을 고칩니다.

::: details 자세히 읽기 (눌러서 펼치기)

**처음부터 완벽할 필요는 없습니다.** 한 주에 한 번 써 보고 불편했던 점 하나만 고쳐도, 몇 주 뒤에는 나에게 꼭 맞는 도구가 됩니다.

:::

<Quiz id="ch412-routine" />

## 정리

- 일의 크기에 맞게 고르세요. 질문은 채팅, 파일 작업은 Code를 쓰고, 큰 일은 계획부터 세웁니다. 반복하는 일에는 CLAUDE.md·스킬을, 정해진 때 할 일에는 예약을 씁니다.
- 처음부터 다 설정하지 마세요. 같은 불편이 반복될 때 하나씩 더하고, 이미 만든 것도 불편이 반복되면 고칩니다.
- 강조하거나 다그치기보다 평범한 한 줄과 확인 기준을 주세요. 꼭 지켜야 할 규칙은 권한·Git 같은 장치를 활용해 지킵니다.
- 모으기 → 정리하기 → 확인하기 → 기록하기 → 고치기를 매주 반복하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Hook | 훅 | 정해진 순간마다 자동으로 실행되는 명령 |
| Routine | 루틴 | 매주 같은 순서로 일하는 습관(8장에서 예약 작업의 예전 이름으로 나온 Routines와는 다른 뜻) |

<ChapterDone :chapter="412" />

다음 장: 3단계 Claude Code 가이드를 마쳤습니다. 같은 정리 도구를 OpenAI의 Codex로 옮겨 보려면 [3단계 · Codex 가이드](../21-codex/)로 이어 가세요. [3단계 · Claude Code 목차](./)에서 다시 보고 싶은 장을 고르거나, [AI 지식 레벨 시험](../00-common/level-test.md)으로 지금까지 배운 것을 확인해 볼 수도 있습니다.

[^match]: Claude Code 공식 문서, 「Extend Claude Code」. "Features range from always-on context that Claude sees every session, to on-demand capabilities you or Claude can invoke, to background automation that runs on specific events." https://code.claude.com/docs/en/features-overview (확인일 2026-10-31)
[^build]: Claude Code 공식 문서, 「Extend Claude Code」. "You don't need to configure everything up front. Each feature has a recognizable trigger, and most teams add them in roughly this order" / "Claude gets a convention or command wrong twice" / "You keep typing the same prompt to start a task" / "You paste the same playbook or multi-step procedure into chat for the third time" / "You keep copying data from a browser tab Claude can't see" / "You want something to happen every time without asking" https://code.claude.com/docs/en/features-overview (확인일 2026-10-31)
[^update]: Claude Code 공식 문서, 「Extend Claude Code」. "A repeated mistake or a recurring review comment is a CLAUDE.md edit, not a one-off correction in chat. A workflow you keep tweaking by hand is a skill that needs another revision." https://code.claude.com/docs/en/features-overview (확인일 2026-10-31)
[^stop]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Current ones follow a plainly worded line, and piling on emphasis mostly makes Claude over-apply the rule. If it's a rule that can't bend, turn it into a hook or a deny rule." / "Current models usually carry on through an agreed task without being told" / "Giving Claude a check to pass is different, and still worth doing." / "Claude reads the repo itself. Only write down what isn't in there." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
