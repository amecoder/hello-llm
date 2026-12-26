# 6장. PR과 리뷰 — 합치기 전에 한 번 더 보기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: **PR**(Pull Request)은 내 브랜치에서 바꾼 내용을 `main`에 합치자고 **제안하는** 것입니다. 합치기 전에 함께 살펴보고 의견을 나눌 수 있습니다.
> 혼자 만들어도 리뷰는 합니다. AI 리뷰(`/code-review`)도 받되, **"문제 없음"이 안전하다는 뜻은 아닙니다. 합칠지는 내가 정합니다.**

이 장은 2026년 11월 1일에 확인한 GitHub·Claude Code 공식 문서를 바탕으로 썼습니다.

할 일 보드의 첫 화면을 다 만들었습니다. 직접 눌러 보니 잘 움직여요. 이제 완성이라고 해도 될까요? 만들 때는 놓쳤던 부분이 다시 읽을 때 보이기도 합니다. 이번에는 잠깐 만드는 일을 멈추고, 바꾼 내용을 살펴보겠습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## PR이란

할 일 보드에서 고친 곳을 친구에게 보여 주려 합니다. 화면만 보여 주면 무엇을 왜 바꿨는지 친구가 알기 어렵겠지요.

바꾼 내용에 설명을 붙여, 프로젝트에 반영하기 전에 함께 읽어 보면 어떨까요? 빠뜨린 곳을 찾거나 고칠 점을 이야기할 수 있습니다.

이렇게 내 브랜치에서 바꾼 내용을 다른 브랜치에 합치자고 제안하는 것이 PR입니다. PR을 만들었다고 곧바로 합쳐지는 것은 아니에요.

한 번에 바꾼 내용이 적으면 살펴보기도 쉽습니다. 무엇을 바꿨고 어떤 문제를 해결하는지 적어 보세요.

**PR은 바꾼 내용을 합치기 전에 검토하고 의견을 나누는 자리입니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**PR**은 한 브랜치에서 바꾼 내용을 다른 브랜치에 합치자고 제안하는 것입니다. 프로젝트에 반영하기 전에 내용을 검토하고 의견을 나눌 수 있습니다.[^pr]

:::

PR 화면에는 이런 탭이 있습니다.[^tabs]

| 탭 | 보여 주는 것 |
|---|---|
| Conversation | 설명·댓글·리뷰 |
| Commits | 브랜치에서 바꾼 기록 |
| Checks | 자동 테스트·빌드 결과(5장) |
| Files changed | 바뀐 내용과 리뷰어의 의견 |

출처: GitHub 공식 문서(일부만 옮김)[^tabs]

::: details 자세히 읽기 (눌러서 펼치기)

PR을 만들 때는 **무엇을 바꿨고 어떤 문제를 해결하는지** 적습니다.[^describe]

나중에 8장에서는 GitHub에 할 일이나 버그를 적어 두는 **이슈**를 씁니다. 이슈를 해결하는 PR이라면 설명에 `fixes #번호`처럼 정해진 표현을 써서 연결해 보세요. PR이 합쳐질 때 그 이슈도 자동으로 닫힙니다.[^describe] 지금은 이렇게 연결할 수 있다는 것만 알아 두면 됩니다.

**작은 PR은 리뷰하기 쉽고 합칠 때도 안전합니다.** 다른 사람에게 리뷰를 부탁하기 전에 먼저 직접 살펴보세요. 바뀐 내용을 읽으며 실수로 바꾼 곳은 없는지, 빌드와 테스트는 실행됐는지 확인합니다.[^small]

:::

Claude Code에게 PR을 만들어 달라고 할 수도 있습니다. 공식 문서에서는 Claude가 만든 PR을 제출하기 전에 직접 검토하고, **위험한 점도 짚어 달라고** 요청하라고 권합니다.[^risks]

```
first-board 브랜치로 PR을 만들어 줘. 제출하기 전에, 이 변경에서 위험할 수 있는 점을 먼저 짚어 줘.
```

<Quiz id="ch706-pr" />

