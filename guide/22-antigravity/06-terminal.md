# 6장. 터미널에서 쓰기 — `agy -p`와 조용한 거절

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: `agy`는 Antigravity의 터미널 프로그램이고, `agy -p "할 일"`은 한 번 실행하고 끝납니다.
> `-p`에서는 허락이 필요한 일이 **조용히 거절**됩니다. 그런데도 **종료 코드**(프로그램이 끝날 때 남기는 번호)는 **0(성공)**이라, 빈 결과를 성공으로 착각하기 쉽습니다.

**터미널**은 명령어를 글자로 쳐서 컴퓨터를 다루는 창입니다. **터미널이 처음이라면 이 장은 건너뛰어도 됩니다.** 터미널을 더 알고 싶다면 [Claude Code 10장](../20-claude-code/10-terminal.md)을 보세요(선택).

이 장의 결과는 이 가이드가 2026년 11월에 macOS에서 `agy` 1.4.12를 실제로 돌려 본 것입니다. 지금 버전은 기본 실행 모드가 달라서(아래 「실행 모드」) 결과가 다를 수 있습니다. 따라 할 때는 **터미널에서 `agy`를 직접** 실행하세요.[^howrun]

## 설치하고 시작하기

macOS·Linux의 설치 명령은 이렇습니다.[^install]

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

이 명령은 인터넷에서 받은 설치 프로그램을 바로 실행합니다. 그래서 **공식 문서(antigravity.google/docs)에 적힌 그대로인지 확인하고 실행하세요.** Windows용 명령도 공식 문서에 있습니다.

정리도구 폴더로 이동해 `agy`를 치면 대화 화면이 열립니다.[^tui] 아래 첫 줄의 `cd`는 그 폴더로 이동하는 명령입니다. 앱에서 이미 로그인했다면 브라우저 없이 바로 로그인됩니다.[^keyring]

처음 실행할 때는 **이 폴더를 믿는지** 묻습니다(Workspace trust, 폴더를 믿는다고 등록하는 절차).[^trust] 정리도구 폴더는 내가 만든 폴더이니 믿는다고 답하면 됩니다. 이렇게 답해 두면 뒤에 나올 거절 함정 하나를 피할 수 있을 것입니다(이 가이드의 추정).

```bash
cd ~/hello-ai-연습/정리도구
agy
```

<Quiz id="ch606-install" />

## 실행 모드

대화형 `agy`에서는 Shift+Tab으로 실행 모드를 바꿉니다.[^cycle]

| 모드 | 파일 수정 | 명령 실행 |
|---|---|---|
| `default` | 바뀐 내용을 보여 주고 확인 | 묻기 |
| `accept-edits` | 작업 폴더 안은 자동 | 묻기 |
| `auto` | 작업 폴더 안은 자동 | 울타리 안은 자동, 밖은 알아서 판단 |

출처: Antigravity 공식 문서(일부만 옮김)[^modes]

`agy` 1.5.7부터는 내 계정과 컴퓨터가 지원하면 **`auto` 모드로 시작합니다.**[^auto-default] auto 모드는 명령을 가두는 울타리를 자동으로 켭니다. 울타리 밖으로 나가야 하는 명령은 안전하고 되돌릴 수 있으면 묻지 않고, 그렇지 않으면 묻습니다.[^auto-row]

auto를 쓸 수 없으면 `default` 모드로 시작합니다. 이때는 파일 쓰기·명령·웹 도구 전에 묻고, 울타리는 꺼져 있습니다([4장](04-permissions-undo.md)).

<Quiz id="ch606-modes" />

## `agy -p` — 한 번 묻고 끝내기

`-p`는 요청 하나를 보내고 답을 받은 뒤 끝나는 방식입니다. 묻는 창이 없으므로, 허락이 필요한 일은 정해 둔 규칙대로 처리합니다.[^headless] 프로그램이 내보내는 글은 두 길로 나뉩니다.[^stdout]

- **정식 출력**(stdout, 스탠다드 아웃): 답 자체. 예를 들어 내가 달라고 한 파일 목록 표.
- **옆길**(stderr, 스탠다드 에러): 진행 상황과 오류. 예를 들어 셸 명령이 거절되었음을 알리는 안내.

터미널 화면에서는 보통 둘이 함께 보입니다. 답과 안내가 섞여 보여도 놀라지 마세요.

`-p`도 모드를 정해 두지 않으면 1.5.7부터 auto 모드로 돌고, auto를 쓸 수 없을 때만 default 모드로 돕니다.[^headless-auto] 어느 모드든 허락을 받아야 하는데 받을 수 없는 동작은 **조용히 거절**(soft-deny)됩니다. default 모드에서는 셸 명령이 기본 "묻기"라서 이렇게 거절됩니다.[^policy] 조용한 거절은 실행을 멈추지 않고 **종료 코드 0**으로 끝나며, 무엇이 막혔는지만 stderr에 알립니다.[^soft]

