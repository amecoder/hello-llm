# 6장. 예약·클라우드·휴대폰 — 정해진 때 저절로, 자리를 비워도

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 매주 반복하는 일은 **예약**(Scheduled)으로 맡깁니다. 내 폴더를 쓰는 예약은 **컴퓨터가 켜져 있고 앱이 실행 중**이어야 실행됩니다.
> 클라우드는 GitHub 저장소가 있는 사람을 위한 기능이고, 휴대폰은 내 컴퓨터를 조종하는 리모컨처럼 씁니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서를 바탕으로 썼습니다. 다만 이 가이드를 쓰면서 예약을 실제로 저장하지는 않았습니다. 실제 작업 내용이 드러나고 사용량도 소모되기 때문입니다([Claude Code 8장](../20-claude-code/08-parallel-cloud-schedule.md)과 같은 이유).

금요일마다 한 주의 메모를 모아 회고를 만듭니다. 방법은 익숙해졌는데, 바쁜 날에는 시작하는 것조차 잊습니다. 정해진 때 일을 시작하게 하거나, 자리를 비운 뒤에도 진행 상황을 볼 수 있다면 어떨까요? 맡기기 전에 알아둘 조건이 있습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 예약으로 매주 주간 회고 돌리기

금요일 저녁, 이번 주 메모도 모아 두었으니 노트북을 덮고 퇴근하려 합니다. 주간 회고는 오후 6시에 만들도록 미리 부탁해 두었어요.

그런데 컴퓨터가 잠들어도 회고가 만들어질까요?

내 컴퓨터의 notes 폴더를 쓰는 일이라면 그렇지 않습니다. 정해진 시각이 되어도 컴퓨터가 꺼져 있거나 앱이 닫혀 있으면 실행되지 않아요. 컴퓨터가 절전 상태에 들어가지 않는지도 살펴야 합니다.

반복할 일을 정해진 때 실행하도록 맡기는 것이 예약입니다. 시간을 정하는 것만큼 실행할 준비도 필요해요.

**내 폴더를 쓰는 예약은 컴퓨터가 켜져 있고 앱이 실행 중이어야 합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

예약 작업은 반복할 일을 미리 정해 두면 알아서 실행하는 기능입니다.[^schedule] 앱 사이드바의 **Scheduled**에서 예약과 실행 기록을 함께 볼 수 있습니다.[^inbox]

:::

예약은 데스크톱 앱이나 웹에서 평소처럼 대화로 만듭니다.[^chat-create][^no-cli] 예약할 때 `$스킬이름`으로 스킬을 부를 수도 있습니다.[^skill] 5장의 스킬을 쓴다면 이렇게 부탁해 보세요.

```
매주 금요일 오후 6시에 $weekly-review 로 그 주의 주간 회고를 notes 폴더에 만들어 줘.
```

:::: details 자세히 읽기 (눌러서 펼치기)

**다만 조건이 있습니다.** 내 컴퓨터의 폴더를 쓰는 예약은 컴퓨터가 켜져 있고 앱이 실행 중일 때만 실행됩니다.[^awake] 예약한 시각에 컴퓨터가 절전 상태로 들어가 있지 않도록 절전 설정을 확인하세요.

::: details 앱의 「Prevent sleep while running」 설정 (눌러서 펼치기)

macOS·Linux의 **Prevent sleep while running** 설정은 **대화가 진행되는 동안** 컴퓨터가 절전 상태로 들어가지 않게 합니다. 덕분에 자리를 비워도 대화가 이어집니다.[^sleep] 하지만 예약 시각까지 컴퓨터가 절전 상태로 들어가지 않게 해 주는 기능은 아니므로, 컴퓨터의 절전 설정은 따로 확인해야 합니다.

:::

::::

예약 작업은 **사람이 지켜보지 않아도** 실행됩니다. 내가 정한 기본 권한(샌드박스)의 범위는 그대로 따르지만, 조직에서 막아 두지 않았다면 **허락을 묻지 않고** 진행합니다.[^unattended] 권한 밖의 일은 허락을 물어볼 사람이 없어 실패한다고 보면 됩니다.