## 혼자여도 리뷰한다

혼자 만들다 보니 봐 줄 사람도 나뿐입니다. 어디부터 다시 읽으면 좋을까요?

처음 만들기로 한 내용을 적은 SPEC.md를 옆에 놓아 보세요. 약속한 기능이 빠지지 않았는지, 제대로 작동하는지 확인하는 겁니다.

그런데 고칠 점을 찾다 보면 이름이나 글자 모양도 자꾸 눈에 들어옵니다. AI에게도 검토를 맡길 수 있지만, 문제를 찾아 달라고 하면 늘 무언가를 찾아내기 마련이에요.

그 의견을 모두 반영하다가는 필요 없는 것까지 덧붙일 수 있습니다. 이번에는 작동에 영향을 주는 문제에 집중해 보세요.

**리뷰는 고칠 거리를 늘리는 일이 아니라, 만들기로 한 것이 제대로 작동하는지 확인하는 일입니다.**

::: details 자세히 읽기 (눌러서 펼치기)

혼자 일할 때도 합치기 전에 일부러 시간을 내어 리뷰해 보세요. GitHub 튜토리얼은 이런 습관을 들이면 프로젝트를 잘 관리할 수 있고, 나중에 다른 사람과 함께 일하기도 수월해진다고 설명합니다.[^alone]

:::

리뷰를 마치면 다음 세 가지 중 하나를 고릅니다.[^decisions]

| 결정 | 뜻 |
|---|---|
| Comment | 의견만 남김 |
| Approve | 합칠 준비가 됨 |
| Request changes | 합치기 전에 고쳐야 함 |

출처: GitHub 공식 문서[^decisions]

::: details 자세히 읽기 (눌러서 펼치기)

리뷰할 때는 3장에서 쓴 **SPEC.md**를 기준으로 삼습니다. Claude Code 공식 모범 사례 문서에는 작업을 마친 뒤 다음과 같이 리뷰하는 예가 나옵니다.[^against-spec]

- **SPEC.md와 대조해** 요구한 내용을 모두 만들었는지 확인합니다.
- 제대로 작동하는 데 영향을 주는 문제만 보고합니다.
- 글자 모양이나 이름 짓기 같은 **스타일은 건너뜁니다.**

왜 스타일을 건너뛸까요? 문제를 찾으라고 하면 리뷰어는 **늘 무언가를 찾아냅니다.**[^always-finds] 이를 다 고치려다 보면 불필요한 내용까지 덧붙이게 됩니다. 제대로 작동하는지에 집중하면 꼭 고칠 문제만 남습니다.

:::

```
새 세션에서 지금 브랜치의 변경을 SPEC.md와 대조해 리뷰해 줘. 요구가 다 구현됐는지, 확인 기준마다 검사가 있는지 보고, 정확성에 영향을 주는 빈틈만 알려 줘. 스타일은 건너뛰어.
```

<Quiz id="ch706-review" />

## AI에게 리뷰받기

내가 만든 할 일 보드를 다시 읽어도 빠뜨린 곳이 있을 수 있습니다. AI에게도 한 번 봐 달라고 하면 어떨까요?

Claude Code에서는 `/code-review`를 입력하면 지금 브랜치에서 바꾼 내용을 살펴봅니다. 제대로 작동하는 데 문제가 되는 부분을 찾는 리뷰예요.

그런데 AI가 문제를 찾지 못했다면 바로 합쳐도 될까요? 버그나 보안 문제를 놓쳤을 수 있으므로, 그것만으로 안전하다고 볼 수는 없습니다.

새 대화를 열어 리뷰를 받으면 작업 중 나눈 대화에 영향을 받지 않고 살펴볼 수 있습니다. 그래도 마지막에는 내가 바뀐 내용을 직접 읽어야 해요.

**AI가 문제를 찾지 못했더라도, 합칠지는 사람이 확인하고 정합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude Code에는 리뷰 명령 `/code-review`가 있습니다. 작업 중인 세션에 입력하면 내 브랜치에서 바꾼 내용을 읽고, 제대로 작동하는 데 문제가 되는 부분을 찾아 대화로 알려 줍니다.[^local] 어느 요금제에서나 쓸 수 있습니다.[^plans]

