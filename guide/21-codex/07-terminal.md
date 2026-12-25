# 7장. 터미널에서 쓰기 — `codex exec` 한 줄로 정리도구 확인

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 글로 명령을 적는 화면을 터미널이라고 합니다. 여기서 쓰는 Codex가 Codex CLI입니다. CLI는 글로 명령을 주고받는 방식을 뜻하는 영어 약자입니다. Codex CLI는 실행한 폴더의 규칙 파일인 `AGENTS.md`를 읽습니다. 작업 방법을 담은 스킬도 읽습니다.
> `codex exec "할 일"`은 한 번 실행하고 끝납니다. **기본은 파일을 읽기만 하는 읽기 전용**입니다. Claude Code에서 한 번 묻고 답을 받는 명령인 `claude -p`와 비슷합니다. 하지만 기본이 읽기 전용이라는 점은 다릅니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서를 바탕으로 썼습니다. macOS 터미널에서 Codex CLI를 실행한 결과도[^version] 함께 살폈습니다. **터미널이 처음이라면 이 장은 건너뛰어도 됩니다.** 터미널이 무엇인지는 [Claude Code 10장](../20-claude-code/10-terminal.md)에서 설명했습니다.

## 설치하고 시작하기

공식 문서에 나온 설치 명령은 다음과 같습니다.[^install]

```bash
# macOS, Linux
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

```powershell
# Windows PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

명령의 각 부분은 이런 일을 합니다.

- `curl -fsSL 주소`: 주소에서 설치 순서를 적은 파일을 내려받습니다. 이런 파일을 설치 스크립트라고 합니다. `-fsSL`은 명령에 조건을 붙이는 옵션 네 개입니다. "오류가 나면 멈추기, 진행 표시 숨기기, 오류는 보여 주기, 주소가 옮겨졌으면 따라가기"를 뜻합니다.
- `|`(파이프): 앞 명령의 결과를 뒤 명령에 넘깁니다.
- `sh`: 넘겨받은 스크립트를 실행합니다.
- Windows 쪽도 같습니다. `irm`이 내려받고, `iex`가 실행합니다. `-ExecutionPolicy ByPass`는 이번 한 번만 스크립트 실행 제한을 풀어 줍니다.

**설치 명령이 공식 문서(learn.chatgpt.com)와 같은지 확인하세요.** 인터넷에서 받은 스크립트를 바로 실행하기 때문입니다.

설치가 끝나면 아래 명령을 한 줄씩 입력합니다. 각 줄 끝에서 Enter 키를 눌러 실행하세요. 정리도구 폴더로 이동한 뒤 `codex`가 열립니다. 처음에는 **Sign in with ChatGPT**를 골라 로그인합니다.[^signin]

```bash
cd ~/hello-ai-연습/정리도구
codex
```

터미널의 Codex는 **실행한 폴더**를 그 대화의 작업 공간인 프로젝트로 봅니다.[^cwd] 앱에서는 Choose project로 폴더를 골랐습니다. 여기서는 폴더를 옮기는 명령인 `cd`가 그 일을 대신합니다.

<Quiz id="ch507-install" />

## `codex exec` — 한 번 묻고 끝내기

심부름 하나를 부탁하고 결과만 받는 경우를 떠올려 보세요. `codex exec`도 대화 화면 없이 한 번 실행하고 끝납니다.[^exec] Claude Code 10장에서 했던 질문을 해 봤습니다.

```bash
cd ~/hello-ai-연습/정리도구
codex exec "notes 폴더의 파일 목록을 보여 주고, 각 파일이 어떤 양식(templates 중 무엇)으로 쓰였는지 한 줄씩 알려 줘. 파일은 고치지 마. 답은 짧게 표로만."
```

답만 깔끔하게 나왔습니다. 전체 내용은 [7장-codex-exec-출력.txt](/practice/notes/results/codex/7장-codex-exec-출력.txt)에서 볼 수 있습니다.

| notes 파일 | 사용된 양식 |
|---|---|
| 공부-2026-10-28-프롬프트-강의.md | templates/공부노트.md |
| 주간회고-2026-10-26.md | templates/주간회고.md |
| 회의록-2026-10-27-주간회의.md | templates/회의록.md |

출처: 이 가이드의 실습 결과(2026-11-01). 진행 기록은 따로 버리고 최종 답만 남겼습니다.

`codex exec`는 진행 상황과 최종 답을 **서로 다른 길로** 내보냅니다.[^stdout]