| 내 기본 권한(울타리) | 예약에서 일어나는 일 |
|---|---|
| 읽기만 | 파일을 써야 하는 예약은 실패 |
| 폴더 안 쓰기 | 정리도구처럼 폴더 안에서만 파일을 쓰는 작업은 실행 가능 |
| Full access | 묻지 않고 파일·명령·인터넷까지 사용(위험) |

출처: Codex 공식 문서(일부만 옮김, 가운데 줄은 이 가이드의 정리)[^modes][^readonly]

4장에서 본 권한 메뉴를 기준으로 보면 이렇습니다.[^ask]

- **Ask for approval**과 **Approve for me**: 가운데 줄처럼 폴더 안에 파일을 쓸 수 있습니다.
- **Full access**: 마지막 줄의 권한을 씁니다.

다만 예약 작업은 Ask for approval로 설정했어도 **허락을 묻지 않습니다.**

예약을 만들기 전에는 **같은 요청을 평소 대화에서 먼저 실행해 보세요.** 5장에서 했듯이 결과를 원본과 비교하고, 괜찮으면 예약으로 옮기세요. 예약한 뒤에도 처음 몇 번은 실행 결과를 꼭 확인하세요. 공식 문서도 이 순서를 권합니다.[^test]

<Quiz id="ch506-schedule" />

## 클라우드는 무엇이 다른가

주간 회고를 기다리는 동안 컴퓨터를 꺼 두고 싶습니다. 일을 다른 곳에서 계속하게 할 수는 없을까요?

인터넷 너머에 마련한 작업 공간에서 실행하는 방법이 있습니다. 클라우드라고 해요. 여기서 시작한 일은 내 컴퓨터가 잠들어도 계속됩니다.

다만 내 컴퓨터에 있는 notes 폴더는 클라우드로 넘어가지 않습니다. 파일과 변경 기록을 인터넷에서 관리하는 GitHub의 저장소를 연결해 작업 공간을 미리 준비해야 해요. 이 공간을 "게시된 환경"이라고 부릅니다.

내 컴퓨터에서 쓰던 프로그램이나 브라우저 로그인도 넘어가지 않습니다.

**클라우드는 내 컴퓨터를 그대로 옮기는 기능이 아니라, 따로 준비한 공간에서 일하는 방식입니다.**

::: details 자세히 읽기 (눌러서 펼치기)

클라우드 작업은 인터넷 너머의 작업 공간에서 실행되므로 내 컴퓨터가 절전 상태여도 계속됩니다.[^cloud]

이 가이드의 정리도구 폴더는 내 컴퓨터에만 있으므로 클라우드를 쓰지 않습니다. 회사에서 GitHub(파일을 인터넷에 올려 두고 바뀐 기록을 함께 관리하는 서비스)로 일한다면, 오래 걸리는 일을 클라우드에 맡기고 컴퓨터를 꺼도 된다는 점만 기억해 두세요.

클라우드를 쓰기 전에 알아 둘 조건과 주의할 점이 있습니다.

- 클라우드 작업 공간을 미리 준비해 두어야 합니다. 이것을 **게시된 환경**(published environment)이라고 합니다.[^env]
- 이 작업 공간을 만들 때는 **GitHub 저장소**를 고르고 연결합니다.[^github]
- 내 컴퓨터의 파일, 실행 중인 프로그램, 브라우저 로그인은 클라우드로 넘어가지 않습니다.[^not-moved]

![내 폴더를 쓰는 예약과 클라우드 비교: 내 폴더를 쓰는 예약은 내 컴퓨터에서, 컴퓨터가 켜져 있고 앱이 실행 중일 때만 돌며 내 컴퓨터의 폴더를 쓰고, 조직이 막지 않으면 허락을 묻지 않는다(울타리 밖 일은 실패). 클라우드는 인터넷 너머의 작업 공간에서 돌아 컴퓨터가 잠들어도 계속되고, GitHub 저장소로 만든 게시된 환경을 쓰며, 내 파일·실행 중인 프로그램·브라우저 로그인은 넘어가지 않는다](assets/ch506-schedule-vs-cloud.svg)

