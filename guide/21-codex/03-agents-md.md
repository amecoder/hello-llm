# 3장. 규칙 파일 AGENTS.md — CLAUDE.md를 Codex로 옮기기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Codex는 일을 시작하기 전에 **`AGENTS.md`**를 읽습니다. Claude Code의 `CLAUDE.md`는 그대로 두면 읽지 않습니다.
> 정리도구 폴더의 규칙을 `AGENTS.md`로 옮깁니다. 새 대화에서 **규칙을 말하지 않아도** 지키는지 시험합니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서를 바탕으로 썼습니다. 정리도구 폴더로 직접 해 본 결과도 담았습니다. 규칙 파일이 왜 필요한지는 [Claude Code 6장](../20-claude-code/06-claude-md.md)에서 설명했습니다. 여기서는 Codex에서 달라지는 점만 알아봅니다.

## Codex는 CLAUDE.md를 읽지 않는다

심부름할 때 적어 둔 쪽지를 보면 할 일을 알 수 있습니다. Codex도 일을 시작하기 전에 규칙을 적은 파일을 읽습니다. 그 파일의 이름은 `AGENTS.md`입니다.[^agents] 다른 이름의 파일을 쓰려면 설정에 따로 넣어야 합니다. 넣지 않은 이름은 규칙 파일로 읽지 않습니다.[^ignored] 그래서 `CLAUDE.md`는 그대로 두면 규칙으로 읽히지 않습니다.

2장에서 Codex가 한 일을 남긴 기록도 살펴봤습니다. Codex는 폴더에서 `AGENTS.md`를 찾았습니다. 파일이 없어서 양식(`templates/`)만 읽었습니다. `CLAUDE.md`는 열지 않았습니다.

그런데도 2장의 회의록은 `(메모에 없음)` 규칙을 지켰습니다. 메모에 없는 내용은 없다고 표시하라는 규칙입니다. 같은 규칙이 **양식 안내문**(`templates/README.md`)에도 있었기 때문입니다. 따라서 `CLAUDE.md`에**만** 적힌 규칙은 Codex가 모릅니다.

<Quiz id="ch503-why" />

## CLAUDE.md를 AGENTS.md로 옮기기

옮기는 일도 Codex에게 맡깁니다. 이번에도 2장처럼 같은 Codex를 터미널에서 썼습니다. 터미널은 글로 명령을 적는 화면입니다. 이번에는 규칙 하나를 **새로** 더했습니다. 나중에 이 규칙을 지키는지 살펴볼 것입니다. 그러면 `AGENTS.md`를 읽었는지 꽤 믿을 만하게 짐작할 수 있습니다.

```
CLAUDE.md는 Claude Code가 읽는 규칙 파일이야. 같은 규칙을 Codex도 읽도록 AGENTS.md로 옮겨 줘. 규칙 내용은 바꾸지 말고, 규칙 하나만 추가해 줘: '정리한 파일 맨 아래에 「원본과 대조할 것」 절을 두고, 숫자·이름·날짜 중 다시 확인할 것을 3개 이내로 적는다.' CLAUDE.md는 그대로 둬.
```

Codex는 `CLAUDE.md`의 다섯 규칙을 그대로 옮겼습니다. 새 규칙은 6번으로 붙였습니다. 그리고 새 규칙을 뺀 나머지 내용이 원본과 완전히 같은지 확인했다고 알렸습니다.

결과: [AGENTS.md](/practice/notes/results/codex/3장-AGENTS.md.txt)

`CLAUDE.md`를 지우지 않은 이유가 있습니다. 같은 폴더를 Claude Code에서도 계속 쓰려는 것입니다. 대신 **두 파일을 함께 고쳐야** 합니다. 한쪽만 고치면 두 도구가 다른 규칙으로 일합니다.

<Quiz id="ch503-move" />

## 규칙을 말하지 않고 시험하기

새 대화를 열어 보세요. 규칙 이야기는 하지 않고 공부 필기만 정리해 달라고 합니다.

```
inbox/공부-2026-10-28-프롬프트-강의.txt 를 공부 노트로 정리해서 notes/ 에 저장해 줘.
```

결과 맨 아래에 새 규칙에서 부탁한 부분이 생겼습니다. 여기서 대조는 원본과 나란히 놓고 맞는지 살펴본다는 뜻입니다.

```
## 원본과 대조할 것

- 강의 날짜: 10/28(수). 원본에는 10/28로 적혀 있으며, 연도는 파일명의 2026년을 기준으로 했다.
- 강의 분량: 1시간.
- 강사가 소개한 프롬프트 작성 방법: 5가지.
```

