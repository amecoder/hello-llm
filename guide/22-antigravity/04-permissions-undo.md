# 4장. 권한과 되돌리기 — 프리셋 넷, 버리기는 조심

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 앱에서 AI가 해도 되는 일은 **프리셋 네 개**로 고릅니다. 프리셋은 미리 묶어 둔 설정입니다. Request Review·Default·Auto·Turbo가 있습니다. 처음에는 **Request Review**나 **Default**로 시작하세요.
> 고친 내용을 보는 Review 창에서 **버리기는 확인 없이 바로** 적용됩니다. 글로 명령을 적는 화면인 터미널에는 대화를 앞 상태로 되돌리는 `/rewind`가 있습니다. 그래도 가장 확실한 안전망은 파일 상태를 저장하는 Git 기록입니다.

심부름을 맡길 때 "우유만 사고, 다른 것은 물어봐"라고 정할 수 있습니다. 일을 대신하는 AI인 에이전트에게도 이런 약속이 필요합니다. 내 허락 없이 해도 되는 일의 범위를 **권한**이라고 합니다. "폴더 안 파일은 바로 고치고, 프로그램 설치는 꼭 물어봐"처럼 정합니다. 더 알고 싶다면 [Claude Code 4장](../20-claude-code/04-permissions-undo.md)을 읽어 보세요(선택).

이 가이드는 아직 앱 화면으로 실습하지 못했습니다. 화면 이름이 내 화면과 다르면 화면을 따르세요. 이 장은 개인 Google 계정을 기준으로 썼습니다.[^tested]

## 권한 프리셋 네 가지

아래 표의 울타리는 명령이 손댈 수 있는 범위를 막는 장치입니다. 울타리 밖으로 나간다는 말은 그 범위를 벗어난다는 뜻입니다.

| 프리셋 | 명령 실행 | 언제 |
|---|---|---|
| Request Review | 모든 명령에 허락받기 | 처음, 조심스러운 일 |
| Default | 울타리 안에서는 묻지 않고, 밖으로 나갈 때 묻기 | 익숙해진 뒤 |
| Auto | 위험한 명령만 묻기 | 익숙해진 뒤 |
| Turbo | 제한 없이 모두 실행 | 거의 쓰지 않음 |

출처: 이 장에서 다루는 앱인 Antigravity의 공식 문서(일부만 옮김)[^presets]

Auto는 예전에 시험 중인 기능이었습니다. 그때는 「Auto (Preview)」로 표시됐습니다. 앱 버전 2.30.0부터 이 표시가 빠졌습니다. 버전은 앱이 바뀐 차례를 구별하는 번호입니다.[^auto] 아래에서 설명할 울타리를 쓸 수 있는 컴퓨터에서만 고를 수 있습니다. 회사·기업 계정에서는 아직 쓸 수 없습니다.[^auto-where]

**Turbo**는 울타리 없이 컴퓨터 전체를 읽고 쓸 수 있습니다.[^turbo] 예를 들어 메모를 정리하는 정도의 일을 맡긴다면 Turbo는 필요 없습니다.

설정은 바꾸려는 범위에 따라 세 군데에서 고릅니다. 프로젝트는 일을 나누어 두는 단위입니다.[^where]

- 모든 프로젝트를 바꾸려면 **Settings → General → Global Permissions → Permission Preset** 순서로 여세요.
- 프로젝트 하나만 바꾸려면 **Settings → Projects**를 여세요.
- 지금 대화만 바꾸려면 입력창의 권한 선택기를 누르세요.

프로젝트는 처음에는 전체 설정을 따릅니다. 이것을 **Inherit Global**이라고 표시합니다. 프로젝트마다 따로 정할 수도 있습니다.[^inherit] 그래서 믿는 프로젝트는 덜 묻게 할 수 있습니다. 믿지 못하는 폴더는 더 엄격하게 둘 수 있습니다.[^per-project] 처음에는 **Default**가 골라져 있습니다. 울타리를 쓸 수 없는 컴퓨터에서는 Request Review로 시작합니다.[^start]