:::

<Quiz id="ch506-cloud" />

## 휴대폰으로 이어 보기

밖에 나왔는데 주간 회고가 얼마나 진행됐는지 궁금합니다. 휴대폰으로 확인하고 다음 지시도 보낼 수 있다면 편하겠지요.

이때 실제로 일하는 곳은 휴대폰이 아닙니다. 클라우드나 연결된 내 컴퓨터예요. 휴대폰에서는 진행 상황을 보고, 작업을 허락하거나 지시를 보낼 수 있습니다. 다만 계정마다 차례로 제공되는 기능이라 내 휴대폰에는 아직 없을 수 있어요.

그래서 내 컴퓨터에 어떤 휴대폰을 연결하는지가 중요합니다. 연결된 기기로 내 컴퓨터의 Codex를 조종할 수 있기 때문이에요. 잠깐 빌린 기기라면 연결하지 마세요.

**내 컴퓨터에는 내가 가진, 믿을 수 있는 휴대폰만 연결하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

휴대폰에서는 진행 상황을 확인하고, 작업을 허락하거나 지시를 보낼 수 있습니다. 실제 작업은 클라우드나 **연결된 내 컴퓨터**에서 실행됩니다.[^mobile] 내 컴퓨터를 연결하려면 앱의 **Settings → Connections → Control this Mac or PC**에서 **Set up**을 누르세요.[^connect]

연결할 때는 QR 코드를 씁니다. 공식 문서는 **내가 가진, 믿을 수 있는 기기만** 연결하라고 안내합니다.[^trust] 연결된 휴대폰으로 내 컴퓨터의 Codex를 조종할 수 있기 때문입니다.

:::

공식 문서는 iOS 앱을 기준으로 설명합니다. 기능이 계정마다 차례로 제공되므로 내 휴대폰에는 아직 없을 수 있습니다.[^rollout]

<Quiz id="ch506-mobile" />

## 직접 해 보기

1. 사이드바에서 **Scheduled**를 열어 보세요. 예약을 만들지 않아도 됩니다.
2. 5장의 `$weekly-review`를 평소 대화에서 한 번 더 실행하고 결과를 확인해 보세요.
3. 예약을 만든다면 작업이 폴더 안에서 끝나는지 확인하고, 첫 실행 결과를 원본과 비교해 보세요.

**이어지는 과제**: 7장에서는 같은 정리도구를 터미널의 `codex exec` 한 줄로 확인합니다.

## 정리

- 예약은 대화로 만들고 Scheduled에서 확인합니다. 예약에서도 `$스킬`을 부를 수 있습니다.
- 내 폴더를 쓰는 예약은 컴퓨터가 켜져 있고 앱이 실행 중이어야 합니다.
- 예약은 사람이 지켜보지 않아도 실행되며 기본 권한을 그대로 씁니다. Full access는 위험합니다.
- 클라우드에는 GitHub 저장소와 게시된 환경이 필요합니다. 내 파일은 넘어가지 않습니다.
- 휴대폰으로 내 컴퓨터나 클라우드를 조종할 수 있습니다. 믿을 수 있는 기기만 연결하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Scheduled | 스케줄드 | 예약 작업과 실행 기록을 보는 곳 |
| Published environment | 퍼블리시드 인바이런먼트 | 클라우드 작업을 위해 미리 준비한 작업 공간 |
| Unattended | 언어텐디드 | 사람이 지켜보지 않는 상태에서 실행하는 것 |

<ChapterDone :chapter="506" />

다음 장: [7장. 터미널에서 쓰기](07-terminal.md)

