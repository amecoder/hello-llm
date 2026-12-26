# 1장. AI와 함께 만든다는 것 — SDLC 한눈에

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 소프트웨어는 **계획 → 만들기 → 리뷰 → 확인 → 배포 → 운영**을 거쳐 세상에 나갑니다. 이 흐름을 SDLC라고 부릅니다.
> AI는 각 단계에서 일을 도와주지만, **무엇을 만들지 정하고 결과를 확인하는 일은 사람 몫**입니다. 4단계에서는 이렇게 역할을 나누는 법을 배웁니다.

이 장은 2026년 11월 1일에 확인한 GitHub 공식 문서와 Claude Code 공식 문서를 바탕으로 썼습니다. 3단계에서 Claude Code·Codex·Antigravity로 폴더를 다뤄 봤다면 따라올 수 있습니다. 아직 3단계를 보지 않았다면 [3단계 · Claude Code](../20-claude-code/)부터 보세요.

모퉁이 카페 회의가 끝났습니다. 회의록은 남았는데, 누가 무슨 일을 하기로 했는지 찾으려면 다시 읽어야 해요. 할 일만 모아 보여 주는 페이지가 있으면 좋겠습니다. AI와 함께 그 페이지를 만들어 직원들이 쓰게 하려면 어디서부터 시작하면 될까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## SDLC란

카페 할 일 페이지에 무엇을 넣을지 적어 봅니다. 담당자와 할 날짜가 보이면 좋겠어요. 이제 화면을 만들면 끝일까요?

만든 것을 살펴보고, 제대로 작동하는지 확인해야 합니다. 직원들이 쓰도록 공개한 뒤에도 불편한 점을 고쳐야 하고요. 소프트웨어를 만들 때 거치는 이 전체 과정을 SDLC(소프트웨어 개발 생애 주기)라고 부릅니다.

단계가 많아 보여도 처음부터 다 쓸 필요는 없어요. 프로젝트 파일과 변경 기록을 모아 두는 곳을 "저장소"라고 하는데, 저장소 하나와 할 일 몇 개로 시작해도 됩니다.

**작게 시작하고, 프로젝트가 커지는 만큼 필요한 단계를 늘려 가면 됩니다.**

::: details 자세히 읽기 (눌러서 펼치기)

소프트웨어를 만들 때는 **처음 아이디어를 떠올린 순간부터 실제로 작동하기까지** 여러 단계를 거칩니다. 이 과정을 SDLC(소프트웨어 개발 생애 주기, Software Development Life Cycle)라고 부릅니다.[^sdlc] GitHub은 이 과정을 여섯 단계로 나눕니다.

| 단계 | 하는 일 | 이 가이드 |
|---|---|---|
| 계획(Plan) | 할 일을 적고 진행 상황 살피기 | 3장 |
| 만들기(Create) | 코드를 쓰고 변경을 기록하기 | 4장 |
| 리뷰(Review) | 변경을 제안하고 의견 받기 | 6장 |
| 확인(Test) | 합치기 전에 자동으로 검사하기 | 5장 |
| 배포(Deploy) | 사람들이 쓰도록 내보내기 | 7장 |
| 운영(Operate) | 지켜보고 고쳐 나가기 | 8·9장 |

출처: GitHub 공식 문서(이 가이드의 정리)[^six]

표를 보면 장 번호가 순서대로 나오지 않습니다. 이 가이드는 확인(5장)을 리뷰(6장)보다 먼저 다루는데, 리뷰할 때 확인 결과도 함께 보기 위해서입니다.[^operate]

![SDLC 여섯 단계가 고리처럼 이어진다: 계획(Plan, 3장) → 만들기(Create, 4장) → 확인(Test, 5장) → 리뷰(Review, 6장) → 배포(Deploy, 7장) → 운영(Operate, 8·9장) → 다시 계획. 이 가이드는 확인을 리뷰보다 먼저 다룬다](assets/ch701-sdlc-cycle.svg)

