# 5장. 계획·예약·브라우저·목표 — 슬래시 명령으로 일 맡기기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

대화 입력창에 `/plan`처럼 적어 일을 맡길 수 있습니다. 앞에 붙은 빗금 기호 /는 ‘슬래시’라고 읽습니다. 이 기호로 시작하는 명령을 ‘슬래시 명령’이라고 합니다. 명령 뒤에는 맡길 일을 적어 보내면 됩니다.

> **한 줄 요약**: `/plan`은 고치기 전에 계획부터 세웁니다. `/schedule`은 **이 대화 안에서만** 도는 타이머입니다. 대화가 끝나도 계속 쓸 예약은 **Automations**입니다.
> `/browser`는 웹 페이지를 보는 브라우저를 움직여 일합니다. `/goal`은 일이 다 될 때까지 멈추지 않습니다. 둘 다 사용량을 많이 쓸 수 있습니다.

이 가이드는 아직 앱 화면으로 실습하지 못했습니다. 화면 이름이 내 화면과 다르면 화면을 따르세요.[^tested]

## 계획부터 받기 — `/plan`

레고를 만들기 전에 무엇부터 할지 정하면 편합니다. AI에게도 먼저 계획만 보여 달라고 할 수 있습니다.

보통 요청을 보내면 바로 파일을 고치기 시작합니다. `/plan`을 쓰면 먼저 폴더를 살펴봅니다. 그런 다음 내가 결정할 점을 정리해 보여 줍니다.[^plan] 계획을 읽고 괜찮으면 **Proceed**를 눌러 보세요. 그러면 계획대로 일을 시작합니다.[^proceed]

```
/plan 회의록·공부 노트·주간 회고 양식에 '작성일' 칸을 넣으려고 해. 무엇을 바꿔야 하는지 계획만 먼저 보여 줘.
```

원하는 일이 아직 분명하지 않으면 `/grill-me`를 써 보세요. 일을 시작하기 전에 **한 번에 한 질문씩** 묻습니다. 추천하는 답도 함께 보여 줍니다.[^grill] 질문에 답하다 보면 원하는 일을 정리할 수 있습니다. Claude Code 5장의 "잘 맡기는 법"과 같은 생각입니다.

<Quiz id="ch605-plan" />

## 예약 — `/schedule`과 Automations

Antigravity에는 예약이 **두 종류** 있습니다.

| | `/schedule` | Automations |
|---|---|---|
| 어디에 | 만든 대화 안 | 앱 왼쪽 메뉴 |
| 언제까지 | 그 대화 동안 | 앱을 다시 켜도 유지 |
| 매번 | 같은 대화에서 일을 다시 시작 | 새 대화로 시작 |

출처: Antigravity 공식 문서(일부만 옮김)[^compare]

Automations에서 매번 같은 대화를 쓰는 선택이 생겼습니다. 앱 2.38.0(2026년 12월 3일)부터 고를 수 있습니다. 내 컴퓨터에서 도는 Automations를 만들거나 고칠 때 쓰는 선택입니다. **Runs in**에서 「Same conversation each run」(매번 같은 대화)을 고르면 됩니다.[^runs-in] 그래서 표의 「새 대화로 시작」은 고를 수 있는 방식 중 하나입니다.

숙제를 하다가 쉬는 시간을 알려 주는 타이머를 떠올려 보세요. `/schedule`도 한 번 울리는 타이머를 만들 수 있습니다. 같은 일을 반복하는 일정도 만들 수 있습니다. 기다리는 동안에도 대화를 이어 갈 수 있습니다.[^schedule] 하지만 `/schedule`로 만든 예약은 그 대화 안에만 속합니다. 그래서 **매주 금요일 주간 회고**처럼 계속 돌릴 일은 **Automations**를 씁니다.[^scoped] 주간 회고는 한 주 동안 한 일을 돌아보는 글입니다.

