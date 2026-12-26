# 3장. 규칙 파일 AGENTS.md — CLAUDE.md를 Codex로 옮기기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Codex는 일을 시작하기 전에 **`AGENTS.md`**를 읽습니다. Claude Code의 `CLAUDE.md`는 그대로 두면 Codex가 읽지 않습니다.
> 정리도구 폴더의 규칙을 `AGENTS.md`로 옮긴 뒤, 새 대화에서 **규칙을 말하지 않아도** 지키는지 확인해 봅니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서와, 이 가이드에서 정리도구 폴더로 직접 실습한 결과를 바탕으로 썼습니다. 규칙 파일이 왜 필요한지는 [Claude Code 6장](../20-claude-code/06-claude-md.md)에서 설명했으니, 여기서는 Codex에서 달라지는 점만 살펴보겠습니다.

쓰던 정리도구 폴더를 열고, 이번에는 Codex에게 일을 맡겨 봅니다. 메모도 양식도 그대로 있으니 익숙한 결과가 나올 것 같아요. 그런데 도구를 바꾼 뒤에도 예전에 적어 둔 규칙이 그대로 통할까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## Codex는 CLAUDE.md를 읽지 않는다

정리된 회의록에 익숙한 표시가 보입니다. 메모에 없는 내용에 붙이기로 했던 "(메모에 없음)"입니다. 이 표시를 보면 예전 규칙 파일도 읽었겠구나 싶어요.

하지만 이번 실습에서 이 표시가 붙은 까닭은 따로 있었습니다. Codex가 읽은 양식 안내문에도 같은 규칙이 적혀 있었어요.

Codex가 기본으로 찾는 규칙 파일은 `AGENTS.md`입니다. Claude Code에서 쓰던 `CLAUDE.md`는 따로 등록하지 않으면 규칙으로 읽지 않습니다.

**규칙을 지킨 결과만 보고, 예전 규칙 파일까지 읽었다고 생각하지 마세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Codex의 규칙 파일 이름은 `AGENTS.md`입니다.[^agents] 다른 이름의 파일을 규칙으로 쓰려면 설정에 따로 등록해야 합니다. 등록하지 않은 이름은 무시하므로[^ignored], `CLAUDE.md`는 그대로 두면 규칙으로 읽지 않습니다.

2장의 실행 기록에서도 이 점을 확인했습니다. Codex는 폴더에서 `AGENTS.md`를 찾다가 파일이 없자 양식(`templates/`)만 읽었습니다. `CLAUDE.md`는 열지 않았습니다.

그런데도 2장의 회의록은 `(메모에 없음)` 규칙을 지켰습니다. 같은 규칙이 **양식 안내문**(`templates/README.md`)에도 적혀 있었기 때문입니다. `CLAUDE.md`에**만** 적힌 규칙이라면 Codex는 알 수 없습니다.

:::

<Quiz id="ch503-why" />

## CLAUDE.md를 AGENTS.md로 옮기기

회의록을 정리할 때 지키던 규칙을 Codex에도 알려 주려 합니다. 그렇다고 Claude Code를 그만 쓸 생각은 없어요. 두 도구를 번갈아 쓰려면 어떻게 할까요?

`CLAUDE.md`는 남기고, 같은 규칙을 `AGENTS.md`에도 적으면 됩니다. 아래에서는 이 일을 Codex에게 부탁해 볼 거예요.

옮긴 뒤에는 한 가지를 챙겨야 합니다. 나중에 규칙을 바꿀 때 한 파일만 고치면, 다른 도구는 예전 규칙을 따르게 됩니다.

**두 도구를 함께 쓴다면, 규칙을 바꿀 때 두 파일도 함께 고치세요.**

::: details 자세히 읽기 (눌러서 펼치기)

규칙을 옮기는 일도 Codex에게 맡겨 보겠습니다. 이번 실습에서도 2장처럼 같은 Codex를 터미널에서 실행하되, 규칙 하나를 **새로** 더했습니다. 나중에 이 규칙을 지키는지 보면, `AGENTS.md`를 읽었는지 꽤 믿을 만하게 짐작할 수 있습니다.

:::