**처음부터 모든 단계를 다 쓸 필요는 없습니다.** GitHub도 많은 사람이 저장소 하나와 할 일 몇 개로 시작해, 프로젝트가 커지면 필요한 단계를 늘려 간다고 설명합니다.[^start-small] 이 가이드에서도 작은 웹 페이지 하나를 만들며 여섯 단계를 한 번씩 거쳐 봅니다.

:::

<Quiz id="ch701-sdlc" />

## AI는 어떻게 일하나

할 일은 다섯 개인데 카페 페이지에는 네 개만 보입니다. AI가 다 만들었다고 말해도 이런 일이 생길 수 있어요. AI는 왜 하나가 빠진 걸 알아채지 못했을까요?

스스로 확인할 방법이 없으면 끝난 것처럼 보이는 데서 멈출 수 있기 때문입니다.

Claude Code는 필요한 파일을 읽고, 내용을 고치고, 결과를 확인하는 일을 반복합니다. 이때 회의록의 할 일 수와 화면에 나온 수를 견줄 방법이 있으면 빠진 일을 찾는 데 도움이 됩니다.

무엇을 만들지 알려 주는 것만큼, 제대로 만들었는지 확인할 방법을 마련하는 것도 중요해요.

**AI에게 일을 맡길 때는 잘됐는지 확인할 방법도 함께 주세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude Code는 **맥락 모으기 → 행동하기 → 결과 확인하기**라는 세 단계를 반복하며 맡은 일을 처리합니다.[^loop] 필요한 파일을 찾아 읽고, 내용을 고친 뒤, 테스트를 돌려 제대로 했는지 확인하는 일까지 여기에 들어갑니다.

3단계에서 써 본 **계획 모드**도 여기서 다시 중요해집니다. 계획 모드에서 Claude는 파일을 읽고 계획만 내놓습니다. 내가 승인하기 전에는 아무것도 고치지 않습니다.[^plan]

공식 문서에서 소개하는 활용 요령을 보면, 일이 기대대로 풀리지 않는 대표적인 이유로 다음을 꼽습니다.[^fail]

- **내가 생각한 것과 다른 것을 만들었다.** 저장소만 읽어서는 알 수 없는 정보를 알려 주지 않았기 때문입니다. → 3장 「기획과 명세」에서 다룹니다.
- **다 했다고 했는데 덜 됐다.** AI가 스스로 확인할 방법이 없었기 때문입니다. → 5장 「확인과 테스트」에서 다룹니다.

사람이 **필요한 정보와 확인할 수단**을 마련해 주면 이런 일을 줄일 수 있습니다. 그래서 4단계에서는 코드를 짜는 법보다 **AI에게 무엇을 알려 주고, 어떤 결과를 받아 확인할지**를 배웁니다.

![Claude Code는 맥락 모으기 → 행동하기 → 결과 확인하기를 돌고 다시 맥락 모으기로 돌아간다. 사람은 맥락 모으기에 정보(SPEC.md, 3장)를, 결과 확인하기에 확인 장치(5장)를 건넨다](assets/ch701-ai-loop.svg)

:::

<Quiz id="ch701-ai" />

## 사람이 맡는 일

카페 할 일 페이지가 완성돼 갑니다. 이제 직원들에게 주소를 알려 주고 싶어요. AI가 준비됐다고 하면 바로 공개해도 될까요?

먼저 원하던 페이지인지 살펴보세요. 무엇을 검사했고 어떤 결과가 나왔는지도 봐야 합니다. 바꾼 내용을 기존 파일에 합칠지, 인터넷에 공개할지는 사람이 정합니다.

처음에 무엇을 왜 만들지 정했던 사람도 나였지요. 마지막에 결과를 보고 써도 될지 판단하는 사람도 나입니다. 한번 공개하면 Claude Code에서 이전 상태로 되돌리는 기능을 써도 공개가 취소되지는 않으니 더 잘 살펴야 해요.

