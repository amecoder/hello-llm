# 1장. 터미널과 Claude Code

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 터미널은 글자로 컴퓨터에 일을 시키는 창입니다. 이 강좌에서는 터미널을 한 번도 열어 보지 않은 사람도 Claude Code를 설치하고, 마지막에는 명령 한 줄로 주간 메모를 정리해 봅니다.[^tested]

이 강좌에 나온 실행 결과는 리눅스에서 확인했습니다. macOS·Windows에서는 직접 실행하지 않았으며, 두 운영체제의 설명은 공식 문서를 바탕으로 썼습니다.

처음부터 완벽할 필요는 없습니다. 코드를 몰라도 괜찮으니, 원하는 것을 말로 설명해 보세요.[^no-code]

모퉁이 카페 직원 서연은 이번 주 회의 메모를 모아 놓았습니다. 다음 주에도 같은 정리를 해야 한다고 생각하니 손이 선뜻 가지 않습니다. 반복되는 일을 컴퓨터에 맡기려면 어디서 시작해야 할까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 터미널이란

서연이 회의 메모가 든 폴더를 찾습니다. 평소라면 마우스로 폴더를 두 번 눌렀겠지요. 그런데 이번 강좌에서는 글자를 입력하는 창을 열라고 합니다.

폴더 하나 여는 데 글자까지 입력해야 할까요? 꼭 그래야 하는 것은 아닙니다. 다만 글자로 명령하는 법을 알아 두면 컴퓨터에 일을 시키는 방법이 하나 더 생깁니다. 마우스로 누르는 대신, 어느 폴더로 갈지 글자로 알려 줍니다.

이 창을 터미널이라고 합니다. 처음 보는 창이라 낯설 뿐, 컴퓨터에 원하는 일을 시키는 것은 똑같습니다.

**터미널은 글자로 명령을 입력해 컴퓨터를 다루는 창입니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**터미널**(Terminal)은 마우스 대신 **글자로 명령을 입력해** 컴퓨터를 다루는 창입니다. 커서가 깜빡이는 까만 창이나 하얀 창을 떠올리면 됩니다.[^cursor]

평소에는 폴더를 더블클릭해서 열지만, 터미널에서는 "이 폴더로 가"라는 명령을 글자로 입력합니다. 하는 일은 같고 방법만 다릅니다.

터미널에서는 메뉴를 클릭해서 고를 수 없고, 화살표 키로 움직입니다.[^no-click] 처음에는 낯설어도 곧 익숙해집니다. 2장에서 꼭 필요한 명령부터 차근차근 익혀 보겠습니다.

:::

<Quiz id="ch801-terminal" />

## 채팅과 무엇이 다른가

서연은 채팅 창에 회의 메모를 붙여 넣고 정리를 부탁해 봤습니다. 답을 받은 뒤에도 할 일이 남습니다. 정리된 글을 복사해서 파일에 옮겨야 해요.

메모를 읽는 일부터 파일로 남기는 일까지 맡길 수는 없을까요? Claude Code는 폴더의 메모를 스스로 읽고, 정리한 결과를 파일로 저장할 수 있습니다.

그래서 부탁할 때도 어떤 파일을 읽을지, 결과를 어디에 남길지 알려 줍니다. 파일을 직접 다루는 만큼 어떤 작업을 허락할지도 살펴야 하고요.

**Claude Code에는 답을 받는 것뿐 아니라, 파일을 읽고 저장하는 일까지 맡길 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude 채팅 창을 써 봤다면 메모를 복사해 붙여 넣고 답을 받아 본 적이 있을 겁니다. 그 답을 파일로 남기려면 다시 복사해서 옮겨야 합니다.

Claude Code는 터미널에서 실행하는 **에이전트형 도우미**입니다.[^agentic] 답만 하는 것이 아니라 스스로 단계를 밟아 일을 합니다. 이런 프로그램을 에이전트(Agent)라고 부릅니다. 일을 맡기면 필요한 정보를 모으고, 작업한 뒤 결과를 확인합니다.[^phases]

같은 일을 어떻게 처리하는지 나란히 보면 차이가 보입니다.

