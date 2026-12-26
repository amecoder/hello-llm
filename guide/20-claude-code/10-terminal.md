# 10장. 터미널에서 쓰기 — 같은 정리 도구를 명령 한 줄로

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 터미널용 Claude Code는 데스크톱 앱과 **같은 엔진**으로 움직입니다. 같은 폴더에서 열면 **CLAUDE.md·스킬·설정을 그대로** 씁니다.
> `claude -p "할 일"` 한 줄이면 답을 받은 뒤 바로 끝납니다. 반복하는 일을 자동화할 때 특히 쓸모가 있습니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서와, macOS 터미널에서 Claude Code 2.1.316을 직접 실행한 결과를 바탕으로 썼습니다. **터미널이 처음이라면 이 장은 건너뛰어도 됩니다.** 정리 도구는 데스크톱 앱만으로도 모두 쓸 수 있습니다. 터미널을 제대로 배우고 싶다면 [Claude Code 터미널 가이드](/guide/23-claude-code-cli/)를 보세요.

정리 도구로 메모를 모으다 보면, 오늘 들어온 파일만 잠깐 확인하고 싶은 날이 있습니다. 매번 같은 부탁을 입력하는 것도 번거롭고요. 그런 일이 잦아졌다면, 글로 명령을 넣는 창에서도 정리 도구를 써 볼 만합니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 터미널이란

정리도구 폴더에 새 메모가 들어왔는지 매일 확인한다고 해 볼게요. 같은 부탁을 날마다 다시 입력해야 할까요?

할 일을 명령으로 적어 두고 실행하는 방법도 있습니다. 마우스로 버튼을 누르는 대신 글자로 명령을 입력해 컴퓨터를 다루는 창을 터미널이라고 해요.

터미널용 Claude Code는 다른 프로그램에서도 불러 쓸 수 있습니다. 명령을 순서대로 묶어 둔 "스크립트"에 메모 확인 요청을 넣어 둘 수도 있고요.

**같은 일을 거듭 시키고 싶을 때, 터미널에서는 명령을 묶어 자동화할 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**터미널**(Terminal)은 마우스 대신 **글자로 명령을 입력해** 컴퓨터를 다루는 창입니다.

- **macOS**: Finder에서 「응용 프로그램 → 유틸리티 → 터미널」을 엽니다.
- **Windows**: 시작 메뉴에서 **PowerShell**을 찾아 엽니다.

창이 열리면 커서가 깜빡이는 자리에 명령을 입력하고 Enter를 누르세요. 터미널을 여는 방법은 공식 문서에도 자세히 나와 있습니다.[^install]

데스크톱 앱이 있는데도 터미널을 쓰는 이유는 두 가지입니다.

- **한 줄로 끝나는 일**: 질문 하나를 하고 답만 받은 뒤 끝낼 수 있습니다.
- **자동화**: 다른 프로그램이나 **스크립트**에서 Claude Code를 실행할 수 있습니다. 스크립트는 할 일을 순서대로 적어 두고 한 번에 실행하는 명령 묶음입니다. 예를 들어 "폴더의 새 메모를 확인해 줘"라는 요청을 매번 입력하는 대신 스크립트에 넣어 두고 실행할 수 있습니다. 데스크톱 앱에는 이런 스크립트 실행 기능이 없습니다.[^no-script]

:::

<Quiz id="ch410-why" />

## 설치하고 시작하기

정리 도구를 터미널에서 써 보려고 설치 방법을 찾았습니다. 인터넷 글에 긴 명령이 있으니 그대로 붙여 넣으면 될까요?

먼저 어디서 온 명령인지 살펴보세요. 아래 설치 명령은 인터넷에서 파일을 받아 오는 데서 끝나지 않습니다. 받아 온 설치용 명령 묶음을 곧바로 실행해요.

글쓴이가 친절하게 설명했더라도, 그것만으로 실행해도 되는지는 알 수 없습니다. 공식 문서인 code.claude.com을 열어 명령이 같은지 먼저 확인해 보세요.

**설치 명령은 공식 문서에 적힌 그대로인지 확인한 뒤 실행하세요.**

터미널을 열고 내 컴퓨터에 맞는 명령 하나를 붙여 넣으세요.[^install] macOS라면 첫 번째 상자, Windows라면 두 번째 상자만 쓰면 됩니다.

