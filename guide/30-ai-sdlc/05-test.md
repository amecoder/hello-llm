# 5장. 확인과 테스트 — 확인 장치를 주고 증거를 받기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: AI는 **일이 끝나 보이면** 멈춥니다. 정말 끝났는지 알 수 있는 **확인 장치**를 주면, 스스로 고치고 다시 확인하는 과정을 반복합니다.
> 그리고 "다 통과했어요"라는 말 대신 **증거**를 받으세요. 실행한 명령과 그 출력, 또는 화면을 보여 달라고 하면 됩니다.

이 장은 2026년 11월 1일에 확인한 Claude Code·GitHub 공식 문서를 바탕으로 썼습니다. 3단계에서는 결과를 원본 메모와 맞춰 봤습니다. 4단계에서는 이 확인 과정을 "확인 장치"로 자동화합니다.

할 일 보드를 고쳐 달라고 부탁한 뒤 완성된 화면을 열었습니다. 보기에는 깔끔한데, 회의에서 정한 일이 빠짐없이 들어갔는지는 아직 모르겠어요. 고칠 때마다 처음부터 살펴봐야 한다면, 확인하는 일도 조금 덜어 낼 방법이 필요합니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 왜 확인 장치가 필요한가

회의록에는 할 일이 다섯 개인데, 보드에는 네 개만 보입니다. Claude가 작업을 마쳤다고 해도 빠진 일은 남아 있을 수 있어요.

다음에는 어떻게 해야 빠진 일을 알아챌까요? 다섯 개가 모두 있는지 검사하고, 하나라도 없으면 실패라고 알려 주는 장치를 주면 됩니다.

Claude는 실패한 결과를 읽고 고친 뒤 다시 검사합니다. 끝난 것 같다는 판단에만 기대지 않고, 확인할 기준이 생기는 거예요.

**통과했는지 실패했는지 알려 주는 장치를 주면, Claude가 고치고 다시 확인하는 과정을 이어 갈 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

공식 문서에 따르면, Claude는 일이 **끝나 보이면** 멈춥니다. 실제로 끝났는지 확인할 방법이 없으면, "끝나 보인다"는 것만으로 판단합니다.[^looks-done] 그러면 결국 **내가 직접 테스트**해야 하고, 실수는 내가 우연히 알아챌 때까지 그대로 남습니다.[^you-test]

반대로 **통과했는지 실패했는지 알려 주는 장치**를 주면, Claude가 스스로 확인하며 작업을 이어 갑니다. 내용을 바꾸고 검사를 돌린 뒤, 실패하면 출력을 읽고 고쳐서 다시 돌립니다.[^loop]

:::

| 확인 장치 없이 | 확인 장치를 주면 |
|---|---|
| "다 했어요" → 내가 열어 보고 틀린 곳 찾기 | 검사 실패 → Claude가 고침 → 다시 검사 → 통과 |

출처: 공식 문서를 바탕으로 이 가이드에서 정리[^loop]

<Quiz id="ch705-why" />

## 확인 장치의 종류

할 일 다섯 개가 모두 보이는지 검사하는 파일을 만들었습니다. 그런데 다음에 보드를 고칠 때도 이 검사를 하게 하려면 어떻게 알려 줘야 할까요?

Claude가 작업할 때 참고하는 지침 파일인 CLAUDE.md에 검사를 실행하는 명령을 적어 두세요. 공식 문서도 확인 장치가 이미 있다면 CLAUDE.md에 적을 가장 쓸모 있는 한 줄로 이 명령을 꼽습니다.

파일에 적는 일이 아직 낯설다면, 지금 하는 요청에 확인할 내용을 덧붙여도 됩니다. 무엇을 확인할지 구체적으로 알려 주는 것부터 시작해 보세요.

**검사를 마련했다면, 그 검사를 실행하는 명령도 Claude에게 알려 주세요.**

::: details 자세히 읽기 (눌러서 펼치기)

확인 장치는 **Claude가 결과를 읽을 수 있는 것이면 무엇이든** 됩니다. 공식 문서에서는 다음과 같은 예를 듭니다.[^kinds]

