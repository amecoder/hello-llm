# 10장. 터미널에서 쓰기 — 같은 정리 도구를 명령 한 줄로

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 글자로 명령을 넣는 창이 터미널입니다. 터미널용 Claude Code는 데스크톱 앱과 **같은 작동 장치인 엔진**을 씁니다. 같은 폴더에서 열면 **CLAUDE.md·스킬·설정을 그대로** 씁니다. CLAUDE.md는 AI가 일할 때 읽는 안내 파일입니다. 스킬은 정해 둔 일을 시키는 기능입니다.
> `claude -p "할 일"` 한 줄이면 답을 받고 끝납니다. 같은 일을 자동으로 되풀이할 때 유용합니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 애플 컴퓨터를 움직이는 기본 프로그램인 macOS의 터미널에서 Claude Code 2.1.316을 직접 실행한 결과도 담았습니다. **터미널이 처음이라면 이 장은 건너뛰어도 됩니다.** 데스크톱 앱만으로 정리 도구를 모두 쓸 수 있습니다. 더 배우고 싶다면 [Claude Code 터미널 가이드](/guide/23-claude-code-cli/)를 보세요.

## 터미널이란

컴퓨터에 할 일을 시킬 때 버튼을 누를 수 있습니다. 글자로 명령을 적어 시킬 수도 있습니다. 이렇게 **글자로 컴퓨터를 다루는 창**이 **터미널**(Terminal)입니다.

- **macOS**: Finder에서 「응용 프로그램 → 유틸리티 → 터미널」을 엽니다.
- **Windows**: 시작 메뉴에서 **PowerShell**을 찾아 엽니다.

창이 열리면 깜빡이는 글자 자리에 명령을 적습니다. 그런 다음 키보드의 Enter 키를 눌러 실행합니다. 더 자세한 여는 법은 공식 문서의 터미널 안내를 보세요.[^install]

데스크톱 앱이 있는데도 터미널을 쓰는 까닭은 두 가지입니다.

- **한 줄로 끝나는 일**: 질문 하나를 하고 답만 받은 뒤 끝낼 수 있습니다.
- **자동으로 되풀이할 일**: "폴더의 새 메모를 확인해 줘"를 매번 치면 번거롭습니다. 그래서 할 일을 순서대로 적어 한꺼번에 실행할 수 있습니다. 이런 명령 묶음을 **스크립트**라고 합니다. 이 묶음 안에 Claude Code에 일을 시키는 명령도 넣을 수 있습니다. 그러면 묶음을 실행할 때 Claude Code도 실행됩니다. 다른 프로그램에서도 이렇게 Claude Code를 실행해 일을 시킬 수 있습니다. 데스크톱 앱에는 이런 스크립트 실행 기능이 없습니다.[^no-script]

<Quiz id="ch410-why" />

## 설치하고 시작하기

터미널을 열고 컴퓨터에 맞는 명령을 붙여 넣으세요.[^install] macOS는 첫 번째 상자만 씁니다. Windows는 두 번째 상자만 씁니다.