![권한 프리셋 네 가지를 엄격한 쪽부터: Request Review는 모든 명령에 허락, Default는 울타리 안에서는 묻지 않고 밖으로 나갈 때 묻기(처음 골라져 있음), Auto는 안전한 명령은 알아서 하고 위험한 명령만 묻기, Turbo는 울타리 없이 제한 없이 모두 실행](assets/ch604-presets.svg)

<Quiz id="ch604-presets" />

## 울타리와 기본 규칙

운동장 울타리는 안과 밖을 나눕니다. 앱에도 명령이 손댈 수 있는 범위를 정하는 장치가 있습니다. 이를 **터미널 울타리**(샌드박스, Sandbox)라고 합니다. 공식 문서는 **기본으로 켜져 있다**고 설명합니다.[^sandbox]

다만 고른 프리셋에 따라 다릅니다.[^by-preset]

- **켜짐**: Default·Auto
- **꺼짐**: Request Review·Turbo

울타리가 켜져 있으면 명령에 이런 제한이 생깁니다.

- 파일 쓰기는 작업 폴더와 임시 폴더에서만 합니다.
- **인터넷에 나가지 못합니다.**[^no-net]
- `~/.ssh`나 `.env` 같은 파일에도 접근하지 못합니다. 비밀번호나 접속 열쇠가 들어 있는 중요한 파일입니다.[^sensitive]

예를 들어 인터넷에서 무언가를 내려받으려면 울타리 밖으로 나가야 합니다. Default에서는 이때 멈추고 내 허락을 묻습니다.[^outside] Auto에서는 앱이 그 명령을 스스로 살펴봅니다. 안전하고 되돌릴 수 있으면 묻지 않고 진행합니다. 하지만 위험하거나 되돌릴 수 없으면 멈추고 허락을 묻습니다.[^presets]

프리셋과 상관없이 적용되는 기본 규칙도 있습니다.

- 프로젝트 폴더 **안** 파일 읽기·쓰기는 묻지 않습니다. **밖** 파일은 허락이 필요합니다.[^files]
- 웹 페이지를 읽거나 조작할 때는 기본으로 묻습니다.[^web]
- 규칙이 겹치면 막기(Deny) > 묻기(Ask) > 허용(Allow) 순서로 정합니다. 여기서 `>`는 왼쪽 규칙을 먼저 따른다는 뜻입니다.[^order] 예를 들어 "웹 페이지 읽기는 허용"과 "이 사이트는 막기"를 함께 정했다고 해 보세요. 그러면 그 사이트는 막습니다. 지금 당장 규칙을 만들 필요는 없습니다.

대화 중에 허락한 내용은 남을 수 있습니다. 에이전트는 남은 내용을 보고 어떤 동작을 허락받았는지 알게 됩니다. 이렇게 믿고 맡겨도 되는 동작을 점점 배웁니다.[^persist] 편하지만, 무엇을 허락했는지 기억해 두세요.

**터미널(`agy`)은 따로 정합니다.** `agy`는 터미널에서 쓰는 도구의 이름입니다. 1.5.7부터는 시작할 때 다음처럼 정해집니다.

- 내 계정과 컴퓨터에서 **auto 모드**를 쓸 수 있으면 이 방식으로 시작합니다. 이때는 **울타리가 자동으로 켜집니다.**[^cli-auto]
- auto를 쓸 수 없으면 파일 쓰기·명령 실행·웹 도구 사용 전에 묻는 방식으로 시작합니다.[^cli-ask] 이때 울타리는 꺼져 있습니다.[^cli-sandbox]

6장에서 다룹니다.

<Quiz id="ch604-sandbox" />

## 되돌리기

