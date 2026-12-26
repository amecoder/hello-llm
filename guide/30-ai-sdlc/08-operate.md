# 8장. 운영과 개선 — 이슈로 다음 바퀴 돌기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 공개한 뒤에 떠오른 개선점과 발견한 버그는 **이슈**(Issue)로 적어 둡니다. 이슈 하나가 다음에 할 일을 계획하는 출발점이 됩니다.
> PR에 `fixes #번호`처럼 정해진 단어를 쓰면, PR을 합칠 때 그 이슈가 **자동으로 닫힙니다.** 이렇게 운영 중에 발견한 문제가 다음 기획으로 이어집니다.

이 장은 2026년 11월 1일에 확인한 GitHub 공식 문서를 바탕으로 썼습니다. GitHub 화면은 영어 기준으로 적었습니다.

카페에서 쓸 할 일 보드를 공개했습니다. 막상 써 보니 기한이 지난 일도 다른 일과 똑같이 보여 놓치기 쉽습니다. 처음 만들 때는 미처 몰랐던 불편이지요. 이제 이 발견을 다음에 고칠 일로 남겨 보겠습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 이슈란

할 일 보드에서 기한 지난 일이 빨간색으로 보이면 좋겠다는 생각이 들었습니다. 지금 바로 고칠 시간이 없다면 어디에 적어 둘까요?

GitHub 저장소에 앞으로 할 일을 기록해 두면 됩니다. 제목에는 바꿀 것을, 설명에는 원하는 모습을 적어요. 이 기록을 이슈라고 합니다.

수정을 마친 뒤에는 코드 변경을 합쳐 달라는 요청인 PR에 이슈 번호를 적어 연결할 수 있습니다. 여기에 정해진 단어를 함께 쓰면 이슈를 자동으로 닫을 수도 있어요.

**PR에 fixes #이슈번호를 적으면, PR을 합칠 때 그 이슈도 자동으로 닫힙니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**이슈**는 앞으로 할 일을 적어 두는 기록입니다. 여기에 의견을 나누고 진행 상황도 남깁니다.[^issue] 버그 신고부터 새 기능, 아이디어까지 무엇이든 담을 수 있습니다. 3단계의 회의록에 "다음에 논의할 것"을 적었던 것과 비슷합니다.

이슈는 PR과도 이어집니다. 이슈나 PR에서 다른 이슈를 언급하면 서로 연결됩니다. 또 PR에 `fixes` 같은 정해진 단어를 쓰면 PR을 합칠 때 **관련 이슈가 자동으로 닫힙니다.**[^close]

:::

```
fixes #이슈번호
```

이슈 번호는 이슈 제목 옆에 `#2`처럼 붙어 있습니다. 6장에서 PR을 하나 만들었다면 첫 이슈가 1번이 아닐 수 있으니, 꼭 화면에서 확인하세요.

::: details 자세히 읽기 (눌러서 펼치기)

이슈를 만들 때는 제목에 만들 기능을 적고, 설명에 원하는 내용을 몇 줄 쓰면 됩니다.[^first-issue] 예를 들어 제목은 "기한 지난 할 일을 빨간색으로", 설명은 "기한이 오늘보다 앞선 할 일은 글자를 빨간색으로 보여 주면 좋겠다"처럼 씁니다.

:::

<Quiz id="ch708-issue" />

## 라벨과 보드로 정리하기

할 일 보드를 쓰다 보니 적어 둔 이슈가 늘었습니다. 버튼이 안 눌리는 문제도 있고, 기한 지난 일을 빨갛게 보여 달라는 부탁도 있어요.

둘 다 고칠 일이지만 종류는 다르지요. 이슈에 종류를 표시하는 라벨을 붙이면 구별하기 쉽습니다. 버튼이 안 눌리는 문제에는 bug를, 새 기능 요청에는 enhancement를 붙여요. 둘 다 새 저장소에 처음부터 들어 있는 기본 라벨입니다.

어디까지 했는지도 보고 싶다면 이슈를 할 일, 진행 중, 완료로 나눠 보드에 모을 수 있습니다. 다만 이슈가 몇 개뿐이라면 보드는 아직 만들지 않아도 괜찮아요.

**라벨과 보드는 이슈가 늘어 한눈에 보기 어려울 때 써도 됩니다.**

::: details 자세히 읽기 (눌러서 펼치기)

