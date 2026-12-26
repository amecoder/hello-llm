# 5장. 계획·예약·브라우저·목표 — 슬래시 명령으로 일 맡기기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: `/plan`은 파일을 고치기 전에 계획부터 보여 주고, `/schedule`은 **이 대화 안에서만** 작동하는 타이머입니다. 대화가 끝나도 계속 실행할 예약은 **Automations**로 만듭니다.
> `/browser`는 브라우저를 움직여 웹에서 일을 하고, `/goal`은 목표를 이룰 때까지 멈추지 않습니다. 둘 다 사용량이 많아질 수 있습니다.

이 가이드를 쓰면서 아직 앱 화면에서 직접 실습해 보지는 못했습니다. 가이드에 나온 화면 이름이 실제 화면과 다르면 실제 화면을 따르세요.[^tested]

메모를 정리하다 보니 부탁할 일이 늘어납니다. 양식을 바꾸기 전에 살펴보고 싶고, 매주 되풀이하는 정리는 미리 맡겨 두고 싶어요. 이제는 무엇을 시킬지에 더해, 언제 시작하고 어디서 멈출지도 정해 볼 차례입니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 계획부터 받기 — `/plan`

회의록과 공부 노트를 쓰다 보니 언제 적은 글인지 헷갈립니다. 양식마다 작성일 칸을 넣으면 좋겠어요.

그런데 바로 고쳐 달라고 해도 될까요? 어떤 파일을 바꿀지 먼저 보고 싶습니다.

이럴 때 요청 앞에 `/plan`을 붙여 보세요. 파일을 고치기 전에 폴더를 살펴보고, 무엇을 결정해야 하는지 보여 줍니다.

계획에 내 뜻과 다른 부분이 있으면 고쳐 달라고 말합니다. 괜찮다고 판단하면 Proceed를 눌러 실행합니다.

**고치기 전에 살펴보고 싶다면, `/plan`으로 계획부터 받아 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

보통은 요청을 보내면 바로 파일을 고치기 시작합니다. `/plan`을 쓰면 먼저 폴더를 살펴보고, 무엇을 결정해야 하는지 정리해 보여 줍니다.[^plan] 계획을 읽고 괜찮으면 **Proceed**를 눌러 실행하세요.[^proceed]

:::

```
/plan 회의록·공부 노트·주간 회고 양식에 '작성일' 칸을 넣으려고 해. 무엇을 바꿔야 하는지 계획만 먼저 보여 줘.
```

무엇을 원하는지 아직 분명하지 않다면 `/grill-me`가 도움이 됩니다. 일을 시작하기 전에 **한 번에 한 질문씩**, 추천 답과 함께 물어봅니다.[^grill] 질문에 답하다 보면 내가 원하는 것도 구체적으로 정리됩니다(Claude Code 5장의 "잘 맡기는 법"과 같은 취지입니다).

<Quiz id="ch605-plan" />

## 예약 — `/schedule`과 Automations

금요일마다 한 주 동안 쓴 메모를 모아 회고를 만듭니다. 다음 주에도 같은 일을 할 텐데, 매번 부탁해야 할까요?

예약해 두면 매번 부탁하지 않아도 됩니다. 다만 지금 대화에서만 작동하는 예약과는 구별해야 해요.

`/schedule`로 만든 예약은 그 대화 안에서만 작동합니다. 매주 할 일을 대화가 끝난 뒤에도 이어 가려면 Automations를 씁니다. 앱을 다시 켜도 예약이 유지돼요.

예약이 남는다는 말이 앱을 꺼도 실행된다는 뜻은 아닙니다. 앱이 꺼져 있거나 컴퓨터가 잠든 동안에도 실행되는지는 공식 문서에 나오지 않아요. 앱을 켜 두고 컴퓨터도 절전 상태가 되지 않게 두는 편이 안전합니다.

**대화를 넘어 되풀이할 일은 Automations로 예약하세요.**

Antigravity에는 예약이 **두 종류** 있습니다.

| | `/schedule` | Automations |
|---|---|---|
| 어디에 있나 | 만든 대화 안 | 대화 밖(앱 사이드바) |
| 언제까지 유지되나 | 그 대화 동안 | 앱을 다시 켜도 유지 |
| 실행할 때마다 | 같은 대화를 깨움 | 새 대화로 시작 |