- 진행 상황: 진행 기록과 오류가 나가는 길인 stderr로 나갑니다. 스탠다드 에러라고 읽습니다.
- 최종 답: 정식 답이 나가는 길인 stdout으로만 나갑니다. 스탠다드 아웃이라고 읽습니다.

그래서 결과를 파일에 담을 때 편합니다. `codex exec "…" > 결과.md`를 입력해 보세요. `>`는 "정식 출력을 화면 대신 이 파일에 담아라"라는 기호입니다. 화면에는 진행 상황만 지나갑니다. `결과.md`에는 최종 답만 담깁니다.

하지만 같은 이름의 파일이 있으면 주의해야 합니다. `>`가 원래 내용을 지우고 새로 쓰기 때문입니다. 그러니 처음 쓰는 새 이름을 고르세요.

![codex exec "…" 뒤에 > 결과.md 를 붙여 치면 Codex가 한 번 실행하고(기본은 읽기 전용) 끝난다. 진행 상황은 stderr로 화면에 지나가고, 최종 답은 stdout으로 나가 결과.md 에만 담긴다](assets/ch507-exec-flow.svg)

**`codex exec`는 기본이 읽기 전용입니다.** 파일을 고치게 하려면 `--sandbox workspace-write`를 붙입니다.[^readonly] 이 가이드의 2·3·5장 실습도 이 옵션을 붙여 실행했습니다.

```bash
codex exec --sandbox workspace-write '$weekly-review'
```

`codex exec`는 무엇을 허락할지 **미리 정해 두고** 실행합니다.[^preset] 하지만 위 옵션을 붙여도 모든 폴더에 쓸 수 있는 것은 아닙니다. 이 가이드의 5장 실습에서도 `.agents` 폴더에 쓰기가 막혔습니다. 이때 Codex는 허락을 묻지 못하고 멈췄습니다. 그래서 허락이 필요한 일은 앱에서 하는 편이 편합니다. 대화를 주고받는 방식인 대화형 `codex`를 써도 됩니다.

Codex가 작업할 범위를 가두는 장치를 샌드박스라고 합니다. 샌드박스와 허락을 모두 끄는 위험한 옵션도 있습니다. 하지만 메모 정리에는 쓰지 마세요.

::: details 옛 글에 나오는 옵션과 위험한 옵션 (눌러서 펼치기)

옛 글에 나오는 `--full-auto` 옵션은 이제 지원하지 않습니다.[^fullauto] 샌드박스와 허락을 모두 끄는 `--dangerously-bypass-approvals-and-sandbox` 같은 옵션도 있습니다.[^yolo] 하지만 메모 정리에는 필요 없습니다.

:::

<Quiz id="ch507-exec" />

## 대화형 `codex` 안의 명령

`codex`로 대화형을 열면 `/`로 시작하는 명령을 씁니다. `/`는 슬래시라고 읽는 기호입니다.

| 명령 | 하는 일 |
|---|---|
| `/permissions` | 허락할 범위인 권한 바꾸기 |
| `/import` | Claude Code·Cursor 설정 가져오기 |
| `/resume` | 저장된 대화 이어 가기 |
| `/status` | 대화 정보와 남은 사용량 보기 |
| `/skills` | 스킬 목록 보기 |

출처: Codex 공식 문서[^permissions][^import][^resume][^status][^skills]

Cursor는 AI의 도움을 받아 코드를 쓰는 도구입니다. 위 표의 가져오기는 이런 도구에서 쓰던 설정을 Codex로 옮기는 일입니다.

대화형을 끝낸 뒤 터미널에서 이어 가려면 `codex resume`을 입력합니다.[^resume]

`/permissions`와 `/import`는 **터미널 쪽 명령**입니다. 앱에서는 입력창 아래 권한 메뉴(4장)를 씁니다. 설정을 가져올 때는 설정의 Import 메뉴(3장)를 씁니다.

<Quiz id="ch507-commands" />

## 직접 해 보기

1. 공식 문서의 설치 명령과 위 명령이 같은지 확인하고 설치하세요. 이미 설치했다면 `codex --version`으로 버전을 확인하세요.
2. 정리도구 폴더로 이동하세요. 위의 읽기 전용 `codex exec` 질문을 실행해 답을 살펴보세요.
3. `codex`로 대화형을 여세요. `/status`를 입력해 대화 정보와 남은 사용량을 보세요.
4. 달러 기호인 `$`를 입력하거나 `/skills`를 실행하세요. 여기서 달러 기호는 쓸 스킬을 고를 때 쓰는 표시입니다. 그래서 입력하면 스킬 목록을 볼 수 있습니다. 5장의 스킬 이름이 보이는지 확인합니다.[^skills]