이슈가 늘어나면 **라벨**을 붙여 종류별로 나눌 수 있습니다. 새 저장소에는 기본 라벨이 들어 있습니다.[^labels]

:::

| 라벨 | 뜻 |
|---|---|
| bug | 예상치 못한 문제 |
| enhancement | 새 기능 요청 |
| documentation | 문서 개선 |

출처: GitHub 공식 문서(일부만 옮김)[^labels]

::: details 자세히 읽기 (눌러서 펼치기)

이슈와 PR을 표나 보드, 로드맵으로 모아 볼 수도 있습니다. 이 기능을 **프로젝트**(Projects)라고 합니다.[^projects] 튜토리얼에 나오는 보드는 일의 단계에 따라 열을 나눕니다. 이슈를 할 일(Todo) → 진행 중(In Progress) → 완료(Done)로 옮기면 어디까지 진행됐는지 볼 수 있습니다.[^board]

**처음부터 다 쓸 필요는 없습니다.** 1장에서 본 것처럼, 많은 사람이 저장소 하나와 이슈 몇 개로 시작합니다. 라벨과 보드는 이슈가 늘어 한눈에 보기 어려워지면 써도 늦지 않습니다.

:::

<Quiz id="ch708-labels" />

## 한 바퀴 더 돌기

기한 지난 일을 빨갛게 보여 주도록 고쳤습니다. 화면에서 색이 바뀌는 것을 봤다면 확인이 끝난 걸까요?

할 일을 새로 넣거나 완료로 바꾸는 기능도 여전히 잘되는지 봐야 합니다. 새 기능을 만드는 동안 예전 기능이 잘못 바뀌었을 수 있으니까요.

이번에도 이슈 하나를 골라 계획하고, 만들고, 확인하고, 검토를 받은 뒤 공개합니다. 확인할 때는 새로 정한 기준뿐 아니라 전에 쓰던 검사도 모두 통과하는지 살펴보세요.

**새 기능을 확인할 때는 예전 기능도 여전히 잘되는지 함께 확인해야 합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

한 바퀴가 끝나면 다음에 만들 기능을 **새 이슈로** 적고 다시 시작합니다. 보드를 쓴다면 일을 시작할 때 그 이슈를 진행 중(In Progress)으로 옮깁니다.[^next-cycle] 보드가 없어도 이슈만으로 충분합니다.

:::

이슈 하나를 골라 앞의 3~7장에서 배운 순서대로 진행해 보세요.

1. **계획**: 이슈에 무엇을 바꿀지 적습니다. 필요하면 SPEC.md에 확인 기준을 한 줄 더합니다(3장).
2. **만들기**: 새 브랜치에서 계획 모드로 계획을 받은 뒤 만듭니다(4장).
3. **확인**: 확인 장치를 돌리고 증거를 받습니다. **기존 검사도 모두 통과해야** 합니다(5장).
4. **리뷰**: PR에 `fixes #번호`를 적고 리뷰를 받습니다(6장).
5. **배포**: PR을 합치면 Pages에 다시 게시됩니다(7장).

