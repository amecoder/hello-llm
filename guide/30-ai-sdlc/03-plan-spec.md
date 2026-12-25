# 3장. 기획과 명세 — 인터뷰받고 SPEC.md 쓰기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 무엇을 만들지 아직 흐릿하면, **Claude가 나에게 질문하게** 해 보세요. 혼자 다 정리할 필요는 없습니다. 질문과 답이 끝나면 Claude가 내용을 **SPEC.md**라는 파일에 씁니다.
> 이 파일에는 **"무엇이 되어야 하는지"의 약속**을 적습니다. 이를 명세서라고 합니다. 어떻게 만들지를 적는 글은 아닙니다. 이 약속을 기준으로 4~6장에서 만들고 확인합니다. 만든 것을 살펴보는 리뷰도 이 기준으로 합니다.

이 장은 2026년 11월 1일에 확인한 자료로 썼습니다. Claude Code·GitHub 공식 문서와 spec-kit·OpenSpec의 저장소 설명을 참고했습니다. 저장소는 파일과 바뀐 기록을 모아 두는 곳입니다. 무엇을 맡길지 자세히 말하는 요령은 [Claude Code 5장](../20-claude-code/05-delegate-well.md)에서 배웠습니다. 여기서는 그 요령을 만들기 전에 써 봅니다.

## 왜 기획부터 하나

가족 여행에서 하고 싶은 일을 말하지 않으면, 가족도 내 바람을 알기 어렵습니다. AI도 마찬가지입니다. 1장에서 봤듯이, AI가 저장소의 파일만 읽어서는 모르는 정보가 있습니다. 이 정보가 빠지면 **내 생각과 다른 것을 만들기 쉽습니다.**[^missing] 누가 쓸지, 무엇이 불편한지, 무엇은 하지 않을지 미리 알려 주세요.

GitHub의 처음 배우는 사람을 위한 안내도 같은 요령을 권합니다. 코드는 컴퓨터가 할 일을 적은 글입니다. **코드를 쓰기 전에 만들 것을 적어 두세요.** 그리고 어디까지 했는지 확인하세요.[^before-code]

원하는 것을 자세히 말하면 다시 고치는 일이 줄어듭니다. 공식 문서에서는 관련 파일과 문제의 모습을 알려 주라고 합니다. 처음부터 "다 됐다"의 기준도 말하라고 합니다.[^specific]

| 아쉬운 예 | 나은 예 |
|---|---|
| 할 일 보여 주는 페이지 만들어 줘 | 회의록의 할 일 표를 모아 담당·기한별로 보여 주는 페이지를 만들어 줘. 다 되면 회의록 메모의 할 일 5개가 모두 보여야 해 |

회의록은 회의에서 나눈 말을 적은 기록입니다. 여기서 메모는 그 회의록을 뜻합니다. 담당은 일을 맡은 사람이고, 기한은 끝내야 할 때입니다.

출처: 이 가이드의 예(요령은 공식 문서)[^specific]

<Quiz id="ch703-why" />

## 인터뷰받고 SPEC.md 쓰기

원하는 것이 아직 분명하지 않아도 괜찮습니다. AI에게 보내는 글을 프롬프트라고 합니다. 공식 문서는 이 글을 쓰기 전에 다 정리할 필요는 없다고 합니다. 대신 **Claude가 나에게 질문하게** 해 보세요.[^interview] 이렇게 묻고 답하며 생각을 알아보는 것이 인터뷰입니다. 문서의 예시를 우리말로 옮기면 이렇습니다.

> 이런 걸 만들고 싶은데 아직 깊이 생각해 보지 않았어. 무엇을 만들지 적는 글인 스펙을 쓸 수 있을 때까지 나를 인터뷰하고, 다 되면 SPEC.md에 써 줘.

그러면 Claude는 아직 정하지 않은 부분을 묻습니다. 답을 보기에서 고르는 **객관식 질문**으로 되묻습니다.[^choices] 예를 들면 "할 일을 담당별로 묶을까요, 기한별로 묶을까요?"와 같은 질문입니다. 실제 질문은 그때그때 다릅니다. 보기 중에서 고르거나 내 말로 답하면 됩니다.

할 일 보드라면 이렇게 요청합니다.

```
3단계 정리도구가 만든 회의록의 할 일 표를 모아서 보여 주는 웹 페이지를 만들고 싶어. 아직 깊이 생각해 보지 않았어. 스펙을 쓸 수 있을 때까지 나를 인터뷰하고, 다 되면 SPEC.md에 써 줘.
```

SPEC.md가 생기면 **새 대화를 시작하는 새 세션**을 엽니다. 그곳에서 이 파일을 보고 만들게 합니다. 그러면 앞의 긴 대화가 섞이지 않습니다. 글로 적어 둔 "다 됐다"의 기준으로 시작할 수 있습니다.[^fresh]

**다 만든 뒤에는 SPEC.md와 맞는지 확인합니다.** 이 이야기는 6장 리뷰에서 다시 합니다.

