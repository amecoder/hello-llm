# 5장. 확인과 테스트 — 확인 장치를 주고 증거를 받기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: AI는 **일이 끝나 보이면** 멈춥니다. 정말 끝났는지 알려 줄 **확인 장치**를 주세요. 그러면 AI가 스스로 고치고 다시 확인합니다.
> 그리고 "다 통과했어요"라는 말 대신 **증거**를 받으세요. 실행한 명령과 그 결과로 나온 글, 또는 화면입니다.

이 장은 2026년 11월 1일에 확인한 Claude Code·GitHub 공식 문서를 바탕으로 썼습니다. 여기서 단계는 장 번호가 아니라 가이드의 큰 학습 순서입니다. 3단계에서는 결과를 원본 메모와 맞춰 봤습니다. 4단계에서는 이 일을 자동으로 하는 "확인 장치"를 씁니다.

## 왜 확인 장치가 필요한가

숙제를 다 썼어도 답이 맞는지는 따로 확인해야 합니다. Claude도 비슷합니다. 공식 문서는 Claude가 일이 **끝나 보이면** 멈춘다고 설명합니다. 실제로 끝났는지 확인할 것이 없으면, 겉으로 보고 판단하게 됩니다.[^looks-done] 그래서 결국 **내가 직접 검사**해야 합니다. 실수도 내가 우연히 찾을 때까지 남습니다.[^you-test]

반대로 **통과나 실패를 알려 주는 장치**를 주세요. 그러면 Claude가 고친 뒤 검사를 돌립니다. 실패하면 검사 결과로 나온 글을 읽습니다. 이 글을 **출력**이라고 합니다. Claude는 출력을 보고 고친 뒤 다시 검사합니다.[^loop]

| 확인 장치 없이 | 확인 장치를 주면 |
|---|---|
| "다 했어요" → 내가 틀린 곳 찾기 | 검사 실패 → Claude가 고침 → 재검사 → 통과 |

출처: 이 가이드의 정리(근거는 공식 문서)[^loop]

<Quiz id="ch705-why" />

## 확인 장치의 종류

확인 장치는 **Claude가 결과를 읽을 수 있으면** 됩니다. 공식 문서는 이런 예를 듭니다.[^kinds]

- **테스트 파일**: "할 일 5개가 다 보이나?"처럼 검사할 내용을 적은 파일
- **빌드 성공 여부**: 4장에서 본, 실행을 위한 준비 과정인 빌드가 오류 없이 끝났는지
- **문법 검사기**(linter, 린터): 코드의 맞춤법 검사기 같은 도구
- **출력 비교 스크립트**: 결과를 준비해 둔 정답과 맞춰 보는 짧은 프로그램. 이런 짧은 프로그램을 스크립트라고 합니다.
- **브라우저 화면**: 미리 그려 둔 화면 모습과 나란히 놓고 비교한 실제 화면

할 일 보드는 빌드가 없는 웹 페이지입니다. 그래서 테스트 파일과 브라우저 화면부터 써 보면 됩니다.

장치가 있다면, 그것을 실행하는 명령을 적어 두세요. 공식 문서는 이 명령이 CLAUDE.md에서 **가장 쓸모 있는 한 줄**이라고까지 합니다. CLAUDE.md는 Claude가 따를 지침을 적는 파일입니다.[^claude-md]

가장 쉬운 방법은 **요청에 적는 것**입니다. 설정 없이 오늘 바로 할 수 있습니다.[^in-prompt]

```
할 일 보드를 고친 뒤에는 SPEC.md의 확인 기준을 하나씩 검사하고, 다 통과할 때까지 계속해 줘.
```

데스크톱 앱에서는 Claude가 웹 페이지를 미리 띄워 볼 수 있습니다. 먼저 내 컴퓨터에서만 페이지를 띄우는 작은 프로그램을 켭니다. 이 프로그램을 **개발 서버**라고 합니다. 그리고 앱 안의 **브라우저 창**에서 고친 부분을 확인할 수 있습니다. 처음부터 Claude가 코드를 고칠 때마다 화면을 자동으로 확인하도록 설정되어 있습니다.[^browser] 웹 페이지인 할 일 보드에 잘 맞는 장치입니다.

테스트를 만들어 달라고 할 때는 **무엇을 검사할지 자세히** 말하세요.[^specific-test]