출처: Antigravity 공식 문서(일부만 옮김)[^compare]

앱 2.38.0(2026년 12월 3일)부터는 내 컴퓨터에서 실행되는 Automations를 만들거나 고칠 때 **Runs in**에서 「Same conversation each run」(매번 같은 대화)도 고를 수 있습니다.[^runs-in] 그래서 표에 나온 「새 대화로 시작」은 여러 방식 중 하나가 되었습니다.

::: details 자세히 읽기 (눌러서 펼치기)

`/schedule`로는 한 번 울리는 타이머나 반복 일정을 만들 수 있습니다. 예약 시간이 되기를 기다리는 동안에도 대화를 계속할 수 있습니다.[^schedule] 다만 예약이 그 대화에 속하므로, **매주 금요일 주간 회고**처럼 계속 실행할 일에는 **Automations**를 쓰세요.[^scoped]

![예약 두 종류: /schedule은 만든 대화 안에 있어 그 대화 동안만 돌고 매번 같은 대화를 깨운다. Automations는 대화 밖(앱 사이드바)에 있어 앱을 다시 켜도 유지되고, Runs in에서 매번 새 대화로 시작할지 매번 같은 대화(2.38.0부터, 내 컴퓨터에서 도는 Automations)로 돌지 고른다](assets/ch605-schedule.svg)

:::

Automations는 내가 자리를 비운 동안에도 정해 둔 일정에 따라 에이전트에게 메시지를 보냅니다.[^automations] 앱 왼쪽 사이드바에서 **Automations**를 누르면 열립니다.[^sidebar]

예약을 만드는 기능과 시험하는 기능은 따로 있습니다.[^run-now]

- **Create with Prompt**: 새 예약을 만듭니다. 에이전트가 설정 과정을 안내해 줍니다.
- **Run Now**: 이미 만든 예약을 바로 한 번 실행해 시험합니다.

예를 들어 Create with Prompt에서 「매주 금요일 오후에 inbox의 회고 메모로 주간 회고를 만들어 notes에 저장해 줘」처럼 말해 보세요.

다음 순서로 확인하면 안전합니다.

1. 같은 요청을 평소 대화에서 먼저 실행해 본다.
2. 예약을 만든 뒤 Run Now로 한 번 시험한다.
3. 결과가 괜찮으면 일정을 그대로 둔다.

에이전트는 일하는 동안 컴퓨터가 절전 상태로 들어가지 않게 합니다.[^sleep] 하지만 **앱이 꺼져 있거나 컴퓨터가 잠든 동안에도 Automations가 실행되는지는 공식 문서에 나오지 않습니다.** 앱을 켜 두고 컴퓨터도 절전 상태가 되지 않게 두는 편이 안전합니다(이 가이드의 권고이며, Claude Code·Codex의 데스크톱 예약도 마찬가지입니다).

::: details 자세히 (눌러서 펼치기)
- 실행할 때마다 모델 등급(Flash Lite·Flash·Pro)을 고릅니다. 기본은 Flash이니, 처음에는 그대로 두면 됩니다.[^tier]
- 정해진 시각에 분 단위까지 정확히 맞춰 실행되지는 않습니다. 실행 시각은 예약 간격의 10%까지, 최대 15분 범위에서 달라집니다.[^jitter]
:::

<Quiz id="ch605-schedule" />

## 브라우저와 목표 — `/browser`·`/goal`

이번에는 쌓인 메모 여섯 개를 모두 정리하려고 합니다. 중간에 멈추지 않고 끝내 주면 편하겠지요.

그런데 무엇을 보고 끝났다고 판단하면 될까요? 단순히 "잘 정리해 줘"라고만 하면 어디까지 해야 끝인지 분명하지 않습니다.

메모마다 결과 파일이 하나씩 있어야 한다고 적어 보세요. 각 파일에 원본과 대조할 부분도 남겨 달라고 할 수 있습니다. 그러면 결과를 보고 끝났는지 확인하기 쉽습니다.

목표를 이룰 때까지 계속 일하게 하는 명령이 `/goal`입니다. 반복 횟수에 상한이 없어 사용량이 많아질 수 있어요.