결과: [규칙만으로 쓴 공부 노트](/practice/notes/results/codex/3장-공부노트-규칙확인.txt)

| 언제 만든 파일 | 「원본과 대조할 것」이라는 부분 |
|---|---|
| AGENTS.md 전(2장 회의록) | 없음 |
| AGENTS.md 후(이 공부 노트) | 있음 |

출처: 이 가이드의 실습 결과(2026-11-01, 각 1회)

새 규칙은 `AGENTS.md`에만 있었습니다. 그래서 Codex가 그 파일을 읽고 따랐다고 볼 수 있습니다. 하지만 매번 지킨다는 보장은 없습니다. 결과를 볼 때마다 확인해 보세요.

::: details 이 실험의 한계 (눌러서 펼치기)

- **한 번씩 해 본 결과**입니다.
- 규칙을 넣기 전에는 회의록을 정리했습니다. 넣은 뒤에는 공부 노트를 정리했습니다.
- 양식 점검표에도 "원본 메모와 한 번 대조했다"는 비슷한 항목이 있습니다. 원본과 나란히 놓고 살펴봤다는 뜻입니다.

더 확실히 알려면 **같은 메모**로 시험해 보세요. `AGENTS.md`가 없을 때 한 번 정리합니다. 파일이 있을 때도 한 번 정리한 뒤 결과를 비교합니다.

:::

<Quiz id="ch503-test" />

## AGENTS.md를 읽는 순서

`AGENTS.md`는 두 곳에 둘 수 있습니다.[^chain]

| 위치 | 규칙이 쓰이는 곳 | 예 |
|---|---|---|
| `~/.codex/AGENTS.md` | 내 모든 폴더 | "답은 한국어로" |
| 프로젝트 폴더의 `AGENTS.md` | 그 폴더만 | 정리도구 규칙 |

출처: Codex 공식 문서(일부만 옮김)[^chain]

둘 다 있으면 **이어 붙여서** 하나처럼 읽습니다. 지금 작업하는 폴더에 가까운 파일이 뒤에 붙습니다. 규칙이 서로 다르면 뒤에 붙은 규칙을 먼저 따릅니다.[^override]

예를 들어 `~/.codex/AGENTS.md`에는 "답은 한국어로"라고 적혀 있습니다. 정리도구 폴더의 `AGENTS.md`에는 "답은 영어로"라고 적혀 있습니다. 이때 정리도구 폴더의 파일이 뒤에 붙습니다. 그래서 이 폴더에서는 영어로 답합니다.

붙일 수 있는 양에는 한도가 있습니다. 기본 한도는 합친 크기 32KiB입니다. KiB는 키비바이트라고 읽는 파일 크기 단위입니다. 이 크기에 닿으면 그 뒤는 붙이지 않습니다.[^limit] 한국어로 대략 1만 자 남짓입니다. 그러니 규칙은 짧게 적어 두세요.

규칙을 고쳤는데 달라진 점이 없나요? **새 대화를 시작**하거나 Codex를 다시 시작해 보세요. Codex는 실행을 시작할 때마다 규칙을 새로 읽습니다.[^restart]

`AGENTS.md`가 아직 없다면 앱 입력창에 `/init`을 입력해 보세요. 규칙을 채워 넣을 기본 틀을 만들 수도 있습니다.[^init]

<Quiz id="ch503-order" />

## 가져오기(Import)와 메모리

새 공책에 예전 공책의 약속을 옮겨 적듯이, 다른 AI 도구의 설정을 옮길 수도 있습니다. 이 일을 한 번에 해 주는 기능이 **가져오기**입니다. 앱에서는 Claude Code·Claude Cowork·Cursor에서 가져올 수 있습니다.[^import-from] 앱 설정을 열고 **Import** 메뉴에서 시작합니다.[^import-menu]

![ChatGPT 앱의 Settings → Import 화면: 「Import from another AI app」 아래에 Claude Code·Claude Cowork·Cursor가 있고 각각 Import 버튼이 있다](assets/shot-02-import.png)

이 가이드의 화면(2026-11-01)에서는 설정 왼쪽 목록에 **Import**가 있었습니다. 이 컴퓨터에서 찾은 Claude Code·Claude Cowork·Cursor도 보였습니다. 각각 옆에 **Import** 버튼이 있었습니다. 이 가이드는 버튼을 누르지 않았습니다.

이 가이드는 가져오기를 **실행하지 않았습니다.** 가져오기는 폴더 하나만 살펴보지 않습니다. 내 컴퓨터의 개인 설정도 함께 살펴봅니다.[^import-scope] 그리고 아래 항목을 Codex에 맞게 바꿔 한꺼번에 옮깁니다.