| 아쉬운 요청 | 나은 요청 |
|---|---|
| 테스트 만들어 줘 | 회의록의 할 일 5개가 화면에 모두 보이는지, 기한이 날짜 형식인지 확인하는 테스트를 만들어 줘 |

출처: 이 가이드의 예(요령은 공식 문서)[^specific-test]

<Quiz id="ch705-kinds" />

## 증거를 받기

어떤 장치를 쓰든 **증거**를 달라고 하세요. 실행한 명령과 그 출력, 또는 화면입니다.[^evidence] "다 통과했어요"라는 말만으로는 무엇을 확인했는지 알기 어렵습니다. 출력을 읽는 편이 직접 다시 실행하는 것보다 빠릅니다.[^evidence]

![바꾸기·고치기 → 확인 장치 돌리기 → 통과했나? 아니오(깨짐)면 출력을 읽고 고쳐 다시 돌린다. 예면 증거(실행한 명령 + 출력)를 받고, 사람이 그 출력을 읽는다](assets/ch705-evidence.svg)

```
방금 돌린 확인 명령과 그 출력을 그대로 보여 줘. 통과 몇 개, 실패 몇 개인지도.
```

**검사가 잘못된 결과를 찾아내는지도 확인하세요.** 일부러 틀리게 만들었는데 통과한다면 쓸모가 없습니다. 예를 들어 할 일 하나를 지운 채 검사해 보세요. 이때 검사가 실패해야 합니다.

<Quiz id="ch705-evidence" />

## 올릴 때마다 자동으로 — GitHub Actions

매번 사람이 검사를 시키지 않아도 됩니다. 바꾼 내용을 GitHub에 올릴 때마다 검사하게 할 수 있습니다. 빌드와 테스트, 다른 사람이 쓰도록 공개하는 배포를 자동으로 돌리는 기능입니다. 이름은 **GitHub Actions**입니다.[^actions]

누구나 볼 수 있는 파일 보관 공간인 **공개 저장소**에서는 검사할 컴퓨터를 무료로 쓸 수 있습니다. 이 컴퓨터를 GitHub이 제공하는 **표준 실행기**라고 부릅니다.[^free]

**처음부터 모든 일을 자동으로 할 필요는 없습니다.** 처음에는 위의 "요청에 적기"와 브라우저 확인이면 충분합니다. 나중에 필요해지면 Claude에게 설정 파일을 만들어 달라고 하세요. 언제 무엇을 실행할지 적어 두는 파일입니다.

::: details 조금 더 알아보기 (눌러서 펼치기)
- 할 일은 저장소의 `.github/workflows` 폴더에 적어 둡니다. YAML이라는 글 형식으로 쓴 설정 파일을 넣습니다.[^yaml]
- 바꾼 내용을 기록하는 일을 커밋이라고 합니다. 코드의 변경을 자주 기록하고 합치며 확인하는 습관은 **지속적 통합**입니다. 영어 Continuous Integration을 줄여 **CI**라고 씁니다. 오류를 일찍 찾는 데 도움이 됩니다.[^ci]
- 따로 작업하는 갈래를 브랜치라고 합니다. 이 갈래의 변경을 합쳐 달라는 제안은 PR입니다. 영어 Pull Request를 줄인 말이며, 6장에서 다룹니다. GitHub은 PR 화면에 검사 결과를 보여 줍니다. 그래서 내 브랜치의 변경이 오류를 만들었는지 바로 볼 수 있습니다.[^ci]
:::

<Quiz id="ch705-actions" />

## 직접 해 보기

1. 4장의 `first-board` 브랜치에서 작업하세요. 브랜치는 따로 작업하는 갈래입니다. SPEC.md에 적힌 확인 기준을 검사할 장치를 만들어 달라고 하세요.
2. 검사를 실행해 달라고 하세요. 실행한 명령과 출력도 그대로 보여 달라고 하세요.
3. 할 일 하나를 일부러 지운 뒤 다시 검사하세요. 실패하는지 확인한 뒤, 지운 내용을 되돌리세요. 검사가 실수를 찾아내는지 알아보는 과정입니다.
4. 앱의 브라우저 창에서 할 일 보드를 여세요. 화면에 보이는 할 일 수를 직접 세어 보세요.
5. 검사 명령을 CLAUDE.md에 한 줄로 적어 두세요. Claude가 다음에도 이 명령을 보고 검사할 수 있게 합니다.

