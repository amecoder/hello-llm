# 4장. 만들기 — 계획 먼저, 브랜치와 커밋

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 새 대화인 세션에서 만들 것을 적은 SPEC.md를 줍니다. **계획 모드**로 계획을 받고 허락합니다. 그다음 **브랜치**라는 별도 작업 공간에서 만듭니다. 조금씩 바꿀 때마다 **커밋**으로 기록합니다.
> 따로 만들고, 기록하고, 다른 사람이 살펴본 뒤 합칩니다. 이 흐름을 **GitHub flow**(깃허브 플로)라고 부릅니다. 개발자가 아니어도 쓸모 있는 간단한 작업 순서입니다.

이 장은 2026년 11월 1일에 확인한 Claude Code·GitHub 공식 문서를 바탕으로 썼습니다. 계획 모드와 커밋은 [Claude Code 4·5장](../20-claude-code/05-delegate-well.md)에서 써 봤습니다. 여기서는 브랜치와 함께 써서 안전하게 만드는 법을 배웁니다.

## 계획부터 받기

가족 여행을 갈 때는 떠나기 전에 일정을 짭니다. AI에게도 만들기 전에 계획부터 세우게 합니다. 이렇게 계획만 받는 방식이 **계획 모드**입니다.

SPEC.md가 생겼으면 새 세션을 여세요. 데스크톱 앱에서는 [Claude Code 5장](../20-claude-code/05-delegate-well.md)처럼 입력창 아래의 모드를 「계획」으로 바꿉니다. Claude는 파일을 읽고 계획만 보여 줍니다. 내가 허락하기 전에는 아무것도 고치지 않습니다.[^plan]

```
SPEC.md를 읽고, 이 명세를 만족하는 할 일 보드를 만들 계획을 세워 줘. 아직 파일은 만들지 마.
```

계획을 받으면 이렇게 물어보세요.

- SPEC.md의 각 줄에 적힌 일을 어느 단계에서 하나?
- 단계 하나가 한 번에 확인할 만큼 작은가?
- 내가 모르는 새 도구나 설치할 것이 있나?

마음에 들지 않으면 허락하기 전에 고쳐 달라고 하세요. 아직 만들기 전이라 고치는 데 드는 수고가 가장 적습니다.

<Quiz id="ch704-plan" />

## 브랜치에서 만들기

레고로 만든 집을 그대로 두고 새 모양을 시험하고 싶을 수 있습니다. 코드도 기본 버전을 그대로 두고 따로 바꿔 볼 수 있습니다. 이렇게 작업을 나누는 갈래를 **브랜치**라고 합니다. 준비될 때까지 기본 버전인 `main`은 바뀌지 않습니다.[^branch] 그래서 잘못 만들어도 `main`은 그대로입니다.

GitHub의 입문 안내는 만드는 순서를 이렇게 설명합니다. **작업 공간 만들기 → 바꾸고 저장하기 → 살펴봐 달라고 제안하기**입니다. 이때 쓰는 도구가 브랜치·커밋·PR입니다.[^core] 커밋은 바꾼 내용을 기록하는 일입니다. PR(Pull Request, 풀 리퀘스트)은 "브랜치에서 바꾼 것을 `main`에 합쳐 주세요"라는 제안입니다. 6장에서 직접 만들어 봅니다.

![main 줄에서 first-board 브랜치가 갈라져 나온다(작업 공간 만들기). 브랜치에서 커밋을 여러 번 하고(변경하고 저장하기), 리뷰 받으려고 제안하기(PR)를 거쳐 6장에서 main에 합친다. 그동안 main(기본 버전)은 바뀌지 않는다](assets/ch704-branch.svg)

브랜치 이름은 **짧고 뜻이 드러나게** 짓습니다.[^name] 할 일 보드의 첫 화면이라면 `first-board` 정도면 충분합니다.