**이어지는 과제**: 8장에서는 비용·데이터·안전을 정리합니다. 숨은 지시가 든 메모를 Codex가 어떻게 다루는지도 확인합니다.

## 정리

- 터미널의 Codex는 실행한 폴더를 프로젝트로 봅니다. 그 폴더의 `AGENTS.md`·스킬을 읽습니다.
- 설치 명령은 공식 문서와 같은지 확인하고 실행합니다.
- `codex exec`는 한 번 실행하고 끝납니다. 기본은 읽기 전용입니다. 파일을 고치려면 `--sandbox workspace-write`를 붙입니다.
- `codex exec`는 허락 방식을 미리 정해 두고 실행합니다. 그래서 허락이 필요한 일은 앱이나 대화형에서 하는 편이 편합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Codex CLI | 코덱스 씨엘아이 | 터미널에서 쓰는 Codex |
| `codex exec` | 코덱스 이그젝 | 한 번 실행하고 끝내는 방식 |
| stdout / stderr | 스탠다드 아웃 / 스탠다드 에러 | 최종 답이 나가는 길 / 진행 상황·오류가 나가는 길 |

<ChapterDone :chapter="507" />

다음 장: [8장. 비용·데이터·안전, 그리고 도구 고르기](08-safety-choose.md)

[^version]: 이 가이드가 실행한 버전은 Codex CLI 0.166.0입니다.
[^install]: Codex 공식 문서, 「Codex CLI」. "curl -fsSL https://chatgpt.com/codex/install.sh | sh" / "powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"" https://learn.chatgpt.com/docs/codex/cli (확인일 2026-11-01)
[^signin]: Codex 공식 문서, 「Codex CLI」. "Open a project directory and run `codex`. The first time you run Codex, choose **Sign in with ChatGPT** or another available sign-in method." https://learn.chatgpt.com/docs/codex/cli (확인일 2026-11-01)
[^cwd]: Codex 공식 문서, 「Projects and chats」. "Codex CLI treats the directory where you start it as the project for the chat." https://learn.chatgpt.com/docs/projects (확인일 2026-11-01)
[^exec]: Codex 공식 문서, 「Non-interactive mode」. "Non-interactive mode lets you run Codex from scripts (for example, continuous integration (CI) jobs) without opening the interactive TUI." https://learn.chatgpt.com/docs/non-interactive-mode (확인일 2026-11-01)
[^stdout]: Codex 공식 문서, 「Non-interactive mode」. "While `codex exec` runs, Codex streams progress to `stderr` and prints only the final agent message to `stdout`." https://learn.chatgpt.com/docs/non-interactive-mode (확인일 2026-11-01)
[^readonly]: Codex 공식 문서, 「Non-interactive mode」. "By default, `codex exec` runs in a read-only sandbox." / "Allow edits: `codex exec --sandbox workspace-write "<task>"`" https://learn.chatgpt.com/docs/non-interactive-mode (확인일 2026-11-01)
[^fullauto]: Codex 공식 문서, 「Non-interactive mode」. "`--full-auto` is no longer supported." https://learn.chatgpt.com/docs/non-interactive-mode (확인일 2026-11-01)
[^yolo]: Codex 공식 문서, 「Agent approvals & security」. "`--dangerously-bypass-approvals-and-sandbox` (alias: `--yolo`)" https://learn.chatgpt.com/docs/agent-approvals-security (확인일 2026-11-01)
[^permissions]: Codex 공식 문서, 「Permissions」. "In the CLI, enter `/permissions`." https://learn.chatgpt.com/docs/permission-modes (확인일 2026-11-01)
[^import]: Codex 공식 문서, 「Import from another agent」. "Start a local Codex CLI session and type `/import`." https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^resume]: Codex 공식 문서, 「Projects and chats」. "Use `/resume` while Codex is open, or run `codex resume`, to continue a saved chat." https://learn.chatgpt.com/docs/projects (확인일 2026-11-01)
[^status]: Codex 공식 문서, 「Pricing」. "If you want to see your remaining limits during an active Codex CLI session, you can use `/status`." https://learn.chatgpt.com/docs/pricing (확인일 2026-11-01)
[^skills]: Codex 공식 문서, 「Build skills」. "In Codex CLI or the IDE extension, run `/skills` or type `$` to mention a skill." https://learn.chatgpt.com/docs/build-skills (확인일 2026-11-01)
[^preset]: Codex 공식 문서, 「Non-interactive mode」. "Run with explicit, pre-set sandbox and approval settings." https://learn.chatgpt.com/docs/non-interactive-mode (확인일 2026-11-01)