예를 들어 첫 화면을 다 만든 뒤 입력창에 `/code-review`만 입력해 보세요. 따로 설명을 붙이지 않아도 지금 브랜치에서 바꾼 내용을 살펴봅니다.

**AI 리뷰에는 분명한 한계가 있습니다.**

- AI 리뷰는 버그나 보안 문제를 놓칠 수 있습니다. **문제를 찾지 못했다고 해서 오류가 없거나 안전하다는 뜻은 아닙니다.**[^miss]
- GitHub PR에 자동으로 리뷰를 다는 관리형 리뷰도 PR을 승인하거나 합치지 못하게 막지는 않습니다. **합칠지는 사람이 정합니다.**[^decide]

:::

::: details 자세히 (눌러서 펼치기)
- **사용량**: 리뷰도 내 세션 안에서 실행되므로, 세션에서 하는 다른 작업과 마찬가지로 내 요금제 사용량에 포함됩니다.[^usage]
- **데스크톱 앱**: 커밋하기 전에 입력창에 `/code-review`를 입력해 리뷰를 받을 수 있습니다.[^desktop-review] PR을 연 뒤에는 세션 정보 패널에서 PR과 자동 검사 상태를 볼 수 있습니다. 이 기능을 쓰려면 GitHub CLI(`gh`, GitHub을 명령어로 다루는 프로그램)가 설치돼 있고 로그인도 돼 있어야 합니다.[^monitor]
- **관리형 리뷰**: GitHub PR에 자동으로 리뷰를 다는 기능은 Team·Enterprise 요금제용입니다. 개인은 어느 요금제에서나 `/code-review`를 쓸 수 있습니다.[^plans]
:::

::: details 자세히 읽기 (눌러서 펼치기)

3단계에서 "쓴 사람과 확인하는 사람을 나눈다"를 배웠다면, 같은 Claude에게 맡기더라도 **새 세션**에서 리뷰를 받아 보세요. 작업하면서 나눈 대화에 영향을 받지 않고 살펴볼 수 있기 때문입니다.

:::

<Quiz id="ch706-ai-review" />

## 합치고 정리하기

리뷰를 마치고 검사도 통과했습니다. 이제 따로 작업한 내용을 프로젝트에 합칠 차례예요.

합치고 나니 작업하던 브랜치가 남았습니다. 지워도 될까요? 애써 만든 기록까지 없어질까 봐 망설여집니다.

걱정하지 않아도 됩니다. 무엇을 바꾸자고 했는지는 PR에서, 어떻게 고쳤는지는 커밋 기록에서 다시 살펴볼 수 있어요.

브랜치 정리는 검토를 끝내고 합친 다음에 합니다. 아래 흐름을 보며 지금 어느 단계까지 마쳤는지 짚어 보세요.

**합친 뒤 작업 브랜치를 지워도, PR과 변경 기록은 남습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

리뷰를 마치고 검사를 통과하면 PR을 **합칩니다**(Merge). GitHub flow의 마지막 단계는 브랜치를 지우는 일입니다. 브랜치를 지워도 **PR과 커밋 기록은 남으니** 걱정하지 않아도 됩니다.[^delete]

:::

![브랜치 → PR 열기 → 자동 검사(Checks)와 리뷰(나·AI). 고쳐야 하면(Request changes) 고친 뒤 다시 검사와 리뷰를 받는다. 통과하면 합치고(Merge) 브랜치를 지운다. 브랜치를 지워도 PR과 커밋 기록은 남는다](assets/ch706-pr-flow.svg)

::: details 자세히 읽기 (눌러서 펼치기)

나중에 함께 일하는 사람이 늘어나면 "승인이 있어야 합칠 수 있다" 같은 **보호 규칙**을 설정할 수 있습니다.[^protect] 혼자 연습하는 지금은 몰라도 됩니다.

:::

