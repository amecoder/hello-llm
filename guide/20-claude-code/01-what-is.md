# 1장. Claude Code는 무엇이고 어디서 쓰나 — 채팅과 다른 점, 쓰는 곳, 요금제

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Claude Code는 **내 컴퓨터의 폴더를 직접 읽고, 파일을 고치는** Claude입니다. 컴퓨터에 할 일을 글로 알려 주는 **명령도 실행합니다.** 채팅처럼 답을 복사해 붙이는 대신, 일을 맡기고 결과를 살펴봅니다.
> 쓰려면 **돈을 내는 구독**(Pro·Max·Ultra·Team·Enterprise)이 필요합니다. 이 단계는 컴퓨터에 설치해 쓰는 **데스크톱 앱**부터 시작합니다. 처음에는 명령어를 글자로 입력하는 창인 터미널 없이 배웁니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 기능과 메뉴 이름은 자주 바뀝니다.

## 채팅과 무엇이 다른가

2단계에서 쓴 ChatGPT나 Claude 같은 채팅 서비스는 **묻고 답을 받는** 곳이었습니다. 답에 나온 글을 내가 복사해서 파일에 붙여 넣었습니다.

공부 필기를 정리한다고 생각해 보세요. 채팅에서는 정리된 답을 받아 내가 파일로 옮깁니다. **Claude Code는 내 컴퓨터의 폴더에서 직접 일합니다.** 폴더를 읽고, 파일을 고치고, 명령을 실행합니다.[^overview] 원하는 일을 평소 쓰는 말로 설명하면 됩니다. 그러면 방법을 계획하고 여러 파일에서 일합니다. 일이 잘 됐는지도 확인합니다.[^overview]

| | 채팅(2단계) | Claude Code(3단계) |
|---|---|---|
| 일하는 곳 | 대화창 안 | 내 컴퓨터의 폴더 |
| 파일 | 내가 올리고 답을 붙여 넣음 | Claude가 직접 읽고 고침 |
| 여러 단계 일 | 내가 한 단계씩 이어 줌 | 스스로 계획 → 작업 → 확인 |
| 내가 할 일 | 답을 읽고 옮기기 | 맡기고 바뀐 내용 살피기 |

출처: 이 가이드에서 비교한 내용입니다. 공식 문서가 채팅과 직접 비교한 것은 아닙니다.[^overview]

![채팅과 Claude Code 비교: 채팅은 메모를 올리고 물으면 대화창에 답이 나오고, 그 답을 내가 복사해 파일에 붙여 넣는다. Claude Code는 할 일을 맡기면 내 컴퓨터의 폴더에서 계획 → 작업 → 확인을 스스로 이어 가고, 나는 바뀐 내용을 검토한다](assets/ch401-chat-vs-code.svg)

이처럼 여러 단계를 스스로 이어 가는 AI를 **에이전트**(Agent)라고 부릅니다. 공식 문서도 Claude Code를 "에이전트형 코딩 도구"(agentic coding tool)라고 부릅니다. 여러 단계를 스스로 진행하며 프로그램을 만드는 도구라는 뜻입니다.[^overview]

Claude 데스크톱 앱에는 채팅(Chat), **Cowork**, Claude Code(**Code** 탭)가 함께 있습니다. 탭은 앱 안에서 화면을 골라 여는 곳입니다.[^linux] 이 단계에서는 **Code** 탭을 다룹니다.
Cowork도 Claude에게 일을 통째로 맡기는 기능입니다. 2단계 Claude 가이드에서 배웁니다. 그 장을 읽지 않았어도 이 단계를 따라올 수 있습니다([2단계 Claude 9장](../10-claude/09-cowork.md)).

<Quiz id="ch401-what" />

## 무엇을 맡길 수 있나

이름에는 프로그램을 만드는 글인 "코드"가 들어갑니다. 하지만 하는 일은 결국 **폴더 안의 파일을 읽고 고치는 것**입니다.[^overview] 공식 문서에서는 개발자가 하는 일을 예로 듭니다.[^overview] 개발자가 아니라면 이 목록은 가볍게 읽고 넘어가도 됩니다.

- 기능 만들기, 프로그램이 잘못 움직이는 문제인 버그 고치기
- 버그가 생기면 오류를 알리는 글을 붙여 넣거나 문제를 말로 설명하기
- 프로그램이 제대로 움직이는지 살피는 검사인 테스트 쓰기
- 여러 파일에서 정해진 작성 규칙에 어긋난 곳인 형식 오류 고치기
- 바뀐 점을 알리는 글인 릴리스 노트 쓰기

마지막 세 가지는 반복 작업의 예입니다.