**AI가 작업을 도와줘도, 결과를 확인하고 승인할 책임은 사람에게 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

AI가 일을 도와줘도 사람이 꼭 맡아야 하는 부분이 있습니다.

| 단계 | 사람이 맡는 일 |
|---|---|
| 계획 | 무엇을, 왜 만들지 정하기 |
| 만들기 | 계획을 읽고 승인하기 |
| 확인 | 증거(명령과 출력)를 보고 판단하기 |
| 리뷰 | 합칠지 결정하기 |
| 배포 | 공개해도 되는지 판단하고 실행하기 |

출처: 이 가이드의 정리(근거는 각 장의 각주)

공식 문서에도 제안된 코드와 명령이 안전한지 **승인 전에 검토할 책임은 사용자에게** 있다고 나옵니다.[^responsible] 또 배포처럼 외부 시스템에 영향을 주는 작업은 Claude Code의 되감기(체크포인트)로 되돌릴 수 없습니다.[^no-checkpoint]

체크포인트는 요청을 보낼 때마다 자동으로 남는 저장 지점입니다. 게임에서 저장해 둔 지점으로 돌아가듯, Claude가 고친 내 컴퓨터의 파일은 대부분 그 시점으로 되돌릴 수 있습니다. 다만 셸 명령이나 다른 세션이 바꾼 파일은 제외됩니다. 인터넷에 이미 공개한 것도 이 기능으로 되돌릴 수 없으니, 외부에 영향을 주는 작업일수록 사람이 확인하고 실행해야 합니다.

:::

<Quiz id="ch701-human" />

## 이 단계에서 만들 것

4단계의 「직접 해 보기」에서는 「모퉁이 카페 할 일 보드」라는 예제를 장마다 이어서 만듭니다. **3단계 정리도구가 만든 회의록에서 할 일을 모아 보여 주는 웹 페이지**입니다.

GitHub의 공식 입문 시리즈도 작은 웹사이트 하나를 끝까지 따라 만드는 방식입니다. **계획하고, 코드를 쓰고, 변경을 리뷰한 뒤, 실제 웹사이트로 배포**합니다.[^journey] 이 가이드도 같은 순서를 따르며, AI 도구로는 3단계에서 익힌 Claude Code를 씁니다.

아래 표에는 낯선 말이 몇 개 나옵니다. 각 장에서 차근차근 다룰 테니 지금은 뜻만 가볍게 알아 두세요.

- **GitHub**(깃허브): 프로젝트 파일과 변경 기록을 인터넷에 올려 두고 함께 일하는 서비스
- **저장소**(Repository): 프로젝트 파일과 변경 기록을 모아 두는 곳
- **PR**(Pull Request, 풀 리퀘스트): "내가 바꾼 것을 합쳐 주세요"라고 요청하는 변경 제안
- **GitHub Pages**(깃허브 페이지스): 저장소의 파일을 무료로 웹 페이지로 공개해 주는 기능

| 장 | 할 일 보드에서 하는 일 |
|---|---|
| 2 | GitHub에 저장소를 만든다 |
| 3 | 무엇을 보여 줄지 묻는 질문에 답하고 SPEC.md를 쓴다 |
| 4 | 계획을 받고, 브랜치에서 첫 화면을 만든다 |
| 5 | 할 일 수가 맞는지 확인하는 기능을 만든다 |
| 6 | PR을 만들고 리뷰받는다 |
| 7 | GitHub Pages로 공개한다 |
| 8 | 다음에 개선할 점을 이슈로 적고 과정을 한 번 더 거친다 |
| 9 | 공개 전에 비밀값과 개인 정보를 점검한다 |

출처: 이 가이드의 계획

**처음부터 완벽할 필요는 없습니다.** 한 장씩 따라가면 마지막에는 인터넷 주소가 붙은 내 페이지가 생깁니다.

