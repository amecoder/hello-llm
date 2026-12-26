# 3장. 기획과 명세 — 인터뷰받고 SPEC.md 쓰기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 무엇을 만들지 아직 막연하다면, 혼자 다 정리하려 하지 말고 **Claude에게 나를 인터뷰하게** 하세요. 인터뷰가 끝나면 Claude가 그 내용을 **SPEC.md**(명세서)로 정리합니다.
> 명세는 "어떻게 만들지"가 아니라 **"무엇이 되어야 하는지"를 정한 약속**입니다. 4~6장에서 만들고, 확인하고, 리뷰할 때 이 약속을 기준으로 삼습니다.

이 장은 2026년 11월 1일에 확인한 Claude Code·GitHub 공식 문서와 spec-kit·OpenSpec 저장소의 설명을 바탕으로 썼습니다. 무엇을 맡길지 구체적으로 말하는 요령은 [Claude Code 5장](../20-claude-code/05-delegate-well.md)에서 배웠습니다. 이번에는 그 요령을 만들기 전부터 써 보겠습니다.

회의가 끝날 때는 누가 무엇을 할지 분명했습니다. 며칠 뒤 다시 찾으려니 회의록을 하나씩 열어 봐야 하네요. 할 일을 한곳에 모아 보면 편하겠다는 생각이 듭니다. 이 생각을 AI에게 맡길 수 있는 글로 바꿔 보겠습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 왜 기획부터 하나

회의록에 흩어진 할 일을 모으려고 AI에게 페이지를 만들어 달라고 했습니다. 그런데 받아 보니 담당자를 볼 칸이 없습니다.

내게는 당연히 필요한 칸인데, 왜 빠졌을까요? AI가 읽는 프로젝트 파일에는 누가 이 페이지를 쓰고 무엇을 확인하려는지 적혀 있지 않을 수 있습니다.

내 머릿속에만 있는 사정은 먼저 꺼내 놓아야 해요. 회의록의 할 일을 담당자와 기한별로 보고 싶다고 적어 보세요. 무엇을 확인하면 다 만든 것인지도 함께 적습니다.

**AI가 내 뜻대로 만들려면, 파일에 없는 내 사정부터 알려 줘야 합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

1장에서 봤듯이, AI가 **내 생각과 다른 것을 만드는** 흔한 이유는 저장소만 읽어서는 알 수 없는 정보가 빠졌기 때문입니다.[^missing] 누가 쓸지, 무엇이 불편한지, 무엇은 하지 않을지 같은 정보는 내 머릿속에만 있습니다.

그래서 GitHub의 입문 튜토리얼에서도 **코드를 쓰기 전에 무엇을 만들지 적어 두고, 어디까지 진행했는지 살펴보라**고 합니다.[^before-code]

처음부터 구체적으로 말하면 수정을 요청하고 다시 확인하는 일이 줄어듭니다. 공식 문서에서도 어떤 파일인지 짚고, 어떤 증상이 있는지 설명하고, 어떤 모습이면 "다 됐다"고 할 수 있는지 먼저 말하라고 합니다.[^specific]

| 아쉬운 예 | 나은 예 |
|---|---|
| 할 일 보여 주는 페이지 만들어 줘 | 회의록의 할 일 표를 모아 담당·기한별로 보여 주는 페이지. 다 되면 메모의 할 일 5개가 모두 보여야 해 |

출처: 이 가이드에서 만든 예(요령은 공식 문서 참고)[^specific]

:::

<Quiz id="ch703-why" />

## 인터뷰받고 SPEC.md 쓰기

막상 할 일 페이지에 필요한 것을 적으려니 손이 멈춥니다. 담당자부터 볼지, 기한부터 볼지도 아직 모르겠어요.

그렇다면 내가 질문을 받는 쪽이 되어 보면 어떨까요? Claude에게 무엇을 만들지 정할 수 있을 때까지 나를 인터뷰해 달라고 부탁해 보세요. 보기 중에서 고르거나 내 말로 답하다 보면 아직 정하지 않은 부분을 하나씩 정할 수 있습니다.

인터뷰가 끝나면 정한 내용을 SPEC.md라는 파일에 써 달라고 함께 부탁하세요. 무엇이 되어야 하는지 적은 문서라서 명세서라고 불러요. 이 파일을 읽고 확인한 뒤, 새 대화에서 만들기를 시작합니다.

**생각이 흐릿하면 질문을 받으며 정하고, 정한 내용은 SPEC.md에 남기세요.**

::: details 자세히 읽기 (눌러서 펼치기)

원하는 것이 아직 분명하지 않아도 괜찮습니다. 공식 문서에서도 프롬프트를 쓰기 전에 모든 것을 정리할 필요는 없으며, **Claude에게 나를 인터뷰하게** 하라고 안내합니다.[^interview] 문서에 나온 예시를 우리말로 옮기면 이렇습니다.