| | 채팅 창 | Claude Code |
|---|---|---|
| 메모 전달 | 직접 붙여 넣기 | 폴더에서 스스로 읽기 |
| 결과 | 글로 된 답 | 답과 파일 |
| 뒷정리 | 내가 옮겨 적기 | Claude가 저장 |

![채팅 창과 Claude Code 비교: 채팅 창은 메모를 직접 붙여 넣으면 글로 된 답이 나오고, 그 답을 내가 파일에 옮겨 적는다. Claude Code는 폴더에서 스스로 읽어 맥락을 모으고, 행동하고, 결과를 확인한 뒤 답과 파일을 저장한다](assets/ch801-agent-steps.svg)

:::

Claude Code는 필요한 파일을 알아서 읽습니다.[^reads] 이미 있는 파일을 읽고 정리할 수도 있으니,[^organize] 이렇게 부탁하면 됩니다.

```text
inbox의 회의 메모를 읽고 회의록.md 로 저장해 줘. 답은 한 줄로.
```

지금 입력하지 않아도 됩니다. 4장에서 직접 해 보겠습니다.

::: details 자세히 읽기 (눌러서 펼치기)

다만 파일을 직접 다루는 만큼 조심할 일도 있습니다. 어떤 작업을 허락할지는 뒤의 장에서 자세히 배웁니다.

:::

<Quiz id="ch801-diff" />

## 내 컴퓨터의 터미널 열기

서연이 컴퓨터에서 터미널을 찾아봅니다. 새 프로그램부터 내려받아야 할 것 같지만, 터미널은 이미 들어 있습니다. 내 컴퓨터에 맞는 방법으로 열면 돼요.

Windows라면 창을 연 뒤 한 가지만 더 살펴보세요. 글자를 입력하는 창에도 종류가 있고, 종류에 따라 쓰는 명령이 다릅니다.

맨 앞에 PS가 보이면 PowerShell이라는 창입니다. PS 없이 C:\로 시작하면 CMD이고요. 이 강좌에서는 PowerShell을 씁니다.

**Windows에서는 창을 연 뒤 맨 앞에 PS가 보이는지 확인해 보세요.**

터미널은 컴퓨터에 이미 들어 있어서 따로 설치하지 않아도 됩니다. 내 운영체제에 맞는 방법으로 열어 보세요.

- **맥**: `Cmd + Space`를 눌러 Spotlight 검색을 엽니다. `Terminal`을 치고 Enter를 누릅니다.[^open-mac] 한글 상태라면 `터미널`이라고 쳐도 됩니다.
- **리눅스**: 대부분 `Ctrl + Alt + T`를 누르면 열립니다. 열리지 않으면 프로그램 메뉴에서 "터미널"을 찾아보세요.[^open-linux]
- **Windows**: `Win + X`를 누르고 메뉴에서 **Windows PowerShell** 또는 **터미널**(Terminal)을 고릅니다.[^open-win]

::: details 자세히 읽기 (눌러서 펼치기)