![agy -p의 흐름: 요청 → auto 모드(울타리 자동 켜짐) → 작업 폴더 안 읽기·쓰기와 울타리 안 명령은 실행 → 울타리 밖 명령은 안전하고 되돌릴 수 있으면 실행, 아니면 묻는 창이 없어 조용히 거절(soft-deny) → 실행은 멈추지 않고 종료 코드 0으로 끝나며 답은 stdout, 거절 안내는 stderr로 나온다](assets/ch606-agy-p.svg)

<Quiz id="ch606-headless" />

## 이 가이드가 겪은 함정 네 가지

2026년 11월에 `agy` 1.4.12로 정리도구 폴더에서 `agy -p`를 여러 번 돌리며 실제로 겪은 일입니다. 그때는 기본 모드가 `default`였습니다. 지금 버전의 기본인 auto 모드에서는 안전한 명령이 울타리 안에서 그대로 돌아서, 1번 같은 거절이 덜 생길 수 있습니다(이 가이드는 다시 실측하지 않았습니다).

1. **빈 결과인데 성공.** 에이전트가 폴더 목록을 보려고 셸 명령(`ls`, 터미널에 치는 명령)을 쓰려다 거절당했습니다. 그러자 **아무것도 만들지 않고 끝났습니다.** 종료 코드는 0이었습니다. 이런 일이 세 번 있었습니다.
   - 할 일: 결과 파일이 실제로 생겼는지 꼭 확인하세요.
2. **믿지 않은 폴더에서는 읽기·쓰기도 거절.** 연습 폴더에서 파일 쓰기와 읽기까지 거절된 적이 있습니다. 이 폴더를 아직 "믿는 폴더"로 등록하지 않았던 것이 원인으로 보입니다(이 가이드의 추정).[^trusted]
   - 할 일: 대화형 `agy`를 한 번 열어 폴더를 믿는다고 답하세요.[^trusted]
3. **해결: 모드 하나 + 한 문장(1.4.12 기준).** 명령 끝에 `--mode accept-edits`를 붙이고, 요청 끝에 "셸 명령은 쓰지 말고 파일 읽기·쓰기만 해 줘"를 더하자 모두 성공했습니다.
   - 지금 버전에서는 `--mode accept-edits`를 붙이면 기본인 auto보다 셸 명령이 오히려 더 막힐 수 있습니다. accept-edits는 명령 전에 묻는 모드라서, `-p`에서는 셸 명령이 조용히 거절되기 때문입니다.[^modes] 공식 문서는 자동으로 돌릴 때 `--mode`로 모드를 정해 두라고만 권합니다.[^pin]
   - 모든 것을 허락하는 `--dangerously-skip-permissions` 옵션은 쓰지 마세요.
   - `--`로 시작하는 이런 글자를 **옵션**이라고 합니다. 명령 뒤에 붙여 실행 방식을 바꿉니다. `--mode accept-edits`는 위 표의 `accept-edits` 모드로 실행하라는 뜻입니다. 아래 명령의 맨 끝에서 볼 수 있습니다.
4. **답이 빠뜨린 파일.** 읽기 전용으로 notes 폴더의 파일 목록을 표로 달라고 했습니다. 정리한 파일은 3개(주간회의 회의록·임시회의 회의록·주간 회고)였습니다. 그런데 표에는 **임시회의 회의록이 빠지고** 대신 빈 파일 `.gitkeep`이 들어갔습니다.
   - 할 일: 확인 범위를 스스로 세어 보세요.

::: details 자세히 (눌러서 펼치기)
- 2번: 공식 문서는 작업 폴더 안 파일을 자동 허락한다고 합니다. 그런데도 거절되어, 위처럼 믿는 폴더 등록을 원인으로 짐작했습니다.[^trusted]
- 3번: 모든 것을 허락하는 `--dangerously-skip-permissions`는 쓰지 않았습니다. 공식 문서도 범위를 좁힌 허용 규칙을 권합니다.[^skip]
:::

실제로 쓴 명령은 이렇습니다(`agy` 1.4.12).

```bash
cd ~/hello-ai-연습/정리도구
agy -p "notes 폴더의 파일 목록을 보여 주고, 각 파일이 어떤 양식(templates 중 무엇)으로 쓰였는지 한 줄씩 알려 줘. 파일은 고치지 마. 답은 짧게 표로만. 셸 명령은 쓰지 말고 파일 읽기만 해 줘." --mode accept-edits
```