> 이런 걸 만들고 싶은데 아직 깊이 생각해 보지 않았어. 스펙을 쓸 수 있을 때까지 나를 인터뷰하고, 다 되면 SPEC.md에 써 줘.

그러면 Claude는 아직 정하지 않은 부분을 **객관식 질문**으로 되묻습니다.[^choices] "할 일을 담당별로 묶을까요, 기한별로 묶을까요?"처럼 보기 중에서 고를 수 있는 질문입니다. 실제 질문은 그때그때 다르니, 보기 중 하나를 고르거나 내 말로 답하면 됩니다.

:::

할 일 보드를 만들고 싶다면 이렇게 요청해 보세요.

```
3단계 정리도구가 만든 회의록의 할 일 표를 모아서 보여 주는 웹 페이지를 만들고 싶어. 아직 깊이 생각해 보지 않았어. 스펙을 쓸 수 있을 때까지 나를 인터뷰하고, 다 되면 SPEC.md에 써 줘.
```

SPEC.md가 생기면 **새 세션**에서 그 파일을 보고 만들어 달라고 하세요. 앞서 나눈 대화 없이, 글로 적어 둔 완료 기준을 바탕으로 시작하기 위해서입니다.[^fresh] 이렇게 하면 인터뷰 중에 주고받은 긴 대화가 개발 작업에 섞이지 않습니다.

**다 만든 뒤에는 SPEC.md와 대조해 확인합니다.** 이 과정은 6장 리뷰에서 다시 다룹니다.

![내 아이디어를 말하면 Claude가 정하지 않은 부분을 객관식으로 묻고, 나는 보기 중 하나를 고르거나 내 말로 답한다. 인터뷰가 끝나면 SPEC.md에 쓰고, 새 세션에서 SPEC.md를 보고 만든 뒤, 다 만들면 SPEC.md와 대조해 확인한다](assets/ch703-interview.svg)

<Quiz id="ch703-interview" />

## 좋은 명세의 모양

인터뷰를 마치고 받은 문서에 "할 일을 보기 좋게 보여 준다"는 줄이 있다고 해 볼게요. 완성된 화면이 마음에 들지 않으면, 무엇을 고쳐 달라고 해야 할까요?

"보기 좋게"는 사람마다 뜻이 다릅니다. 대신 "회의록의 할 일이 하나도 빠짐없이 보인다"고 적으면 어떨까요? 회의록과 화면을 견주어 확인할 수 있어요.

명세에는 어떤 기술로 만들지보다, 쓰는 사람이 화면에서 무엇을 볼 수 있고 무엇을 할 수 있어야 하는지를 적습니다. 그래야 다 만든 뒤 약속대로 됐는지 한 줄씩 확인할 수 있습니다.

**좋은 명세는 화면을 보며 "됐나, 안 됐나"를 판단할 수 있는 약속입니다.**

::: details 자세히 읽기 (눌러서 펼치기)

명세에는 **밖에서 보이는 동작**을 적습니다. 화면을 보는 사람이 확인할 수 있는 내용만 적으면 됩니다. 예를 들어 할 일 보드의 SPEC.md에는 이런 내용이 들어갑니다.

:::

| 좋은 줄 | 아쉬운 줄 |
|---|---|
| 회의록의 할 일이 하나도 빠짐없이 보인다 | 자바스크립트로 표를 읽는다 |
| 기한이 지난 할 일은 표시가 다르다 | 예쁘게 보인다 |
| 개인 이름 대신 역할만 보인다 | 깔끔한 코드로 만든다 |

출처: 이 가이드에서 만든 예

::: details 자세히 읽기 (눌러서 펼치기)

왼쪽 내용은 **예/아니오로 확인할 수 있습니다.** 5장에서는 이 줄들을 그대로 확인 기준으로 씁니다.

반면 오른쪽 내용은 어떤 기술로 만들지에 관한 이야기이거나 막연한 느낌입니다. 다음 절에서 살펴볼 명세 도구들의 설명서도 같은 점을 강조합니다. OpenSpec 설명서는 명세를 "구현 계획이 아니라 동작의 약속"이라고 설명합니다. 겉으로 보이는 동작을 바꾸지 않는 구현 방법은 보통 명세에 넣지 않는다고 합니다.[^contract] spec-kit도 명세를 쓸 때는 기술보다 **무엇을, 왜** 만들지에 집중하고, 기술 선택은 다음 계획 단계로 미루라고 합니다.[^what-why]

:::

<Quiz id="ch703-spec" />

## 스펙 주도 개발 도구

할 일 보드의 약속을 정리했는데, 명세를 관리하는 도구도 있다는 말을 들었습니다. 만들기를 시작하기 전에 그것까지 배워야 할까요?

지금은 그럴 필요 없습니다. 앞에서 한 것처럼 인터뷰로 생각을 정리하고, SPEC.md를 읽어 확인한 뒤, 새 대화에서 만들면 됩니다.

