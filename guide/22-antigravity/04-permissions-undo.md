# 4장. 권한과 되돌리기 — 프리셋 넷, 버리기는 조심

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 앱의 권한은 **프리셋 네 개**(Request Review·Default·Auto·Turbo) 중에서 고릅니다. 처음에는 **Request Review**나 **Default**로 시작하세요.
> Review 창에서 **버리기를 누르면 확인 없이 바로** 적용됩니다. 터미널에는 `/rewind`가 있지만, 가장 확실한 안전망은 여전히 Git 기록입니다.

**권한**은 에이전트가 내 허락 없이 어디까지 일해도 되는지를 정하는 것입니다. "폴더 안 파일은 묻지 말고 고쳐도 되지만, 프로그램을 설치할 때는 꼭 물어봐" 같은 약속입니다. 권한이 왜 필요한지 더 알고 싶다면 [Claude Code 4장](../20-claude-code/04-permissions-undo.md)을 읽어 보세요(선택).

이 가이드를 쓰면서 아직 앱 화면에서 직접 실습해 보지는 못했습니다. 여기 나온 화면 이름이 실제 화면과 다르면 실제 화면을 따르세요. 이 장은 개인 Google 계정을 기준으로 썼습니다.[^tested]

회의록을 정리해 달라고 맡기려는데, 내가 적어 둔 메모까지 바뀌면 어쩌나 싶습니다. 어디까지 맡길지 정하고 지금 상태를 남겨 두면, 바뀐 내용을 살펴볼 때도 한결 마음이 놓입니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 권한 프리셋 네 가지

회의록의 날짜 한 줄을 고치려는데, 컴퓨터 전체를 마음대로 바꿀 권한까지 줄 필요가 있을까요?

맡기는 일에 맞춰 허락할 범위를 고르면 됩니다. 앱에는 권한을 미리 묶어 둔 설정이 네 가지 있어요. 이런 설정을 프리셋이라고 부릅니다.

처음에는 명령을 실행하기 전에 매번 묻는 Request Review나, 정해진 범위 안에서는 묻지 않고 그 밖으로 나갈 때만 묻는 Default로 시작해 보세요. Turbo는 묻지 않고 모든 명령을 실행하며 컴퓨터 전체를 읽고 쓸 수 있습니다. 회의록을 정리하는 데는 필요하지 않아요.

**작은 일을 맡긴다면, 권한도 그 일에 필요한 만큼만 주세요.**

권한을 하나씩 정하지 않고 미리 묶어 둔 설정을 고를 수 있습니다. 이것을 프리셋이라고 합니다.

| 프리셋 | 명령 실행 | 언제 쓰나요 |
|---|---|---|
| Request Review | 모든 명령을 실행하기 전에 묻기 | 처음 쓸 때, 조심스러운 일 |
| Default | 울타리 안에서는 묻지 않고, 밖으로 나갈 때 묻기 | 익숙해진 뒤 |
| Auto | 안전한 명령은 알아서, 위험한 명령만 묻기 | 익숙해진 뒤 |
| Turbo | 제한 없이 모두 실행 | 거의 쓰지 않음 |

출처: Antigravity 공식 문서(일부만 옮김)[^presets]

::: details 자세히 읽기 (눌러서 펼치기)

Auto는 예전에 「Auto (Preview)」라고 표시되던 시험 기능이었습니다. 앱 2.30.0부터 이 표시가 빠졌습니다.[^auto] 아래 절에서 설명할 울타리를 쓸 수 있는 컴퓨터에서만 고를 수 있고, 회사·기업 계정에서는 아직 쓸 수 없습니다.[^auto-where]

**Turbo**를 쓰면 울타리 없이 컴퓨터 전체를 읽고 쓸 수 있습니다.[^turbo] 메모를 정리하는 데는 필요 없습니다.

:::

프리셋은 세 군데에서 바꿀 수 있습니다.[^where]

- 모든 프로젝트에 적용: **Settings → General → Global Permissions → Permission Preset**
- 프로젝트 하나에 적용: **Settings → Projects**
- 지금 대화에 적용: 입력창의 권한 선택기

::: details 자세히 읽기 (눌러서 펼치기)

프로젝트는 기본적으로 전체 설정을 따릅니다(**Inherit Global**). 필요하면 프로젝트마다 따로 정할 수도 있습니다.[^inherit] 믿을 만한 프로젝트는 권한을 느슨하게, 믿지 못하는 폴더는 엄격하게 정해 둘 수 있습니다.[^per-project] 처음에는 **Default**가 선택되어 있지만, 울타리를 쓸 수 없는 컴퓨터에서는 Request Review로 시작합니다.[^start]