```
CLAUDE.md는 Claude Code가 읽는 규칙 파일이야. 같은 규칙을 Codex도 읽도록 AGENTS.md로 옮겨 줘. 규칙 내용은 바꾸지 말고, 규칙 하나만 추가해 줘: '정리한 파일 맨 아래에 「원본과 대조할 것」 절을 두고, 숫자·이름·날짜 중 다시 확인할 것을 3개 이내로 적는다.' CLAUDE.md는 그대로 둬.
```

::: details 자세히 읽기 (눌러서 펼치기)

Codex는 `CLAUDE.md`의 다섯 규칙을 그대로 옮기고, 새 규칙을 6번으로 붙였습니다. 또 추가한 규칙 말고는 원본과 내용이 완전히 같은지 확인했다고 알렸습니다.

결과: [AGENTS.md](/practice/notes/results/codex/3장-AGENTS.md.txt)

`CLAUDE.md`를 남겨 둔 것은 같은 폴더를 Claude Code에서도 계속 쓰기 위해서입니다. 두 도구를 함께 쓴다면 규칙을 바꿀 때 **두 파일을 함께 고쳐야** 합니다. 한쪽만 고치면 두 도구가 서로 다른 규칙으로 일하게 됩니다.

:::

<Quiz id="ch503-move" />

## 규칙을 말하지 않고 시험하기

규칙 파일을 옮겼으니 잘 읽는지 확인하고 싶습니다. 그런데 부탁할 때 규칙까지 다시 말하면, 파일을 읽은 덕분인지 지금 한 말을 따른 것인지 구별하기 어렵겠지요.

그래서 `AGENTS.md`에만 새 규칙을 넣었습니다. 정리한 글 끝에 원본과 다시 견줄 내용을 적으라는 규칙이에요.

새 대화에서는 공부 필기를 정리해 달라고만 부탁합니다. 결과 끝에 그 내용이 적혀 있다면 파일을 읽고 따랐다고 볼 수 있어요. 다만 한 번 지켰다고 매번 지킨다는 뜻은 아닙니다.

**파일에만 적어 둔 규칙을 새 대화에서도 지키는지 확인해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

새 대화를 열고, 규칙은 언급하지 않은 채 공부 필기만 정리해 달라고 부탁합니다.

:::

```
inbox/공부-2026-10-28-프롬프트-강의.txt 를 공부 노트로 정리해서 notes/ 에 저장해 줘.
```

완성된 노트 맨 아래에 새 규칙에 따라 다음 절이 생겼습니다.

```
## 원본과 대조할 것

- 강의 날짜: 10/28(수). 원본에는 10/28로 적혀 있으며, 연도는 파일명의 2026년을 기준으로 했다.
- 강의 분량: 1시간.
- 강사가 소개한 프롬프트 작성 방법: 5가지.
```

결과: [규칙만으로 쓴 공부 노트](/practice/notes/results/codex/3장-공부노트-규칙확인.txt)

| 파일을 만든 시점 | 「원본과 대조할 것」 절 |
|---|---|
| AGENTS.md 전(2장 회의록) | 없음 |
| AGENTS.md 후(이 공부 노트) | 있음 |

출처: 이 가이드의 실습 결과(2026-11-01, 각 1회)

:::: details 자세히 읽기 (눌러서 펼치기)

새 규칙은 `AGENTS.md`에만 적혀 있었으니, Codex가 그 파일을 읽고 따랐다고 볼 수 있습니다. 다만 매번 지킨다는 보장은 없으므로 결과를 볼 때마다 확인하세요.

::: details 이 실험의 한계 (눌러서 펼치기)

- **한 번씩 해 본 결과**입니다.
- 규칙을 옮기기 전과 후에 쓴 메모 종류(회의록·공부 노트)가 다릅니다.
- 양식 점검표에도 "원본 메모와 한 번 대조했다"는 비슷한 항목이 있습니다.

더 확실히 확인하려면 **같은 메모**로 비교해 보세요. `AGENTS.md`가 없을 때 한 번, 있을 때 한 번 정리를 맡기면 됩니다.

:::

::::

<Quiz id="ch503-test" />

## AGENTS.md를 읽는 순서

평소에는 답을 한국어로 받고 싶지만, 정리도구 폴더에서는 영어로 받으려 한다고 해 볼게요. 모든 폴더에 쓸 규칙과 이 폴더에서만 쓸 규칙이 다릅니다.