<Quiz id="ch706-merge" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[How to create a pull request in 4 min | GitHub for Beginners](https://www.youtube.com/watch?v=nCKdihvneS0)** · GitHub · PR을 만들고 리뷰받는 과정을 화면으로 보고 싶은 분 (2024년 8월, 4분)

<YouTube id="nCKdihvneS0" title="How to create a pull request in 4 min | GitHub for Beginners" />

## 직접 해 보기

1. `first-board` 브랜치가 GitHub에 올라가 있는지 확인해 보세요(4장). 저장소 첫 화면에서 **Pull requests** → **New pull request**를 누르고, 비교할 브랜치로 `first-board`를 고른 뒤 **Create pull request**를 누릅니다.[^create-pr] 제목과 설명에는 무엇을 왜 바꿨는지 적습니다.
2. PR을 만들기 전에는 Claude에게 위험한 점을 짚어 달라고 요청하세요.
3. 새 세션에서 SPEC.md와 대조해 리뷰해 달라고 요청하고, 제대로 작동하는 데 영향을 주는 문제만 고칩니다.
4. `/code-review`를 한 번 더 받고, 문제를 찾지 못했더라도 직접 Files changed 탭을 훑어보세요.
5. 검사를 통과하면 PR을 합치고 브랜치를 정리합니다.

**이어지는 과제**: 7장에서는 합친 할 일 보드를 GitHub Pages로 인터넷에 공개합니다.

## 정리

- PR은 합치기 전에 검토하고 의견을 나누는 자리입니다. 작게 만들고 무엇을 왜 바꿨는지 적은 뒤, 먼저 직접 살펴보세요.
- 혼자여도 리뷰는 합니다. SPEC.md를 기준으로 제대로 작동하는지 확인하고, 스타일은 건너뜁니다.
- `/code-review`는 어느 요금제에서나 쓸 수 있습니다. 문제를 찾지 못했다고 안전한 것은 아니며, 합칠지는 사람이 정합니다.
- 합친 뒤 브랜치를 지워도 PR과 커밋 기록은 남습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Pull Request(PR) | 풀 리퀘스트 | 브랜치에서 바꾼 내용을 합치자는 제안 |
| Review | 리뷰 | 합치기 전에 바뀐 내용을 검토하기 |
| Merge | 머지 | 브랜치에서 바꾼 내용을 합치기 |
| `/code-review` | 코드 리뷰 | Claude Code의 리뷰 명령 |

<ChapterDone :chapter="706" />

다음 장: [7장. 배포](07-deploy.md)

[^pr]: GitHub 공식 문서, 「About pull requests」. "A pull request proposes merging code changes from one branch into another. As a collaborative feature, pull requests give you a place to discuss and review work before it becomes part of a project." https://docs.github.com/en/pull-requests/get-started/about-pull-requests (확인일 2026-11-01)
[^tabs]: GitHub 공식 문서, 「About pull requests」. "**Checks** shows the results of automated tests, builds, and other validations." / "**Files changed** shows the diff that reviewers comment on." https://docs.github.com/en/pull-requests/get-started/about-pull-requests (확인일 2026-11-01)
[^describe]: GitHub 공식 문서, 「GitHub flow」. "When you create a pull request, include a summary of the changes and what problem they solve." / "If you link with a keyword, the issue will close automatically when the pull request merges." https://docs.github.com/en/get-started/using-github/github-flow (확인일 2026-11-01)
[^small]: GitHub 공식 문서, 「Helping others review your changes」. "Small, focused pull requests are easier to review and safer to merge." / "A self-review can include reading the diff, checking for accidental changes, and making sure relevant builds or tests have run." https://docs.github.com/en/pull-requests/concepts/helping-others-review-your-changes (확인일 2026-11-01)
[^risks]: Claude Code 공식 문서, 「Common workflows」. "Review Claude's generated PR before submitting and ask Claude to highlight potential risks or considerations." https://code.claude.com/docs/en/common-workflows (확인일 2026-11-01)
[^alone]: GitHub 공식 문서, 「Reviewing your proposed changes」. "Even when you work alone, a deliberate review builds a habit that keeps your software projects healthy and makes collaboration easier later." https://docs.github.com/en/get-started/start-your-journey/reviewing-your-proposed-changes (확인일 2026-11-01)
[^decisions]: GitHub 공식 문서, 「Quickstart for reviewing pull requests」. "**Approve** signals that the changes are ready to merge." / "**Request changes** flags feedback the author must address before merging." https://docs.github.com/en/pull-requests/get-started/reviewing-pull-requests-quickstart (확인일 2026-11-01)
[^against-spec]: 공식 예시는 이 리뷰를 하위 에이전트(subagent, Claude가 일을 따로 떼어 맡기는 또 다른 Claude)에게 맡기지만, 이 가이드는 새 세션으로 바꿔 씁니다. Claude Code 공식 문서, 「Best practices for Claude Code」. "use a subagent to review the rate limiter diff against SPEC.md, check every requirement is implemented and the listed edge cases have tests, report gaps that affect correctness and skip style" https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^always-finds]: Claude Code 공식 문서, 「Best practices for Claude Code」. "A reviewer that's asked to find problems will always find *something*." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^local]: Claude Code 공식 문서, 「Review locally with /code-review」. "Claude reviews the changes on your branch, looks for correctness bugs, and reports what it found in your conversation." https://code.claude.com/docs/en/code-review-local (확인일 2026-11-01)
[^usage]: Claude Code 공식 문서, 「Review locally with /code-review」. "The review runs in your own session, so it counts toward your plan's usage or API billing the same way the rest of the session does." https://code.claude.com/docs/en/code-review-local (확인일 2026-11-01)
[^desktop-review]: Claude Code 공식 문서, 「Desktop application」. "To have Claude review your changes before you commit, enter `/code-review` in the [prompt box](#use-the-prompt-box)." https://code.claude.com/docs/en/desktop (확인일 2026-11-01)
[^monitor]: Claude Code 공식 문서, 「Desktop application」. "After you open a pull request, it appears in the **Changes** card of the [session details panel](#see-session-details) with the status of its CI checks." / "PR monitoring requires the [GitHub CLI (`gh`)](https://cli.github.com/) to be installed and authenticated on your machine." https://code.claude.com/docs/en/desktop (확인일 2026-11-01)
[^miss]: Claude Code 공식 문서, 「Code Review」. "Code Review uses AI to review code and may miss bugs, security vulnerabilities, or other issues. A review with no findings doesn't mean your code is error-free or secure." https://code.claude.com/docs/en/code-review (확인일 2026-11-01)
[^decide]: Claude Code 공식 문서, 「Code Review」. "A review never approves or blocks the pull request, so the decision to merge stays with your team." https://code.claude.com/docs/en/code-review (확인일 2026-11-01)
[^plans]: Claude Code 공식 문서, 「Code Review」. "**Plans**: [Team and Enterprise](https://code.claude.com/docs/en/feature-availability.md)" / "Run [`/code-review`](https://code.claude.com/docs/en/code-review-local) in your Claude Code session on any plan, or [compare all the options](#compare-ways-to-get-a-review)." https://code.claude.com/docs/en/code-review (확인일 2026-11-01)
[^delete]: GitHub 공식 문서, 「GitHub flow」. "Don't worry about losing information. Your pull request and commit history will not be deleted." https://docs.github.com/en/get-started/using-github/github-flow (확인일 2026-11-01)
[^protect]: 보호 규칙은 기본으로 강제 덮어쓰기(force push, 기록을 억지로 덮어 올리기)와 브랜치 삭제를 막습니다. GitHub 공식 문서, 「About protected branches」. "By default, each branch protection rule disables force pushes to the matching branches and prevents the matching branches from being deleted." https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches (확인일 2026-11-01)
[^create-pr]: GitHub 공식 문서, 「Quickstart for pull requests」. "then click **New pull request**." / "For the **compare** branch, select the branch that contains your changes." / "Click **Create pull request**." https://docs.github.com/en/pull-requests/get-started/pull-request-quickstart (확인일 2026-11-01)