Windows에는 PowerShell과 CMD라는 두 가지 창이 있습니다. 서로 쓰는 명령이 달라서 구별해야 합니다. 맨 앞에 `PS C:\`처럼 `PS`가 보이면 PowerShell이고, `PS` 없이 `C:\`로 시작하면 CMD입니다.[^ps-cmd] 이 강좌의 Windows 명령은 모두 **PowerShell** 기준입니다.

:::

창이 열렸다면 오늘 할 일의 절반은 끝났습니다. 연습을 마친 뒤에는 창을 그냥 닫아도 됩니다.

<Quiz id="ch801-open" />

## 준비물

창을 열어 둔 서연은 이제 연습을 시작하려고 합니다. 그런데 Claude 채팅을 무료로 쓰고 있었다면, 같은 계정으로 바로 시작할 수 있을까요?

무료 요금제에는 Claude Code가 포함되어 있지 않습니다. Pro나 Max 같은 유료 계정이 필요해요. 시작하기 전에 이 조건부터 확인해 두면 좋습니다.

컴퓨터도 사용 조건에 맞아야 하고, 인터넷에 연결되어 있어야 합니다. 연습할 메모는 강좌에서 제공하니 따로 준비하지 않아도 됩니다.

**연습을 시작하려면 유료 계정, 사용 조건에 맞는 컴퓨터, 인터넷 연결이 필요합니다.**

:::: details 자세히 읽기 (눌러서 펼치기)

필요한 것은 세 가지입니다.

1. **유료 계정**: 무료 claude.ai 요금제에는 Claude Code가 포함되어 있지 않습니다.[^free] Pro, Max 같은 유료 계정이 있어야 합니다.[^paid]
2. **사용 조건에 맞는 컴퓨터**: 맥, Windows, 리눅스 모두 됩니다. 운영체제 버전과 메모리 조건은 아래 상자에서 확인하세요.
3. **인터넷 연결**: 꼭 필요합니다.[^ram]

::: details 자세히 (눌러서 펼치기)
- **쓸 수 있는 계정**: Pro, Max, Ultra, Team, Enterprise, Console 중 하나입니다.[^paid]
- **운영체제**: 맥은 macOS 13.0 이상, Windows는 Windows 10 1809 이상이어야 합니다.[^os] 리눅스는 Ubuntu 20.04 이상 등을 지원합니다.[^linux]
- **메모리**: 4GB 이상이어야 합니다.[^ram]
- **지역**: Anthropic이 지원하는 국가에서만 쓸 수 있습니다.[^countries]
:::

연습 자료는 이 강좌에서 제공합니다. 연습용으로 지어낸 카페 메모를 쓰니, 내 파일을 건드릴 걱정 없이 시작할 수 있습니다.

::::

<Quiz id="ch801-ready" />

## 이 강좌에서 만들 것

다음 주에도 서연의 폴더에는 회의 메모가 쌓일 겁니다. 정리하는 순서는 비슷한데, 매번 같은 명령을 하나씩 입력해야 할까요?

명령을 순서대로 적어 둔 파일을 만들면 됩니다. 그 파일을 실행해서 메모를 하나씩 회의록으로 정리하는 것이 이 강좌의 목표예요.

이렇게 명령을 적어 둔 파일을 스크립트라고 부릅니다. 지금 내용을 모두 이해할 필요는 없습니다. 터미널을 여는 일부터 차근차근 배워 마지막에 만들어 볼 거예요.

**이 강좌에서는 명령 한 줄로 주간 메모를 정리하는 스크립트를 만듭니다.**

::: details 자세히 읽기 (눌러서 펼치기)

이 강좌에서는 **명령 한 줄로 주간 메모를 정리하는 스크립트**를 만듭니다.

작은 카페 「모퉁이 카페」 직원 서연의 메모로 연습합니다. 뒤죽박죽인 회의 메모를 폴더에 넣고, 명령을 순서대로 적어 둔 파일 하나를 실행하면 메모가 하나씩 회의록으로 정리됩니다. 이렇게 명령을 적어 둔 파일을 스크립트(script)라고 합니다.

:::

미리 보고 싶다면 [완성된 스크립트](/practice/cli/results/10장-주간정리.sh.txt)와 [그 스크립트가 만든 회의록](/practice/cli/results/10장-회의록-스크립트로.txt)을 열어 보세요. 지금은 무슨 뜻인지 몰라도 됩니다.

::: details 자세히 읽기 (눌러서 펼치기)

이런 작업이 가능한 이유는 Claude Code에 **한 번 답하고 끝나는 실행 방식**이 있기 때문입니다.[^oneshot] 대화를 주고받는 대신 할 일을 한 줄로 건네면, 답한 뒤 스스로 종료합니다. 이 방식은 10장에서 배웁니다.

일이 잘못되면 스크립트가 그 사실을 알아챌 수 있습니다.[^exit-code] 그래서 사람이 지켜보지 않아도 되는 일을 맡기기에 좋습니다.

강좌는 다음 순서로 진행합니다.

- **1~5장**: 터미널 기초, 설치, 첫 세션, 입력 요령
- **6~9장**: 대화 이어 가기, 허락과 되돌리기, 프로젝트 기억, 스킬
- **10~13장**: 자동화, 훅, 동시 작업, 비용과 문제 해결[^bash-only]
- **14장**: 내 메모로 만드는 주간 정리

:::

<Quiz id="ch801-goal" />

## 앱 가이드와의 관계

서연의 동료도 메모 정리를 해 보고 싶습니다. 다만 글자로 명령을 입력하는 창은 아직 부담스럽습니다. 창과 버튼이 있는 쪽이 더 익숙하다고 합니다.

그럴 때는 데스크톱 앱을 다루는 앱 가이드를 읽으면 됩니다. 지금 꼭 터미널부터 배워야 하는 것은 아니에요.

서연처럼 명령 한 줄로 일을 처리해 보고 싶다면 이 강좌를 계속 읽으세요. 앱 가이드를 먼저 읽지 않아도 따라올 수 있습니다. 두 가이드 모두 같은 카페 메모로 연습합니다.

**창과 버튼이 편하면 앱 가이드로, 명령 한 줄로 일하고 싶으면 이 강좌로 시작하세요.**

터미널 없이 창과 버튼으로 쓰고 싶은 분을 위한 데스크톱 앱도 있습니다.[^gui] 이 사이트의 [Claude Code 앱 가이드](/guide/20-claude-code/)에서 그 앱을 다룹니다.

::: details 자세히 읽기 (눌러서 펼치기)

어느 쪽을 읽을지 고민된다면 이렇게 골라 보세요.

- **터미널이 부담스럽다**: 앱 가이드로 가세요. 지금 꼭 터미널을 배워야 하는 것은 아닙니다.
- **명령 한 줄로 일을 처리하고 싶다**: 이 강좌를 계속 읽으세요.

앱 가이드를 읽지 않았어도 이 강좌를 따라오는 데는 문제가 없습니다. 두 가이드에서 같은 모퉁이 카페 메모를 쓰므로, 앱 가이드를 이미 읽었다면 내용이 낯익을 겁니다.

:::

<Quiz id="ch801-app" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[What is Claude Code?](https://www.youtube.com/watch?v=fl1DSmwQKKY)** · Claude · 터미널에서 Claude Code가 파일을 읽고 고치고 명령을 실행하는 모습을 미리 보고 싶은 분 (2026년 5월, 3분)

<YouTube id="fl1DSmwQKKY" title="What is Claude Code?" />

## 직접 해 보기

1. 위에서 설명한 방법으로 내 컴퓨터의 터미널을 엽니다.
2. 아래 명령을 입력하고 Enter를 누릅니다.

```bash
claude --version
```

둘 중 하나가 나옵니다. 어느 쪽이든 괜찮습니다.

- `2.1.318 (Claude Code)`처럼 **숫자가 나온다**: 이미 설치되어 있습니다.[^version] 번호는 달라도 됩니다.
- `command not found`나 `not recognized`가 나온다: 아직 명령을 찾지 못한다는 뜻입니다.[^not-found] 화면 언어에 따라 한글로 나올 수도 있지만 뜻은 같습니다. 고장 난 것이 아니니, 3장에서 설치하면 됩니다.

스스로 물어보세요. 내 컴퓨터의 터미널은 무엇일까요? 맥의 터미널, 리눅스의 터미널, Windows의 PowerShell 중 하나로 답할 수 있으면 됩니다.

## 정리

- 터미널은 글자로 명령을 입력해 컴퓨터를 다루는 창이며, 컴퓨터에 이미 들어 있습니다.
- Claude Code는 폴더의 파일을 스스로 읽고 만드는 에이전트형 도우미입니다.
- 유료 계정이 필요하며, 무료 요금제에는 포함되어 있지 않습니다.
- 이 강좌의 Windows 명령은 PowerShell 기준입니다. `PS`가 보이는지 확인하세요.
- 이 강좌의 목표는 명령 한 줄로 주간 메모를 정리하는 것입니다. 터미널이 부담스럽다면 앱 가이드로 가도 됩니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Terminal | 터미널 | 글자로 명령을 입력해 컴퓨터를 다루는 창 |
| PowerShell | 파워셸 | Windows의 터미널 프로그램 |
| CMD | 씨엠디 | PowerShell과 명령이 다른 Windows의 옛 명령 창 |
| Agent | 에이전트 | 스스로 단계를 밟아 일을 하는 프로그램 |
| Script | 스크립트 | 명령을 순서대로 적어 둔 파일 |

<ChapterDone :chapter="801" />

다음 장: [2장. 터미널 기초](02-shell-basics.md)

[^tested]: 이 강좌는 2026년 11월 6일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 실행 결과는 같은 날 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다. 작성자의 개인 설정이 섞이지 않도록 그 설정을 끄고 돌렸습니다. macOS와 Windows에서는 실행해 보지 않았습니다. 그 두 곳의 내용은 공식 문서를 근거로 썼습니다. 이 안내는 뒤의 장에서 되풀이하지 않습니다. 실행해 보지 않은 기능은 그 자리에서 밝힙니다.
[^bash-only]: 이 강좌의 스크립트는 맥·리눅스의 bash(배시) 기준입니다. bash는 셸(터미널에서 명령을 알아듣는 프로그램)의 한 종류입니다. 맥의 기본 셸은 zsh지만, 이 강좌는 스크립트를 `bash 파일이름`처럼 bash로 돌립니다. Windows PowerShell에서는 그대로 돌지 않습니다. Windows는 저장한 파일 대신 블록을 붙여 넣어 돌립니다. 10장에서 다시 짚습니다.
[^no-code]: Claude Code 공식 문서, 「Terminal guide for new users」. "You don't need to know how to code." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^cursor]: Claude Code 공식 문서, 「Terminal guide for new users」. "A window will appear with a blinking cursor. This is your terminal, where you type commands." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^no-click]: Claude Code 공식 문서, 「Terminal guide for new users」. "You can't click on things in the terminal. Use the arrow keys to move around." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^agentic]: Claude Code 공식 문서, 「How Claude Code works」. "Claude Code is an agentic assistant that runs in your terminal." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-06)
[^phases]: Claude Code 공식 문서, 「How Claude Code works」. "When you give Claude a task, it works through three phases: gather context, take action, and verify results." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-06)
[^reads]: Claude Code 공식 문서, 「Quickstart」. "Claude Code reads your project files as needed." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^organize]: Claude Code 공식 문서, 「Terminal guide for new users」. "Claude can read and organize files you already have:" https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^open-mac]: Claude Code 공식 문서, 「Terminal guide for new users」. "Press `Cmd + Space` to open Spotlight Search, type `Terminal`, and press `Enter`." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^open-linux]: Claude Code 공식 문서, 「Terminal guide for new users」. "On most distributions, press `Ctrl + Alt + T` or search for "Terminal" in your application menu." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^open-win]: Claude Code 공식 문서, 「Terminal guide for new users」. "Press `Win + X` and select Windows PowerShell (or Terminal) from the menu." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^ps-cmd]: Claude Code 공식 문서, 「Quickstart」. "On Windows, your prompt shows `PS C:\` when you're in PowerShell and `C:\` without the `PS` when you're in CMD." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^paid]: Claude Code 공식 문서, 「Advanced setup」. "Claude Code requires a Pro, Max, Ultra, Team, Enterprise, or Console account." https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^free]: Claude Code 공식 문서, 「Advanced setup」. "The free claude.ai plan does not include Claude Code access." https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^os]: Claude Code 공식 문서, 「Advanced setup」. "macOS 13.0+" / "Windows 10 1809+ or Windows Server 2019+" https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^linux]: Claude Code 공식 문서, 「Advanced setup」. "Ubuntu 20.04+" https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^ram]: Claude Code 공식 문서, 「Advanced setup」. "4 GB+ RAM, x64 or ARM64 processor" / "internet connection required" https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^countries]: Claude Code 공식 문서, 「Advanced setup」. "Anthropic supported countries" https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^oneshot]: Claude Code 공식 문서, 「Quickstart」. "Run one-off query, then exit" https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^exit-code]: Claude Code 공식 문서, 「Run Claude Code programmatically」. "Claude Code exits with code 0 on success and a non-zero code when the run fails, so your scripts can branch on the exit status." https://code.claude.com/docs/en/headless (확인일 2026-11-06)
[^gui]: Claude Code 공식 문서, 「Advanced setup」. "Prefer a graphical interface?" https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^version]: Claude Code 공식 문서, 「Advanced setup」. "A working installation prints a version number such as `2.1.211 (Claude Code)`." https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^not-found]: Claude Code 공식 문서, 「Troubleshoot installation and login」. "If installation succeeded but you get a `command not found` or `not recognized` error when running `claude`, the install directory isn't in your PATH." https://code.claude.com/docs/en/troubleshoot-install (확인일 2026-11-06)