두 규칙을 모두 적어 두면 어느 쪽을 따를까요?

Codex는 규칙 파일들을 이어 붙여 읽습니다. 지금 작업하는 폴더에 가까운 파일이 뒤에 붙고, 서로 다른 지시가 있으면 뒤에 나온 것을 따릅니다. 그래서 이 예에서는 정리도구 폴더의 영어 지시가 우선해요.

**규칙이 서로 다르면, 지금 작업하는 폴더에 가까운 파일의 지시가 우선합니다.**

`AGENTS.md`는 두 곳에 둘 수 있습니다.[^chain]

| 위치 | 적용 범위 | 예 |
|---|---|---|
| `~/.codex/AGENTS.md` | 내 모든 폴더 | "답은 한국어로" |
| 프로젝트 폴더의 `AGENTS.md` | 그 폴더만 | 정리도구 규칙 |

출처: Codex 공식 문서(일부만 옮김)[^chain]

::: details 자세히 읽기 (눌러서 펼치기)

두 곳에 모두 있으면 **이어 붙여서** 하나처럼 읽습니다. 지금 작업하는 폴더에 가까운 파일이 뒤에 붙고, 뒤에 나온 지침을 앞의 지침보다 우선해서 따릅니다.[^override]

예를 들어 `~/.codex/AGENTS.md`에는 "답은 한국어로", 정리도구 폴더의 `AGENTS.md`에는 "답은 영어로"라고 적혀 있다고 해 보세요. 정리도구 폴더의 파일이 뒤에 붙으므로, 이 폴더에서는 영어로 답합니다.

다만 파일을 끝없이 붙일 수는 없습니다. 합친 파일 크기가 기본 한도인 32KiB(키비바이트, 파일 크기 단위)에 이르면 그 뒤는 붙이지 않습니다.[^limit] 한국어로 대략 1만 자 남짓이니, 규칙은 짧게 적어 두세요.

:::

규칙을 고쳤는데 반영되지 않은 것 같다면 **새 대화를 시작**하거나 Codex를 다시 시작하세요. Codex는 실행을 시작할 때마다 규칙을 새로 읽습니다.[^restart]

아직 `AGENTS.md`가 없는 폴더라면 앱 입력창에 `/init`을 입력해 기본 틀을 만들 수도 있습니다.[^init]

<Quiz id="ch503-order" />

## 가져오기(Import)와 메모리

공부 필기를 여러 번 정리하다 보면 이런 생각이 듭니다. 늘 같은 방식으로 부탁했으니, 다음에도 알아서 기억해 주면 좋겠어요.

예전 작업의 맥락을 다음 작업에서도 활용하는 기능을 "메모리"라고 합니다. 내 컴퓨터의 Codex에서는 기본으로 꺼져 있어요. 그런데 이 기능을 켠다고 해서 꼭 지킬 규칙까지 맡겨도 될까요?

공식 문서는 메모리를 예전 일을 떠올리는 보조 수단으로만 보라고 안내합니다. 정리한 글 끝에 확인할 내용을 적는 규칙처럼 계속 필요한 지시는 파일에 남겨 두세요.

**꼭 지킬 규칙은 메모리에 맡기지 말고 `AGENTS.md`에 적어 두세요.**

이 장에서 직접 옮긴 설정을 한 번에 가져오는 기능도 있습니다. **가져오기**는 다른 에이전트의 설정을 Codex로 옮겨 주는 기능입니다. 앱에서는 Claude Code·Claude Cowork·Cursor의 설정을 가져올 수 있으며[^import-from], 앱 설정의 **Import** 메뉴에서 시작합니다.[^import-menu]

![ChatGPT 앱의 Settings → Import 화면: 「Import from another AI app」 아래에 Claude Code·Claude Cowork·Cursor가 있고 각각 Import 버튼이 있다](assets/shot-02-import.png)

::: details 자세히 읽기 (눌러서 펼치기)

이 가이드에서 확인한 화면(2026-11-01)에는 설정 왼쪽 목록에 **Import**가 있었습니다. 이 컴퓨터에서 찾은 Claude Code·Claude Cowork·Cursor 옆에는 각각 **Import** 버튼이 보였습니다. 다만 버튼을 누르지는 않았습니다.