![내 아이디어를 말하면 Claude가 정하지 않은 부분을 객관식으로 묻고, 나는 보기 중 하나를 고르거나 내 말로 답한다. 인터뷰가 끝나면 SPEC.md에 쓰고, 새 세션에서 SPEC.md를 보고 만든 뒤, 다 만들면 SPEC.md와 대조해 확인한다](assets/ch703-interview.svg)

<Quiz id="ch703-interview" />

## 좋은 명세의 모양

명세에는 **밖에서 보이는 동작**을 적습니다. 화면을 보는 사람이 알아챌 수 있는 것만 적는다는 뜻입니다. 할 일 보드의 SPEC.md라면 이런 줄이 들어갑니다.

| 좋은 줄 | 아쉬운 줄 |
|---|---|
| 회의록의 할 일이 빠짐없이 보인다 | 자바스크립트로 표를 읽는다 |
| 기한이 지난 할 일은 표시가 다르다 | 예쁘게 보인다 |
| 개인 이름 대신 역할만 보인다 | 깔끔한 코드로 만든다 |

출처: 이 가이드의 예

왼쪽 줄은 **예/아니오로 확인할 수 있습니다.** 그래서 5장에서는 이 줄들을 제대로 만들었는지 확인하는 기준으로 씁니다.

오른쪽 줄은 만드는 방법이나 막연한 느낌입니다. 자바스크립트는 코드를 쓰는 언어의 이름입니다. 어떤 언어로 만들지는 화면에서 확인할 동작과 다릅니다.

다음 절에서 볼 도구의 설명서도 같은 말을 합니다. OpenSpec은 명세를 "만드는 계획이 아니라 동작의 약속"이라고 설명합니다. 만드는 방법이 달라도 겉으로 보이는 동작은 같을 수 있습니다. 이런 방법의 차이는 보통 명세에서 뺍니다.[^contract] spec-kit도 명세에서는 **무엇을, 왜 만들지**에 집중하라고 합니다. 어떤 기술을 쓸지는 다음 계획 단계에서 정합니다.[^what-why]

<Quiz id="ch703-spec" />

## 스펙 주도 개발 도구

레고를 만들기 전에 무엇을 만들지 정할 수 있습니다. 그 내용을 적어 두고, 만들 순서와 할 일을 정하는 것입니다. 프로그램도 이렇게 만들 수 있습니다. 무엇을 왜 만들지 먼저 적고, 이를 계획·작업·코드로 옮깁니다. 이 방식을 **스펙 주도 개발**(Spec-Driven Development)이라고 합니다.[^sdd] 이를 돕는 도구가 spec-kit과 OpenSpec입니다.

이 가이드는 **두 도구를 설치하지 않습니다.** 위에서 배운 "인터뷰 → SPEC.md → 새 세션"만으로도 이 방식을 써 볼 수 있습니다. 이 절은 이름만 알아 두고 넘어가도 됩니다.

두 도구 모두 중간에 사람이 확인하게 합니다.

- **spec-kit**(GitHub이 만든 도구): 명세 → 계획 → 작업 목록 → 실제 만들기를 한 단계씩 합니다. **결과를 살펴본 뒤** 다음 단계로 넘어가라고 합니다.[^one-at-a-time]
- **OpenSpec**(Fission-AI가 만든 도구): AI가 문서를 씁니다. **사람은 코드가 쓰이기 전에 계획을 살펴봅니다.**[^openspec]

이 가이드에서 SPEC.md를 읽고 진행을 허락하는 것과 같은 생각입니다.

::: details 두 도구 더 알아보기 (눌러서 펼치기)
| 도구 | 만든 곳 | 하는 일 |
|---|---|---|
| spec-kit | GitHub | 명세 → 계획 → 작업 목록 → 실제 만들기 |
| OpenSpec | Fission-AI | 바꿀 때마다 제안·명세·설계·작업 폴더 만들기 |

출처: 각 도구의 설명(일부만 옮김)[^speckit][^openspec]

설치하려면 개발 도구가 따로 필요합니다. spec-kit에는 Python 3.11 이상과 uv라는 도구가 필요합니다.[^speckit-req] OpenSpec은 글로 명령을 적는 화면인 터미널에서 설치해야 합니다(또는 Node.js 22.12 이상 필요).[^os-install]

Python·uv·Node.js는 프로그램을 돌릴 때 쓰는 개발용 도구입니다. 이 가이드를 따라 하는 데는 하나도 필요 없습니다. 더 큰 프로젝트를 하게 되면 그때 살펴보세요.
:::

<Quiz id="ch703-tools" />

## 직접 해 보기