![예약 두 종류: /schedule은 만든 대화 안에 있어 그 대화 동안만 돌고 매번 같은 대화를 깨운다. Automations는 대화 밖(앱 사이드바)에 있어 앱을 다시 켜도 유지되고, Runs in에서 매번 새 대화로 시작할지 매번 같은 대화(2.38.0부터, 내 컴퓨터에서 도는 Automations)로 돌지 고른다](assets/ch605-schedule.svg)

Automations는 자리를 비운 동안에도 정해 둔 때에 메시지를 보냅니다. 메시지를 받는 쪽은 일을 맡아 하는 AI인 에이전트입니다.[^automations] 앱 왼쪽의 메뉴 공간인 사이드바에서 **Automations**를 눌러 엽니다.[^sidebar]

새 예약을 만들 때와 시험할 때는 다른 기능을 씁니다.[^run-now]

- **Create with Prompt**: 새 예약을 만듭니다. 에이전트가 설정할 내용을 함께 짚어 줍니다.
- **Run Now**: 이미 만든 예약을 바로 한 번 돌려 봅니다.

예를 들어 Create with Prompt에서 「매주 금요일 오후에 inbox의 회고 메모로 주간 회고를 만들어 notes에 저장해 줘」처럼 말해 보세요. 여기서 inbox는 정리할 메모가 든 폴더 이름입니다. notes는 정리한 글을 저장할 폴더 이름입니다.

다음 순서로 하면 결과를 미리 확인할 수 있습니다.

1. 같은 요청을 평소 대화에서 먼저 해 보세요.
2. 예약을 만든 뒤 Run Now를 눌러 한 번 시험해 보세요.
3. 나온 결과가 괜찮으면 일정을 그대로 두세요.

에이전트가 일하는 동안에는 컴퓨터가 잠들지 않게 막습니다.[^sleep] 하지만 **앱이 꺼져 있거나 컴퓨터가 잠든 동안에도 Automations가 도는지는 공식 문서에 나오지 않습니다.** 그래서 앱을 켜 두고 컴퓨터를 깨워 두는 편이 안전합니다. 이 가이드에서 권하는 방법입니다.

앱을 켜 두라는 권고는 다른 AI 도구의 예약에도 같습니다. 이 가이드는 코딩을 돕는 Claude Code·Codex에서도 같은 방법을 권합니다. 컴퓨터에 설치한 앱에서 일을 예약할 때입니다.

::: details 자세히 (눌러서 펼치기)
- 실행할 때마다 AI 모델의 등급(Flash Lite·Flash·Pro)을 고릅니다. 기본은 Flash입니다. 처음에는 그대로 두면 됩니다.[^tier]
- 정해 둔 분에 딱 맞춰 돌지는 않습니다. 실행 시각은 간격의 10%까지 달라질 수 있습니다. 그 차이는 최대 15분입니다.[^jitter]
:::

<Quiz id="ch605-schedule" />

## 브라우저와 목표 — `/browser`·`/goal`

모둠 숙제를 할 때 한 사람이 자료 찾기를 맡기도 합니다. AI도 다른 AI에게 일을 나눠 맡길 수 있습니다. 이렇게 일을 나눠 받는 보조 AI를 서브에이전트(Subagent)라고 합니다.

`/browser`는 웹에서 할 일을 **브라우저 담당 서브에이전트**에게 맡깁니다. 이 보조 AI가 브라우저를 움직입니다. 페이지를 열고, 화면을 누르고, 화면을 찍습니다.[^browser]

어떤 브라우저를 쓰는지는 쓰는 곳마다 다릅니다.[^engine]

- 개인 계정의 앱(2.30.0 이후): 앱 옆 공간에 들어 있는 **내장 브라우저**
- 글로 명령을 적는 화면인 터미널(`agy`): 내 컴퓨터에서 켜 둔 **Google Chrome**
- 코딩 작업 화면인 IDE: 내 컴퓨터에서 켜 둔 **Google Chrome**
- 회사 계정의 앱: 내 컴퓨터에서 켜 둔 **Google Chrome**