```
first-board 브랜치를 만들고, 승인한 계획대로 첫 화면을 만들어 줘. 빌드가 필요 없게, 맨 위 폴더의 index.html 하나로 열리게 해 줘.
```

요청에 나온 **빌드**(build)는 코드를 브라우저가 읽을 수 있는 파일로 바꾸는 준비 과정입니다. "빌드가 필요 없게"는 이 과정을 거치지 않게 해 달라는 뜻입니다. 그래서 파일을 브라우저로 바로 열면 화면이 보이게 합니다.

`index.html` 하나로 만드는 데는 이유가 있습니다. 7장에서는 만든 화면을 인터넷에 올리는 서비스인 GitHub Pages를 씁니다. 이 서비스는 올릴 폴더 맨 위에서 `index.html`을 찾기 때문입니다.

<Quiz id="ch704-branch" />

## 작게 커밋하기

레고를 고칠 때마다 사진을 찍으면 전 모습을 볼 수 있습니다. 코드도 바꾼 순간의 모습을 사진처럼 기록합니다. 이것이 **커밋**입니다. 그 기록을 GitHub의 파일 보관 장소인 저장소로 보내는 일은 **푸시**입니다.[^commit]

커밋 하나에는 **따로 떼어도 뜻이 통하는, 끝낸 변경 하나**를 담는 것이 좋습니다. 그래야 다른 방법을 쓰고 싶을 때 그 부분만 되돌리기 쉽습니다.[^atomic] 서로 관계없는 변경은 브랜치도 따로 만듭니다.[^atomic]

| 아쉬운 커밋 | 나은 커밋 |
|---|---|
| 하루 일을 한 번에 "작업" | "할 일 표 읽기 추가", "기한 지난 할 일 색 표시" |

출처: 이 가이드의 예(원칙은 GitHub 공식 문서)[^atomic]

3단계에서 배운 대로, 일을 맡기기 전과 후에 기록을 남겨 보세요. 여기서도 같은 습관이 도움이 됩니다.

<Quiz id="ch704-commit" />

## AI가 만든 것을 읽기

AI가 만든 결과는 **읽고 나서** 받아들입니다. GitHub 입문 안내도 AI가 만든 것을 살펴보라고 합니다. 그런 다음 그 안내에 나온 예시에 맞게 고치라고 합니다.[^review-ai]

Claude Code 데스크톱 앱에서 바뀐 내용 보기(diff)를 여세요. diff는 바꾸기 전과 후의 차이를 뜻합니다. 여기서 파일마다 무엇이 바뀌었는지 확인합니다. 줄 옆의 **+** 표시를 누르고 의견을 적어 보세요. Claude가 그 의견을 읽고 고칩니다.[^diff]

코드를 다 이해하지 못해도 괜찮습니다. 이렇게 물어보세요.

```
방금 바꾼 파일마다 무엇을 왜 바꿨는지 한 줄씩 설명해 줘. SPEC.md의 어느 줄과 이어지는지도 알려 줘.
```

설명이 SPEC.md와 이어지지 않는 부분이 있나요? 부탁하지 않은 일을 한 것일 수 있습니다. 그래서 그 부분을 왜 바꿨는지 물어보는 것이 좋습니다.

<Quiz id="ch704-read" />

## 직접 해 보기

1. 할일보드 폴더에서 **새 세션**을 여세요. 입력창 아래의 모드를 「계획」으로 바꾸세요.
2. 위의 계획 요청을 보내세요. 계획이 나오면 질문 세 가지로 살펴본 뒤 허락하세요.
3. `first-board` 브랜치에서 첫 화면을 만들게 하세요. 할 일 자료는 3단계 회의록의 할 일 표를 쓰세요.
4. 바뀐 내용 보기에서 파일을 확인하세요. 무엇을 왜 바꿨는지 설명해 달라고 하세요.
5. 끝낸 변경 하나씩 작게 나누어 커밋하게 하세요.
6. Claude에게 "`first-board` 브랜치를 GitHub에 올려(푸시) 줘"라고 부탁하세요. GitHub 저장소 화면에 브랜치가 보이면 됩니다. 처음 올릴 때 로그인 창이 뜨면 2장처럼 안내를 따르세요. 실패했다는 메시지가 나오면 그대로 Claude에게 보여 주세요. 무엇이 문제인지 물어보세요.