![권한 프리셋 네 가지를 엄격한 쪽부터: Request Review는 모든 명령에 허락, Default는 울타리 안에서는 묻지 않고 밖으로 나갈 때 묻기(처음 골라져 있음), Auto는 안전한 명령은 알아서 하고 위험한 명령만 묻기, Turbo는 울타리 없이 제한 없이 모두 실행](assets/ch604-presets.svg)

:::

<Quiz id="ch604-presets" />

## 울타리와 기본 규칙

앱이 명령을 실행해도 되는지 물어 옵니다. 매번 물어보는 설정이라면, 명령이 영향을 줄 범위도 좁혀져 있을까요?

그 둘은 별개입니다. 실행 전에 사람에게 묻는 것과, 명령이 손댈 수 있는 범위를 제한하는 것은 다른 장치예요. 범위를 제한하는 장치를 이 장에서는 울타리라고 부릅니다.

앱의 Default와 Auto에서는 울타리가 켜집니다. 반면 모든 명령을 실행하기 전에 묻는 Request Review에서는 꺼져 있어요. Turbo에서도 꺼집니다.

**허락을 묻는다고 해서, 명령이 영향을 줄 범위까지 제한된 것은 아닙니다.**

::: details 자세히 읽기 (눌러서 펼치기)

앱에는 에이전트가 실행하는 명령이 영향을 줄 수 있는 범위를 제한하는 장치가 있습니다. **터미널 울타리**(샌드박스, Sandbox)라고 하며, 공식 문서에서는 **기본으로 켜져 있다**고 설명합니다.[^sandbox]

다만 실제로 켜지는지는 프리셋에 따라 다릅니다.[^by-preset]

- **켜짐**: Default·Auto
- **꺼짐**: Request Review·Turbo

:::

울타리가 켜져 있으면 명령에 이런 제한이 생깁니다.

- 파일은 작업 폴더와 임시 폴더에만 쓸 수 있습니다.
- **인터넷에 접속하지 못합니다.**[^no-net]
- `~/.ssh`나 `.env`처럼 비밀번호·인증 키가 든 민감한 파일에도 접근하지 못합니다.[^sensitive]

::: details 자세히 읽기 (눌러서 펼치기)

예를 들어 에이전트가 인터넷에서 무언가를 내려받으려면 울타리 밖에서 명령을 실행해야 합니다. Default에서는 이때 멈추고 내 허락을 묻습니다.[^outside] Auto에서는 앱이 명령을 스스로 살펴봅니다. 안전하고 되돌릴 수 있는 명령이면 묻지 않고 진행하지만, 위험하거나 되돌릴 수 없는 명령이면 멈추고 내 허락을 묻습니다.[^presets]

프리셋과 관계없이 적용되는 기본 규칙도 있습니다.

- 프로젝트 폴더 **안**의 파일을 읽고 쓸 때는 묻지 않습니다. **밖**의 파일은 허락이 필요합니다.[^files]
- 웹 페이지를 읽거나 조작할 때는 기본적으로 허락을 묻습니다.[^web]
- 규칙이 겹치면 막기(Deny) > 묻기(Ask) > 허용(Allow) 순서로 적용합니다.[^order] 예를 들어 "웹 페이지 읽기는 허용"과 "이 사이트는 막기"를 함께 정해 두면, 그 사이트에서는 읽기가 차단됩니다. 지금 당장 규칙을 만들 필요는 없습니다.

:::

대화 중에 허락한 내용은 이후에도 남을 수 있습니다. 이렇게 에이전트는 어떤 동작을 믿고 맡겨도 되는지 점점 배웁니다.[^persist] 편리하지만, 무엇을 허락했는지는 기억해 두세요.

**터미널(`agy`)의 권한은 따로 정합니다.** `agy` 1.5.7부터는 내 계정과 컴퓨터가 지원하면 **auto 모드**로 시작합니다. 이 모드에서는 울타리가 **자동으로 켜집니다.**[^cli-auto] auto를 쓸 수 없으면 파일 쓰기·명령 실행·웹 도구 사용 전에 허락을 묻는 방식으로 시작하며[^cli-ask], 이때는 울타리가 꺼져 있습니다.[^cli-sandbox] 자세한 내용은 6장에서 다룹니다.

<Quiz id="ch604-sandbox" />

## 되돌리기

회의록에 날짜를 넣어 달라고 맡겼습니다. 그런데 바뀐 내용을 보니 마음에 들지 않아요. "버리기"를 누르면 내가 맡긴 일만 없던 일이 될까요?

Review 창에는 내가 고친 내용도 함께 나올 수 있습니다. 버리기를 누르면 내 수정까지 사라질 수 있어요. 정말 버릴지 묻지 않고 바로 적용되며, 한 번도 기록하지 않은 새 파일까지 지워집니다.