- **테스트 파일**: "할 일 5개가 다 보이나?"처럼 확인할 내용을 적어 둔 검사 파일
- **빌드 성공 여부**: 4장에서 본 준비 과정(빌드)이 오류 없이 끝났는지
- **문법 검사기**(linter, 린터): 코드의 맞춤법 검사기 같은 도구
- **출력 비교 스크립트**: 결과를 미리 준비한 정답과 맞춰 보는 짧은 프로그램(스크립트)
- **브라우저 화면**: 시안과 나란히 놓고 비교할 실제 화면

할 일 보드는 빌드가 없는 웹 페이지이므로, 테스트 파일과 브라우저 화면부터 써 보면 됩니다.

공식 문서에서는 확인 장치를 갖췄을 때 CLAUDE.md에 적을 수 있는 **가장 쓸모 있는 한 줄은 그 장치를 실행하는 명령**이라고까지 말합니다.[^claude-md]

:::

가장 쉬운 방법은 **요청에 적는 것**입니다. 따로 설정하지 않아도 오늘 바로 해 볼 수 있습니다.[^in-prompt]

```
할 일 보드를 고친 뒤에는 SPEC.md의 확인 기준을 하나씩 검사하고, 다 통과할 때까지 계속해 줘.
```

::: details 자세히 읽기 (눌러서 펼치기)

데스크톱 앱에서는 Claude가 개발 서버를 켜고, 앱 안의 **브라우저 창**에서 웹 페이지를 열어 바꾼 내용을 확인할 수 있습니다. 개발 서버는 만든 웹 페이지를 내 컴퓨터에서만 미리 띄워 보는 작은 프로그램입니다. 기본 설정에서는 편집할 때마다 자동으로 확인합니다.[^browser] 웹 페이지인 할 일 보드를 확인할 때도 잘 맞는 방법입니다.

:::

테스트를 만들어 달라고 할 때는 **어떤 동작을 확인할지 구체적으로** 말해 주세요.[^specific-test]

| 아쉬운 요청 | 나은 요청 |
|---|---|
| 테스트 만들어 줘 | 회의록의 할 일 5개가 화면에 모두 보이는지, 기한이 날짜 형식인지 확인하는 테스트를 만들어 줘 |

출처: 공식 문서의 요령을 바탕으로 이 가이드에서 만든 예[^specific-test]

<Quiz id="ch705-kinds" />

## 증거를 받기

보드를 고친 Claude가 검사를 모두 통과했다고 답할 수 있습니다. 반가운 말이지만, 할 일 개수를 셌는지 날짜만 살폈는지는 그 말만으로 알기 어렵습니다.

무엇을 보면 알 수 있을까요? 실제로 실행한 명령과 그 뒤에 나온 결과를 보여 달라고 해 보세요. 어떤 검사를 했고 무엇이 통과했는지 살펴볼 수 있습니다.

Claude가 화면을 확인했다고 하면 그 화면도 보여 달라고 하세요. 확인했다는 말만 듣지 말고 직접 보는 거예요.

**"다 통과했다"는 말 대신, 실행한 명령과 결과 또는 화면을 받으세요.**

::: details 자세히 읽기 (눌러서 펼치기)

어떤 장치를 쓰든 **증거**를 달라고 하세요. 실행한 명령과 그 출력, 또는 화면을 보면 됩니다.[^evidence] "다 통과했어요"라는 말만으로는 무엇을 확인했는지 거의 알 수 없습니다. 출력을 읽어 보면 직접 다시 돌리는 것보다 빠르게 확인할 수 있습니다.[^evidence]

![바꾸기·고치기 → 확인 장치 돌리기 → 통과했나? 아니오(깨짐)면 출력을 읽고 고쳐 다시 돌린다. 예면 증거(실행한 명령 + 출력)를 받고, 사람이 그 출력을 읽는다](assets/ch705-evidence.svg)

:::

```
방금 돌린 확인 명령과 그 출력을 그대로 보여 줘. 통과 몇 개, 실패 몇 개인지도.
```

**검사가 제 역할을 하는지도 확인하세요.** 일부러 틀리게 만들었는데도 통과한다면, 그 검사는 있으나 마나입니다. 예를 들어 할 일 하나를 지운 채 검사를 돌려 보고, 실패로 나오는지 확인해 보세요.

<Quiz id="ch705-evidence" />

## 올릴 때마다 자동으로 — GitHub Actions

할 일 보드를 몇 번 고치다 보면 검사해 달라는 부탁도 되풀이하게 됩니다. 바뀐 내용을 올릴 때마다 알아서 검사가 시작되면 편하겠지요.