페이지에서 작업하는 과정을 녹화해 남길 수도 있습니다. 이 기능은 원할 때 고릅니다.[^recorded] Chrome에서는 페이지 안에서 짧은 프로그램인 스크립트를 실행할 때, 기본으로 허락을 묻습니다.[^js]

`/goal`은 목표를 다 이룰 때까지 중간에 멈추지 않고 일하게 합니다.[^goal] 반복하는 횟수에는 한도가 없습니다. 그래서 끝났다고 판단하거나 내가 멈출 때까지 돕니다.[^no-cap] 그만큼 사용량을 많이 쓸 수 있습니다. **"다 됐다"의 기준을 분명히** 적어 주세요. 예를 들면 이렇습니다.

```
/goal inbox의 메모 6개를 모두 양식대로 notes에 정리해. 다 된 기준: 메모마다 결과 파일이 하나씩 있고, 각 파일 맨 아래에 「원본과 대조할 것」 절이 있다.
```

목표 모드는 **멈추는 방식만** 바꿉니다. AI에게 허락한 일의 범위인 권한은 그대로입니다. AI가 일하는 중에 내가 무엇을 확인할지 정한 검토 설정도 바뀌지 않습니다. 그래서 평소 허락을 묻던 일은 여전히 묻습니다.[^goal-perm]

<Quiz id="ch605-browser-goal" />

## 다른 기기에서 이어 보기

정리도구 실습에는 필요 없는 기능입니다. 휴대폰이나 다른 컴퓨터에서 이어 보고 싶을 때만 읽으세요.

앱에서 **Settings → Application → Enable Remote Control** 순서로 찾아 켜 보세요. 화살표는 메뉴를 여는 순서입니다. 그러면 다른 기기의 웹 브라우저에서 내 컴퓨터의 Antigravity를 조종할 수 있습니다.[^remote][^any-browser] 다른 기기에서도 **데스크톱과 같은 Google 계정**으로 로그인합니다.[^same-account]

다른 기기에서 조종해도 일은 **내 컴퓨터**에서 합니다. 내 컴퓨터의 파일·도구·로그인 정보를 씁니다.[^local] 그래서 원격 조종은 믿을 수 있는 기기에서만 켜세요.

<Quiz id="ch605-remote" />

## 직접 해 보기

1. `/plan`으로 위의 '작성일' 칸 계획만 받아 보세요. Proceed를 누르기 전에 계획을 읽어 보세요.
2. 왼쪽 사이드바에서 Automations를 눌러 열어 보세요. 예약은 만들지 않아도 됩니다.
3. 예약을 만든다면 평소 대화에서 먼저 시험해 보세요. 만든 뒤에는 Run Now로도 시험해 보세요.
4. `/goal`을 쓴다면 "다 된 기준"을 함께 적어 주세요.

**이어지는 과제**: 6장에서는 터미널 `agy`로 같은 정리도구를 확인합니다. 이 가이드가 실제로 겪은, 실수하기 쉬운 점들도 살펴봅니다.

## 정리

- `/plan`은 계획부터 보여 줍니다. `/grill-me`는 한 번에 한 질문씩 물어 원하는 일을 정리하게 돕습니다.
- `/schedule`은 그 대화 안에서만 씁니다. 계속 돌릴 일은 Automations를 씁니다.
- Automations가 앱이 꺼졌을 때도 도는지는 문서에 없습니다. 그래서 앱을 켜 두고 컴퓨터를 깨워 두는 편이 안전합니다.
- `/browser`는 브라우저를 움직입니다. 개인 계정 앱은 내장 브라우저를 씁니다. `/goal`은 멈추지 않고 일하므로, 다 된 기준을 적어 주세요.
- 원격 조종은 같은 계정으로 로그인해서 씁니다. 일은 내 컴퓨터에서 합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Automations | 오토메이션즈 | 대화가 끝나도 계속 쓸 예약 |
| Subagent | 서브에이전트 | 주 AI에게 일을 나눠 받는 보조 AI |
| Remote Control | 리모트 컨트롤 | 다른 기기에서 내 컴퓨터의 Antigravity 조종하기 |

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