결과: [agy -p 출력](/practice/notes/results/antigravity/6장-agy-p-출력.txt)(내 컴퓨터의 경로는 `~`로 바꿈)

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 한 번 실행 | `claude -p` | `codex exec` | `agy -p` |
| 기본 파일 쓰기 | 허락 필요 | 읽기 전용 | 작업 폴더 안 자동(문서) |
| 막히면 | 거절 | 멈춤 | 조용히 거절, 종료 코드 0 |

출처: 이 가이드의 정리(각 도구의 터미널 장과 실습)

<Quiz id="ch606-pitfalls" />

## 이어 가기와 사용량

터미널의 대화 기록은 **실행한 폴더별로** 나뉩니다.[^per-folder] `agy -c`로 그 폴더의 마지막 대화를 바로 잇거나, `/resume`으로 골라 이어 갑니다.[^resume] `/rewind`(또는 `/undo`)는 대화를 앞의 메시지로 되돌립니다([4장](04-permissions-undo.md)). 파일까지 돌아오는지는 공식 문서에 나오지 않으니, 파일은 Git 기록을 믿으세요.

사용량은 `/usage`로 봅니다.[^usage]

<Quiz id="ch606-resume" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Google Antigravity CLI Full Walkthrough](https://www.youtube.com/watch?v=am0lg5-ofvQ)** · Google Antigravity · 터미널에서 쓰는 Antigravity CLI를 처음부터 훑어보고 싶은 분 (2026년 5월, 7분)

<YouTube id="am0lg5-ofvQ" title="Google Antigravity CLI Full Walkthrough" />

## 직접 해 보기

1. 공식 문서의 설치 명령과 위 명령이 같은지 확인한 뒤 설치한다(이미 있으면 `agy --version`).
2. 정리도구 폴더에서 대화형 `agy`를 한 번 열고, 폴더를 믿는지 묻으면 답한다.
3. 위의 읽기 전용 `agy -p`를 실행하고, 표의 파일 수를 notes 폴더와 맞춰 센다.
4. 결과가 비었으면 stderr의 거절 안내를 읽고, 무엇이 막혔는지 확인한다.

**이어지는 과제**: 7장에서는 비용·데이터·안전을 정리하고, 세 도구를 어떻게 함께 쓸지 정합니다.

## 정리

- `agy`는 대화형, `agy -p`는 한 번 실행하고 끝. 대화 기록은 폴더별.
- `-p`에서 허락이 필요한 일은 조용히 거절되고 종료 코드는 0. 결과 파일을 직접 확인한다.
- 1.5.7부터 기본 실행 모드는 auto다. 울타리가 자동으로 켜지고 안전한 명령은 묻지 않는다.
- 1.4.12에서는 믿지 않은 폴더에서 파일 작업도 막혔다. 폴더를 믿는다고 등록해 둔다.
- "셸 명령은 쓰지 말고" 한 문장이 거절로 멈추는 일을 줄였다. 답의 범위는 직접 센다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Headless | 헤드리스 | 대화 화면 없이 한 번 실행하는 방식 |
| Soft-deny | 소프트 디나이 | 실행을 멈추지 않고 그 동작만 조용히 거절하기 |
| Workspace trust | 워크스페이스 트러스트 | 이 폴더를 믿는다고 등록하는 절차 |
| Exit code | 엑싯 코드 | 프로그램이 끝날 때 남기는 성공·실패 번호 |

<ChapterDone :chapter="606" />

다음 장: [7장. 비용·데이터·안전, 그리고 세 도구 고르기](07-safety-choose.md)

[^howrun]: 이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서와, macOS에서 `agy` 1.4.12를 실행한 결과를 바탕으로 썼습니다. 2026년 12월 6일에 공식 문서를 다시 확인해 바뀐 곳을 고쳤습니다. 이 가이드는 실습용 다른 AI 도구 안에서 `agy`를 불러 실행했습니다. 2026년 11월 1일에는 공식 FAQ가 이런 사용을 개인 요금제에서 지원하지 않는다고 했지만, 12월 6일에 다시 보니 손대지 않은 `agy`를 다른 도구에서 부르는 것은 허용으로 바뀌었습니다([7장](07-safety-choose.md)).
[^install]: Antigravity 공식 문서, 「Get started」. "curl -fsSL https://antigravity.google/cli/install.sh | bash" https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^tui]: Antigravity 공식 문서, 「Get started」. "| `agy` | Launches the interactive TUI in the current directory. |" https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^keyring]: Antigravity 공식 문서, 「Authenticate」. "If a valid token profile is found, the CLI authenticates your session silently without opening a browser." https://antigravity.google/docs/install (확인일 2026-11-01)
[^trust]: Antigravity 공식 문서, 「Get started」. "**Workspace trust**: Confirm that you trust the repository directory before the agent begins file indexing." https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^cycle]: Antigravity 공식 문서, 「Choose an execution mode」. "Press Shift + Tab inside the prompt box to cycle through the active sequence: `default` > `accept-edits` > `auto` > `plan` > `default`." https://antigravity.google/docs/cli/modes (확인일 2026-11-01)
[^modes]: Antigravity 공식 문서, 「Choose an execution mode」. "| `default` | Pauses for interactive diff review before modifying or creating files, and asks before running terminal commands. | Standard development, reviewing sensitive code changes, and careful refactoring. |" / "| `accept-edits` | Automatically approves file creations and edits inside your workspace, but still asks before running terminal commands. | Rapid prototyping, iterating on trusted code, and reducing file-edit interruptions. |" https://antigravity.google/docs/cli/modes (확인일 2026-11-01)
[^auto-default]: Antigravity 공식 문서, 「Choose an execution mode」. "Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" https://antigravity.google/docs/cli/modes (확인일 2026-12-06)
[^auto-row]: Antigravity 공식 문서, 「Choose an execution mode」. "Automatically approves workspace file edits" / "`auto` mode enables the terminal sandbox automatically" / "Any command that needs to run outside the terminal sandbox is automatically evaluated before execution." / "Safe, reversible commands (such as workspace build, test, lint, and format commands) run automatically" https://antigravity.google/docs/cli/modes (확인일 2026-12-06)
[^headless]: Antigravity 공식 문서, 「Headless mode」. "Headless mode (also called print mode) sends a single prompt to the agent, streams or returns the response, and exits." / "There is no interactive prompt in headless mode, so tools that would normally ask for confirmation are handled by policy." https://antigravity.google/docs/cli/headless (확인일 2026-11-01)
[^stdout]: Antigravity 공식 문서, 「Headless mode」. "Diagnostics—errors, authentication prompts, progress, and permission notices—go to `stderr`." https://antigravity.google/docs/cli/headless (확인일 2026-11-01)
[^policy]: Antigravity 공식 문서, 「Headless mode」. "In `default` mode, actions such as shell commands default to **Ask**" https://antigravity.google/docs/cli/headless (확인일 2026-12-06)
[^headless-auto]: Antigravity 공식 문서, 「Headless mode」. "if `agentMode` isn't set, `agy -p` runs in `auto` mode where `auto` mode is available, and in `default` mode otherwise" https://antigravity.google/docs/cli/headless (확인일 2026-12-06)
[^pin]: Antigravity 공식 문서, 「Headless mode」. "pass `--mode` or set `agentMode` to pin a mode in CI pipelines." https://antigravity.google/docs/cli/headless (확인일 2026-12-06)
[^soft]: Antigravity 공식 문서, 「Headless mode」. "Any tool action that requires approval it can't obtain in headless mode is soft-denied" / "the run continues, exits `0`, and prints a notice to `stderr`" https://antigravity.google/docs/cli/headless (확인일 2026-12-06)
[^skip]: Antigravity 공식 문서, 「Headless mode」. "**Warning:** `--dangerously-skip-permissions` approves all tool calls, including file writes and command execution. Prefer scoped `permissions.allow` rules unless you fully trust the prompt and environment." https://antigravity.google/docs/cli/headless (확인일 2026-11-01)
[^per-folder]: Antigravity 공식 문서, 「Managing conversations」. "When you launch `agy` from a specific directory, the agent only displays and resumes sessions associated with that specific local repository or subdirectory." https://antigravity.google/docs/cli/conversations (확인일 2026-11-01)
[^resume]: Antigravity 공식 문서, 「Managing conversations」. "Antigravity CLI supports both an interactive **Session Picker** TUI overlay and direct command-line flags (`agy -c` / `agy --continue`) to resume threads instantly based on your active workspace." https://antigravity.google/docs/cli/conversations (확인일 2026-11-01)
[^usage]: Antigravity 공식 문서, 「Model quotas (/usage)」. "Antigravity CLI provides the `/usage` command (alias `/quota`) to help you monitor your resource consumption." https://antigravity.google/docs/cli/commands/usage (확인일 2026-11-01)
[^trusted]: Antigravity 공식 문서, 「CLI commands」. "| **`trustedWorkspaces`** | string\[\] | `[]` | Folders you chose to trust when the CLI asked. The CLI adds entries for you. |" https://antigravity.google/docs/cli/reference (확인일 2026-11-01)
