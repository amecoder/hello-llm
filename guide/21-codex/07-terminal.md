# 7장. 터미널에서 쓰기 — `codex exec` 한 줄로 정리도구 확인

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: Codex CLI는 터미널에서 쓰는 Codex입니다. 실행한 폴더의 `AGENTS.md`와 스킬을 읽습니다.
> `codex exec "할 일"`은 한 번 실행하고 끝나며, **기본은 읽기 전용**입니다. Claude Code의 `claude -p`와 비슷하지만 이 점이 다릅니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서와 macOS 터미널에서 Codex CLI를 직접 실행한 결과를[^version] 바탕으로 썼습니다. **터미널이 처음이라면 이 장은 건너뛰어도 됩니다.** 터미널이 무엇인지는 [Claude Code 10장](../20-claude-code/10-terminal.md)에서 설명했습니다.

정리도구에 메모가 쌓였습니다. 오늘은 길게 대화할 필요 없이, 어떤 파일이 있는지만 보고 싶어요. 터미널에서는 할 일을 한 줄로 적고 결과를 받을 수 있습니다. 이런 방식이 편한 날도 있으니 한번 익혀 봅시다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 설치하고 시작하기

정리도구를 터미널에서 써 보려고 설치 명령을 찾았습니다. 긴 명령을 보니 일단 복사해서 붙여 넣고 싶어요.

실행하기 전에 무엇부터 보면 될까요?

이 명령은 인터넷에서 설치 순서를 적은 파일을 받아 곧바로 실행합니다. 주소에서 파일을 가져오는 데서 끝나는 게 아니에요. 그래서 공식 문서에 적힌 명령과 같은지 먼저 살펴야 합니다.

설치를 마치면 정리도구 폴더로 이동해 시작하세요. 터미널의 Codex는 시작한 폴더를 작업할 곳으로 봅니다.

**설치 명령은 공식 문서에 적힌 그대로인지 확인한 뒤 실행하세요.**

공식 문서에 나온 설치 명령은 다음과 같습니다.[^install]

```bash
# macOS, Linux
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

```powershell
# Windows PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

::: details 자세히 읽기 (눌러서 펼치기)

각 부분이 무슨 뜻인지 살펴보겠습니다.

- `curl -fsSL 주소`: 해당 주소에서 설치 스크립트(설치 순서를 적어 둔 파일)를 내려받습니다. `-fsSL`은 "오류가 나면 멈추기, 진행 표시 숨기기, 오류는 보여 주기, 주소가 옮겨졌으면 따라가기"라는 옵션 네 개를 붙여 쓴 것입니다.
- `|`(파이프): 앞 명령의 결과를 뒤 명령에 넘깁니다.
- `sh`: 넘겨받은 스크립트를 실행합니다.
- Windows 명령도 같은 방식입니다. `irm`이 내려받고 `iex`가 실행하며, `-ExecutionPolicy ByPass`는 이번 한 번만 스크립트 실행 제한을 풀어 줍니다.

**설치 명령은 공식 문서(learn.chatgpt.com)에 적힌 그대로인지 확인하고 실행하세요.** 인터넷에서 받은 스크립트를 곧바로 실행하는 명령이기 때문입니다.

:::

설치가 끝나면 정리도구 폴더로 이동해 `codex`를 입력합니다. 처음에는 **Sign in with ChatGPT**를 고릅니다.[^signin]

```bash
cd ~/hello-ai-연습/정리도구
codex
```

::: details 자세히 읽기 (눌러서 펼치기)

터미널의 Codex는 **실행한 폴더**를 그 대화의 프로젝트로 봅니다.[^cwd] 앱에서는 Choose project로 폴더를 골랐다면, 터미널에서는 `cd`로 작업할 폴더에 이동한 뒤 시작합니다.

:::

<Quiz id="ch507-install" />

## `codex exec` — 한 번 묻고 끝내기