GitHub에는 정해 둔 검사를 자동으로 돌리게 설정하는 기능이 있습니다. 이름은 GitHub Actions예요. 공개 저장소에서는 GitHub이 제공하는 표준 실행기, 곧 검사를 돌려 주는 컴퓨터를 무료로 쓸 수 있습니다.

지금 바로 설정할 필요는 없어요. 처음에는 요청에 검사를 적고 브라우저 화면을 확인하는 것으로도 충분합니다.

**매번 하던 검사는 나중에 변경 내용을 올릴 때마다 자동으로 돌리도록 설정할 수 있습니다.**

:::: details 자세히 읽기 (눌러서 펼치기)

매번 사람이 시키지 않아도 자동으로 검사하게 할 수 있습니다. **GitHub Actions**는 빌드·테스트·배포를 자동으로 돌리는 GitHub의 기능입니다. 변경한 내용을 올릴 때마다 테스트를 돌리도록 설정할 수 있습니다.[^actions]

**공개 저장소**에서는 GitHub이 제공하는 표준 실행기를 무료로 쓸 수 있습니다. 실행기는 검사를 대신 돌려 주는 GitHub의 컴퓨터입니다.[^free]

**처음부터 모든 과정을 자동화할 필요는 없습니다.** 처음에는 위의 "요청에 적기"와 브라우저 확인만으로 충분합니다. 나중에 쓰고 싶어지면 설정 파일(언제 무엇을 돌릴지 적어 두는 파일)은 Claude에게 만들어 달라고 하면 됩니다.

::: details 조금 더 알아보기 (눌러서 펼치기)
- 무엇을 실행할지는 저장소의 `.github/workflows` 폴더에 넣은 YAML 파일(설정 파일)로 정합니다.[^yaml]
- 자주 커밋하고 자주 확인하는 습관을 **지속적 통합**(CI)이라고 합니다. 이렇게 하면 오류를 일찍 찾을 수 있습니다.[^ci]
- GitHub은 확인 결과를 PR 화면에 보여 줍니다. PR은 브랜치에서 바꾼 내용을 합쳐 달라고 하는 제안으로, 6장에서 다룹니다. 내 브랜치에서 바꾼 내용 때문에 오류가 생겼는지 바로 볼 수 있습니다.[^ci]
:::

::::

<Quiz id="ch705-actions" />

## 직접 해 보기

1. 4장의 `first-board` 브랜치에서, SPEC.md의 확인 기준을 검사하는 장치를 만들어 달라고 하세요.
2. 검사를 돌리고, 실행한 명령과 출력을 그대로 보여 달라고 하세요.
3. 할 일 하나를 일부러 지운 채 다시 돌려, 검사가 실패하는지 보세요. 확인한 뒤에는 원래대로 되돌리세요.
4. 앱의 브라우저 창에서 할 일 보드를 열고, 할 일 수를 직접 세어 보세요.
5. 검사 명령을 CLAUDE.md에 한 줄로 적어 두세요.

**이어지는 과제**: 6장에서는 지금까지 바꾼 내용을 PR로 올리고 리뷰를 받습니다.

## 정리

- AI는 일이 끝나 보이면 멈춥니다. 통과했는지 실패했는지 알려 주는 확인 장치를 주면 스스로 고치고 다시 확인합니다.
- 확인 장치는 테스트·빌드·비교 스크립트·브라우저 화면 등 Claude가 결과를 읽을 수 있는 것이면 됩니다.
- "다 통과했다"는 말 대신 실행한 명령과 출력을 증거로 받으세요. 일부러 틀리게 만들었을 때 검사가 실패하는지도 확인하세요.
- GitHub Actions로 변경한 내용을 올릴 때마다 자동으로 확인할 수 있습니다. 공개 저장소에서는 표준 실행기가 무료입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Test | 테스트 | 결과가 기대한 대로인지 자동으로 확인하는 검사 |
| CI | 씨아이 | 자주 합치고 자주 자동으로 확인하는 습관(지속적 통합) |
| GitHub Actions | 깃허브 액션즈 | 변경을 올릴 때마다 정해 둔 작업을 자동으로 돌리는 기능 |
| YAML | 야믈 | 자동으로 할 작업을 설정할 때 쓰는 글 형식 |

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
