# 1장. AI와 함께 만든다는 것 — SDLC 한눈에

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 앱이나 웹 페이지 같은 소프트웨어는 **계획 → 만들기 → 리뷰 → 확인 → 배포 → 운영**을 거쳐 세상에 나갑니다. 이 흐름을 SDLC라고 부릅니다.
> AI는 각 단계의 일을 도와줍니다. 하지만 **무엇을 만들지 정하고 결과를 확인하는 일은 사람 몫**입니다. 4단계에서는 이렇게 일을 나누는 법을 배웁니다.

파일과 바꾼 기록을 인터넷에 올려 함께 일하는 서비스가 GitHub입니다. 이 장은 2026년 11월 1일에 확인한 GitHub 공식 문서와 Claude Code 공식 문서를 바탕으로 썼습니다. 3단계에서 Claude Code·Codex·Antigravity로 폴더를 다뤄 본 독자를 위한 단계입니다. 아직 3단계를 보지 않았다면 [3단계 · Claude Code](../20-claude-code/)부터 보세요.

## SDLC란

레고를 만들 때는 무엇을 만들지 정합니다. 다 만든 뒤에는 빠진 곳이 없는지 살펴봅니다. 소프트웨어도 아이디어를 정하고, 만들고, 살펴보는 단계를 거칩니다. **처음 아이디어부터 실제로 돌아가는 소프트웨어까지** 거치는 단계입니다. 이를 SDLC(소프트웨어 개발 생애 주기, Software Development Life Cycle)라고 부릅니다.[^sdlc] GitHub은 이 과정을 여섯 단계로 나눕니다.

컴퓨터가 할 일을 적은 글을 코드라고 합니다. 아래 표에서 ‘합치기’는 바꾼 코드를 원래 코드에 더하거나 반영하는 일입니다.

| 단계 | 하는 일 | 이 가이드 |
|---|---|---|
| 계획(Plan) | 할 일을 적고 진행 상황 보기 | 3장 |
| 만들기(Create) | 코드를 쓰고 바꾼 내용 기록하기 | 4장 |
| 리뷰(Review) | 바꾼 내용을 보여 주고 의견 받기 | 6장 |
| 확인(Test) | 합치기 전에 자동으로 검사하기 | 5장 |
| 배포(Deploy) | 사람들이 쓰도록 내보내기 | 7장 |
| 운영(Operate) | 지켜보고 고쳐 나가기 | 8·9장 |

출처: GitHub 공식 문서(이 가이드의 정리)[^six]

표의 장 번호 순서가 조금 다릅니다. 이 가이드는 확인(5장)을 리뷰(6장)보다 먼저 다룹니다. 그래야 바꾼 내용을 살펴볼 때 확인 결과도 함께 볼 수 있습니다.[^operate]

![SDLC 여섯 단계가 고리처럼 이어진다: 계획(Plan, 3장) → 만들기(Create, 4장) → 확인(Test, 5장) → 리뷰(Review, 6장) → 배포(Deploy, 7장) → 운영(Operate, 8·9장) → 다시 계획. 이 가이드는 확인을 리뷰보다 먼저 다룬다](assets/ch701-sdlc-cycle.svg)

**처음부터 모든 단계를 다 쓸 필요는 없습니다.** 파일과 바꾼 기록을 두는 곳을 ‘저장소’라고 합니다. GitHub에 따르면 많은 사람이 저장소 하나와 할 일 몇 개로 시작합니다. 그리고 만드는 것이 커지는 만큼 일을 넓혀 갑니다.[^start-small] 이 가이드도 작은 웹 페이지 하나로 여섯 단계를 한 바퀴 돌아 봅니다.

<Quiz id="ch701-sdlc" />

## AI는 어떻게 일하나

숙제를 하려면 먼저 문제를 읽어야 합니다. AI도 일을 하려면 필요한 정보를 먼저 살펴봐야 합니다. 이 정보를 모으는 일을 ‘맥락 모으기’라고 합니다.

Claude Code는 맡은 일을 세 단계로 처리합니다. **맥락 모으기 → 행동하기 → 결과 확인하기**입니다.[^loop] 파일을 찾아 읽고 고칩니다. 그런 다음 제대로 됐는지 검사하는 테스트를 돌립니다. 이렇게 자기 일을 확인하는 과정이 반복됩니다.

3단계에서 써 본 **계획 모드**도 다시 중요해집니다. 계획 모드는 바로 고치지 않고 계획부터 보여 주는 방식입니다. Claude는 파일을 읽고 계획만 내놓습니다. 내가 허락하기 전에는 아무것도 고치지 않습니다.[^plan]

공식 문서가 소개하는 좋은 사용법도 살펴봅시다. 이 문서는 일이 기대대로 안 풀리는 대표 원인을 이렇게 꼽습니다.[^fail]

- **내 머릿속과 다른 것을 만들었다.** 저장소만 읽어서는 알 수 없는 정보가 빠졌기 때문입니다. → 3장 「기획과 명세」에서 다룹니다.
- **다 했다고 했는데 덜 됐다.** AI가 스스로 확인할 방법이 없었기 때문입니다. → 5장 「확인과 테스트」에서 다룹니다.

사람이 **필요한 정보와 제대로 됐는지 확인할 방법**을 주면 이런 일을 줄일 수 있습니다. 그래서 4단계에서는 코드를 짜는 법보다 다른 일에 집중합니다. **AI에게 무엇을 주고, 무엇을 돌려받아 확인할지**를 배웁니다.

![Claude Code는 맥락 모으기 → 행동하기 → 결과 확인하기를 돌고 다시 맥락 모으기로 돌아간다. 사람은 맥락 모으기에 정보(SPEC.md, 3장)를, 결과 확인하기에 확인 장치(5장)를 건넨다](assets/ch701-ai-loop.svg)