![새 이슈 → 1. 계획(이슈에 바꿀 것 적기) → 2. 만들기(새 브랜치에서 계획 받고 만들기) → 3. 확인(확인 장치 돌리고 증거 받기) → 4. 리뷰(PR에 fixes #번호) → 5. 배포(합치면 Pages에 다시 게시) → 다음 기능은 다시 새 이슈로](assets/ch708-next-cycle.svg)

Claude Code에게 이슈를 그대로 넘길 수도 있습니다.

```
GitHub 이슈 #<이슈 번호>의 내용을 읽고, SPEC.md에 확인 기준을 한 줄 더한 뒤 계획부터 세워 줘. 아직 파일은 고치지 마.
```

Claude가 이슈를 읽지 못한다고 하면, 이슈 제목과 내용을 복사해 요청에 붙여 넣으세요. 그 방법이 가장 확실합니다.

<Quiz id="ch708-cycle" />

## 릴리스는 나중에

프로그램을 더 많은 사람이 내려받아 쓸 수 있도록 묶어 배포하는 것을 **릴리스**(Release)라고 합니다.[^release] 내려받아 설치하는 프로그램에는 중요하지만, 웹 페이지 하나짜리 할 일 보드에는 꼭 필요하지 않습니다. 지금은 이런 것이 있다는 것만 알아 두세요.

## 직접 해 보기

1. `cafe-todo-board` 저장소 첫 화면에서 **Issues** → **New issue**로 새 이슈를 만드세요.[^new-issue] 제목에는 "기한 지난 할 일을 빨간색으로"라고 적고, 라벨은 `enhancement`를 고르세요.
2. 이슈 내용을 Claude Code에 넘기고, SPEC.md에 확인 기준을 한 줄 더한 뒤 계획부터 받아 보세요.
3. 새 브랜치에서 만들고, 확인 장치를 돌려 새 기준과 기존 기준을 모두 통과했는지 확인할 수 있는 증거를 받으세요.
4. 이슈 제목 옆의 번호를 확인하고, PR 설명에 `fixes #이슈번호`를 적으세요. 리뷰한 뒤 합칩니다.
5. 이슈가 자동으로 닫혔는지, Pages에 바뀐 화면이 나오는지 확인하세요.

**이어지는 과제**: 9장에서는 공개 저장소에 비밀값과 개인 정보가 들어가지 않도록 지키는 법을 정리합니다.

## 정리

- 이슈에는 할 일을 계획하고 논의한 내용과 진행 상황을 기록합니다. 개선점과 버그를 이슈로 적으면 다음에 할 일을 시작할 수 있습니다.
- PR에 `fixes #이슈번호`를 쓰면 합칠 때 이슈가 자동으로 닫힙니다. 번호는 화면에서 확인하세요.
- 라벨(bug·enhancement·documentation)과 보드(Todo → In Progress → Done)는 이슈가 늘어나면 쓰세요.
- 다음에도 계획 → 만들기 → 확인 → 리뷰 → 배포 순서로 진행합니다. 기존 검사도 계속 통과해야 합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Issue | 이슈 | 할 일·버그·아이디어를 적고 진행 상황을 살피는 기록 |
| Label | 라벨 | 이슈와 PR을 종류별로 나누는 표시 |
| Project | 프로젝트 | 이슈·PR을 모아 보는 표·보드·로드맵 |
| Release | 릴리스 | 내려받아 쓸 수 있게 묶어 배포한 것 |

<ChapterDone :chapter="708" />

다음 장: [9장. 안전과 책임](09-safety.md)

[^issue]: GitHub 공식 문서, 「About issues」. "You can create issues in your repository to plan, discuss, and track work." https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues (확인일 2026-11-01)
[^close]: GitHub 공식 문서, 「About issues」. "Mentioning an issue in another issue or pull request will create references between them and using keywords, like `fixes:`, in your pull requests will automatically close the associated issues." https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues (확인일 2026-11-01)
[^first-issue]: GitHub의 입문 튜토리얼도 계획 단계에서 이렇게 첫 이슈를 만듭니다. GitHub 공식 문서, 「Planning your work」. "In the **Add a title** field, type `Display a list of starred repositories`." https://docs.github.com/en/get-started/start-your-journey/planning-your-work (확인일 2026-11-01)
[^labels]: GitHub 공식 문서, 「Managing labels」. "GitHub provides default labels in every new repository." / "`bug` | Indicates an unexpected problem or unintended behavior" / "`documentation` | Indicates a need for improvements or additions to documentation" / "`enhancement` | Indicates new feature requests" https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels (확인일 2026-11-01)
[^projects]: GitHub 공식 문서, 「About Projects」. "A project is an adaptable table, board, and roadmap that integrates with your issues and pull requests on GitHub to help you plan and track your work effectively at the user or organization level." https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects (확인일 2026-11-01)
[^board]: GitHub 공식 문서, 「Planning your work」. "The board's columns represent stages of your work. As you make progress, move each item to show its status." https://docs.github.com/en/get-started/start-your-journey/planning-your-work (확인일 2026-11-01)
[^next-cycle]: GitHub 공식 문서, 「Reviewing your proposed changes」. "If you have more features to build, create new issues and move them to **In Progress** when you start the next cycle." https://docs.github.com/en/get-started/start-your-journey/reviewing-your-proposed-changes (확인일 2026-11-01)
[^release]: GitHub 공식 문서, 「About releases」. "Releases are deployable software iterations you can package and make available for a wider audience to download and use." https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases (확인일 2026-11-01)
[^new-issue]: GitHub 공식 문서, 「Planning your work」. "On the main page of your `stargazers-log` repository, click **Issues**." / "Click **New issue**." https://docs.github.com/en/get-started/start-your-journey/planning-your-work (확인일 2026-11-01)
