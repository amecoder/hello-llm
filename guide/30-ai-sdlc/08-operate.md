# 8장. 운영과 개선 — 이슈로 다음 바퀴 돌기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 공개한 뒤에 고칠 점이 보이면 기록해 둡니다. 이 기록을 **이슈**(Issue)라고 합니다. 이슈 하나가 다음 작업의 계획이 됩니다.
> 바꾼 내용을 합쳐 달라는 요청인 PR에 `fixes #번호`를 적습니다. 그러면 PR을 합칠 때 그 이슈가 **자동으로 닫힙니다.** 공개한 뒤의 일이 다음 계획으로 이어집니다.

이 장은 2026년 11월 1일에 확인한 GitHub 공식 문서를 바탕으로 썼습니다. GitHub 화면은 영어 기준으로 적었습니다.

## 이슈란

가족 여행을 준비할 때 할 일을 적어 둡니다. 무엇을 할지 의논하고, 어디까지 했는지도 살펴봅니다. GitHub에서는 이런 기록을 **이슈**라고 합니다.[^issue] 프로그램의 잘못된 동작인 버그를 알릴 수 있습니다. 새 기능이나 아이디어도 적습니다. 이 밖에도 적어 두거나 이야기할 것은 무엇이든 담습니다. 앞서 3단계에서는 함께 나눈 이야기를 회의록에 적었습니다. 그때 "다음에 논의할 것"을 남겼듯이, 이슈에도 다음에 이야기할 것을 적습니다.

이슈는 PR과 이어집니다. 이슈나 PR에서 다른 이슈를 언급하면 서로 연결됩니다. PR에 `fixes` 같은 정해진 단어를 쓰면, 합칠 때 **관련 이슈가 자동으로 닫힙니다.**[^close] fixes는 고친다는 뜻입니다.

```
fixes #이슈번호
```

이슈 번호는 제목 옆에 `#2`처럼 붙어 있습니다. 여기서 #은 이슈 번호 앞에 붙이는 표시입니다. 6장에서 PR을 하나 만들었다면 첫 이슈가 1번이 아닐 수 있습니다. 그래서 번호는 꼭 화면에서 확인하세요.

제목에는 만들 기능을 적습니다. 설명에는 만들고 싶은 것을 몇 줄 적으면 됩니다.[^first-issue] 제목은 "기한 지난 할 일을 빨간색으로"처럼 씁니다. 설명은 "기한이 오늘보다 앞선 할 일은 글자를 빨간색으로 보여 주면 좋겠다"처럼 씁니다.

<Quiz id="ch708-issue" />

## 라벨과 보드로 정리하기

공책에 과목별 이름표를 붙이면 찾기 쉽습니다. 이슈도 늘어나면 이름표로 나눕니다. 이 이름표가 **라벨**입니다. 파일과 작업 기록을 모아 두는 곳을 저장소라고 합니다. 새 저장소에는 기본 라벨이 들어 있습니다.[^labels]

| 라벨 | 뜻 |
|---|---|
| bug | 예상하지 못한 문제 |
| enhancement | 새 기능 요청 |
| documentation | 문서 고치기 |

출처: GitHub 공식 문서(일부만 옮김)[^labels]

숙제 목록을 표로 만들면 끝낸 일을 살펴보기 쉽습니다. GitHub에도 이슈·PR과 이어진 표와 보드가 있습니다. 앞으로의 계획을 그림으로 보여 주는 로드맵도 있습니다. 이를 **프로젝트**(Projects)라고 합니다.[^projects] GitHub 공식 문서에는 보드 사용법을 따라 해 보는 안내가 있습니다. 그 안내에 나온 보드는 세로 칸마다 일의 단계를 나타냅니다. 할 일(Todo) → 진행 중(In Progress) → 완료(Done)로 옮기며 어디까지 했는지 봅니다.[^board]

**처음부터 다 쓸 필요는 없습니다.** 1장에서 본 것처럼, 많은 사람이 저장소 하나와 이슈 몇 개로 시작합니다. 이슈가 늘어 한눈에 보기 어려워지면 라벨과 보드를 써도 늦지 않습니다.

<Quiz id="ch708-labels" />

## 한 바퀴 더 돌기

한 바퀴가 끝나면 다음에 만들 기능을 **새 이슈로** 적습니다. 이렇게 다음 작업을 시작합니다. 보드를 쓴다면 일을 시작할 때 그 이슈를 진행 중(In Progress)으로 옮깁니다.[^next-cycle] 보드가 없어도 이슈만으로 충분합니다.

앞의 3~7장에서 배운 흐름을 이슈 하나로 다시 따라가 보세요.

