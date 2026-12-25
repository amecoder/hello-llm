# 6장. 예약·클라우드·휴대폰 — 정해진 때 저절로, 자리를 비워도

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 매주 같은 일은 **예약**(Scheduled)으로 맡깁니다. 내 폴더를 쓰는 예약은 **컴퓨터가 켜져 있고 앱이 실행 중**이어야 합니다.
> 인터넷 너머의 작업 공간에서 일하는 기능이 클라우드입니다. 파일과 바뀐 기록을 인터넷에서 관리하는 서비스인 GitHub를 씁니다. 그곳에 파일을 모아 둔 저장소가 있는 사람을 위한 기능입니다. 휴대폰은 내 컴퓨터를 움직이는 리모컨처럼 씁니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서를 바탕으로 썼습니다. 이 가이드에서는 실제 작업 내용을 드러내지 않으려고 예약을 저장하지 않았습니다. 또 예약이 실행되면 Codex를 쓸 수 있는 양도 그만큼 줄어듭니다([Claude Code 8장](../20-claude-code/08-parallel-cloud-schedule.md)과 같은 이유).

## 예약으로 매주 주간 회고 돌리기

매주 같은 요일에 숙제를 챙기듯, AI에게도 반복할 일을 맡길 수 있습니다. 정해 둔 때에 뒤에서 일을 하는 기능이 **예약 작업**입니다.[^schedule] 앱 옆쪽 메뉴인 사이드바에서 **Scheduled**를 누르세요. 예약과 실행 기록을 모두 볼 수 있습니다.[^inbox]

예약은 데스크톱 앱이나 웹에서 대화로 만듭니다.[^chat-create][^no-cli] 미리 정해 둔 작업 방법인 스킬도 쓸 수 있습니다. 예약 안에서 `$스킬이름`으로 부르면 됩니다.[^skill] 한 주 동안 한 일을 돌아보고 정리하는 것을 주간 회고라고 합니다. 5장의 스킬을 쓰면 이렇게 부탁할 수 있습니다.

```
매주 금요일 오후 6시에 $weekly-review 로 그 주의 주간 회고를 notes 폴더에 만들어 줘.
```

**조건이 있습니다.** 내 컴퓨터의 폴더를 쓰는 예약은 컴퓨터가 켜져 있고 앱이 실행 중일 때만 일합니다.[^awake] 전기를 아끼려고 컴퓨터를 잠재우는 설정이 절전 설정입니다. 예약 시각에 컴퓨터가 잠들지 않도록 이 설정을 확인해 보세요.

::: details 앱의 「Prevent sleep while running」 설정 (눌러서 펼치기)

macOS·Linux에는 **Prevent sleep while running** 설정이 있습니다. 대화가 **진행되는 동안** 컴퓨터가 잠들지 않게 합니다. 그래서 자리를 비워도 대화가 이어집니다.[^sleep] 하지만 예약 시각까지 컴퓨터를 깨워 두지는 않습니다. 그래서 컴퓨터의 절전 설정도 따로 확인해야 합니다.

:::

예약은 **사람이 지켜보지 않아도** 일합니다. AI가 할 수 있도록 허락한 범위를 권한이라고 합니다. 이 범위를 제한하는 울타리가 샌드박스입니다. 예약도 내 기본 울타리를 그대로 씁니다. 다만 함께 Codex를 쓰는 회사 같은 단체에서 이 방식을 막아 두지 않았다면, 예약은 **허락을 묻지 않고** 일합니다.[^unattended] 울타리 밖의 일은 허락을 물을 사람이 없어 실패한다고 보면 됩니다.

| 내 기본 권한(울타리) | 예약에서 일어나는 일 |
|---|---|
| 읽기만 | 파일을 쓰는 일은 실패 |
| 폴더 안 쓰기 | 폴더 안에서만 쓰는 정리 작업은 가능 |
| Full access | 묻지 않고 파일·명령·인터넷까지 씀(위험) |

출처: Codex 공식 문서(일부만 옮김, 가운데 줄은 이 가이드의 정리)[^modes][^readonly]

4장에서 배운 권한 메뉴와 연결하면 이렇습니다.[^ask]

- **Ask for approval**과 **Approve for me**: 폴더 안에서만 쓸 수 있습니다.
- **Full access**: 파일·명령·인터넷까지 쓸 수 있습니다.

다만 예약에서는 Ask for approval이어도 **물어보지 않습니다.**

예약을 만들기 전에 **같은 요청을 평소 대화에서 먼저 실행해 보세요.** 5장처럼 결과를 원본과 맞춰 보세요. 괜찮을 때 예약으로 옮기면 됩니다. 첫 몇 번의 실행 결과도 꼭 확인하세요. 공식 문서도 같은 순서를 권합니다.[^test]

<Quiz id="ch506-schedule" />