<Quiz id="ch701-ai" />

## 사람이 맡는 일

AI가 일을 도와줘도 사람이 꼭 맡아야 하는 일이 있습니다.

| 단계 | 사람이 맡는 일 |
|---|---|
| 계획 | 무엇을, 왜 만들지 정하기 |
| 만들기 | 계획을 읽고 허락하기 |
| 확인 | 실행한 명령과 나온 결과를 증거로 보고 판단하기 |
| 리뷰 | 합칠지 정하기 |
| 배포 | 공개해도 되는지 살피고 누르기 |

출처: 이 가이드의 정리(근거는 각 장의 각주)

AI가 제안한 코드와 명령은 실행해도 안전할까요? 공식 문서는 **허락하기 전에 살펴볼 책임이 사용자에게** 있다고 적습니다.[^responsible]

또 사람들이 쓰도록 공개하는 배포는 바깥 시스템에도 영향을 줍니다. 이런 행동은 Claude Code의 되감기(체크포인트)로 되돌릴 수 없습니다.[^no-checkpoint]

게임에서는 저장해 둔 지점으로 돌아갈 수 있습니다. Claude Code에도 요청을 보낼 때마다 자동으로 남는 저장 지점이 있습니다. 이것을 체크포인트라고 합니다. Claude가 고친 내 컴퓨터의 파일은 대부분 그 시점으로 되돌릴 수 있습니다.

다만 글로 컴퓨터에 일을 시키는 셸 명령이 바꾼 파일은 빠집니다. 다른 작업 대화인 세션에서 바꾼 파일도 빠집니다. 인터넷에 이미 공개한 것도 되돌아오지 않습니다. 그래서 바깥에 영향을 주는 행동일수록 사람이 확인하고 누릅니다.

<Quiz id="ch701-human" />

## 이 단계에서 만들 것

4단계의 「직접 해 보기」에서는 하나의 예제를 이어서 만듭니다. **3단계 정리도구가 만든 회의록에서 할 일을 모아 보여 주는 웹 페이지**입니다. 회의록은 회의에서 나눈 말을 적은 기록입니다. 이 페이지의 이름은 「모퉁이 카페 할 일 보드」입니다.

GitHub의 공식 입문 시리즈도 작은 웹사이트 하나를 끝까지 따라 만듭니다. **계획하고, 코드를 쓰고, 바꾼 내용을 살펴보고, 실제 웹사이트로 공개**합니다.[^journey] 이 가이드도 같은 순서를 따릅니다. 일을 도와줄 AI로는 3단계에서 익힌 Claude Code를 씁니다.

표에 낯선 말이 몇 개 나옵니다. 지금은 뜻만 가볍게 알아 두세요. 해당 장에서 차근차근 다룹니다.

- 함께 만드는 데 필요한 파일과 바꾼 기록을 인터넷에 올려 두는 서비스가 **GitHub**(깃허브)입니다.
- 그 파일과 기록을 두는 곳이 **저장소**(Repository)입니다. 프로젝트, 곧 함께 만드는 작업의 집입니다.
- "내가 바꾼 것을 합쳐 주세요" 하고 내미는 제안이 **PR**(Pull Request, 풀 리퀘스트)입니다.
- 저장소의 파일을 무료로 웹 페이지로 공개하는 기능이 **GitHub Pages**(깃허브 페이지스)입니다.

무엇을 만들지 적는 파일은 SPEC.md입니다. 숙제 글을 고칠 때 원본을 두고 사본에서 고쳐 볼 수 있습니다. 이처럼 원래 작업과 나누어 작업하는 갈래를 브랜치라고 합니다. 할 일이나 문제를 적어 두는 글은 이슈라고 합니다.

| 장 | 할 일 보드에서 하는 일 |
|---|---|
| 2 | GitHub에 저장소를 만듭니다 |
| 3 | 질문에 답하며 보여 줄 것을 정하고 SPEC.md를 씁니다 |
| 4 | 계획을 받고, 브랜치에서 첫 화면을 만듭니다 |
| 5 | 할 일 수가 맞는지 확인 장치를 만듭니다 |
| 6 | PR을 만들고 의견을 받습니다 |
| 7 | GitHub Pages로 공개합니다 |
| 8 | 다음에 고칠 것을 이슈로 적고 한 바퀴 더 돕니다 |
| 9 | 공개 전에 비밀값과 개인 정보를 살펴봅니다 |

출처: 이 가이드의 계획

비밀값은 다른 사람에게 알려지면 안 되는 값입니다. 공개 전에는 이런 값과 개인 정보가 들어 있는지 확인합니다.

**처음부터 완벽할 필요는 없습니다.** 한 장씩 따라가면 마지막에는 인터넷 주소가 붙은 내 페이지가 생깁니다.

## 정리

- SDLC는 아이디어부터 실제로 돌아가는 소프트웨어까지 거치는 단계입니다. GitHub은 계획·만들기·리뷰·확인·배포·운영 여섯 단계로 나눕니다.
- 처음부터 다 쓸 필요는 없습니다. 작게 시작해 넓혀 갑니다.
- Claude Code는 맥락 모으기 → 행동 → 결과 확인으로 일합니다. 필요한 정보나 확인할 방법이 없으면 일이 잘못되기 쉽습니다.
- 무엇을 만들지 정하고, 결과를 보고 판단하는 일은 사람 몫입니다. 바꾼 것을 합칠지, 사람들이 쓰도록 공개할지도 사람이 정합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| SDLC | 에스디엘씨 | 소프트웨어를 생각해 내고 만들어 돌보기까지의 단계 |
| Repository | 리포지토리 | 만드는 데 필요한 파일과 바꾼 기록을 두는 곳(저장소) |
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