그래서 일을 맡기기 전에 돌아갈 상태를 남겨 두는 편이 좋습니다. 파일의 변경 이력을 남기는 도구인 Git으로 기록해 두면 됩니다.

**버리기를 누르기 전에 살펴보고, 일을 맡기기 전에 Git으로 기록해 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**Review 창에서 버리기를 누를 때는 조심하세요.** 「Discard unstaged changes」는 아직 `git add`로 기록할 목록에 올리지 않은 변경 내용을 버리는 버튼입니다. 누르면 **확인 없이 바로** 적용되며, 한 번도 기록하지 않은 새 파일까지 지웁니다.[^discard]

기본 보기에는 내가 고친 내용도 함께 나옵니다([2장](02-first-task.md)). 그래서 이 버튼을 누르면 에이전트가 고친 내용뿐 아니라 내가 고친 내용까지 사라질 수 있습니다. 버리기 전에 어떤 내용이 있는지 꼭 살펴보세요.

:::

확실하게 되돌리려면 미리 **Git 기록**을 남겨 두세요. 이 단계에서도 Codex 4장에서처럼 다음 순서로 작업하는 습관을 들여 보세요.

1. 맡기기 전에 Git으로 지금 상태를 기록해 둡니다.
2. 에이전트에게 일을 맡깁니다.
3. Review 창에서 Agent Edits를 골라 바뀐 내용만 봅니다.
4. 마음에 들면 다시 기록하고, 아니면 되돌립니다.

Git 명령을 몰라도 됩니다. 에이전트에게 "지금 상태를 Git으로 기록해 줘"라고 부탁해 보세요(Claude Code에서 확인한 방법이며, Antigravity에서는 아직 확인하지 못했습니다).

:::: details 자세히 읽기 (눌러서 펼치기)

다른 되돌리기 기능도 있지만, 파일까지 되돌려 주는지는 아직 확인되지 않았습니다.

::: details 자세히 (눌러서 펼치기)
- 터미널에는 대화를 앞의 안정된 상태로 되돌리는 `/rewind`(또는 `/undo`)가 있습니다.[^rewind] 이름은 Claude Code의 되감기와 비슷하지만, 공식 문서에는 "대화"를 되돌린다는 설명만 있습니다. 파일까지 되돌리는지는 나와 있지 않습니다.
- 앱에도 되돌리기 기능이 있는 것으로 보입니다. 공식 변경 기록에는 "Confirm Undo" 확인 창에 대화만 되돌리는 선택지가 생겼다는 내용이 있습니다.[^undo] 다만 **쓰는 법을 설명한 문서는 찾지 못했고**, 앱에서도 직접 확인하지 못했습니다.
:::

::::

<Quiz id="ch604-undo" />

## 직접 해 보기

1. Settings → General → Global Permissions에서 지금 프리셋을 확인해 보세요. 처음이라면 Request Review나 Default로 두세요.
2. 정리도구 폴더의 지금 상태를 Git으로 기록해 두세요.
3. 2장의 회의록을 두고 에이전트에게 "맨 위에 '작성일: 오늘 날짜' 한 줄을 추가해 줘"라고 부탁해 보세요.
4. Review 창에서 Agent Edits를 골라 어떤 줄이 바뀌었는지 확인해 보세요.

**이어지는 과제**: 5장에서는 계획(`/plan`), 예약(`/schedule`·Automations), 브라우저(`/browser`), 목표(`/goal`)를 살펴봅니다.

## 정리

- 앱 권한은 네 가지 프리셋 중에서 고릅니다. 처음에는 Request Review나 Default를 쓰고, Turbo는 쓰지 마세요.
- 앱의 울타리는 Default·Auto 프리셋에서 켜지며 인터넷 접속을 막습니다. 처음 선택된 프리셋은 Default입니다. 터미널은 1.5.7부터 auto 모드에서 울타리가 자동으로 켜집니다.
- 프로젝트 폴더 안의 파일은 묻지 않고 읽고 쓰지만, 밖의 파일과 웹을 이용할 때는 허락을 묻습니다.
- Review 창에서 버리기를 누르면 확인 없이 바로 지워집니다. 일을 맡기기 전에 Git으로 기록해 두세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Permission preset | 퍼미션 프리셋 | 권한을 한 번에 정하도록 묶어 둔 설정 |
| Sandbox | 샌드박스 | 명령이 영향을 줄 수 있는 범위를 제한하는 장치 |
| Discard | 디스카드 | 바뀐 내용을 버리기 |
| `/rewind` | 리와인드 | 터미널에서 대화를 이전 상태로 되돌리는 명령 |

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