## 클라우드는 무엇이 다른가

내 컴퓨터가 잠들어도 일을 계속하려면 어떻게 할까요? 인터넷 너머에 있는 작업 공간에서 일하게 할 수 있습니다. 이것이 클라우드 작업입니다.[^cloud]

이 가이드에서 쓰는 정리 도구의 폴더 이름은 정리도구입니다. 이 폴더는 내 컴퓨터에만 있습니다. 그래서 이 가이드에서는 클라우드를 쓰지 않습니다. GitHub는 파일을 인터넷에 올려 두고, 바뀐 기록도 함께 관리하는 서비스입니다. 회사에서 GitHub로 일한다면 한 가지만 기억하세요. 오래 걸리는 일을 클라우드로 보내고 컴퓨터를 꺼도 됩니다.

클라우드를 쓰려면 조건이 있습니다.

- 미리 준비해 둔 클라우드 작업 공간이 있어야 합니다. 이를 **게시된 환경**(published environment)이라고 합니다.[^env]
- 그 공간을 만들려면 파일을 모아 두는 **GitHub 저장소**를 골라 연결해야 합니다.[^github]
- 내 컴퓨터의 파일이나 실행 중인 프로그램은 넘어가지 않습니다. 브라우저에 로그인한 상태도 클라우드로 넘어가지 않습니다.[^not-moved]

![내 폴더를 쓰는 예약과 클라우드 비교: 내 폴더를 쓰는 예약은 내 컴퓨터에서, 컴퓨터가 켜져 있고 앱이 실행 중일 때만 돌며 내 컴퓨터의 폴더를 쓰고, 조직이 막지 않으면 허락을 묻지 않는다(울타리 밖 일은 실패). 클라우드는 인터넷 너머의 작업 공간에서 돌아 컴퓨터가 잠들어도 계속되고, GitHub 저장소로 만든 게시된 환경을 쓰며, 내 파일·실행 중인 프로그램·브라우저 로그인은 넘어가지 않는다](assets/ch506-schedule-vs-cloud.svg)

<Quiz id="ch506-cloud" />

## 휴대폰으로 이어 보기

휴대폰에서는 일이 얼마나 진행됐는지 볼 수 있습니다. 작업을 허락하거나 지시를 보낼 수도 있습니다. 실제 작업은 클라우드나 **연결된 내 컴퓨터**에서 합니다.[^mobile] 내 컴퓨터를 연결하려면 앱에서 **Settings**를 누르세요. 이어서 **Connections**, **Control this Mac or PC**로 들어갑니다. 그곳에서 **Set up**을 누릅니다.[^connect]

연결할 때는 휴대폰 카메라로 읽는 네모난 그림인 QR 코드를 씁니다. **내가 가진, 믿을 수 있는 기기만** 연결하세요.[^trust] 연결된 휴대폰은 내 컴퓨터의 Codex를 움직일 수 있기 때문입니다.

공식 문서는 iPhone에서 쓰는 iOS 앱을 기준으로 설명합니다. 기능은 계정마다 차례로 열립니다. 그래서 내 휴대폰에는 아직 없을 수 있습니다.[^rollout]

<Quiz id="ch506-mobile" />

## 직접 해 보기

1. 앱 옆쪽 메뉴에서 **Scheduled**를 열어 보세요. 예약과 실행 기록을 보는 곳입니다. 예약을 만들지 않아도 됩니다.
2. 5장의 `$weekly-review`를 평소 대화로 한 번 더 실행해 보세요. 예약으로 맡겨도 괜찮을지 결과를 확인하세요.
3. 예약을 만든다면 일이 폴더 안에서 끝나는지 확인하세요. 첫 실행 결과도 원본과 맞춰 보세요.

**이어지는 과제**: 7장에서는 글로 명령을 적는 화면인 터미널을 씁니다. `codex exec` 한 줄로 같은 정리도구를 확인합니다.

## 정리

- 예약은 대화로 만들고 Scheduled에서 봅니다. `$스킬`을 예약에서 부를 수 있습니다.
- 내 폴더를 쓰는 예약은 컴퓨터가 켜져 있고 앱이 실행 중이어야 합니다.
- 예약은 사람이 지켜보지 않아도 기본 권한 안에서 일합니다. Full access는 위험합니다.
- 클라우드는 GitHub 저장소와 게시된 환경이 필요합니다. 내 파일은 넘어가지 않습니다.
- 휴대폰으로 내 컴퓨터나 클라우드를 움직입니다. 믿을 수 있는 기기만 연결하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Scheduled | 스케줄드 | 예약 작업과 실행 기록을 보는 곳 |
| Published environment | 퍼블리시드 인바이런먼트 | 클라우드에서 일하도록 준비해 둔 공간 |
| Unattended | 언어텐디드 | 사람이 지켜보지 않아도 일하는 상태 |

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