## 정리

- SDLC는 아이디어를 떠올린 때부터 실제로 작동하는 소프트웨어를 만들기까지 거치는 단계입니다. GitHub은 계획·만들기·리뷰·확인·배포·운영 여섯 단계로 나눕니다.
- 처음부터 모든 단계를 다 쓸 필요는 없습니다. 작게 시작해 넓혀 가면 됩니다.
- Claude Code는 맥락 모으기 → 행동 → 결과 확인을 반복하며 일합니다. 필요한 정보가 빠졌거나 스스로 확인할 방법이 없으면 일이 기대대로 풀리지 않기 쉽습니다.
- 무엇을 만들지 정하고, 증거를 보고 판단하고, 합치고 배포할지 결정하는 일은 사람 몫입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| SDLC | 에스디엘씨 | 소프트웨어가 아이디어에서 운영까지 거치는 단계 |
| Repository | 리포지토리 | 프로젝트 파일과 변경 기록을 두는 곳(저장소) |
| Deploy | 디플로이 | 만든 것을 사람들이 쓰도록 내보내기(배포) |
| Plan mode | 플랜 모드 | 고치기 전에 계획만 보여 주는 Claude Code의 방식 |

<ChapterDone :chapter="701" />

다음 장: [2장. GitHub 저장소 만들기](02-repository.md)

[^sdlc]: GitHub 공식 문서, 「What is GitHub?」. "The software development life cycle describes the stages a software project moves through, from the first idea to running code in production." https://docs.github.com/en/get-started/start-your-journey/what-is-github (확인일 2026-11-01)
[^six]: GitHub 공식 문서, 「What is GitHub?」. "Track your work, set milestones, and organize long-term projects." / "Write and store code, develop new features safely, and create a clear timeline of your changes." / "Suggest changes to your project, discuss your updates with reviewers, and apply feedback." / "Automate checks to validate every change before it merges." / "Ship software with automated deployment workflows and release management." / "Monitor applications, manage dependencies, and find and fix security issues." https://docs.github.com/en/get-started/start-your-journey/what-is-github (확인일 2026-11-01)
[^start-small]: GitHub 공식 문서, 「What is GitHub?」. "You do not need to use every stage at once. Many people start with a repository and a few issues, then expand their use of the platform as their project grows." https://docs.github.com/en/get-started/start-your-journey/what-is-github (확인일 2026-11-01)
[^loop]: Claude Code 공식 문서, 「How Claude Code works」. "When you give Claude a task, it works through three phases: **gather context**, **take action**, and **verify results**." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-01)
[^plan]: Claude Code 공식 문서, 「Common workflows」. "For changes you want to review before they touch disk, switch to plan mode. Claude reads files and proposes a plan but makes no edits until you approve." https://code.claude.com/docs/en/common-workflows (확인일 2026-11-01)
[^fail]: Claude Code 공식 문서, 「Best practices for Claude Code」. "It's missing information it can't get from reading the repo." / "Claude said it was done and it wasn't quite, usually because it had no way to check its own work." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^responsible]: Claude Code 공식 문서, 「Security」. "You're responsible for reviewing proposed code and commands for safety before approval." https://code.claude.com/docs/en/security (확인일 2026-11-01)
[^no-checkpoint]: Claude Code 공식 문서, 「How Claude Code works」. "Actions that affect remote systems (databases, APIs, deployments) can't be checkpointed." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-01)
[^operate]: 「운영」은 GitHub에서 감시·부품 관리·보안까지 넓은 뜻입니다. 이 가이드는 이슈로 개선하기(8장)와 안전(9장)까지만 다룹니다.
[^journey]: GitHub 공식 문서, 「Creating a repository for your project on GitHub」. "By the end of the journey, you'll plan work, write code, review changes, and deploy your code to a live website." https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github (확인일 2026-11-01)
