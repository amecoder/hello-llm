# 6장. PR과 리뷰 — 합치기 전에 한 번 더 보기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 따로 작업하는 공간인 브랜치에서 바꾼 내용을 중심 브랜치인 `main`에 합치자고 제안합니다. 이것을 **PR**(Pull Request)이라고 합니다. 합치기 전에 함께 이야기하고 살펴볼 수 있습니다.
> 혼자 만들어도 바꾼 내용을 살펴보는 리뷰를 합니다. AI 리뷰(`/code-review`)도 받습니다. 하지만 **"문제 없음"이 안전하다는 뜻은 아닙니다. 합칠지는 내가 정합니다.**

이 장은 2026년 11월 1일에 확인한 GitHub·Claude Code 공식 문서를 바탕으로 썼습니다.

## PR이란

함께 레고를 만든다고 생각해 보세요. 따로 만든 부분을 붙이기 전에 잘 맞는지 살펴봅니다. 코드도 따로 작업하는 공간인 브랜치에서 바꾼 뒤 합칠 수 있습니다.

한 브랜치에서 바꾼 내용을 다른 브랜치에 합치자고 제안하는 것이 **PR**입니다. 프로젝트에 넣기 전에 이야기하고 살펴볼 자리를 줍니다.[^pr]

PR 화면에는 내용을 나누어 보여 주는 탭이 있습니다.[^tabs]

| 탭 | 보여 주는 것 |
|---|---|
| Conversation | 설명·댓글·리뷰 |
| Commits | 브랜치가 바뀐 과정 |
| Checks | 자동 검사·실행 준비 결과(5장) |
| Files changed | 바뀐 내용·검토 의견 |

출처: GitHub 공식 문서(일부만 옮김)[^tabs]

PR을 만들 때는 **무엇을 바꿨고 어떤 문제를 푸는지** 적습니다.[^describe]

8장에서는 할 일이나 코드의 오류를 GitHub에 적어 둡니다. 이 기록을 **이슈**라고 합니다. 이슈를 해결하는 PR이라면 설명에 `fixes #번호` 같은 정해진 말을 적어 연결하세요. 그러면 PR이 합쳐질 때 그 이슈도 자동으로 닫힙니다.[^describe] 지금은 이렇게 연결할 수 있다는 것만 알아 두세요.

**PR이 작으면 살펴보기 쉽고 합치기 안전합니다.** 다른 사람에게 맡기기 전에 먼저 직접 살펴보세요. 바뀐 내용을 읽고 실수로 바꾼 곳이 없는지 봅니다. 실행할 수 있게 준비하는 빌드와 오류를 찾는 테스트가 돌았는지도 확인합니다.[^small]

Claude Code에게 PR을 만들어 달라고 할 수도 있습니다. 공식 문서는 제출 전에 Claude가 만든 PR을 살펴보라고 권합니다. **위험한 점도 짚어 달라고** 해 보세요.[^risks]

```
first-board 브랜치로 PR을 만들어 줘. 제출하기 전에, 이 변경에서 위험할 수 있는 점을 먼저 짚어 줘.
```

<Quiz id="ch706-pr" />

## 혼자여도 리뷰한다

숙제를 다 한 뒤 빠뜨린 답이 없는지 읽어 보곤 합니다. 코드도 합치기 전에 다시 살펴봅니다. 이 과정을 **리뷰**라고 합니다.

GitHub 안내서는 **혼자 일해도** 리뷰하는 습관을 권합니다. 프로젝트를 잘 유지하고, 나중에 다른 사람과 함께 일하기도 쉬워지기 때문입니다.[^alone]

리뷰는 세 가지 결정 중 하나로 끝납니다.[^decisions]

| 결정 | 뜻 |
|---|---|
| Comment | 의견만 남김 |
| Approve | 합칠 준비가 됨 |
| Request changes | 합치기 전에 고쳐야 함 |

출처: GitHub 공식 문서[^decisions]