**이어지는 과제**: 6장에서는 지금까지 바꾼 내용을 PR로 올립니다. PR은 바꾼 내용을 합쳐 달라는 제안입니다. 그리고 바꾼 내용을 살펴보는 리뷰를 받습니다.

## 정리

- AI는 끝나 보이면 멈춥니다. 통과와 실패를 알려 주는 확인 장치를 주면 스스로 고치고 다시 확인합니다.
- 테스트·빌드·비교 스크립트·브라우저 화면을 확인 장치로 쓸 수 있습니다. Claude가 결과를 읽을 수 있으면 됩니다.
- "다 통과했다"는 말 대신 명령과 출력을 받으세요. 일부러 틀리게 했을 때 검사가 실패하는지도 보세요.
- GitHub Actions는 올릴 때마다 자동으로 확인합니다. 공개 저장소에서는 표준 실행기가 무료입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Test | 테스트 | 결과가 기대한 대로인지 자동으로 검사하기 |
| CI | 씨아이 | 코드의 변경을 자주 합치고 자동으로 확인하는 습관(지속적 통합) |
| GitHub Actions | 깃허브 액션즈 | 올릴 때마다 정해 둔 일을 자동 실행하는 기능 |
| YAML | 야믈 | 자동으로 할 일을 적는 글 형식 |

<ChapterDone :chapter="705" />

다음 장: [6장. PR과 리뷰](06-review.md)

[^looks-done]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Claude stops when the work looks done. If it has nothing to run that tells it whether the work actually *is* done, "looks done" is all it has to go on." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^you-test]: Claude Code 공식 문서, 「Best practices for Claude Code」. "In practice that makes you the test suite, and every mistake sits there until you happen to notice it." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^loop]: Claude Code 공식 문서, 「Best practices for Claude Code」. "If you give it something that comes back pass or fail, Claude can close that loop itself." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^kinds]: Claude Code 공식 문서, 「Best practices for Claude Code」. "The check can be almost anything, as long as Claude can read the result:" / "A test file" / "A build's exit code" / "A linter" / "A script that diffs output against a fixture" https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^claude-md]: Claude Code 공식 문서, 「Best practices for Claude Code」. "If your repo already has one of these, the single most useful line in your `CLAUDE.md` is the command that runs it." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^in-prompt]: Claude Code 공식 문서, 「Best practices for Claude Code」. "In the prompt: `run the auth tests after, and keep going until they pass`. Claude decides for itself when it's satisfied." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^browser]: Claude Code 공식 문서, 「Desktop application」. "Claude can start a dev server and open it in the Browser pane to verify its changes." / "By default, Claude [auto-verifies](#auto-verify-changes) changes after every edit." https://code.claude.com/docs/en/desktop (확인일 2026-11-01)
[^specific-test]: Claude Code 공식 문서, 「Common workflows」. "When asking for tests, be specific about what behavior you want to verify." https://code.claude.com/docs/en/common-workflows (확인일 2026-11-01)
[^evidence]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Whichever option you use, ask Claude for *evidence*: the command it ran and its output, or the screenshot." / "reading the output is faster than rerunning the check yourself." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^actions]: GitHub 공식 문서, 「Quickstart for GitHub Actions」. "GitHub Actions is a continuous integration and continuous delivery (CI/CD) platform that allows you to automate your build, test, and deployment pipeline." / "You can create workflows that run tests whenever you push a change to your repository, or that deploy merged pull requests to production." https://docs.github.com/en/actions/get-started/quickstart (확인일 2026-11-01)
[^yaml]: GitHub 공식 문서, 「Understanding GitHub Actions」. "Workflows are defined in the `.github/workflows` directory in a repository." https://docs.github.com/en/actions/get-started/understand-github-actions (확인일 2026-11-01)
[^ci]: GitHub 공식 문서, 「Continuous integration」. "Committing code more often detects errors sooner and reduces the amount of code a developer needs to debug when finding the source of an error." / "GitHub runs your CI tests and provides the results of each test in the pull request, so you can see whether the change in your branch introduces an error." https://docs.github.com/en/actions/get-started/continuous-integration (확인일 2026-11-01)
[^free]: GitHub 공식 문서, 「Billing and usage」. "GitHub Actions usage is free for standard GitHub-hosted runners in public repositories, and for self-hosted runners." https://docs.github.com/en/actions/concepts/billing-and-usage (확인일 2026-11-01)
