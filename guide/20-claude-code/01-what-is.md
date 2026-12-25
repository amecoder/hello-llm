# 1장. Claude Code는 무엇이고 어디서 쓰나 — 채팅과 다른 점, 쓰는 곳, 요금제

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Claude Code는 **내 컴퓨터의 폴더를 직접 읽고, 파일을 고치고, 명령을 실행하는** Claude입니다. 명령을 실행한다는 것은 컴퓨터에 할 일을 글자로 입력해 일을 시킨다는 뜻입니다. 채팅처럼 답을 받아 복사해 붙이는 대신, 일을 맡기고 결과를 검토합니다.
> 쓰려면 **유료 구독**(Pro·Max·Ultra·Team·Enterprise)이 필요합니다. 이 단계는 터미널(명령어를 글자로 입력해 컴퓨터를 다루는 창) 없이 쓸 수 있는 **데스크톱 앱**부터 시작합니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 기능과 메뉴 이름은 자주 바뀝니다.

## 채팅과 무엇이 다른가

2단계에서 쓴 ChatGPT나 Claude 같은 채팅 서비스는 **묻고 답을 받는** 곳이었습니다. 답에 나온 글은 내가 복사해서 파일에 붙여 넣어야 했습니다.

**Claude Code는 내 컴퓨터의 폴더에서 직접 일합니다.** 폴더의 내용을 읽고, 파일을 고치고, 명령도 실행합니다.[^overview] 원하는 것을 평소 말하듯 설명하면 어떻게 할지 계획을 세우고, 여러 파일에 걸쳐 작업한 뒤 잘 되는지 확인까지 합니다.[^overview]

| | 채팅(2단계) | Claude Code(3단계) |
|---|---|---|
| 일하는 곳 | 대화창 안 | 내 컴퓨터의 폴더 |
| 파일 | 내가 올리고, 받은 답을 내가 붙여 넣음 | Claude가 폴더 안 파일을 직접 읽고 고침 |
| 여러 단계 일 | 한 단계씩 내가 이어 줌 | 계획 → 작업 → 확인을 스스로 이어 감 |
| 내가 할 일 | 답을 읽고 옮기기 | 맡기고, 바뀐 내용을 검토하기 |

출처: 이 가이드에서 정리한 비교(공식 문서는 채팅과 직접 비교하지 않음)[^overview]

![채팅과 Claude Code 비교: 채팅은 메모를 올리고 물으면 대화창에 답이 나오고, 그 답을 내가 복사해 파일에 붙여 넣는다. Claude Code는 할 일을 맡기면 내 컴퓨터의 폴더에서 계획 → 작업 → 확인을 스스로 이어 가고, 나는 바뀐 내용을 검토한다](assets/ch401-chat-vs-code.svg)

이처럼 스스로 여러 단계를 이어 가며 일하는 AI를 **에이전트**(Agent)라고 부릅니다. 공식 문서도 Claude Code를 "에이전트형 코딩 도구"(agentic coding tool)라고 소개합니다.[^overview]

Claude 데스크톱 앱에는 채팅(Chat), **Cowork**, Claude Code(**Code** 탭)가 함께 들어 있습니다.[^linux] 이 단계에서는 그중 **Code** 탭을 다룹니다.
Cowork도 Claude에게 일을 통째로 맡기는 기능입니다. 2단계 Claude 가이드에서 다루지만, 읽지 않았어도 이 단계를 따라오는 데 문제없습니다([2단계 Claude 9장](../10-claude/09-cowork.md)).

<Quiz id="ch401-what" />

## 무엇을 맡길 수 있나

이름에는 "코드"가 들어가지만, 하는 일은 결국 **폴더 안의 파일을 읽고 고치는 것**입니다.[^overview] 공식 문서에서는 개발자가 하는 일을 예로 듭니다.[^overview] 개발자가 아니라면 아래 목록은 가볍게 훑어보고 넘어가도 됩니다.