리뷰할 때는 3장에서 만들 것을 적어 둔 **SPEC.md**를 기준으로 삼습니다. Claude Code 공식 안내서는 다 만든 뒤 이렇게 살펴보는 예를 듭니다.[^against-spec]

- **SPEC.md와 비교해** 만들기로 한 것을 모두 만들었는지 봅니다.
- 제대로 작동하는 데 영향을 주는 빠진 부분만 알립니다.
- 글자 모양이나 이름을 짓는 방식인 **스타일은 건너뜁니다.**

왜 스타일을 건너뛸까요? 문제를 찾으라고 하면 검토하는 사람이나 AI는 **늘 무언가를 찾아냅니다.**[^always-finds] 그래서 그것을 다 고치다 보면 불필요하게 바꾼 부분이 늘어납니다. 예를 들어 잘 작동하는 코드의 이름까지 바꾸는 것입니다. 제대로 작동하는지만 보면 꼭 고칠 것에 집중할 수 있습니다.

```
새 세션에서 지금 브랜치의 변경을 SPEC.md와 대조해 리뷰해 줘. 요구가 다 구현됐는지, 확인 기준마다 검사가 있는지 보고, 정확성에 영향을 주는 빈틈만 알려 줘. 스타일은 건너뛰어.
```

<Quiz id="ch706-review" />

## AI에게 리뷰받기

Claude Code에는 리뷰 명령 `/code-review`가 있습니다. 작업 중인 대화 공간인 세션에서 입력해 보세요. 내 브랜치에서 바꾼 내용을 읽고, 제대로 작동하지 않을 만한 곳을 대화로 알려 줍니다.[^local] 어느 요금제에서나 쓸 수 있습니다.[^plans]

예를 들어 첫 화면을 다 만든 뒤 입력창에 `/code-review`만 입력하면 됩니다. 따로 설명을 붙이지 않아도 지금 브랜치에서 바꾼 내용을 봅니다.

**AI 리뷰에는 분명한 한계가 있습니다.**

- AI 리뷰는 코드 오류인 버그나 보안 문제를 놓칠 수 있습니다. **찾은 문제가 없다고 오류가 없거나 안전하다는 뜻은 아닙니다.**[^miss]
- GitHub PR에 자동으로 의견을 다는 기능도 있습니다. 이를 관리형 리뷰라고 합니다. 앞의 명령은 작업 중인 대화에서 결과를 알려 줍니다. 관리형 리뷰는 GitHub PR에 의견을 남깁니다. 하지만 PR을 합쳐도 된다고 허락하거나 막지는 않습니다. **합칠지는 사람이 정합니다.**[^decide]

::: details 자세히 (눌러서 펼치기)
- **사용량**: 리뷰도 내 세션 안에서 진행됩니다. 그래서 다른 대화나 작업처럼 내 요금제 사용량에 포함됩니다.[^usage]
- **데스크톱 앱**: 바뀐 내용을 기록으로 남기는 커밋 전에 리뷰를 받을 수 있습니다. 입력창에 `/code-review`를 입력하세요.[^desktop-review] PR을 연 뒤에는 세션 정보 패널에서 PR과 자동 검사 상태를 볼 수 있습니다. 이 기능을 쓰려면 GitHub CLI가 설치되고 로그인돼 있어야 합니다. CLI는 글로 명령을 적어 프로그램을 다루는 방식을 뜻합니다. GitHub CLI(`gh`)는 GitHub을 그렇게 다루는 프로그램입니다.[^monitor]
- **관리형 리뷰**: GitHub PR에 자동으로 리뷰를 다는 기능은 Team·Enterprise 요금제용입니다. 개인은 어느 요금제에서나 `/code-review`를 씁니다.[^plans]
:::

3단계에서 "쓴 사람과 확인하는 사람을 나눈다"를 배웠다면, 같은 Claude라도 **새 세션**에서 리뷰하게 해 보세요. 새 대화에서 보면 만들 때 나눈 이야기에 덜 끌려가기 때문입니다.