**이 가이드는 코드 대신 메모 파일이 든 폴더로 연습합니다.** 회의 메모·공부 필기·하루를 돌아보며 쓴 메모를 넣습니다. 그러면 **내가 정한 모양**으로 회의록·공부 노트·한 주를 돌아보는 글이 나옵니다. 이런 「내 방식대로 정리해 주는 도구」를 3단계 내내 조금씩 만들어 갑니다. 처음에는 이렇게 요청합니다.

```
inbox 폴더의 회의 메모를 읽고 회의록으로 정리해 줘. 결정한 것 / 할 일(담당·기한) / 다음에 논의할 것 세 부분으로 나누고, notes 폴더에 새 파일로 저장해 줘. 원본 메모는 고치지 마.
```

채팅이었다면 메모를 올려야 했습니다. 받은 답도 새 파일에 붙여 넣어 저장해야 했습니다. Claude Code는 폴더를 직접 읽고 회의록 파일을 만듭니다. 그래서 나는 **만들어진 파일이 맞는지 살펴보면** 됩니다.

메모를 정리할 때는 어떤 모양으로 정리할지도 중요합니다. 글을 줄여 주는 서비스 중에는 정해진 방식으로 정리해 주는 것도 있습니다. Claude Code에서는 **내가 원하는 정리 방식을 파일에 적어 둘 수 있습니다.** 예를 들어 "할 일은 담당·기한을 꼭 나눠라"라고 적습니다. 누가 할지와 언제까지 할지를 나누라는 뜻입니다. 그래서 매번 다시 설명하지 않아도 됩니다. 그 방법은 6·7장에서 배웁니다.

다만 **파일을 직접 고치는 만큼 조심할 것도 늘어납니다.** 그래서 무엇을 허락할지 정하는 법([4장](04-permissions-undo.md))을 꼭 배웁니다. 바뀐 내용을 확인하는 법도 함께 배웁니다.

<Quiz id="ch401-tasks" />

## 어디서 쓰나

Claude Code는 여러 곳에서 씁니다. 어디서 쓰든 일을 처리하는 핵심 프로그램은 같습니다. 이를 **엔진**이라고 부릅니다. 쓰는 곳에 맞게 화면만 다릅니다.[^platforms] 데스크톱·터미널·웹처럼 Claude Code를 쓰는 화면을 Surface(서피스)라고 부릅니다.

| 쓰는 곳 | 알맞은 때 |
|---|---|
| **데스크톱 앱**(Code 탭) | 파일에서 고친 부분 확인, 맡긴 일들을 나란히 보기, 간단한 설정 |
| 터미널(CLI) | 글로 명령하기, 일을 자동으로 돌리기 |
| VS Code 같은 편집기 | 코드를 쓰는 화면에서 바로 일하기 |
| 웹(클라우드) | 오래 걸리거나 컴퓨터를 꺼도 이어질 일 |
| 휴대폰 | 밖에서 일을 시작하고 지켜보기 |

출처: Claude Code 공식 문서[^platforms]

터미널은 명령어를 글자로 입력하는 창입니다. CLI는 이처럼 글로 컴퓨터를 다루는 방식을 줄여 쓴 영어입니다. 클라우드는 내 컴퓨터 밖에 있는 컴퓨터를 빌려 쓰는 방식입니다.

글을 쓰고 고칠 때는 워드 같은 프로그램을 씁니다. 코드를 쓰고 고칠 때도 전용 프로그램을 씁니다. 이를 코드 편집기라고 하며, VS Code가 그중 하나입니다.

**이 가이드는 데스크톱 앱부터 시작합니다.** 공식 문서도 터미널을 쓰고 싶지 않다면 데스크톱 앱을 안내합니다. 같은 엔진을 버튼과 메뉴가 보이는 화면에서 쓸 수 있습니다.[^platforms] 데스크톱 앱에는 Claude Code가 들어 있습니다. 그래서 Claude Code를 따로 설치할 필요가 없습니다.[^quickstart]

같은 일을 여러 곳에서 섞어 써도 됩니다.[^platforms] 터미널은 10장에서, 웹·휴대폰은 8장에서 다룹니다.

<Quiz id="ch401-where" />

## 무엇이 필요한가 — 요금제

**Claude Code는 무료 플랜으로는 쓸 수 없습니다.** Pro, Max, Ultra, Team, Enterprise 같은 유료 구독이 필요합니다. 또는 개발자가 쓰는 Console(API) 계정을 쓸 수 있습니다. 개발자는 자기가 만든 프로그램에서 Claude에게 일을 시킬 수 있습니다. 이때 프로그램과 Claude를 이어 주는 방식을 API라고 합니다. Console(API) 계정은 이렇게 Claude를 쓰기 위한 계정입니다.[^setup] 개인 구독(Pro·Max·Ultra)은 claude.ai 계정으로 로그인합니다.[^auth]