**계속 일하게 맡길수록, 무엇이 갖춰지면 끝인지 분명히 적어 주세요.**

`/browser`는 웹에서 할 일을 **브라우저 담당 서브에이전트**에게 맡깁니다. 주 에이전트가 일을 나눠 맡기는 보조 에이전트를 서브에이전트(Subagent)라고 합니다. 이 서브에이전트가 브라우저에서 페이지를 열고, 클릭하고, 화면을 찍습니다.[^browser]

어떤 브라우저를 쓰는지는 사용 환경에 따라 다릅니다.[^engine]

- 개인 계정의 앱(2.30.0 이후): 앱 옆 패널의 **내장 브라우저**
- 터미널(`agy`)·IDE·회사 계정의 앱: 내 컴퓨터에서 켜 둔 **Google Chrome**

원하면 페이지에서 작업하는 과정을 녹화해 남길 수도 있습니다.[^recorded] Chrome을 사용할 때는 페이지에서 스크립트를 실행하기 전에 기본적으로 허락을 묻습니다.[^js]

::: details 자세히 읽기 (눌러서 펼치기)

`/goal`은 목표를 모두 이룰 때까지 중간에 멈추지 않고 일하게 합니다.[^goal] 반복 횟수에 상한이 없어서, 일이 끝났다고 판단하거나 내가 멈출 때까지 계속 실행합니다.[^no-cap] 그만큼 사용량이 많아질 수 있으니 **어디까지 해야 "다 됐다"고 볼지 분명히** 적어 주세요. 예를 들면 이렇습니다.

:::

```
/goal inbox의 메모 6개를 모두 양식대로 notes에 정리해. 다 된 기준: 메모마다 결과 파일이 하나씩 있고, 각 파일 맨 아래에 「원본과 대조할 것」 절이 있다.
```

목표 모드는 **멈추는 방식만** 바꿉니다. 권한과 검토 설정은 그대로이므로, 평소 허락을 묻던 일은 여전히 묻습니다.[^goal-perm]

<Quiz id="ch605-browser-goal" />

## 다른 기기에서 이어 보기

외출한 뒤에 집 컴퓨터에서 하던 메모 정리가 떠올랐습니다. 휴대폰으로 이어 보고 싶어요.

내 컴퓨터의 앱 설정에서 Enable Remote Control을 켜 두면, 다른 기기의 웹 브라우저로 Antigravity를 조종할 수 있습니다. 이때 다른 기기에서도 데스크톱과 같은 Google 계정으로 로그인해야 합니다.

그럼 메모 정리는 휴대폰에서 이루어질까요? 실제로 일할 때는 여전히 내 컴퓨터의 파일과 도구, 로그인 정보를 씁니다. 조종하는 기기가 달라진 거예요.

내 컴퓨터에서 하던 일을 다루는 만큼, 믿을 수 있는 기기에서만 원격 조종을 켜세요.

**다른 기기에서 조종해도, 실제 작업에는 내 컴퓨터의 파일과 도구를 씁니다.**

::: details 자세히 읽기 (눌러서 펼치기)

정리도구 실습에는 필요 없는 기능입니다. 휴대폰이나 다른 컴퓨터에서 이어 보고 싶을 때만 읽으세요.

:::

앱에서 **Settings → Application → Enable Remote Control**을 켜면 다른 기기의 웹 브라우저로 내 컴퓨터의 Antigravity를 조종할 수 있습니다.[^remote][^any-browser] 이때 다른 기기에서도 **데스크톱과 같은 Google 계정**으로 로그인해야 합니다.[^same-account]

::: details 자세히 읽기 (눌러서 펼치기)

원격으로 사용해도 실제로 작업할 때는 **내 컴퓨터**의 파일·도구·로그인 정보를 씁니다.[^local] 편리한 만큼, 원격 조종은 믿을 수 있는 기기에서만 켜세요.

:::

<Quiz id="ch605-remote" />

## 직접 해 보기

1. `/plan`으로 위의 '작성일' 칸을 넣을 계획만 받아 보고, Proceed를 누르기 전에 읽는다.
2. 사이드바의 Automations를 열어 본다(예약을 만들지 않아도 된다).
3. 예약을 만든다면 먼저 평소 대화와 Run Now로 시험한다.
4. `/goal`을 쓴다면 "다 된 기준"을 함께 적는다.