<Quiz id="ch706-ai-review" />

## 합치고 정리하기

리뷰를 마치고 자동 검사 같은 확인 장치를 통과하면 PR을 **합칩니다**(Merge). GitHub flow라는 작업 흐름의 마지막에는 브랜치를 지웁니다. 바꾼 내용을 기록으로 남기는 일을 커밋이라고 합니다. 브랜치를 지워도 **PR과 커밋 기록은 남으니** 걱정하지 않아도 됩니다.[^delete]

![브랜치 → PR 열기 → 자동 검사(Checks)와 리뷰(나·AI). 고쳐야 하면(Request changes) 고친 뒤 다시 검사와 리뷰를 받는다. 통과하면 합치고(Merge) 브랜치를 지운다. 브랜치를 지워도 PR과 커밋 기록은 남는다](assets/ch706-pr-flow.svg)

나중에 함께 일하는 사람이 늘어나면 **보호 규칙**을 둘 수 있습니다. 예를 들어 "허락을 받아야 합칠 수 있다"는 규칙입니다.[^protect] 혼자 연습하는 지금은 몰라도 됩니다.

<Quiz id="ch706-merge" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상에서 톱니바퀴 모양의 설정을 누르세요. 자막에서 **자동 번역 → 한국어**를 고르면 한국어 자막이 나옵니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[How to create a pull request in 4 min | GitHub for Beginners](https://www.youtube.com/watch?v=nCKdihvneS0)** · GitHub · PR을 만들고 리뷰받는 과정을 화면으로 보고 싶은 분 (2024년 8월, 4분)

<YouTube id="nCKdihvneS0" title="How to create a pull request in 4 min | GitHub for Beginners" />

## 직접 해 보기

1. `first-board` 브랜치가 GitHub에 올라가 있는지 확인하세요(4장). 프로젝트 파일을 모아 둔 저장소의 첫 화면을 엽니다. **Pull requests** → **New pull request**를 차례로 누르세요. 비교할 브랜치로 `first-board`를 고른 뒤 **Create pull request**를 누릅니다.[^create-pr] 제목과 설명에는 무엇을 왜 바꿨는지 적으세요.
2. PR을 만들기 전에는 Claude에게 위험한 점을 짚어 달라고 하세요.
3. 새 세션에서 SPEC.md와 비교한 리뷰를 받으세요. 제대로 작동하는 데 영향을 주는 문제만 고칩니다.
4. `/code-review`로 한 번 더 리뷰를 받으세요. 찾은 문제가 없어도 Files changed 탭을 직접 살펴보세요. AI가 놓친 문제가 있을 수 있기 때문입니다.
5. 확인 장치를 통과하면 PR을 합치세요. 그 뒤 브랜치를 지워 정리합니다.

**이어지는 과제**: 7장에서는 합친 할 일 보드를 GitHub Pages로 인터넷에 공개합니다.

## 정리

- PR은 합치기 전에 이야기하고 살펴보는 자리입니다. 작게 만들고 무엇을 왜 바꿨는지 적으세요. 먼저 직접 살펴보는 것도 잊지 마세요.
- 혼자여도 리뷰합니다. SPEC.md를 기준으로 제대로 작동하는 데 필요한 부분만 고칩니다. 스타일은 건너뜁니다.
- `/code-review`는 어느 요금제에서나 씁니다. 찾은 문제가 없어도 안전하다는 뜻은 아닙니다. 합칠지는 사람이 정합니다.
- 합친 뒤 브랜치를 지워도 PR과 커밋 기록은 남습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Pull Request(PR) | 풀 리퀘스트 | 브랜치에서 바꾼 내용을 합치자는 제안 |
| Review | 리뷰 | 합치기 전에 바뀐 내용 살펴보기 |
| Merge | 머지 | 브랜치에서 바꾼 내용을 합치기 |
| `/code-review` | 코드 리뷰 | Claude Code에 리뷰를 시키는 명령 |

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