:::

가져오기를 **실행하지 않은** 이유가 있습니다. 이 기능은 폴더 하나뿐 아니라 내 컴퓨터의 개인 설정까지 함께 살펴봅니다.[^import-scope] 규칙 파일, 스킬, 슬래시 명령, 설정 파일을 Codex에서 쓰는 형태로 바꿔 한꺼번에 옮깁니다. 예를 들어 `CLAUDE.md`는 `AGENTS.md`가 됩니다.[^import-map] 한 번에 많은 설정을 옮기므로, 무엇이 옮겨지는지 하나씩 확인하고 싶다면 이 장처럼 직접 옮기는 편이 낫습니다.

::: details 가져오기가 옮기는 것과 검토할 것 (눌러서 펼치기)

| Claude Code 쪽 | Codex로 오면 |
|---|---|
| 규칙 파일(`CLAUDE.md` 등) | `AGENTS.md` |
| 스킬 | 스킬 |
| 슬래시 명령(`/이름`) | 스킬(`$이름`) |
| `settings.json` | `config.toml` |

출처: Codex 공식 문서(일부만 옮김)[^import-map]

`settings.json`과 `config.toml`은 각 도구의 설정을 적어 두는 파일입니다. 이름은 다르지만 같은 역할을 합니다.

가져오기를 해도 원래 설정은 바뀌거나 지워지지 않습니다.[^import-keep] 다만 공식 문서는 가져온 뒤에 다음 항목을 꼭 검토하라고 안내합니다.[^import-review]

- 스킬이 쓸 수 있는 도구나 권한을 제한해 둔 부분
- 훅(정해진 때 자동으로 실행되는 스크립트)
- 빈칸에 값을 넣어 쓰는 명령(인자를 쓰는 명령)

설정에 **Import** 메뉴가 없다면 **General**에서 **Import other agent setup**을 찾아보세요.[^import-menu]

:::

::: details 자세히 읽기 (눌러서 펼치기)

**메모리**(Memories)는 예전 작업의 맥락을 다음 작업에서도 활용하는 기능입니다.[^memory] 내 컴퓨터의 Codex 메모리는 기본으로 꺼져 있습니다.[^memory-off] 공식 문서는 메모리를 예전 일을 떠올리는 보조 수단으로만 보고, 꼭 지킬 규칙은 메모리에 맡기지 말라고 안내합니다.[^memory-rules] **꼭 지킬 규칙은 `AGENTS.md`에** 적어 두세요.[^memory-agents]

:::

<Quiz id="ch503-import" />

## 직접 해 보기

1. 위의 요청을 입력해 `CLAUDE.md`를 `AGENTS.md`로 옮기고 새 규칙 하나도 더해 달라고 하세요.
2. `AGENTS.md`를 열어 원래 규칙이 그대로인지, 새 규칙이 붙었는지 확인하세요.
3. **새 대화**를 열고 규칙은 말하지 않은 채 공부 필기를 정리해 달라고 하세요.
4. 결과를 보고 새 규칙을 지켰는지 확인하세요.

**이어지는 과제**: 4장에서는 Codex가 무엇을 스스로 하고 무엇을 물어볼지 정하는 권한 메뉴와, 바뀐 내용을 되돌리는 법을 배웁니다.

## 정리

- Codex는 `AGENTS.md`를 읽습니다. `CLAUDE.md`는 그대로 두면 읽지 않습니다.
- 두 도구를 함께 쓴다면 규칙을 바꿀 때 두 파일을 함께 고치세요.
- 새 규칙을 넣고 대화에서 따로 말하지 않은 채 시험하면, 규칙 파일을 읽는지 확인할 수 있습니다(이번 실습: 전 0 → 후 1).
- 개인 규칙은 `~/.codex/AGENTS.md`에, 폴더 규칙은 그 폴더의 `AGENTS.md`에 적습니다. 지금 폴더에 가까운 쪽을 우선해서 따릅니다.
- 가져오기는 설정을 한 번에 옮기며, 개인 설정까지 살펴봅니다. 꼭 지킬 규칙은 메모리에 맡기지 말고 `AGENTS.md`에 적으세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Import | 임포트 | 다른 에이전트의 설정을 Codex로 옮기는 기능 |
| Memories | 메모리즈 | 예전 작업의 맥락을 다음 작업에서도 활용하는 기능 |
| `/init` | 이닛 | `AGENTS.md`의 기본 틀을 만드는 명령 |