**Review 창의 버리기는 조심하세요.** Git은 파일이 바뀐 상태를 기록하는 도구입니다. `git add`는 바뀐 내용 중 기록할 것을 고르는 명령입니다. 아직 고르지 않은 변경은 기록할 목록 밖에 남습니다. 「Discard unstaged changes」는 이 목록 밖의 변경을 버리는 버튼입니다. 이 버튼은 **확인 없이 바로** 적용됩니다. 한 번도 기록되지 않은 새 파일까지 지웁니다.[^discard]

Review 창에 기본으로 보이는 변경 목록에는 내가 고친 것도 들어 있습니다([2장](02-first-task.md)). 그래서 이 버튼을 누르면 내가 고친 것까지 사라질 수 있습니다. 에이전트가 고친 것만 지워지는 게 아닙니다. 버리기 전에 무엇이 들어 있는지 꼭 보세요.

가장 확실하게 되돌리는 방법은 **Git 기록**입니다. Git은 파일이 바뀐 상태를 기록하는 도구입니다. 다른 AI 도구인 Codex를 다룬 4장에서도 같은 습관을 배웁니다. 일을 맡기기 전에 기록하고, 결과를 살펴본 뒤 다시 기록하거나 되돌리는 습관입니다.

1. 맡기기 전에 Git으로 지금 상태를 기록해 두세요.
2. 에이전트에게 일을 맡기세요.
3. Review 창에서 Agent Edits를 고르세요. 에이전트가 바꾼 내용을 볼 수 있습니다.
4. 결과가 좋으면 다시 기록하세요. 아니면 되돌리세요.

Git 명령을 몰라도 됩니다. 에이전트에게 "지금 상태를 Git으로 기록해 줘"라고 부탁하면 됩니다. Claude Code에서는 이 방법을 확인했습니다. Antigravity에서는 이 가이드가 아직 확인하지 못했습니다.

다른 되돌리기 기능도 있습니다. 하지만 파일까지 되돌리는지는 아직 확인되지 않았습니다.

::: details 자세히 (눌러서 펼치기)
- 터미널에는 `/rewind`(또는 `/undo`)가 있습니다. 대화를 앞의 안정된 상태로 되돌리는 명령입니다.[^rewind] 이름은 Claude Code의 되감기와 비슷합니다. 하지만 공식 문서는 "대화"를 되돌린다고만 설명합니다. 파일까지 되돌리는지는 나오지 않습니다.
- 앱에도 되돌리기가 있는 것으로 보입니다. 공식 변경 기록에 "Confirm Undo" 확인 창을 바꿨다는 내용이 있습니다. 대화만 되돌리는 선택지가 생겼다고 합니다.[^undo] 다만 **쓰는 법을 설명한 문서는 찾지 못했고**, 이 가이드도 앱에서 확인하지 못했습니다.
:::

<Quiz id="ch604-undo" />

## 직접 해 보기

1. Settings → General → Global Permissions 순서로 여세요. 지금 고른 프리셋을 확인하세요. 처음이면 Request Review나 Default로 두세요.
2. 정리도구 폴더의 지금 상태를 Git으로 기록하세요. 그래야 작업 뒤에 되돌릴 수 있습니다.
3. 2장의 회의록에 "맨 위에 '작성일: 오늘 날짜' 한 줄을 추가해 줘"라고 부탁하세요.
4. Review 창에서 Agent Edits를 고르세요. 바뀐 줄이 보이면 부탁한 대로 고쳤는지 확인하세요.

**이어지는 과제**: 5장에서는 계획(`/plan`), 예약(`/schedule`·Automations), 브라우저(`/browser`), 목표(`/goal`)를 살펴봅니다. 브라우저는 웹 페이지를 보는 프로그램입니다.

## 정리