1. **계획**: 이슈에 무엇을 바꿀지 적습니다. 필요하면 만들 내용과 기준을 적은 SPEC.md에 확인 기준을 한 줄 더합니다(3장).
2. **만들기**: 작업 공간을 따로 나눈 새 브랜치에서 만듭니다. 먼저 계획을 세우는 계획 모드로 계획을 받습니다(4장).
3. **확인**: 잘 작동하는지 검사하는 확인 장치를 돌립니다. 검사 결과로 증거를 받습니다. **기존 검사도 모두 통과해야** 합니다(5장).
4. **리뷰**: PR에 `fixes #번호`를 적습니다. 바꾼 내용을 살펴보는 리뷰를 받습니다(6장).
5. **배포**: 합치면 웹 페이지를 공개하는 Pages에 다시 게시됩니다(7장).

![새 이슈 → 1. 계획(이슈에 바꿀 것 적기) → 2. 만들기(새 브랜치에서 계획 받고 만들기) → 3. 확인(확인 장치 돌리고 증거 받기) → 4. 리뷰(PR에 fixes #번호) → 5. 배포(합치면 Pages에 다시 게시) → 다음 기능은 다시 새 이슈로](assets/ch708-next-cycle.svg)

Claude Code에게 이슈를 그대로 넘길 수도 있습니다.

```
GitHub 이슈 #<이슈 번호>의 내용을 읽고, SPEC.md에 확인 기준을 한 줄 더한 뒤 계획부터 세워 줘. 아직 파일은 고치지 마.
```

Claude가 이슈를 읽지 못한다고 하면, 이슈 제목과 내용을 복사해 요청에 붙여 넣으세요. 그 방법이 가장 확실합니다.

<Quiz id="ch708-cycle" />

## 릴리스는 나중에

만든 프로그램을 더 많은 사람이 내려받아 쓰도록 묶을 수 있습니다. 이렇게 묶어 내놓는 것을 **릴리스**(Release)라고 합니다.[^release] 내려받아 설치하는 프로그램에는 중요합니다. 하지만 웹 페이지 하나짜리 할 일 보드에는 꼭 필요하지 않습니다. 이런 것이 있다는 것만 알아 두세요.

## 직접 해 보기

1. `cafe-todo-board` 저장소 첫 화면에서 **Issues**를 누릅니다. 이어서 **New issue**를 눌러 새 이슈를 만듭니다.[^new-issue] 제목은 "기한 지난 할 일을 빨간색으로"로 적습니다. 라벨은 `enhancement`로 정합니다. 다음에 할 일을 남기는 것입니다.
2. 이슈 내용을 Claude Code에 넘깁니다. SPEC.md에 확인 기준을 한 줄 더하고 계획부터 받습니다. 무엇을 만들지 먼저 정하기 위해서입니다.
3. 새 브랜치에서 만듭니다. 확인 장치로 새 기준과 기존 기준이 모두 통과하는지 증거를 받습니다. 원래 되던 기능도 잘되는지 살펴보세요.
4. 이슈 제목 옆의 번호를 확인합니다. PR 설명에 `fixes #이슈번호`를 적습니다. 합칠 때 이슈가 자동으로 닫히게 하는 글입니다. 리뷰한 뒤 합칩니다.
5. 이슈가 자동으로 닫혔는지 확인합니다. Pages에 바뀐 화면이 나오는지도 확인합니다.

**이어지는 과제**: 9장에서는 누구나 볼 수 있는 공개 저장소를 다룹니다. 비밀번호 같은 비밀값과 개인 정보가 들어가지 않게 지키는 법을 정리합니다.

## 정리

- 이슈에는 할 일과 의논할 내용을 적습니다. 어디까지 했는지도 살펴봅니다. 고칠 점과 버그를 적어 다음 바퀴를 시작합니다.
- PR에 `fixes #이슈번호`를 쓰면 합칠 때 이슈가 자동으로 닫힙니다. 번호는 화면에서 확인합니다.
- 라벨(bug·enhancement·documentation)과 보드(Todo → In Progress → Done)는 이슈가 늘면 씁니다.
- 다음 바퀴도 계획 → 만들기 → 확인 → 리뷰 → 배포로 이어집니다. 기존 검사도 계속 통과해야 합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Issue | 이슈 | 할 일·버그·아이디어와 진행 상황을 적는 기록 |
| Label | 라벨 | 이슈와 PR을 나누는 이름표 |
| Project | 프로젝트 | 이슈·PR과 이어진 표·보드·로드맵(앞으로의 계획을 보여 주는 그림) |
| Release | 릴리스 | 내려받아 쓸 수 있게 묶어 내놓은 것 |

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