**이어지는 과제**: 5장에서는 "할 일이 하나도 빠짐없이 보이나?"를 Claude가 스스로 확인하게 하는 장치를 만듭니다.

## 정리

- 새 세션에서 SPEC.md를 주고 계획부터 받으세요. 계획할 때 고치면 수고가 가장 적게 듭니다.
- 브랜치는 `main`을 그대로 두고 따로 작업하는 공간입니다. 이름은 짧고 뜻이 드러나게 지으세요.
- 커밋 하나에는 끝낸 변경 하나를 담으세요. 관계없는 변경은 브랜치를 나누세요.
- AI가 만든 것은 읽고 받아들이세요. 바꾼 곳마다 SPEC.md의 어느 줄과 이어지는지 물어보세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Branch | 브랜치 | 기본 버전을 그대로 두고 따로 작업하는 갈래 |
| Commit | 커밋 | 바꾼 순간의 모습을 사진처럼 기록하기 |
| Push | 푸시 | 내 기록을 GitHub 저장소로 보내기 |
| GitHub flow | 깃허브 플로 | 브랜치 → 바꾸기 → PR → 살펴보기 → 합치기 |

<ChapterDone :chapter="704" />

다음 장: [5장. 확인과 테스트](05-test.md)

[^plan]: Claude Code 공식 문서, 「Common workflows」. "For changes you want to review before they touch disk, switch to plan mode. Claude reads files and proposes a plan but makes no edits until you approve." https://code.claude.com/docs/en/common-workflows (확인일 2026-11-01)
[^branch]: GitHub 공식 문서, 「Writing and storing your code」. "A branch lets you work on your feature in its own space, without changing the `main` copy of your code until you're ready." https://docs.github.com/en/get-started/start-your-journey/writing-and-storing-your-code (확인일 2026-11-01)
[^core]: GitHub 공식 문서, 「Writing and storing your code」. "Along the way, you'll follow the core developer workflow—setting up a space for your work, making and saving your changes, and proposing them for review—using branches, commits, and a pull request." https://docs.github.com/en/get-started/start-your-journey/writing-and-storing-your-code (확인일 2026-11-01)
[^name]: GitHub 공식 문서, 「GitHub flow」. "A short, descriptive branch name enables your collaborators to see ongoing work at a glance." https://docs.github.com/en/get-started/using-github/github-flow (확인일 2026-11-01)
[^commit]: GitHub 공식 문서, 「Writing and storing your code」. "Committing saves a snapshot of your changes, and pushing sends them to GitHub where they will be stored in your repository." https://docs.github.com/en/get-started/start-your-journey/writing-and-storing-your-code (확인일 2026-11-01)
[^atomic]: GitHub 공식 문서, 「GitHub flow」. "Ideally, each commit contains an isolated, complete change. This makes it easy to revert your changes if you decide to take a different approach." / "Make a separate branch for each set of unrelated changes." https://docs.github.com/en/get-started/using-github/github-flow (확인일 2026-11-01)
[^review-ai]: GitHub 공식 문서, 「Writing and storing your code」. "Review what Copilot generates, then adjust the files to match the examples below." https://docs.github.com/en/get-started/start-your-journey/writing-and-storing-your-code (확인일 2026-11-01)
[^diff]: Claude Code 공식 문서, 「Desktop application」. "After Claude makes changes to your code, the diff view lets you review modifications file by file before creating a pull request." / "Claude reads your comments and makes the requested changes, which appear as a new diff you can review." https://code.claude.com/docs/en/desktop (확인일 2026-11-01)