**이어지는 과제**: 6장에서는 터미널 `agy`로 같은 정리도구를 확인하고, 이 가이드를 만들며 실제로 겪은 문제들을 살펴봅니다.

## 정리

- `/plan`은 계획부터 보여 주고, `/grill-me`는 한 번에 한 질문씩 물어보며 원하는 일을 구체적으로 정리해 줍니다.
- `/schedule`은 그 대화 안에서만 작동합니다. 계속 실행할 일에는 Automations를 쓰세요.
- 앱이 꺼져 있을 때도 Automations가 실행되는지는 문서에 나오지 않습니다. 앱을 켜 두고 컴퓨터도 절전 상태가 되지 않게 두는 편이 안전합니다.
- `/browser`는 브라우저를 움직입니다(개인 계정 앱은 내장 브라우저). `/goal`은 목표를 이룰 때까지 멈추지 않으니 완료 기준을 적어 주세요.
- 원격 조종을 할 때는 같은 계정으로 로그인하며, 실제 일은 내 컴퓨터에서 합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Automations | 오토메이션즈 | 대화가 끝나도 유지되는 예약 |
| Subagent | 서브에이전트 | 주 에이전트가 일을 나눠 맡기는 보조 에이전트 |
| Remote Control | 리모트 컨트롤 | 다른 기기에서 내 컴퓨터의 Antigravity를 조종하기 |

<ChapterDone :chapter="605" />

다음 장: [6장. 터미널에서 쓰기](06-terminal.md)