<ChapterDone :chapter="503" />

다음 장: [4장. 권한과 되돌리기](04-permissions-undo.md)

[^agents]: Codex 공식 문서, 「Custom instructions with AGENTS.md」. "Codex reads `AGENTS.md` files before doing any work." https://learn.chatgpt.com/docs/agent-configuration/agents-md (확인일 2026-11-01)
[^ignored]: Codex 공식 문서, 「Custom instructions with AGENTS.md」. "Filenames not on this list are ignored for instruction discovery." https://learn.chatgpt.com/docs/agent-configuration/agents-md (확인일 2026-11-01)
[^chain]: Codex 공식 문서, 「Custom instructions with AGENTS.md」. "In your Codex home directory (defaults to `~/.codex`, unless you set `CODEX_HOME`), Codex reads `AGENTS.override.md` if it exists." / "Starting at the project root (typically the Git root), Codex walks down to your current working directory." https://learn.chatgpt.com/docs/agent-configuration/agents-md (확인일 2026-11-01)
[^override]: Codex 공식 문서, 「Custom instructions with AGENTS.md」. "Files closer to your current directory override earlier guidance because they appear later in the combined prompt." https://learn.chatgpt.com/docs/agent-configuration/agents-md (확인일 2026-11-01)
[^limit]: Codex 공식 문서, 「Custom instructions with AGENTS.md」. "Codex skips empty files and stops adding files once the combined size reaches the limit defined by `project_doc_max_bytes` (32 KiB by default)." https://learn.chatgpt.com/docs/agent-configuration/agents-md (확인일 2026-11-01)
[^restart]: Codex 공식 문서, 「Custom instructions with AGENTS.md」. "If instructions look stale, restart Codex in the target directory." https://learn.chatgpt.com/docs/agent-configuration/agents-md (확인일 2026-11-01)
[^init]: Codex 공식 문서, 「Slash commands」. "Generate an `AGENTS.md` scaffold for the current project." https://learn.chatgpt.com/docs/reference/slash-commands (확인일 2026-11-01)
[^import-from]: Codex 공식 문서, 「Import from another agent」. "The desktop app can import from **Claude Code**, **Claude Cowork**, or **Cursor**." https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^import-menu]: Codex 공식 문서, 「Import from another agent」. "If **Import** isn't available as a settings section yet, open **General** and find **Import other agent setup**." https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^import-map]: Codex 공식 문서, 「Import from another agent」. 표 「What ChatGPT can import」의 Instruction files·`settings.json`·Skills·Slash commands 행. https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^import-scope]: Codex 공식 문서, 「Import from another agent」. "The import flow checks both your user-level setup and your existing projects." https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^import-keep]: Codex 공식 문서, 「Import from another agent」. "Importing doesn't change or delete your existing agent setup." https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^import-review]: Codex 공식 문서, 「Import from another agent」. "Tool restrictions or permissions in imported skills and agents." / "Hooks whose behavior may differ after import." / "Prompt templates or command-style prompts that depend on arguments, shell interpolation, or file-path placeholders." https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^memory]: Codex 공식 문서, 「Memories」. "Memories let ChatGPT and Codex carry useful context from earlier work into future work." https://learn.chatgpt.com/docs/customization/memories (확인일 2026-11-01)
[^memory-off]: Codex 공식 문서, 「Memories」. "Local Codex memories are off by default." https://learn.chatgpt.com/docs/customization/memories (확인일 2026-11-01)
[^memory-rules]: Codex 공식 문서, 「Memories」. "Treat memories as a helpful recall layer, not as the only source for rules that must always apply." https://learn.chatgpt.com/docs/customization/memories (확인일 2026-11-01)
[^memory-agents]: Codex 공식 문서, 「Memories」. "Keep required team guidance in `AGENTS.md` or checked-in documentation." https://learn.chatgpt.com/docs/customization/memories (확인일 2026-11-01)