- 기능 만들기, 버그(프로그램이 잘못 동작하는 문제) 고치기
- 버그가 생겼을 때 오류 메시지를 붙여 넣거나 증상을 말로 설명하기
- 테스트(프로그램이 제대로 돌아가는지 확인하는 검사) 작성, 여러 파일의 형식 오류(작성 규칙에 어긋난 부분) 수정, 릴리스 노트(바뀐 점을 알리는 글) 작성 같은 반복 작업

**이 가이드는 코드 대신 메모 파일이 든 폴더로 연습합니다.** 3단계에서는 「내 방식대로 정리해 주는 도구」를 조금씩 만들어 갑니다. 정리하지 않은 회의 메모·공부 필기·하루 회고를 넣으면 **내가 정한 형식**에 맞춰 회의록·공부 노트·주간 회고를 만들어 주는 도구입니다. 처음에는 이렇게 부탁합니다.

```
inbox 폴더의 회의 메모를 읽고 회의록으로 정리해 줘. 결정한 것 / 할 일(담당·기한) / 다음에 논의할 것 세 부분으로 나누고, notes 폴더에 새 파일로 저장해 줘. 원본 메모는 고치지 마.
```

채팅이었다면 메모를 올리고, 받은 답을 새 파일에 붙여 넣어 저장해야 했습니다. Claude Code는 폴더를 직접 읽고 회의록 파일까지 만들어 둡니다. 나는 **만들어진 파일의 내용이 맞는지 검토**하면 됩니다.

정해진 방식으로 요약해 주는 서비스도 있습니다. Claude Code에서는 "할 일은 담당·기한을 꼭 나눠라"처럼 **내가 원하는 형식을 파일로 저장해 두면, 매번 다시 설명하지 않아도** 됩니다. 그 방법은 6·7장에서 배웁니다.

다만 **파일을 직접 고치는 만큼 조심할 것도 늘어납니다.** 그래서 이 단계에서는 무엇을 허락할지 정하는 법([4장](04-permissions-undo.md))과 바뀐 내용을 확인하는 법을 꼭 배웁니다.

<Quiz id="ch401-tasks" />

## 어디서 쓰나

Claude Code는 여러 곳에서 쓸 수 있습니다. 어디서 쓰든 **같은 엔진**, 즉 핵심 프로그램이 돌아가고, 쓰는 방식에 맞춰 화면만 달라집니다.[^platforms]

| 쓰는 곳 | 알맞은 때 |
|---|---|
| **데스크톱 앱**(Code 탭) | 바뀐 내용을 눈으로 검토할 때, 여러 일을 나란히 할 때, 간단한 설정을 원할 때 |
| 터미널(CLI) | 명령어 창에서 일하거나 자동화할 때 |
| VS Code 같은 편집기 | 코드 편집기 안에서 바로 쓸 때 |
| 웹(클라우드) | 오래 걸리거나 내 컴퓨터를 꺼도 이어져야 하는 일을 맡길 때 |
| 휴대폰 | 밖에서 일을 시작하고 지켜볼 때 |

출처: Claude Code 공식 문서[^platforms]

코드 편집기는 코드를 쓰고 고치는 전용 프로그램입니다. 문서를 쓸 때 워드를 쓰듯, 코드를 쓸 때는 VS Code 같은 편집기를 쓴다고 생각하면 됩니다.

**이 가이드는 데스크톱 앱부터 시작합니다.** 공식 문서에서도 터미널을 쓰고 싶지 않다면 같은 엔진을 그래픽 화면으로 쓸 수 있는 데스크톱 앱을 안내합니다.[^platforms] 데스크톱 앱에 Claude Code가 들어 있어서 따로 설치할 프로그램은 없습니다.[^quickstart]

같은 일을 할 때 여러 곳을 오가며 써도 됩니다.[^platforms] 터미널은 10장에서, 웹·휴대폰은 8장에서 다룹니다.

<Quiz id="ch401-where" />

## 무엇이 필요한가 — 요금제

**Claude Code는 유료로 이용하는 도구입니다.** Pro, Max, Ultra, Team, Enterprise 구독이나 Console(API) 계정이 필요합니다. Console(API) 계정은 개발자가 자기 프로그램에서 Claude를 불러 쓸 때 쓰는 계정입니다. **무료 플랜으로는 쓸 수 없습니다.**[^setup] 개인 구독(Pro·Max·Ultra)을 쓴다면 claude.ai 계정으로 로그인합니다.[^auth]