- 규칙 파일
- 스킬: 특정 일을 하는 방법을 적어 둔 안내
- 슬래시 명령: 빗금으로 시작하는 명령
- 설정 파일

예를 들어 `CLAUDE.md`는 `AGENTS.md`가 됩니다.[^import-map] 한 번에 많은 것이 옮겨집니다. 무엇이 옮겨지는지 하나씩 보고 싶다면 이 장처럼 Codex에게 규칙 파일만 옮겨 달라고 하는 편이 낫습니다.

::: details 가져오기가 옮기는 것과 검토할 것 (눌러서 펼치기)

| Claude Code 쪽 | Codex로 오면 |
|---|---|
| 규칙 파일(`CLAUDE.md` 등) | `AGENTS.md` |
| 스킬 | 스킬 |
| 슬래시 명령(`/이름`) | 스킬(`$이름`) |
| `settings.json` | `config.toml` |

출처: Codex 공식 문서(일부만 옮김)[^import-map]

`settings.json`과 `config.toml`은 각 도구의 설정을 적어 두는 파일입니다. 이름만 다를 뿐 같은 역할입니다.

가져와도 원래 설정은 바뀌거나 지워지지 않습니다.[^import-keep] 다만 가져온 뒤에는 아래 내용을 꼭 살펴보라고 합니다.[^import-review]

- 스킬이 쓸 도구나 허락받은 일의 범위를 제한한 부분
- 훅: 정해진 때 자동으로 실행되는 짧은 프로그램
- 인자를 쓰는 명령: 빈칸에 값을 넣어 쓰는 명령

설정에 **Import** 메뉴가 없다면 **General**을 열어 보세요. 그 안에서 **Import other agent setup**을 찾습니다.[^import-menu]

:::

지난번 숙제 이야기를 떠올리면 다음 이야기를 잇기 쉽습니다. 이처럼 예전 작업의 앞뒤 사정을 다음 작업에 가져가는 기능이 **메모리**(Memories)입니다.[^memory] 내 컴퓨터의 Codex 메모리는 기본으로 꺼져 있습니다.[^memory-off] 공식 문서는 메모리를 예전 작업을 떠올릴 때 도움을 주는 기능으로만 보라고 합니다. 꼭 지킬 규칙은 메모리에 맡기지 말라고 합니다.[^memory-rules] **꼭 지킬 규칙은 `AGENTS.md`에** 적으라고 합니다.[^memory-agents]

<Quiz id="ch503-import" />

## 직접 해 보기

1. 위의 요청을 입력해 보세요. `CLAUDE.md`를 `AGENTS.md`로 옮기고 새 규칙 하나를 더하게 합니다.
2. `AGENTS.md`를 열어 보세요. 원래 규칙이 그대로인지, 새 규칙이 붙었는지 살펴봅니다.
3. **새 대화**를 열어 보세요. 규칙 이야기는 하지 않고 공부 필기를 정리해 달라고 합니다.
4. 결과에 새 규칙이 지켜졌는지 확인해 보세요. 규칙 파일을 읽고 따랐는지 살펴보기 위해서입니다.

**이어지는 과제**: 4장에서는 권한 메뉴를 배웁니다. Codex가 스스로 해도 되는 일과 물어봐야 하는 일을 정하는 메뉴입니다. 바뀐 내용을 되돌리는 법도 배웁니다.

## 정리

- Codex는 `AGENTS.md`를 읽습니다. `CLAUDE.md`는 그대로 두면 읽지 않습니다.
- 두 도구를 함께 쓰면 두 파일을 함께 고칩니다.
- 새 규칙을 넣고 말하지 않은 채 시험해 보세요. 규칙 파일을 읽었는지 살펴볼 수 있습니다. 이번 실습에서 「원본과 대조할 것」이라는 부분은 규칙을 넣기 전 0개에서 넣은 후 1개가 되었습니다.
- 개인 규칙은 `~/.codex/AGENTS.md`에 적습니다. 폴더 규칙은 폴더의 `AGENTS.md`에 적습니다. 둘이 다르면 지금 폴더에 가까운 쪽을 먼저 따릅니다.
- 가져오기는 설정을 한 번에 옮깁니다. 개인 설정까지 살펴본다는 점도 기억하세요. 꼭 지킬 규칙은 메모리에 맡기지 말고 `AGENTS.md`에 적습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Import | 임포트 | 다른 AI 도구의 설정을 Codex로 옮기는 기능 |
| Memories | 메모리즈 | 예전 작업의 앞뒤 사정을 다음에 떠올리는 기능 |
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