- 요금과 쓸 수 있는 양은 2단계 Claude 가이드에 정리했습니다. ChatGPT 가이드로 2단계를 읽었다면, 구독 전에 그 부분만 열어 보세요([2단계 Claude 1장](../10-claude/01-getting-started.md#요금제-한눈에-보기)).[^availability]
- 데스크톱·터미널 등 **Claude Code를 쓰는 모든 곳의 사용량을 합쳐 셉니다.**[^desktop] Team·Enterprise는 채팅·Cowork의 사용량도 함께 셉니다.[^costs]
- 이렇게 쓸 수 있는 양의 최대치를 사용 한도라고 합니다. 요금제 광고에 나온 사용 한도는 **한 사람이 일반적인 방식으로 쓸 때**를 기준으로 합니다.[^legal] 여기서 말하는 ‘일반적인 방식’이 정확히 어느 정도인지는 이 장에서 설명하지 않습니다.

어떤 요금제가 맞는지는 써 보며 정해도 됩니다. 얼마나 썼는지 보는 법은 9장에서 다룹니다.

<Quiz id="ch401-plan" />

## 이 단계에서 배우는 순서

| 장 | 배우는 것 |
|---|---|
| [2장](02-install.md) | 데스크톱 앱 설치, 첫 일 맡기기 |
| 3장 | 화면 둘러보기 |
| 4~5장 | 허락하기, 되돌리기, 잘 맡기기 |
| 6~7장 | 작업 규칙 적어 두기, 기능 넓히기 |
| 8~9장 | 여러 일 함께 하기·클라우드·예약, 비용과 안전 |
| 10장 | 터미널에서 쓰기 |
| 11~12장 | 직접 해 볼 과제, 전문가처럼 쓰기 |

처음부터 다 알 필요는 없습니다. 2장에서 작은 일 하나를 맡겨 보는 것으로 충분합니다.

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. 한국어 자막으로 보려면 YouTube 영상의 설정(톱니바퀴)을 누르세요. 이어서 자막을 누르고 **자동 번역 → 한국어**를 고르세요. 영상은 이 페이지 안에서 바로 재생됩니다.

**[What is Claude Code?](https://www.youtube.com/watch?v=fl1DSmwQKKY)** · Claude · Claude Code가 채팅과 무엇이 다른지 짧게 보고 싶은 분께 알맞습니다. 영상은 터미널 화면입니다. 이 가이드는 데스크톱 앱부터 시작합니다 (2026년 5월, 3분)

<YouTube id="fl1DSmwQKKY" title="What is Claude Code?" />

## 직접 해 보기

1. claude.ai에 로그인해 지금 내 요금제를 확인해 보세요. 무료라면 구독한 뒤에 이 단계의 실습을 할 수 있습니다.
2. 내 컴퓨터에서 Claude에게 맡길 "폴더 일"을 하나 적어 보세요. 흩어진 메모를 한 파일로 모으는 일도 좋습니다.
3. 그 일을 채팅으로 했다면 몇 번 복사해 붙여 넣었을지 세어 보세요. Claude Code가 대신 해 줄 일을 알 수 있습니다.

**이어지는 과제**: 매주 정리하는 것을 하나 골라 보세요. 회의록·수업 필기·한 주를 돌아보는 글도 좋습니다. 어떤 모양으로 정리하고 싶은지 세 줄로 적어 두세요. 예를 들면 "결정한 것 / 할 일(담당·기한) / 다음에 논의할 것"입니다. 2장에서는 연습 메모로 첫 정리를 맡깁니다. 11장에서는 내 메모로 해 봅니다.

## 정리

- Claude Code는 내 컴퓨터의 폴더를 직접 읽습니다. 파일을 고치고 명령도 실행합니다. 여러 단계를 스스로 이어 가는 에이전트형 도구입니다.
- 채팅에서는 받은 답을 내가 옮깁니다. Claude Code에는 일을 맡기고 결과가 맞는지 살펴봅니다.
- 데스크톱 앱·터미널·편집기·웹·휴대폰에서 같은 핵심 프로그램을 씁니다. 이 단계는 데스크톱 앱부터 배웁니다.
- Pro·Max·Ultra·Team·Enterprise 구독이 필요합니다. 무료 플랜으로는 쓸 수 없습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Claude Code | 클로드 코드 | 내 컴퓨터의 폴더에서 직접 일하는 Claude |
| Agent | 에이전트 | 여러 단계를 스스로 이어 가며 일하는 AI |
| Code 탭 | 코드 탭 | 데스크톱 앱에서 Claude Code를 여는 곳 |
| CLI | 씨엘아이 | 명령어를 글자로 입력해 쓰는 방식 |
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