1. Claude Code 앱에서 2장의 `할일보드` 폴더를 열어 보세요.
2. 위의 인터뷰 요청을 보내 보세요. Claude가 질문하면 답하세요. 모르면 "추천해 줘"라고 해도 됩니다.
3. 만들어진 SPEC.md를 읽어 보세요. 줄마다 "예/아니오로 확인할 수 있나?"를 물어보세요. 확인하기 어렵다면 고쳐 달라고 하세요.
4. SPEC.md에 실명·연락처가 없는지 확인하세요. 이 실습의 파일을 모아 두는 저장소는 공개되어 있습니다. 그래서 그곳에 올린 파일은 누구나 볼 수 있습니다.
5. 마음에 들면 바뀐 내용을 기록하세요. 이 기록을 커밋이라고 합니다.

**이어지는 과제**: 4장에서는 새 세션을 엽니다. SPEC.md를 바탕으로 계획을 받습니다. 그런 다음 작업을 따로 나누는 공간인 브랜치에서 첫 화면을 만듭니다.

## 정리

- AI가 엉뚱한 것을 만드는 흔한 이유는 내 머릿속 정보가 빠졌기 때문입니다. 그래서 만들기 전에 적어 둡니다.
- 아직 모르겠으면 Claude가 나에게 질문하게 하세요. 답을 정리한 결과는 SPEC.md로 받습니다.
- SPEC.md가 생기면 새 세션에서 만듭니다. 다 만든 뒤에는 파일의 약속과 맞는지 확인합니다.
- 명세에는 밖에서 보이는 동작을 적습니다. 예/아니오로 확인할 수 있게 쓰세요.
- spec-kit·OpenSpec은 이 방식을 돕는 도구입니다. 이 가이드에서는 설치하지 않습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Spec | 스펙 | 무엇이 되어야 하는지 적은 약속(명세) |
| SPEC.md | 스펙 엠디 | 명세를 적은 파일 |
| Spec-Driven Development | 스펙 드리븐 디벨롭먼트 | 명세를 먼저 정하고 그에 맞춰 만드는 방식 |
| Definition of done | 데피니션 오브 던 | "다 됐다"의 기준 |

<ChapterDone :chapter="703" />

다음 장: [4장. 만들기](04-build.md)

[^missing]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Claude built something different from what you had in mind, or it has to rediscover the same fact at the start of every session. It's missing information it can't get from reading the repo." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^before-code]: GitHub 공식 문서, 「Planning your work」. "Before you write code, capture what you want to build and track your progress." https://docs.github.com/en/get-started/start-your-journey/planning-your-work (확인일 2026-11-01)
[^specific]: Claude Code 공식 문서, 「Best practices for Claude Code」. "If you name the file, describe the symptom, and say what "fixed" looks like up front, you usually save yourself a round of corrections later." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^interview]: Claude Code 공식 문서, 「Best practices for Claude Code」. "When you don't know exactly what you want yet, you don't have to work it all out before you prompt. Ask Claude to interview you instead:" https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^choices]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Claude comes back with multiple-choice questions about the parts you haven't pinned down: per-user versus per-key limits, what happens to requests over the limit, what's out of scope." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^fresh]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Once `SPEC.md` exists, start a fresh session to build from it, so the build begins with a clean context and a written definition of done." https://code.claude.com/docs/en/best-practices (확인일 2026-11-01)
[^contract]: OpenSpec 문서, 「Concepts」. "A spec is a **behavior contract**, not an implementation plan." / "If implementation can change without changing externally visible behavior, it likely does not belong in the spec." https://github.com/Fission-AI/OpenSpec/blob/main/docs/concepts.md (확인일 2026-11-01)
[^what-why]: spec-kit 문서, 「Spec-Driven Development Quickstart」. "Creates the feature specification from a natural-language description. Focus on the **what** and **why**, not the tech stack." https://github.com/github/spec-kit/blob/main/docs/quickstart.md (확인일 2026-11-01)
[^sdd]: spec-kit README. "Define what to build and why, then turn the specification into a plan, tasks, and working code." https://github.com/github/spec-kit (확인일 2026-11-01)
[^speckit]: spec-kit README. "Spec Kit is an open source toolkit that gives AI coding agents structured processes, reusable templates, and documented outcomes." https://github.com/github/spec-kit (확인일 2026-11-01)
[^openspec]: OpenSpec README. "**Stay organized** — each change gets its own folder with proposal, specs, design, and tasks" / "Your AI writes these; you review the plan before any code is written." https://github.com/Fission-AI/OpenSpec (확인일 2026-11-01)
[^one-at-a-time]: spec-kit README. "Create a constitution once per project and repeat the remaining steps for each feature. Run these skills in your agent's chat, not your terminal, one at a time, reviewing each result before continuing." https://github.com/github/spec-kit (확인일 2026-11-01)
[^speckit-req]: spec-kit README. "You need Python 3.11+, [uv](https://github.github.io/spec-kit/install/uv.html), and a supported AI coding agent on Linux, macOS, or Windows." https://github.com/github/spec-kit (확인일 2026-11-01)
[^os-install]: OpenSpec README. "Install OpenSpec. On macOS or Linux, in your terminal:" / "(needs Node.js 22.12.0 or higher)" https://github.com/Fission-AI/OpenSpec (확인일 2026-11-01)