- 요금과 사용 한도는 2단계 Claude 가이드에 정리해 두었습니다. ChatGPT 가이드로 2단계를 읽었다면 구독하기 전에 그 부분만 열어 보세요([2단계 Claude 1장](../10-claude/01-getting-started.md#요금제-한눈에-보기)).[^availability] 데스크톱·터미널 등 **Claude Code를 어디서 쓰든 사용량은 함께 계산됩니다.**[^desktop] Team·Enterprise는 채팅·Cowork 사용량도 함께 계산됩니다.[^costs]
- 광고에 나온 사용 한도는 **한 사람이 보통 수준으로 쓰는 경우**를 전제로 합니다.[^legal]

어떤 요금제가 나에게 맞는지는 써 보면서 정해도 됩니다. 사용량을 확인하는 법은 9장에서 다룹니다.

<Quiz id="ch401-plan" />

## 이 단계에서 배우는 순서

| 장 | 배우는 것 |
|---|---|
| [2장](02-install.md) | 데스크톱 앱을 설치하고 첫 일을 맡기기 |
| 3장 | 화면 둘러보기 |
| 4~5장 | 허락하고 되돌리는 법, 잘 맡기는 법 |
| 6~7장 | 프로젝트 규칙 적어 두기, 기능 넓히기 |
| 8~9장 | 여러 일 동시에·클라우드·예약, 비용과 안전 |
| 10장 | 터미널에서 쓰기 |
| 11~12장 | 실습 과제, 전문가처럼 쓰기 |

처음부터 다 알 필요는 없습니다. 2장에서 작은 일 하나를 맡겨 보는 것으로 충분합니다.

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[What is Claude Code?](https://www.youtube.com/watch?v=fl1DSmwQKKY)** · Claude · Claude Code가 채팅과 어떻게 다른지 짧게 살펴보고 싶은 분께 권합니다. 영상은 터미널 화면을 보여 주지만, 이 가이드는 데스크톱 앱부터 시작합니다 (2026년 5월, 3분)

<YouTube id="fl1DSmwQKKY" title="What is Claude Code?" />

## 직접 해 보기

1. claude.ai에 로그인해 지금 내 요금제가 무엇인지 확인해 보세요. 무료라면 이 단계의 실습은 구독한 뒤에 할 수 있습니다.
2. 내 컴퓨터에서 Claude에게 맡기고 싶은 폴더 작업을 하나 적어 보세요(예: 흩어진 메모를 한 파일로 모으기).
3. 그 일을 채팅으로 했다면 복사·붙여 넣기를 몇 번 해야 했을지 세어 보세요.

**이어지는 과제**: 매주 정리하는 것(회의록·수업 필기·회고 등)을 하나 골라 보세요. 어떤 형식으로 정리되면 좋을지 세 줄로 적어 둡니다(예: "결정한 것 / 할 일(담당·기한) / 다음에 논의할 것"). 2장에서는 연습 메모로 첫 정리를 맡기고, 11장에서는 내 메모로 해 봅니다.

## 정리

- Claude Code는 내 컴퓨터의 폴더를 직접 읽고, 파일을 고치고, 명령을 실행하는 에이전트형 도구입니다.
- 채팅에서는 답을 받아 내가 옮깁니다. Claude Code에서는 일을 맡기고 결과를 검토합니다.
- 데스크톱 앱·터미널·편집기·웹·휴대폰에서 같은 엔진을 씁니다. 이 단계는 데스크톱 앱부터 배웁니다.
- Pro·Max·Ultra·Team·Enterprise 구독이 필요하며, 무료 플랜으로는 쓸 수 없습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Claude Code | 클로드 코드 | 내 컴퓨터의 폴더에서 직접 일하는 Claude |
| Agent | 에이전트 | 스스로 여러 단계를 이어 가며 일하는 AI |
| Code 탭 | 코드 탭 | 데스크톱 앱에서 Claude Code를 쓰는 곳 |
| CLI | 씨엘아이 | 명령어를 글자로 입력해 쓰는 프로그램(터미널) |
| Surface | 서피스 (쓰는 곳) | 데스크톱·터미널·웹처럼 Claude Code를 쓰는 화면 |

<ChapterDone :chapter="401" />

다음 장: [2장. 데스크톱 앱 설치와 첫 세션](02-install.md)

[^overview]: Claude Code 공식 문서, 「Overview」. "Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools." / "Claude Code is an AI-powered coding assistant that helps you build features, fix bugs, and automate development tasks." / "Claude Code plans the approach, writes the code across multiple files, and verifies it works." / "For bugs, paste an error message or describe the symptom." / "Claude Code handles the tedious tasks that eat up your day: writing tests for untested code, fixing lint errors across a project, resolving merge conflicts, updating dependencies, and writing release notes." https://code.claude.com/docs/en/overview (확인일 2026-10-31)
[^platforms]: Claude Code 공식 문서, 「Platforms and integrations」. "Claude Code runs the same underlying engine everywhere, but each surface is tuned for a different way of working." / "Visual review, parallel sessions, managed setup" / "Terminal workflows, scripting, remote servers" / "Working inside VS Code without switching to a terminal" / "Long-running tasks that don't need much steering, or work that should continue when you're offline" / "Starting and monitoring tasks while away from your computer" / "gives you the same engine with a graphical interface." / "You can mix surfaces on the same project." https://code.claude.com/docs/en/platforms (확인일 2026-10-31)
[^linux]: Claude Code 공식 문서, 「Claude Desktop on Linux (beta)」. "The desktop app on Linux gives you the same Chat, Cowork, and Claude Code experience as on macOS and Windows: parallel sessions, visual diff review, an integrated terminal and editor, and live app preview." https://code.claude.com/docs/en/desktop-linux (확인일 2026-10-31)
[^quickstart]: Claude Code 공식 문서, 「Get started with the desktop app」. "The desktop app includes Claude Code, so you don't need to install Node.js or the CLI to use the Code tab." https://code.claude.com/docs/en/desktop-quickstart (확인일 2026-10-31)
[^setup]: Claude Code 공식 문서, 「Advanced setup」. "Claude Code requires a Pro, Max, Ultra, Team, Enterprise, or Console account." / "The free claude.ai plan does not include Claude Code access." 약관 페이지(legal-and-compliance)는 무료 사용자도 함께 적고 있어 어긋나 보이지만, 이용 조건은 이 문서의 명시 문장을 따랐다. https://code.claude.com/docs/en/setup (확인일 2026-10-31)
[^desktop]: Claude Code 공식 문서, 「Desktop application」. "Click it to see your plan usage, which is shared across all your Claude Code surfaces." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^costs]: Claude Code 공식 문서, 「Manage costs effectively」. "The allowance is shared with Claude chat and Cowork" https://code.claude.com/docs/en/costs (확인일 2026-10-31)
[^auth]: Claude Code 공식 문서, 「Authentication」. "Claude Pro, Max, or Ultra subscription: log in with your claude.ai account." https://code.claude.com/docs/en/authentication (확인일 2026-10-31)
[^availability]: 요금제 이름이 바뀌었다. Ultra는 예전 Max 20x, Max는 예전 Max 5x의 새 이름이다. 옛 글에서 "Max 5x"를 보면 지금의 Max다. Claude Code 공식 문서, 「Feature availability」. "Ultra is the new name for the Max 20x plan, and Max is the new name for Max 5x." https://code.claude.com/docs/en/feature-availability (확인일 2026-10-31)
[^legal]: 다른 회사가 만든 서비스가 내 구독 로그인으로 대신 요청을 보내는 방식도 허용되지 않는다. Claude Code 공식 문서, 「Legal and compliance」. "Advertised usage limits for Pro, Max, and Ultra plans assume ordinary, individual usage of Claude Code and the Agent SDK." / "Anthropic does not permit third-party developers to offer Claude.ai login into their own applications, or to route requests through Free, Pro, Max, or Ultra plan credentials on behalf of their users." https://code.claude.com/docs/en/legal-and-compliance (확인일 2026-10-31)