명세를 기준으로 계획을 세우고 작업을 나눠 만드는 방식을 "스펙 주도 개발"이라고 해요. 이를 돕는 도구가 spec-kit과 OpenSpec입니다. 두 도구도 중간에 사람이 결과나 계획을 검토하도록 합니다.

**이 장에서는 도구를 설치하지 않고, SPEC.md에 적은 약속을 확인하며 만드는 흐름을 익힙니다.**

:::: details 자세히 읽기 (눌러서 펼치기)

명세를 중심에 두고 개발하는 방식을 **스펙 주도 개발**(Spec-Driven Development)이라고 합니다. 무엇을 왜 만들지 먼저 정한 뒤, 그 명세를 바탕으로 계획을 세우고 작업을 나눠 코드를 만드는 방식입니다.[^sdd] 이를 돕는 도구로 spec-kit과 OpenSpec이 있습니다.

이 가이드에서는 **두 도구를 설치하지 않습니다.** 앞에서 배운 "인터뷰 → SPEC.md → 새 세션" 흐름만 따라가도 명세를 중심에 두고 개발할 수 있습니다. 이 절은 이름만 알아 두고 넘어가도 됩니다.

두 도구 모두 중간에 사람이 확인하는 단계를 둡니다.

- **spec-kit**(GitHub이 만든 도구): 명세 → 계획 → 작업 목록 → 구현을 한 단계씩 진행하며, **결과를 검토한 뒤** 다음 단계로 넘어가라고 합니다.[^one-at-a-time]
- **OpenSpec**(Fission-AI가 만든 도구): AI가 문서를 쓰면 **사람이 코드 작성 전에 계획을 검토**하도록 합니다.[^openspec]

이 가이드에서 SPEC.md를 읽고 승인하는 것과 같은 취지입니다.

::: details 두 도구 더 알아보기 (눌러서 펼치기)
| 도구 | 만든 곳 | 하는 일 |
|---|---|---|
| spec-kit | GitHub | 명세 → 계획 → 작업 목록 → 구현을 단계별로 진행 |
| OpenSpec | Fission-AI | 변경할 때마다 제안·명세·설계·작업 폴더 만들기 |

출처: 각 도구의 설명(일부만 옮김)[^speckit][^openspec]

설치하려면 별도의 개발 도구가 필요합니다. spec-kit은 Python 3.11 이상과 uv라는 도구가 필요하고[^speckit-req], OpenSpec은 터미널에서 설치하거나 Node.js 22.12 이상을 사용해야 합니다.[^os-install] Python·uv·Node.js는 프로그램을 돌리는 데 쓰는 개발용 도구입니다. 이 가이드를 따라 할 때는 모두 필요 없으니, 더 큰 프로젝트를 하게 되면 그때 살펴보세요.
:::

::::

<Quiz id="ch703-tools" />

## 직접 해 보기

1. 2장에서 만든 `할일보드` 폴더를 Claude Code 앱에서 열어 보세요.
2. 위의 인터뷰 요청을 보내고 Claude의 질문에 답해 보세요. 잘 모르겠으면 "추천해 줘"라고 해도 됩니다.
3. 만들어진 SPEC.md를 읽으며 줄마다 "예/아니오로 확인할 수 있나?"를 물어보세요. 그렇지 않은 내용은 고쳐 달라고 하세요.
4. 공개 저장소에 올릴 파일이므로 SPEC.md에 실명·연락처가 들어가지 않았는지 확인하세요.
5. 마음에 들면 기록(커밋)하세요.

**이어지는 과제**: 4장에서는 새 세션에서 SPEC.md를 바탕으로 계획을 받고, 브랜치에서 첫 화면을 만듭니다.

## 정리

- AI가 엉뚱한 것을 만드는 흔한 이유는 내 머릿속 정보가 빠졌기 때문입니다. 만들기 전에 글로 적어 두세요.
- 무엇을 원하는지 잘 모르겠으면 Claude에게 나를 인터뷰하게 하고, 결과를 SPEC.md로 받으세요.
- SPEC.md가 생기면 새 세션에서 만들고, 다 만든 뒤에는 SPEC.md와 대조하세요.
- 명세에는 밖에서 보이는 동작을 적되, 예/아니오로 확인할 수 있게 쓰세요.
- spec-kit·OpenSpec은 이런 방식을 돕는 도구입니다. 이 가이드에서는 설치하지 않습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Spec | 스펙 | 무엇이 되어야 하는지 정한 약속(명세) |
| SPEC.md | 스펙 엠디 | 명세를 적은 파일 |
| Spec-Driven Development | 스펙 드리븐 디벨롭먼트 | 명세를 먼저 정하고 그에 따라 만드는 방식 |
| Definition of done | 데피니션 오브 던 | "다 됐다"고 판단하는 기준 |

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