[^schedule]: Codex 공식 문서, 「Scheduled tasks」. "Schedule recurring tasks to run in the background." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^inbox]: Codex 공식 문서, 「Scheduled tasks」. "Find all scheduled tasks and their runs on **Scheduled** in the ChatGPT desktop app sidebar." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^chat-create]: Codex 공식 문서, 「Scheduled tasks」. "You can create and update scheduled tasks from a ChatGPT or Codex chat." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^skill]: Codex 공식 문서, 「Scheduled tasks」. "In the ChatGPT desktop app, you can explicitly trigger a skill in a scheduled task prompt by using `$skill-name`." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^awake]: Codex 공식 문서, 「Scheduled tasks」. "Keep the computer on and the app running when a scheduled task needs local files." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^sleep]: Codex 공식 문서, 「Settings」. "On macOS and Linux, turn on **Prevent sleep while running** so local chats can continue while you step away." https://learn.chatgpt.com/docs/reference/settings (확인일 2026-11-01)
[^unattended]: Codex 공식 문서, 「Scheduled tasks」. "Scheduled tasks run unattended with your default sandbox settings." / "Scheduled tasks use `approval_policy = "never"` when your organization policy allows it." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^modes]: Codex 공식 문서, 「Scheduled tasks」. "If your sandbox mode is **read-only**, tool calls fail if they require modifying files, accessing network, or working with apps on your computer." / "If your sandbox mode is **full access**, background scheduled tasks carry elevated risk, as ChatGPT may change files, run commands, and access network without asking." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^test]: Codex 공식 문서, 「Scheduled tasks」. "Before you schedule a task, test the prompt manually in a regular chat first." / "When you start scheduling runs, review the first few outputs and adjust the prompt or cadence as needed." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
[^cloud]: Codex 공식 문서, 「Codex Cloud」. "Each task has its own workspace and can keep working while your computer is asleep." https://learn.chatgpt.com/docs/cloud (확인일 2026-11-01)
[^env]: Codex 공식 문서, 「Codex environments」. "A cloud task requires a published environment you can access." https://learn.chatgpt.com/docs/environments/modes (확인일 2026-11-01)
[^github]: Codex 공식 문서, 「Codex Cloud」. "Choose your GitHub repositories and select Get started. Connect GitHub if prompted." https://learn.chatgpt.com/docs/cloud (확인일 2026-11-01)
[^not-moved]: Codex 공식 문서, 「Codex environments」. "Your computer's local files, running processes, browser sign-ins, and VPN access aren't automatically transferred to it." https://learn.chatgpt.com/docs/environments/modes (확인일 2026-11-01)
[^mobile]: Codex 공식 문서, 「Codex on mobile」. "Follow progress, approve actions, and send instructions from your phone. Codex runs tasks in the cloud or on a connected computer." https://learn.chatgpt.com/docs/mobile (확인일 2026-11-01)
[^connect]: Codex 공식 문서, 「Codex on mobile」. "Go to **Settings** > **Connections** > **Control this Mac or PC** and select **Set up** or **Add**." https://learn.chatgpt.com/docs/mobile (확인일 2026-11-01)
[^trust]: Codex 공식 문서, 「Codex on mobile」. "Only connect devices you own and trust." https://learn.chatgpt.com/docs/mobile (확인일 2026-11-01)
[^rollout]: Codex 공식 문서, 「Codex on mobile」. "Use the ChatGPT mobile app with Cloud or a connected Mac or Windows PC. Availability depends on rollout and your workspace settings." https://learn.chatgpt.com/docs/mobile (확인일 2026-11-01)
[^ask]: Codex 공식 문서, 「Permissions」. "For most work, start with **Ask for approval**. It lets ChatGPT work within the current workspace and pauses before reaching beyond that boundary." / "Changing who reviews a request doesn't expand the sandbox." https://learn.chatgpt.com/docs/permission-modes (확인일 2026-11-01)
[^readonly]: "읽기만"은 4장의 권한 메뉴에 따로 보이지 않을 수 있는 설정입니다(이 가이드의 정리).
[^no-cli]: 터미널(Codex CLI)에는 예약 관리 화면이 없습니다. Codex 공식 문서, 「Scheduled tasks」. "Codex CLI doesn't provide the Scheduled management interface." https://learn.chatgpt.com/docs/automations (확인일 2026-11-01)