[^tested]: 이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서를 바탕으로 썼고, 2026년 12월 6일에 다시 확인해 바뀐 곳을 고쳤습니다. 이 가이드는 아직 앱 화면으로 실습하지 못했습니다. 예약도 실제로 저장하지 않았습니다. 실제 작업 내용이 드러나고 사용량을 쓰기 때문입니다([Claude Code 8장](../20-claude-code/08-parallel-cloud-schedule.md)과 같은 이유).
[^plan]: Antigravity 공식 문서, 「Plan (/plan)」. "While standard prompts immediately begin modifying files, `/plan` introduces an intentional planning phase that explores the workspace, identifies dependencies, and surfaces architectural decisions for your review." https://antigravity.google/docs/plan (확인일 2026-11-01)
[^proceed]: Antigravity 공식 문서, 「Plan (/plan)」. "**Proceed**: Click **Proceed** to transition the agent into execution mode." https://antigravity.google/docs/plan (확인일 2026-11-01)
[^grill]: Antigravity 공식 문서, 「Slash commands overview」. "The agent asks one question at a time and recommends an answer for each." https://antigravity.google/docs/slash-commands (확인일 2026-11-01)
[^compare]: Antigravity 공식 문서, 「Automation command (/automation)」. "| **Lifetime** | Persists across sessions and restarts until you turn it off | Current conversation |" / "| **Context** | Starts a fresh agent conversation on each run | Wakes the existing agent with its full conversation history |" https://antigravity.google/docs/commands/automation (확인일 2026-12-06)
[^runs-in]: Antigravity 공식 문서, 「Changelog」 2.38.0. "Enabled scheduled automations on your computer to continue in the same conversation across runs" / "Choose Same conversation each run or New conversation each run in the Runs in dropdown" https://antigravity.google/docs/changelog (확인일 2026-12-06)
[^sidebar]: Antigravity 공식 문서, 「Antigravity features」. "Open them from **Automations** in the left sidebar:" https://antigravity.google/docs/features (확인일 2026-12-06)
[^schedule]: Antigravity 공식 문서, 「Schedule command (/schedule)」. "Set a one-time timer or a recurring cron schedule that wakes the agent with an instruction, without blocking the conversation while it waits." https://antigravity.google/docs/commands/schedule (확인일 2026-11-01)
[^scoped]: Antigravity 공식 문서, 「Schedule command (/schedule)」. "**Conversation-scoped**: timers and schedules belong to the conversation that created them. For standing jobs that outlive a session, use a persistent [sidecar or Automation](https://antigravity.google/docs/sidecars) instead." https://antigravity.google/docs/commands/schedule (확인일 2026-11-01)
[^automations]: Antigravity 공식 문서, 「Antigravity features」. "Automations (previously called scheduled tasks) let you plan ahead with your projects by sending messages to your agents on a schedule, even while you’re away." https://antigravity.google/docs/features (확인일 2026-11-01)
[^tier]: Antigravity 공식 문서, 「Antigravity features」. "**Model tier**: Each automation runs on the model tier you choose: Flash Lite, Flash (the default), or Pro." https://antigravity.google/docs/features (확인일 2026-11-01)
[^jitter]: Antigravity 공식 문서, 「Antigravity features」. "Antigravity spreads them out by up to 10% of the interval, and by no more than 15 minutes." https://antigravity.google/docs/features (확인일 2026-11-01)
[^run-now]: Antigravity 공식 문서, 「Antigravity features」. "**Run on demand**: Run an automation right away with **Run Now** from its menu, or select **Create with Prompt** to have the agent walk you through setting up a new one." https://antigravity.google/docs/features (확인일 2026-11-01)
[^sleep]: Antigravity 공식 문서, 「FAQ」. "If an agent is running, Antigravity prevents your computer from sleeping." https://antigravity.google/docs/faq (확인일 2026-11-01)
[^browser]: Antigravity 공식 문서, 「Browser command (/browser)」. "Hand a web task directly to the browser subagent to open pages, interact with your running app," https://antigravity.google/docs/commands/browser (확인일 2026-12-06)
[^engine]: Antigravity 공식 문서, 「Browser command (/browser)」. "Runs directly inside the App’s built-in side-panel browser with zero external browser setup," / "Antigravity CLI, Antigravity IDE (`v2.6.0+`), and business/enterprise accounts in the Antigravity App" https://antigravity.google/docs/commands/browser (확인일 2026-12-06)
[^recorded]: Antigravity 공식 문서, 「Browser command (/browser)」. "and optional session recordings when interacting with a page" https://antigravity.google/docs/commands/browser (확인일 2026-12-06)
[^js]: Antigravity 공식 문서, 「Browser command (/browser)」. "Choose whether the Chrome-based subagent can run custom JavaScript (`evaluate_script`) in the page." 이 설정은 「Chrome DevTools MCP only」로 표시되고, 기본값은 "Request Review"입니다. https://antigravity.google/docs/commands/browser (확인일 2026-12-06)
[^goal]: Antigravity 공식 문서, 「Goal command (/goal)」. "The agent keeps working, verifying, and fixing until it’s confident the goal is completely fulfilled, instead of yielding back to you after each intermediate step." https://antigravity.google/docs/commands/goal (확인일 2026-11-01)
[^no-cap]: Antigravity 공식 문서, 「Goal command (/goal)」. "**Runs until done or cancelled**: there’s no iteration cap." https://antigravity.google/docs/commands/goal (확인일 2026-11-01)
[^goal-perm]: Antigravity 공식 문서, 「Goal command (/goal)」. "Goal mode changes only the agent’s stopping behavior. It doesn’t change your [tool permissions](https://antigravity.google/docs/permissions) or [artifact review policies](https://antigravity.google/docs/artifact-review), so any approvals you’d normally be asked for still apply." https://antigravity.google/docs/commands/goal (확인일 2026-11-01)
[^remote]: Antigravity 공식 문서, 「Antigravity features」. "In **Settings**, open **Application** and turn on **Enable Remote Control**." https://antigravity.google/docs/features (확인일 2026-11-01)
[^same-account]: Antigravity 공식 문서, 「Remote Control」. "Sign in with the same Google Account that you used on your desktop application." https://antigravity.google/docs/remote-control (확인일 2026-11-01)
[^local]: Antigravity 공식 문서, 「Antigravity features」. "**Keep your local setup**: Agents keep full access to your workstation’s files, toolchains, credentials, and Git worktrees, without a separate environment." https://antigravity.google/docs/features (확인일 2026-11-01)
[^any-browser]: Antigravity 공식 문서, 「Remote Control」. "Antigravity Remote Control allows you to securely connect to and drive your Antigravity desktop sessions and CLI instances running across your machines from any web browser." https://antigravity.google/docs/remote-control (확인일 2026-11-01)