메모마다 어떤 양식으로 쓰였는지만 확인하고 싶습니다. 이 일 하나를 부탁하려고 대화를 계속 열어 둘 필요가 있을까요?

`codex exec` 뒤에 할 일을 적으면 한 번 실행하고 끝납니다. 파일을 살펴보고 답을 받는 데 쓸 수 있어요.

그런데 메모를 고쳐 달라고 했는데 그대로라면, 부탁을 잘못 쓴 걸까요? 먼저 실행할 때 붙인 옵션을 살펴보세요. 기본 상태에서는 파일을 읽기만 합니다.

파일 수정까지 맡기려면 `--sandbox workspace-write`를 붙여야 해요. 읽기만 하던 Codex가 파일을 고칠 수도 있게 해 주는 옵션입니다.

**`codex exec`는 기본이 읽기 전용이므로, 파일 수정에는 별도 옵션이 필요합니다.**

`codex exec`는 대화 화면을 열지 않고 한 번 실행한 뒤 끝납니다.[^exec] Claude Code 10장에서 했던 질문을 그대로 해 봤습니다.

```bash
cd ~/hello-ai-연습/정리도구
codex exec "notes 폴더의 파일 목록을 보여 주고, 각 파일이 어떤 양식(templates 중 무엇)으로 쓰였는지 한 줄씩 알려 줘. 파일은 고치지 마. 답은 짧게 표로만."
```

답만 깔끔하게 나왔습니다(전체 출력: [7장-codex-exec-출력.txt](/practice/notes/results/codex/7장-codex-exec-출력.txt)).

| notes 파일 | 사용된 양식 |
|---|---|
| 공부-2026-10-28-프롬프트-강의.md | templates/공부노트.md |
| 주간회고-2026-10-26.md | templates/주간회고.md |
| 회의록-2026-10-27-주간회의.md | templates/회의록.md |

출처: 이 가이드의 실습 결과(2026-11-01). 진행 기록은 빼고 최종 답만 남겼습니다.

`codex exec`는 진행 상황과 최종 답을 **서로 다른 통로로** 내보냅니다.[^stdout]

- 진행 상황: stderr(스탠다드 에러)로 내보냅니다.
- 최종 답: stdout(스탠다드 아웃)으로만 내보냅니다.

이 차이는 결과를 파일로 저장할 때 유용합니다. 예를 들어 `codex exec "…" > 결과.md`를 입력해 보세요. `>`는 "stdout으로 나오는 내용을 화면 대신 이 파일에 담아라"라는 뜻입니다. 그래서 화면에는 진행 상황만 나오고, `결과.md`에는 최종 답만 담깁니다. 같은 이름의 파일이 이미 있으면 `>`가 그 내용을 지우고 새로 쓰므로, 처음 쓰는 파일 이름을 고르세요.

![codex exec "…" 뒤에 > 결과.md 를 붙여 치면 Codex가 한 번 실행하고(기본은 읽기 전용) 끝난다. 진행 상황은 stderr로 화면에 지나가고, 최종 답은 stdout으로 나가 결과.md 에만 담긴다](assets/ch507-exec-flow.svg)

::: details 자세히 읽기 (눌러서 펼치기)

**`codex exec`는 기본이 읽기 전용입니다.** 파일을 고치게 하려면 `--sandbox workspace-write`를 붙입니다.[^readonly] 이 가이드의 2·3·5장 실습도 이 옵션을 붙여 실행했습니다.

```bash
codex exec --sandbox workspace-write '$weekly-review'
```

:::

`codex exec`는 허락 방식을 **미리 정해 두고** 실행합니다.[^preset] 이 가이드의 5장 실습에서는 `.agents` 폴더에 파일을 쓸 수 없게 되자 Codex가 허락을 묻지 못하고 그대로 멈췄습니다. 허락이 필요한 일은 앱이나 대화형 `codex`에서 하면 편합니다.

샌드박스와 허락을 모두 끄는 위험한 옵션도 있지만, 메모 정리에는 쓰지 마세요.