- 앱 권한은 프리셋 넷으로 고릅니다. 처음에는 Request Review나 Default로 시작하세요. Turbo는 쓰지 마세요.
- 앱의 울타리는 Default·Auto에서 켜집니다. 이때 인터넷은 막힙니다. 처음 프리셋은 Default입니다. 터미널은 1.5.7부터 auto 모드에서 울타리가 자동으로 켜집니다.
- 프로젝트 폴더 안 파일은 묻지 않습니다. 밖의 파일과 웹은 허락을 묻습니다.
- Review 창의 버리기는 확인 없이 바로 지웁니다. 그래서 맡기기 전에 Git으로 기록해 두세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Permission preset | 퍼미션 프리셋 | 허락 없이 해도 되는 일을 정한 설정 묶음 |
| Sandbox | 샌드박스 | 명령이 손댈 수 있는 범위를 막는 울타리 |
| Discard | 디스카드 | 바뀐 내용을 버리기 |
| `/rewind` | 리와인드 | 터미널에서 대화를 앞 상태로 되돌리는 명령 |

<ChapterDone :chapter="604" />

다음 장: [5장. 계획·예약·브라우저·목표](05-plan-schedule.md)

[^tested]: 이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서를 바탕으로 썼고, 2026년 12월 6일에 다시 확인해 바뀐 곳을 고쳤습니다. 이 가이드는 아직 앱 화면으로 실습하지 못했습니다. 회사·기업 계정은 권한 화면이 다릅니다.[^business]
[^business]: Antigravity 공식 문서, 「Agent settings」. "Business and enterprise accounts use the following settings instead of the permission presets above." https://antigravity.google/docs/agent-settings (확인일 2026-11-01)
[^presets]: Antigravity 공식 문서, 「Agent settings」. "**Request Review** (_“Every command requires approval.”_): The sandbox is off and every terminal command requires approval." / "**Default** (_“Ask before sensitive operations.”_): Commands run without prompting inside the [Terminal sandbox](https://antigravity.google/docs/sandbox); running outside the sandbox requires approval." / **Auto**: "When a command needs to run outside the sandbox, Antigravity automatically evaluates it so safe, reversible commands proceed without prompting while risky or irreversible actions still pause for your approval." https://antigravity.google/docs/agent-settings (확인일 2026-11-01)
[^turbo]: Antigravity 공식 문서, 「Agent settings」. "**Turbo** (_“Run all commands without restrictions.”_): All commands run without prompting with no isolation or restrictions, and the agent has full read and write access to your filesystem." https://antigravity.google/docs/agent-settings (확인일 2026-11-01)
[^auto]: Antigravity 공식 문서, 「Agent settings」. "Auto (shown as Auto (Preview) in version 2.29.0 and earlier)" https://antigravity.google/docs/agent-settings / 「Changelog」 2.30.0. "The Auto permission preset is no longer marked Preview." https://antigravity.google/docs/changelog (확인일 2026-12-06)
[^auto-where]: Antigravity 공식 문서, 「Agent settings」. "Auto (shown as Auto (Preview) in version 2.29.0 and earlier) is available in v2.23.0+ on macOS and Linux" / "and v2.26.0+ on Windows when the sandbox is available." / "It isn’t currently available for business or enterprise accounts" https://antigravity.google/docs/agent-settings (확인일 2026-12-06)
[^start]: Antigravity 공식 문서, 「Agent settings」. "Default is selected by default (Request Review if the Terminal sandbox isn’t available)." https://antigravity.google/docs/agent-settings (확인일 2026-12-06)
[^where]: Antigravity 공식 문서, 「Agent settings」. "**For all projects**: Open **Settings** > **General** > **Global Permissions** > **Permission Preset**." / "**From the message box** (`v2.23.0+`): Choose a preset from the permissions picker." / "**For a single project**: Override the global preset under **Settings** > **Projects**. Projects default to **Inherit Global**, which follows your global preset." https://antigravity.google/docs/agent-settings (확인일 2026-11-01)
[^inherit]: Antigravity 공식 문서, 「Agent settings」. "Projects default to **Inherit Global**, which follows your global preset." https://antigravity.google/docs/agent-settings (확인일 2026-11-01)
[^per-project]: Antigravity 공식 문서, 「Antigravity features」. "This means you can have a more permissive setting for a trusted project and a more restrictive security setting for an untrusted folder." https://antigravity.google/docs/features (확인일 2026-11-01)
[^sandbox]: Antigravity 공식 문서, 「Terminal sandbox」. "Antigravity includes a **terminal sandbox**, enabled by default, that isolates shell commands executed by agents." https://antigravity.google/docs/sandbox (확인일 2026-11-01)
[^no-net]: Antigravity 공식 문서, 「Agent permissions」. "**Default** (_“Ask before sensitive operations.”_): Terminal commands run inside the isolated **[Terminal sandbox](https://antigravity.google/docs/sandbox)** with access restricted to your workspace and temp directories and **no network access**." https://antigravity.google/docs/permissions (확인일 2026-11-01)
[^sensitive]: Antigravity 공식 문서, 「Terminal sandbox」. "Sensitive files such as `~/.ssh` and `.env` are blocked, anything not explicitly mounted is invisible inside the sandbox, and network access is limited to domains you’ve approved." https://antigravity.google/docs/sandbox (확인일 2026-11-01)
[^outside]: Antigravity 공식 문서, 「Terminal sandbox」. "**Default**: Requests to run outside the sandbox always pause for your approval" https://antigravity.google/docs/sandbox (확인일 2026-12-06)
[^files]: Antigravity 공식 문서, 「Agent permissions」. "**Workspace files**: Reading and writing files inside your active project directory is allowed without prompting, while non-workspace files require approval." https://antigravity.google/docs/permissions (확인일 2026-11-01)
[^web]: Antigravity 공식 문서, 「Agent permissions」. "**Web browsing defaults to Ask**: Actions for `read_url` and `execute_url` default to **Ask**." https://antigravity.google/docs/permissions (확인일 2026-11-01)
[^order]: Antigravity 공식 문서, 「Agent permissions」. "**Precedence rule**: Conflicting rules are strictly evaluated in priority order: **Deny > Ask > Allow**." https://antigravity.google/docs/permissions (확인일 2026-11-01)
[^persist]: Antigravity 공식 문서, 「Antigravity features」. "Permissions manually granted during a conversation can persist, allowing the agent to learn trusted actions over time." https://antigravity.google/docs/features (확인일 2026-11-01)
[^cli-ask]: Antigravity 공식 문서, 「Antigravity features」. "The default `request-review` permission asks before the agent writes files, runs shell commands, or uses web tools" https://antigravity.google/docs/features (확인일 2026-12-06)
[^cli-sandbox]: Antigravity 공식 문서, 「Antigravity features」. "The terminal sandbox is off by default." / "`auto` mode turns it on automatically." https://antigravity.google/docs/features (확인일 2026-12-06)
[^cli-auto]: Antigravity 공식 문서, 「Choose an execution mode」. "Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" / "`auto` mode enables the terminal sandbox automatically" https://antigravity.google/docs/cli/modes (확인일 2026-12-06)
[^discard]: Antigravity 공식 문서, 「Review changes」. "**Discard unstaged changes** takes effect immediately, without asking you to confirm. It also deletes untracked files from disk." https://antigravity.google/docs/review-changes (확인일 2026-11-01)
[^rewind]: Antigravity 공식 문서, 「CLI best practices」. "Type `/rewind` (or `/undo`) to roll back your conversation thread to a previous stable checkout." https://antigravity.google/docs/cli/best-practices (확인일 2026-11-01)
[^undo]: Antigravity 공식 문서, 「Changelog」. "The Confirm Undo dialog now offers an option to revert only the conversation." https://antigravity.google/docs/changelog (확인일 2026-11-01)
[^by-preset]: Antigravity 공식 문서, 「Terminal sandbox」. "| **Default** | On | Allowed in sandbox; ask outside |" / "| **Turbo** | Off | Allowed without prompting, unrestricted |" https://antigravity.google/docs/sandbox (확인일 2026-11-01)