```bash
# macOS, Linux, WSL
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

명령을 나누어 보면 이런 뜻입니다.

- `curl`: 인터넷 주소에서 파일을 받아 오는 명령
- `-fsSL`: 명령이 일하는 방식을 정하는 옵션. 오류가 나면 멈추고, 진행 표시는 숨깁니다. 주소가 옮겨졌으면 따라갑니다.
- `|`: 앞 명령의 결과를 뒤 명령에 넘기는 기호
- `bash`: 넘겨받은 설치용 명령 묶음을 실행하는 프로그램
- Windows의 `irm`은 받아 오기, `iex`는 받은 것 실행하기입니다. 하는 일은 같습니다.

즉, **인터넷에서 받은 설치 명령 묶음을 바로 실행합니다.** 그래서 **처음 보는 사이트의 설치 명령은 그대로 붙여 넣지 마세요.** 먼저 **공식 문서(code.claude.com)에 적힌 그대로인지** 확인하세요.

설치가 끝나면 일할 폴더로 이동합니다. 그런 다음 `claude`를 입력합니다.[^start] `cd`는 "이 폴더로 이동"이라는 뜻입니다. 데스크톱 앱에서 폴더를 고르는 것과 같습니다.

```bash
cd ~/hello-ai-연습/정리도구
claude
```

`~/hello-ai-연습/정리도구`는 예시 위치입니다.

- `~`: 내 사용자 폴더인 홈 폴더를 줄여 쓴 기호
- `/`: 폴더 안의 폴더로 들어간다는 표시

2장에서 만든 **정리도구** 폴더의 실제 위치로 바꿔 쓰세요. 이름을 다르게 지었다면 그 이름을 씁니다.

macOS에서는 `cd `(cd 뒤에 띄어쓰기 한 칸)까지 입력하세요. 그런 다음 Finder의 폴더를 터미널 창으로 끌어다 놓으세요. 그러면 폴더 위치가 저절로 들어갑니다.

처음에는 로그인하라는 안내가 나옵니다. 구독 계정은 요금을 정기적으로 내며 쓰는 계정입니다. 이런 계정으로 쓰고 있다면 브라우저에서 로그인을 마치세요.[^start]

<Quiz id="ch410-install" />

## 기본 명령

질문과 답을 계속 주고받는 방식을 ‘대화형’이라고 합니다. 이렇게 이어 가는 대화 하나를 ‘세션’이라고 합니다. 앱에서 대화를 이어 가는 것과 같습니다.

| 명령 | 하는 일 |
|---|---|
| `claude` | 대화형으로 시작 |
| `claude "할 일"` | 첫 요청을 넣고 대화형으로 시작 |
| `claude -p "할 일"` | 한 번 묻고 답을 받은 뒤 끝냄 |
| `claude -c` | 이 폴더의 가장 최근 대화 이어 가기 |
| `claude -r` | 지난 대화를 골라 이어 가기 |

출처: Claude Code 공식 문서[^commands]

대화형으로 시작한 뒤에는 앱처럼 `/` 명령을 씁니다. 여기서 `/`는 명령 앞에 붙이는 기호입니다. `/help`를 입력하면 쓸 수 있는 명령이 나옵니다. `/resume`을 입력하면 지난 대화가 나옵니다.[^start]

<Quiz id="ch410-commands" />

## 실습 — 정리 도구를 한 줄로 확인하기

정리도구 폴더에서 이렇게 실행해 봤습니다.

```bash
cd ~/hello-ai-연습/정리도구
claude -p "notes 폴더의 파일 목록을 보여 주고, 각 파일이 어떤 양식(templates 중 무엇)으로 쓰였는지 한 줄씩 알려 줘. 파일은 고치지 마. 답은 짧게 표로만."
```

몇 초 뒤 답이 나오고 바로 끝났습니다(답 전체: [10장-claude-p-출력.txt](/practice/notes/results/10장-claude-p-출력.txt)).

| notes 파일 | 쓰인 양식 |
|---|---|
| 공부-2026-10-28-프롬프트-강의.md | templates/공부노트.md |
| 주간회고-2026-10-27.md | templates/주간회고.md |
| 회의록-2026-10-27-주간회의.md | templates/회의록.md |
| 회의록-2026-10-29-임시회의.md | templates/회의록.md |

출처: 이 가이드의 실습 결과(2026-10-31). 답 끝에 "확인 범위: 4/4"도 붙었습니다.

앱에서 만든 **양식 파일을 터미널도 그대로 읽었습니다.** 다만 "확인 범위: 4/4"에는 덧붙인 설명이 있었습니다. 각 파일의 **앞부분 15줄만 비교했다**는 뜻이었습니다. 그래서 이런 설명도 함께 읽어야 합니다. 이것이 5장에서 배운 "근거 확인"입니다.

CLAUDE.md는 AI가 일할 때 읽는 안내 파일입니다. 스킬은 정해 둔 일을 시키는 기능입니다. 공식 문서는 둘을 터미널과 앱이 **함께 쓴다**고 설명합니다.[^same] 직접 보려면 `claude`로 대화형을 여세요. 그런 다음 `/`를 입력해 7장의 스킬 이름이 보이는지 확인하세요.

다만 `-p`로 한 번에 끝내면 **중간에 허락을 물을 수 없습니다.** 어떤 일을 미리 허락할지 정해 두는 것이 ‘허용 규칙’입니다. 허락이 필요한 일은 이 규칙에 미리 넣어 두어야 합니다. 그렇지 않으면 거절됩니다.[^p-deny] 예를 들어 `claude -p "/weekly-review"`는 파일을 쓰는 스킬입니다. 미리 허락하지 않으면 파일 쓰기가 거절될 수 있습니다. 그래서 처음에는 위 실습처럼 **읽기만 하는 질문**으로 연습하세요.

<Quiz id="ch410-practice" />

## 앱과 터미널 오가기

- 두 곳을 **동시에, 같은 폴더에서** 써도 됩니다. 대화 목록인 세션 목록은 따로입니다. 하지만 설정과 CLAUDE.md는 함께 씁니다.[^same]
- 터미널의 대화를 앱으로 옮기려면 `/desktop`을 입력하세요(macOS·Windows x64, 구독 로그인). x64는 컴퓨터가 쓰는 처리 방식의 이름입니다.[^to-desktop]
- 앱에서 가져올 수도 있습니다. 앱 첫 화면의 **「Claude Code CLI 세션 가져오기」**를 누르세요. 2장 첫 화면의 안내 카드에 있는 버튼입니다. 그러면 터미널에서 했던 대화를 앱으로 가져옵니다. 여기서 CLI는 "터미널용 Claude Code"를 뜻합니다.

![데스크톱 앱과 터미널: 둘은 같은 폴더·설정·CLAUDE.md를 함께 쓰고, 세션 목록은 따로 가진다. 터미널의 대화는 /desktop 으로, 또는 앱의 「Claude Code CLI 세션 가져오기」로 앱에 넘긴다](assets/ch410-app-terminal.svg)

<Quiz id="ch410-switch" />

## 직접 해 보기

1. 공식 문서의 설치 명령이 위와 같은지 확인하세요. 같으면 설치하세요. 이미 설치했다면 `claude --version`으로 버전을 확인하세요.
2. 정리도구 폴더로 이동하세요. 위에서 파일을 읽기만 했던 `claude -p` 질문을 실행하세요.
3. `claude`로 대화형을 여세요. `/help`를 입력해 명령을 살펴보세요. 이어서 `/`를 입력하고 7장의 스킬 이름이 보이는지 확인하세요.
4. 대화를 끝내세요. 그런 다음 `claude -c`로 방금 대화를 이어 보세요.

**이어지는 과제**: 11장에서는 지금까지 배운 기능을 모아 씁니다. **내 메모**로 정리 도구를 처음부터 만들어 봅니다.

## 정리

- 터미널용 Claude Code는 앱과 같은 엔진을 씁니다. 같은 폴더면 CLAUDE.md·스킬·설정을 함께 씁니다.
- 설치 명령은 공식 문서와 같은지 확인한 뒤 실행하세요.
- `claude`는 대화형으로 시작합니다. `claude -p`는 한 번 묻고 끝냅니다. `claude -c`는 지난 대화를 잇습니다.
- `-p` 실행은 중간에 허락을 물을 수 없습니다. 그래서 처음에는 읽기만 하는 질문으로 연습하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Terminal | 터미널 | 글자로 명령을 적어 컴퓨터를 다루는 창 |
| CLI | 씨엘아이 | 터미널에서 쓰는 프로그램(Command Line Interface) |
| `cd` | 씨디 | 다른 폴더로 이동하는 명령 |
| `-p` | 피 (print) | 한 번 묻고 답을 보여 준 뒤 끝내는 방식 |

<ChapterDone :chapter="410" />

다음 장: [11장. 실습 과제](11-practice.md)

[^install]: Claude Code 공식 문서, 「Quickstart」. "To install Claude Code, open a terminal and run the command for your system. If you haven't used a terminal before, the terminal guide shows how to open one and paste the command." / "curl -fsSL https://claude.ai/install.sh | bash" / "irm https://claude.ai/install.ps1 | iex" https://code.claude.com/docs/en/quickstart (확인일 2026-10-31)
[^start]: Claude Code 공식 문서, 「Quickstart」. "Open your terminal in any project directory and start Claude Code" / "Claude Code prompts you to log in on first use. For Claude subscription or Console accounts, follow the prompts to complete authentication in your browser." / "Type /help for available commands or /resume to continue a previous conversation." https://code.claude.com/docs/en/quickstart (확인일 2026-10-31)
[^commands]: Claude Code 공식 문서, 「Quickstart」. 명령 표: "Start interactive mode" / "Start interactive mode with an initial prompt" / "Run one-off query, then exit" / "Continue most recent conversation in current directory" / "Resume a previous conversation" https://code.claude.com/docs/en/quickstart (확인일 2026-10-31)
[^no-script]: Claude Code 공식 문서, 「Desktop application」. 기능 비교 표 「Scripting and automation」 행의 Desktop 칸: "Not available" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^same]: Claude Code 공식 문서, 「Desktop application」. "If you already use the Claude Code CLI, Desktop runs the same underlying engine with a graphical interface. You can run both simultaneously on the same machine, even on the same project. Each keeps its own session list, and you can bring a CLI session into Desktop. They share configuration and project memory via CLAUDE.md files." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^to-desktop]: Claude Code 공식 문서, 「Desktop application」. "To move a CLI session into Desktop, run /desktop in the terminal." / "This command is available on macOS and x64 Windows when you are signed in with a Claude subscription." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^p-deny]: Claude Code 공식 문서, 「Choose a permission mode」. "Calls needing approval are denied unless you approve them with an allow rule, hook, canUseTool callback, or --permission-prompt-tool." https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