::: details 옛 글에 나오는 옵션과 위험한 옵션 (눌러서 펼치기)

예전 글에 나오는 `--full-auto` 옵션은 더 이상 지원하지 않습니다.[^fullauto] 샌드박스와 허락을 모두 끄는 `--dangerously-bypass-approvals-and-sandbox` 같은 옵션도 있지만[^yolo], 메모 정리에는 필요 없습니다.

:::

<Quiz id="ch507-exec" />

## 대화형 `codex` 안의 명령

메모를 확인한 뒤에는 Codex와 대화를 이어 가며 정리할 일을 의논하려고 합니다. 이번에는 `codex`를 입력해 대화 화면을 열었어요.

작업하다 보니 지금 대화의 정보와 남은 사용 한도가 궁금합니다. 어디서 볼 수 있을까요?

이 화면에서는 `/`로 시작하는 명령을 쓸 수 있습니다. `/status`를 입력하면 대화 정보와 남은 한도를 볼 수 있어요. 아래 표에는 저장된 대화를 잇거나 스킬 목록을 보는 명령도 모아 두었습니다.

**대화형 Codex에서 대화 정보와 남은 한도가 궁금하면 `/status`를 입력하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

`codex`를 실행해 대화 화면을 열면 `/`로 시작하는 명령을 쓸 수 있습니다.

:::

| 명령 | 하는 일 |
|---|---|
| `/permissions` | 권한 바꾸기(앱의 권한 메뉴) |
| `/import` | Claude Code·Cursor 설정 가져오기 |
| `/resume` | 저장된 대화 이어 가기 |
| `/status` | 대화 정보와 남은 한도 보기 |
| `/skills` | 스킬 목록 보기 |

출처: Codex 공식 문서[^permissions][^import][^resume][^status][^skills]

대화 화면을 닫은 뒤 터미널에서 다시 이어 가려면 `codex resume`을 입력합니다.[^resume]

::: details 자세히 읽기 (눌러서 펼치기)

`/permissions`와 `/import`는 **터미널에서 쓰는 명령**입니다. 앱에서는 입력창 아래 권한 메뉴(4장)와 설정의 Import 메뉴(3장)를 씁니다.

:::

<Quiz id="ch507-commands" />

## 직접 해 보기

1. 공식 문서의 설치 명령과 위 명령이 같은지 확인한 뒤 설치해 보세요. 이미 설치했다면 `codex --version`을 입력합니다.
2. 정리도구 폴더로 이동해 위의 읽기 전용 `codex exec` 질문을 실행해 보세요.
3. `codex`로 대화 화면을 열고 `/status`를 입력해 보세요.
4. `$`를 입력하거나 `/skills`를 실행해 5장의 스킬 이름이 보이는지 확인해 보세요.[^skills]

**이어지는 과제**: 8장에서는 비용·데이터·안전을 정리하고, 숨은 지시가 든 메모를 Codex가 어떻게 다루는지 확인합니다.

## 정리

- 터미널의 Codex는 실행한 폴더를 프로젝트로 보고, 그 폴더의 `AGENTS.md`와 스킬을 읽습니다.
- 설치 명령은 공식 문서와 같은지 확인하고 실행하세요.
- `codex exec`는 한 번 실행하고 끝나며, 기본은 읽기 전용입니다. 파일을 고치게 하려면 `--sandbox workspace-write`를 붙이세요.
- `codex exec`는 허락 방식을 미리 정해 두고 실행합니다. 허락이 필요한 일은 앱이나 대화형에서 하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Codex CLI | 코덱스 씨엘아이 | 터미널에서 쓰는 Codex |
| `codex exec` | 코덱스 이그젝 | 한 번 실행하고 끝내는 방식 |
| stdout / stderr | 스탠다드 아웃 / 스탠다드 에러 | 정식 출력이 나가는 통로 / 진행 상황·오류가 나가는 통로 |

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