```bash
# macOS, Linux, WSL
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

::: details 자세히 읽기 (눌러서 펼치기)

명령을 나눠서 보면 각각 이런 뜻입니다.

- `curl`: 인터넷 주소에서 파일을 받아 오는 명령
- `-fsSL`: 파일을 받을 때 적용할 옵션(오류가 나면 멈추고, 진행 표시는 숨기고, 주소가 옮겨졌으면 따라감)
- `|`: 앞 명령의 결과를 뒤 명령에 넘기는 기호
- `bash`: 넘겨받은 설치 스크립트를 실행하는 프로그램
- Windows에서는 `irm`이 설치 스크립트를 받아 오고, `iex`가 실행합니다. 전체적으로 하는 일은 같습니다.

위 명령은 **인터넷에서 받은 설치 스크립트를 바로 실행합니다.** 그래서 **처음 보는 사이트의 설치 명령은 그대로 붙여 넣지 마세요.** 반드시 **공식 문서(code.claude.com)에 적힌 그대로인지** 확인한 뒤 실행하세요.

:::

설치가 끝나면 작업할 폴더로 이동해 `claude`를 입력합니다.[^start] `cd`는 "이 폴더로 이동"이라는 뜻으로, 데스크톱 앱에서 폴더를 고르는 것과 같습니다.

```bash
cd ~/hello-ai-연습/정리도구
claude
```

`~/hello-ai-연습/정리도구`는 예시 위치입니다.

- `~`: 내 사용자 폴더(홈 폴더)를 줄여 쓴 기호
- `/`: 폴더 안의 폴더로 들어간다는 표시

2장에서 만든 **정리도구** 폴더가 실제로 있는 위치로 바꿔 쓰세요. 폴더 이름을 다르게 지었다면 그 이름을 쓰면 됩니다. macOS에서는 `cd `(cd 뒤에 띄어쓰기 한 칸)까지 입력한 뒤 Finder의 폴더를 터미널 창에 끌어다 놓으면 위치가 자동으로 들어갑니다.

처음 실행하면 로그인 안내가 나옵니다. 구독 계정이라면 브라우저에서 로그인을 마치면 됩니다.[^start]

<Quiz id="ch410-install" />

## 기본 명령

오늘은 메모 목록만 보고 일을 마치려 합니다. 답을 읽은 뒤에도 대화를 계속 열어 둘 필요는 없겠지요.

터미널에서는 어느 쪽으로 할지 시작할 때 정할 수 있어요. `claude`를 입력하면 대화를 주고받는 방식으로 시작합니다. `claude -p "할 일"`이라고 입력하면 한 번 답한 뒤 끝납니다.

무엇을 부탁할지뿐 아니라, 답을 받은 뒤 계속 이야기할지도 고르는 셈입니다. 파일을 확인하는 짧은 부탁이라면 두 번째 방식으로 시작해 보세요.

**한 번 묻고 답만 받은 뒤 끝내려면 `claude -p`를 씁니다.**

| 명령 | 하는 일 |
|---|---|
| `claude` | 대화를 주고받는 방식으로 시작(앱의 세션과 같음) |
| `claude "할 일"` | 첫 요청을 보내면서 대화 시작 |
| `claude -p "할 일"` | 한 번 묻고 답을 받은 뒤 끝냄 |
| `claude -c` | 이 폴더의 가장 최근 대화 이어 가기 |
| `claude -r` | 지난 대화를 골라 이어 가기 |

출처: Claude Code 공식 문서[^commands]

대화형으로 시작하면 앱처럼 `/` 명령을 쓸 수 있습니다. `/help`를 입력하면 쓸 수 있는 명령이 나오고, `/resume`을 입력하면 지난 대화가 나옵니다.[^start]

<Quiz id="ch410-commands" />

## 실습 — 정리 도구를 한 줄로 확인하기

앱에서 메모 양식과 정리 규칙을 만들어 두었습니다. 터미널로 옮기면 같은 내용을 다시 알려 줘야 할까요?

같은 정리도구 폴더에서 시작하면 그대로 쓸 수 있어요. 앱과 터미널은 안에서 일을 처리하는 프로그램이 같습니다. 그래서 작업 규칙을 적은 CLAUDE.md 파일과 설정을 함께 씁니다. 미리 만들어 둔 작업 기능인 스킬도 함께 쓰고요.

다만 규칙과 스킬을 함께 쓴다고 해서 결과까지 늘 정확한 것은 아닙니다. 아래 실습에서도 파일 전체가 아니라 앞부분만 비교했다는 설명을 살펴봐야 해요.

**같은 폴더에서 열면, 앱에 마련한 규칙과 스킬을 터미널에서도 그대로 씁니다.**

정리도구 폴더에서 다음 명령을 실행해 봤습니다.

```bash
cd ~/hello-ai-연습/정리도구
claude -p "notes 폴더의 파일 목록을 보여 주고, 각 파일이 어떤 양식(templates 중 무엇)으로 쓰였는지 한 줄씩 알려 줘. 파일은 고치지 마. 답은 짧게 표로만."
```

몇 초 뒤 답이 나오고 실행이 끝났습니다(전체 출력: [10장-claude-p-출력.txt](/practice/notes/results/10장-claude-p-출력.txt)).

| notes 파일 | 쓰인 양식 |
|---|---|
| 공부-2026-10-28-프롬프트-강의.md | templates/공부노트.md |
| 주간회고-2026-10-27.md | templates/주간회고.md |
| 회의록-2026-10-27-주간회의.md | templates/회의록.md |
| 회의록-2026-10-29-임시회의.md | templates/회의록.md |

출처: 이 가이드의 실습 결과(2026-10-31). 답 끝에는 "확인 범위: 4/4"도 붙었습니다.

앱에서 만든 **양식 파일을 터미널에서도 그대로 읽었습니다.** 다만 "확인 범위: 4/4"에는 각 파일의 **앞부분 15줄만 비교했다**는 설명이 붙어 있습니다. 이런 설명까지 살펴보는 것이 5장에서 배운 "근거 확인"입니다.

공식 문서에 따르면 터미널과 앱은 CLAUDE.md와 스킬을 **함께 씁니다**.[^same] 직접 확인하려면 대화형 `claude`를 열고 `/`를 입력해 보세요. 7장의 스킬 이름이 보이는지 확인하면 됩니다.

다만 `-p`로 실행하면 **중간에 허락을 물어볼 수 없습니다.** 허락이 필요한 작업은 허용 규칙에 미리 등록해 두지 않으면 거절됩니다.[^p-deny] 예를 들어 `claude -p "/weekly-review"`처럼 파일을 쓰는 스킬을 실행하면 파일 쓰기가 허용되지 않아 거절될 수 있습니다. 그러니 처음에는 위 실습처럼 **읽기만 하는 질문**으로 연습하세요.

<Quiz id="ch410-practice" />

## 앱과 터미널 오가기

터미널에서 메모를 확인하다가, 이어지는 이야기는 익숙한 앱 화면에서 보고 싶어졌습니다. 그렇다고 처음부터 다시 부탁할 필요는 없습니다.

터미널에서 하던 대화를 앱으로 가져와 이어 볼 수 있어요. 다만 같은 폴더를 쓴다고 두 곳의 대화 목록까지 하나가 되는 것은 아닙니다.

정리 규칙을 함께 쓰는 것과 하던 대화를 가져오는 것은 별개예요. 이어 보고 싶은 대화가 있다면 아래 방법과 사용 조건을 살펴보세요.

**터미널에서 하던 대화를 앱으로 가져오면, 익숙한 화면에서 이어 볼 수 있습니다.**

- 두 곳을 **동시에, 같은 폴더에서** 써도 됩니다. 세션 목록은 따로 있지만 설정과 CLAUDE.md는 함께 씁니다.[^same]
- 터미널에서 하던 대화를 앱으로 옮기려면 터미널에서 `/desktop`을 입력하세요(macOS·Windows x64, 구독 로그인).[^to-desktop]
- 앱에서 직접 가져올 수도 있습니다. 앱 첫 화면의 **「Claude Code CLI 세션 가져오기」**(2장 첫 화면의 안내 카드)를 누르면 터미널에서 하던 세션을 가져옵니다. 여기서 CLI는 "터미널용 Claude Code"라는 뜻입니다.

![데스크톱 앱과 터미널: 둘은 같은 폴더·설정·CLAUDE.md를 함께 쓰고, 세션 목록은 따로 가진다. 터미널의 대화는 /desktop 으로, 또는 앱의 「Claude Code CLI 세션 가져오기」로 앱에 넘긴다](assets/ch410-app-terminal.svg)

<Quiz id="ch410-switch" />

## 직접 해 보기

1. 공식 문서의 설치 명령이 위와 같은지 확인한 뒤 설치하세요. 이미 설치했다면 `claude --version`을 입력해 버전을 확인하세요.
2. 정리도구 폴더로 이동해 위 실습의 `claude -p` 명령으로 파일을 읽기만 하는 질문을 해 보세요.
3. `claude`로 대화를 시작하고 `/help`를 입력해 보세요. 이어서 `/`를 입력하고 7장의 스킬 이름이 보이는지 확인하세요.
4. 대화를 끝낸 뒤 `claude -c`로 방금 대화를 이어 보세요.

**이어지는 과제**: 11장에서는 지금까지 배운 기능을 모아, **내 메모**로 정리 도구를 처음부터 만들어 봅니다.

## 정리

- 터미널용 Claude Code는 앱과 같은 엔진으로 움직입니다. 같은 폴더에서 열면 CLAUDE.md·스킬·설정을 함께 씁니다.
- 설치 명령은 공식 문서에 적힌 그대로인지 확인한 뒤 실행하세요.
- `claude`는 대화를 주고받을 때, `claude -p`는 한 번 묻고 끝낼 때, `claude -c`는 대화를 이어 갈 때 씁니다.
- `-p`로 실행하면 중간에 허락을 물을 수 없습니다. 처음에는 읽기만 하는 질문으로 연습하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Terminal | 터미널 | 글자로 명령을 입력해 컴퓨터를 다루는 창 |
| CLI | 씨엘아이 | 터미널에서 쓰는 프로그램(Command Line Interface) |
| `cd` | 씨디 | 다른 폴더로 이동하는 명령 |
| `-p` | 피 (print) | 한 번 묻고 답을 출력한 뒤 끝내는 실행 방식 |

<ChapterDone :chapter="410" />

다음 장: [11장. 실습 과제](11-practice.md)

[^install]: Claude Code 공식 문서, 「Quickstart」. "To install Claude Code, open a terminal and run the command for your system. If you haven't used a terminal before, the terminal guide shows how to open one and paste the command." / "curl -fsSL https://claude.ai/install.sh | bash" / "irm https://claude.ai/install.ps1 | iex" https://code.claude.com/docs/en/quickstart (확인일 2026-10-31)
[^start]: Claude Code 공식 문서, 「Quickstart」. "Open your terminal in any project directory and start Claude Code" / "Claude Code prompts you to log in on first use. For Claude subscription or Console accounts, follow the prompts to complete authentication in your browser." / "Type /help for available commands or /resume to continue a previous conversation." https://code.claude.com/docs/en/quickstart (확인일 2026-10-31)
[^commands]: Claude Code 공식 문서, 「Quickstart」. 명령 표: "Start interactive mode" / "Start interactive mode with an initial prompt" / "Run one-off query, then exit" / "Continue most recent conversation in current directory" / "Resume a previous conversation" https://code.claude.com/docs/en/quickstart (확인일 2026-10-31)
[^no-script]: Claude Code 공식 문서, 「Desktop application」. 기능 비교 표 「Scripting and automation」 행의 Desktop 칸: "Not available" https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^same]: Claude Code 공식 문서, 「Desktop application」. "If you already use the Claude Code CLI, Desktop runs the same underlying engine with a graphical interface. You can run both simultaneously on the same machine, even on the same project. Each keeps its own session list, and you can bring a CLI session into Desktop. They share configuration and project memory via CLAUDE.md files." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^to-desktop]: Claude Code 공식 문서, 「Desktop application」. "To move a CLI session into Desktop, run /desktop in the terminal." / "This command is available on macOS and x64 Windows when you are signed in with a Claude subscription." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^p-deny]: Claude Code 공식 문서, 「Choose a permission mode」. "Calls needing approval are denied unless you approve them with an allow rule, hook, canUseTool callback, or --permission-prompt-tool." https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
