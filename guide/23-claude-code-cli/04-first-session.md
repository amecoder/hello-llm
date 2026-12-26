# 4장. 첫 세션

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 작업할 폴더로 가서 `claude`를 칩니다. 신뢰 확인 창에서 `Yes`를 고르고, 말로 일을 시킵니다. 멈출 때는 `Esc`, 끝낼 때는 `/exit`입니다.

Claude Code를 켜고 끝낼 때까지 나누는 대화를 **세션**(Session)이라고 합니다. 2장에서 만든 폴더에서 첫 세션을 시작해 보겠습니다.

카페 회의가 끝나고 메모만 남았습니다. 동료들에게 보내려면 결정한 일과 다음에 할 일을 정리해야 해요. 이번에는 Claude Code에 그 일을 맡겨 보겠습니다. 요청을 보내고, 작업을 살펴보고, 끝난 파일을 확인할 때까지 함께 해 보세요.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 폴더에서 시작하기

카페 회의 메모를 정리하려고 Claude Code를 켜겠습니다. 그런데 컴퓨터에는 사진 폴더도 있고, 연습용 폴더도 있어요. Claude는 어디에서 일하게 될까요?

시작할 때 내가 들어가 있는 폴더에서 일합니다. 그래서 켜기 전에 자리를 먼저 확인해야 해요.

폴더를 옮기는 명령인 `cd`로 연습 폴더에 들어가세요. 지금 있는 폴더를 보여 주는 `pwd`로 한 번 확인하면 더 좋습니다. 그다음 `claude`를 입력합니다.

**Claude를 켜기 전에, 일할 폴더에 먼저 들어가세요.**

::: details 자세히 읽기 (눌러서 펼치기)

먼저 작업할 폴더로 이동한 다음 `claude`를 칩니다.[^start]

:::

맥·리눅스에서는 이렇게 입력하세요.

```bash
cd ~/hello-ai-연습/터미널
claude
```

Windows PowerShell에서는 이렇게 입력하세요.

```powershell
cd $HOME\hello-ai-연습\터미널
claude
```

::: details 자세히 읽기 (눌러서 펼치기)

**순서가 중요합니다.** `claude`는 지금 있는 폴더를 작업 폴더로 삼으며, 시작 화면에도 그 폴더가 표시됩니다.[^header] 일과 상관없는 폴더에서 켜면 Claude도 그 폴더의 파일을 가지고 일하게 됩니다.

- **아쉬운 예**: 터미널을 열자마자 `claude`를 친다.
- **나은 예**: `cd`로 폴더에 들어가 `pwd`로 확인한 뒤 `claude`를 친다.

:::

<Quiz id="ch804-start" />

## 신뢰 확인 창

연습 폴더에서 처음 켰더니 영어로 된 질문이 나옵니다. 빨리 넘어가려고 Enter부터 누르고 싶어져요.

하지만 여기서는 잠깐 멈춰 보세요. Claude가 이 폴더의 파일을 읽고, 고치고, 실행해도 되는지 확인하는 자리입니다. 남에게 받은 폴더라면 안에 무엇이 있는지 먼저 살펴야 합니다.

처음 선택된 것은 나가겠다는 뜻의 `No, exit`입니다. 그대로 Enter를 누르면 프로그램이 꺼져요. 믿을 수 있는 폴더라면 아래쪽 화살표로 `Yes, I trust this folder`를 고른 뒤 Enter를 누르세요.

**신뢰 확인 창에서는 지금 무엇이 선택되어 있는지 보고 누르세요.**

처음 여는 폴더에서는 이런 창이 먼저 뜹니다.

![폴더 신뢰 확인 창. ① 처음 커서가 있는 곳은 No, exit입니다. ② 아래 화살표로 Yes, I trust this folder로 옮긴 뒤 Enter를 누릅니다](assets/shot-02-trust-marked.png)

::: details 자세히 읽기 (눌러서 펼치기)

실제 터미널 창을 찍은 그림입니다. 내 터미널에서는 설정에 따라 색과 글꼴이 다르게 보일 수 있습니다. 아래는 같은 화면을 글자로 옮긴 것입니다.[^screens]

```text
 Accessing workspace:

 ~/hello-ai-연습/터미널

 Quick safety check: Is this a project you created or one you trust? (Like your own code, a
 well-known open source project, or work from your team). If not, take a moment to review what's in
 this folder first.

 Claude Code'll be able to read, edit, and execute files here.

 Security guide

 ❯ No, exit
   Yes, I trust this folder

 Enter to confirm · Esc to cancel
```

:::

이런 뜻입니다. "내가 만들었거나 믿을 수 있는 폴더인가요? 아니라면 안에 무엇이 있는지 먼저 살펴보세요. Claude Code는 여기 있는 파일을 읽고, 고치고, 실행할 수 있습니다."

::: details 자세히 읽기 (눌러서 펼치기)

**여기서 그냥 Enter를 누르면 프로그램이 꺼집니다.** `❯` 표시가 `No, exit`에 있기 때문입니다. 아래쪽 화살표를 한 번 눌러 `Yes, I trust this folder`로 옮긴 뒤 Enter를 누르세요. 터미널에서는 메뉴를 클릭해서 고를 수 없습니다.[^arrows]

이 폴더는 내가 방금 만들었으니 믿어도 됩니다. 다만 남에게 받은 폴더라면 안에 무엇이 있는지 먼저 살펴보세요.

:::

<Quiz id="ch804-trust" />

## 시작 화면 읽기

회의 메모를 맡기기 전에 화면 맨 아래를 한번 보세요. Claude가 어떤 일까지 내게 묻지 않고 해도 되는지 알 수 있습니다. 이 설정을 권한 모드라고 해요.

처음 켜면 맨 아래에 `auto mode on`, 곧 자동 모드라고 나옵니다. 자동 모드를 쓸 수 없는 세션은 수동 모드로 시작해요.

자동 모드에서는 별도의 AI가 행동을 미리 살펴보고 위험해 보이는 것을 막습니다. 그러면 내가 일일이 확인하지 않아도 안전할까요?

안전을 보장하는 것은 아닙니다. 처음에는 아래 안내대로 수동 모드로 바꿔 보세요. 파일을 고치거나 명령을 실행하기 전에 대부분 먼저 물으므로, 무엇을 하려는지 살펴볼 수 있습니다.

**자동 모드는 허락을 구하는 횟수를 줄여 주지만, 안전을 보장하지는 않습니다.**

`Yes`를 고르면 이런 화면이 나옵니다.

![시작 화면. ① 지금 일하는 폴더, ② Claude 입력창, ③ 맨 아래 줄의 권한 모드(auto mode on)](assets/shot-03-start-marked.png)

```text
 ▐▛███▛█   Claude Code v2.1.318
▝▜██████▀  Opus 5.5 · Claude 요금제 이름
 ▝▝   ▝▝   ~/hello-ai-연습/터미널

▎ Auto mode is now Claude Code's default permission mode.
▎ Auto mode lets Claude handle permission prompts automatically. Claude checks each tool call for
▎ risky actions and prompt injection before executing, runs the ones it assesses as lower-risk, and
▎ blocks the rest.
▎ https://code.claude.com/docs/en/permission-modes

────────────────────────────────────────────────────────────
❯ Try "create a util logging.py that..."
────────────────────────────────────────────────────────────
  ⏵⏵ auto mode on (shift+tab to cycle)                ◐ medium · /effort
```

위에서부터 읽어 보세요.

- **맨 위 세 줄**: 버전, 현재 모델, 작업 폴더가 나옵니다.[^header] 내가 작업하려던 폴더가 맞는지 꼭 확인하세요.
- **Auto mode 안내**: 처음 실행할 때 보이는 영어 알림입니다. 지금은 넘어가도 괜찮습니다. 중요한 내용은 바로 아래에서 우리말로 설명합니다.
- **`❯` 줄**: 입력창입니다. `Try`로 시작하는 글은 예시라서 내가 글을 입력하면 사라집니다.
- **맨 아래 줄**: 왼쪽에는 현재 **권한 모드**가 나옵니다. Claude가 어떤 일까지 묻지 않고 해도 되는지 정하는 설정입니다.[^mode] 오른쪽의 `medium`은 13장에서 다룹니다.

::: details 자세히 읽기 (눌러서 펼치기)

터미널의 `claude`는 **자동 모드**(auto)로 시작합니다. 별도의 AI가 행동을 미리 살펴보고 위험해 보이는 것을 막습니다. 다만 자동 모드는 허락을 구하는 창이 뜨는 횟수를 줄여 줄 뿐, 안전을 보장하지는 않습니다.[^auto]

:::

처음에는 Claude가 무엇을 하려는지 직접 확인하는 편이 좋습니다. `Shift + Tab`을 한 번 눌러 수동 모드로 바꿔 보세요.[^shift-tab] 그러면 맨 아래 줄이 이렇게 바뀝니다.

```text
  ⏸ manual mode on · ? for shortcuts                  ◐ medium · /effort
```

:::: details 자세히 읽기 (눌러서 펼치기)

수동 모드에서는 파일을 고치거나 명령을 실행하기 전에 대부분 먼저 묻습니다.[^manual] 모드는 7장에서 자세히 다룹니다.

::: details 자세히 (눌러서 펼치기)
- 자동 모드를 쓸 수 없는 세션은 수동 모드로 시작합니다.[^auto] 지금 어떤 모드인지는 맨 아래 줄에서 확인하세요.
- 처음부터 `claude --permission-mode manual`로 시작해도 됩니다.[^manual]
:::

::::

<Quiz id="ch804-screen" />

## 첫 요청 — 회의록 만들기

동료에게 회의록을 부탁한다고 생각해 보세요. 책상에 메모가 여러 장 있는데 "회의록 만들어 주세요"라고만 하면, 동료는 어느 메모를 봐야 할지부터 되물어야겠지요.

Claude에게 맡길 때도 읽을 자료를 짚어 주세요. 이번에는 `inbox`에 있는 회의 메모입니다. 결과를 어디에 저장할지도 함께 적습니다.

파일 이름은 `회의록.md`로 정해 볼게요. 끝의 `.md`는 메모장으로도 열 수 있는 마크다운이라는 텍스트 파일을 뜻합니다. 답을 짧게 받고 싶다면 그 부탁도 덧붙이면 됩니다.

**읽을 자료와 저장할 곳을 알려 주면, Claude가 짐작해야 할 일이 줄어듭니다.**

이제 일을 시켜 보겠습니다. 동료에게 말하듯 쓰면 됩니다.[^colleague] 입력창에 이 문장을 넣고 Enter를 누르세요.

```text
inbox의 회의 메모를 읽고 회의록.md 로 저장해 줘. 답은 한 줄로.
```

::: details 자세히 읽기 (눌러서 펼치기)

`.md`는 마크다운(Markdown) 파일을 뜻합니다. 메모장으로도 열어 볼 수 있는 텍스트 파일입니다.

요청은 구체적으로 적을수록 좋습니다.

- **아쉬운 예**: `회의록 만들어 줘` — 무엇을 읽고 어디에 저장할지 Claude가 짐작해야 합니다.
- **나은 예**: 위 문장 — 읽을 자료, 저장할 곳, 답의 길이가 모두 들어 있습니다.

:::

수동 모드라면 Claude가 메모를 읽고 파일 내용을 보여 준 뒤 이렇게 묻습니다.

![파일을 만들기 전 허락 창. 다른 파일을 만들 때 찍은 그림입니다. ① 만들 파일 이름, ② 선택지. 1번 Yes가 이번 한 번만 허락합니다](assets/shot-04-create-marked.png)

```text
 Do you want to create 회의록.md?
 ❯ 1. Yes
   2. Yes, and switch to accept edits (auto-approve file edits and common file commands) for this
      session (shift+tab)
   3. No

 Esc to cancel · Tab to amend
```

내용을 훑어보고 `1. Yes`에서 Enter를 누르세요.[^yes] 2번을 고르면 이 세션에서는 파일을 수정할 때 더 이상 허락을 묻지 않습니다. 3번은 파일 만들기를 거절하는 선택입니다. 자동 모드로 두었다면 이 창 없이 저장될 수도 있습니다. 이 가이드에 나오는 실행 화면은 수동 모드에서 찍었습니다.

::: details 자세히 읽기 (눌러서 펼치기)

작업이 끝나면 이런 식으로 답합니다.

```text
● 회의록.md로 정리했는데, 메모의 10/27(월)과 11/3(월)은 2026년 달력상 화요일이라 파일에 확인 필요로
  표시해 두었습니다.
```

요일 이야기가 나와도 놀라지 마세요. 연습 메모의 요일은 지어낸 것이라 달력과 맞지 않는데, Claude가 그 점을 알아챈 것입니다. 답의 문장은 실행할 때마다 달라질 수 있습니다. 입력창에 다음 요청을 제안하는 글이 흐리게 뜰 수도 있지만, 쓰지 않아도 됩니다.

:::

같은 메모로 만든 결과물은 [4장-회의록.txt](/practice/cli/results/4장-회의록.txt)에 있습니다. 내 결과와 비교해 보세요. 똑같을 필요는 없습니다.

<Quiz id="ch804-first" />

## 일 시키기와 멈추기

회의록은 만들었지만 아직 동료들의 확인을 받기 전입니다. 맨 위에 "초안"이라고 적어 두고 싶어요. 같은 대화에서 이어서 부탁하면 됩니다.

그런데 작업을 지켜보다가 내가 원한 것과 다르게 고치려는 걸 발견하면 어떻게 할까요? 끝날 때까지 기다릴 필요는 없습니다. `Esc`를 누르면 멈추고 다음 지시를 기다립니다.

여기서 한 가지는 구별해야 해요. 멈추기 전에 이미 저장한 내용까지 사라지는 것은 아닙니다. 다시 지시하기 전에 어디까지 바뀌었는지 살펴보세요.

**`Esc`는 하던 일을 멈추지만, 이미 한 일을 되돌리지는 않습니다.**

같은 세션에서는 앞에서 한 작업에 이어서 요청할 수 있습니다. 이번에는 방금 만든 파일을 고쳐 보겠습니다.

```text
회의록.md 맨 첫 줄에 "초안"이라는 한 줄을 넣어 줘. 답은 한 줄로.
```

이번에는 바뀌는 줄을 보여 주고 묻습니다. `+`가 붙은 줄이 새로 들어갈 줄입니다.

```text
 1 +초안
 2  # 모퉁이 카페 주간회의 회의록
 3
 4  - **일시:** 10/27(월)
```

그 아래에서 `Do you want to make this edit to 회의록.md?`라고 묻습니다. 표시되는 내용은 내 회의록에 따라 다릅니다.

허락 창이 뜨면 내용을 읽고 고르세요. 내가 시킨 대로 하려는지 확인할 기회입니다.

::: details 자세히 읽기 (눌러서 펼치기)

Claude가 엉뚱한 방향으로 가면 **`Esc`** 를 누르세요. 실행 중이던 일이 취소되고 Claude가 다음 지시를 기다리므로, 언제든 끼어들어 방향을 바꿀 수 있습니다.[^esc]

다만 멈춰도 **지금까지 한 일은 남습니다.**[^esc-keep] 이미 저장된 파일이 저절로 되돌아가지는 않습니다. 되돌리는 법은 7장에서 배웁니다.

:::

<Quiz id="ch804-stop" />

## 끝내기

회의록에 "초안" 표시까지 넣었습니다. 이제 Claude와의 대화를 끝내고, 저장된 파일을 직접 확인할 차례입니다.

Claude 입력창에 `/exit`를 쓰고 Enter를 누르세요. Claude Code가 끝나면 터미널에서 명령을 입력하던 자리로 돌아옵니다.

같은 창이라 헷갈릴 수 있어요. 맨 앞이 `❯`이고 위아래에 줄이 있으면 Claude 입력창입니다. 커서 앞에 `%`, `$`, `>`가 보이면 터미널이고요. 아래의 파일 확인 명령은 대화를 끝내고 터미널로 돌아온 뒤 입력해 보세요.

**대화를 끝낼 때는 Claude 입력창에 `/exit`를 입력합니다.**

입력창에 이렇게 치고 Enter를 누릅니다.[^exit]

```text
/exit
```

그러면 Claude Code가 끝나고 터미널의 프롬프트로 돌아옵니다. 파일이 생겼는지 확인해 보세요.

```bash
ls
cat 회의록.md
```

PowerShell에서 한글이 깨지면 `Get-Content -Encoding UTF8 회의록.md`로 확인하세요.

빈 입력창에서 `Ctrl + D`를 두 번 눌러도 끝납니다.[^ctrl-d] 처음에는 `/exit`를 직접 입력하는 방법이 가장 덜 헷갈립니다. 끝낸 대화를 이어 가는 법은 6장에서 다룹니다.

::: details 자세히 읽기 (눌러서 펼치기)

이제 터미널과 Claude 입력창을 구별해 보세요. 앞으로 명령을 어디에 입력할지 판단할 때 필요합니다.

- **터미널**: 커서 앞의 기호가 `%`, `$`, `>`입니다. `cd`, `ls`, `claude`는 여기에 칩니다.
- **Claude 입력창**: 맨 앞이 `❯`이고 위아래에 줄이 있습니다. 말로 하는 요청과 `/`로 시작하는 명령은 여기에 칩니다.

:::

`/exit`를 터미널에 치면 오류가 납니다. 반대로 `ls`나 `cd` 같은 터미널 명령을 Claude 입력창에 치면, 명령으로 실행되지 않고 Claude에게 보내는 말이 됩니다. 뒤의 장에서 "터미널에서" 하라는 명령이 나오면 먼저 화면을 보세요. Claude 입력창이 보인다면 `/exit`로 나온 뒤에 입력하면 됩니다.

<Quiz id="ch804-exit" />

## 직접 해 보기

1. `cd`로 연습 폴더에 들어가 `pwd`로 확인합니다.
2. `claude`를 켜고 신뢰 확인 창에서 `Yes, I trust this folder`를 고릅니다.
3. 시작 화면에서 폴더와 권한 모드를 확인하고, `Shift + Tab`으로 수동 모드로 바꿉니다.
4. 회의록 요청을 보내고 허락 창을 읽은 뒤 `1. Yes`를 고릅니다.
5. "초안" 줄을 넣어 달라고 합니다.
6. `/exit`로 나와 `cat`으로 파일을 봅니다.

스스로 물어보세요. 파일이 생겼나? 메모에 적힌 결정과 할 일이 빠짐없이 들어갔나? 메모에 없는 내용이 끼어들지는 않았나? 이번부터 AI가 만든 결과를 원래 메모와 대조하는 습관을 들여 보세요.

## 정리

- `cd`로 폴더에 들어간 뒤 `claude`를 켭니다.
- 신뢰 확인 창에서는 처음에 `No, exit`가 선택되어 있습니다. 아래쪽 화살표로 `Yes`를 고릅니다.
- 시작 화면에서 폴더와 권한 모드를 확인합니다. 터미널에서 Claude Code를 켜면 자동 모드로 시작하며, `Shift + Tab`으로 바꿀 수 있습니다.
- 요청에는 읽을 자료와 저장할 곳을 적습니다. 허락 창이 뜨면 내용을 읽고 고릅니다.
- `Esc`를 누르면 멈추지만, 지금까지 한 일은 남습니다.
- `/exit`로 끝내고, 결과는 메모와 대조합니다.
- 기호가 `%`, `$`, `>`이면 터미널, `❯`이면 Claude 입력창입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Session | 세션 | Claude Code를 켜고 끝낼 때까지 나누는 대화 |
| Permission mode | 퍼미션 모드 | 묻지 않고 해도 되는 일의 범위를 정하는 설정(권한 모드) |
| Auto mode | 오토 모드 | 별도의 AI가 행동을 미리 살펴 허락 창을 줄이는 모드 |
| Manual mode | 매뉴얼 모드 | 대부분 먼저 허락을 구하는 모드 |
| Markdown | 마크다운 | 제목과 목록을 기호로 적는 텍스트 파일 형식 |

<ChapterDone :chapter="804" />

다음 장: [5장. 입력 요령과 명령](05-input-commands.md)

[^screens]: 이 장과 뒤의 그림은 리눅스 터미널에서 Claude Code 2.1.319로 찍었습니다. 폴더 경로는 연습용 임시 폴더라서 내 화면과 다르고, 요금제 이름은 가렸습니다. 화면의 폴더 경로와 요금제 이름은 이 강좌에 맞게 바꿔 적었습니다. 글자 상자는 복사해 쓰기 쉽게 따로 옮긴 것입니다. 다른 실행에서 옮겨 온 곳이 있어서 경로나 파일 이름이 그림과 다를 수 있습니다.
[^start]: Claude Code 공식 문서, 「Quickstart」. "Open your terminal in any project directory and start Claude Code:" https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^header]: Claude Code 공식 문서, 「Quickstart」. "The Claude Code prompt appears with the version, current model, and working directory shown above it." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^arrows]: Claude Code 공식 문서, 「Terminal guide for new users」. "You can't click on things in the terminal. Use the arrow keys to move around." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^mode]: Claude Code 공식 문서, 「Choose a permission mode」. "A permission mode sets which actions Claude can take in a session without asking you first." https://code.claude.com/docs/en/permission-modes (확인일 2026-11-06)
[^auto]: Claude Code 공식 문서, 「Choose a permission mode」. "With Claude Code v2.1.283 or later, auto mode is the built-in starting permission mode for interactive terminal and VS Code sessions." / "A separate classifier model reviews actions before they run, blocking anything that escalates beyond your request, targets unrecognized infrastructure, or appears driven by hostile content Claude read." / "Auto mode reduces permission prompts but does not guarantee safety." / "When the flag, a settings file, or the built-in default selects `auto` but auto mode isn't available to the session, Claude Code starts the session in Manual instead." https://code.claude.com/docs/en/permission-modes (확인일 2026-11-06)
[^shift-tab]: Claude Code 공식 문서, 「Choose a permission mode」. "From `auto`, the first press switches to `default`, and the cycle then runs `default` → `acceptEdits` → `plan`." https://code.claude.com/docs/en/permission-modes (확인일 2026-11-06)
[^manual]: Claude Code 공식 문서, 「Choose a permission mode」. "In Manual mode, Claude Code stops and asks you before most actions that edit files, run shell commands, or reach the network." https://code.claude.com/docs/en/permission-modes · 「Best practices for Claude Code」. "`Shift+Tab` in the session cycles through the permission modes, Manual included, or start with `claude --permission-mode manual` from your shell." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^colleague]: Claude Code 공식 문서, 「Quickstart」. "Talk to Claude like you would a helpful colleague." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^yes]: Claude Code 공식 문서, 「Quickstart」. "If it asks before making the change, select Yes to approve." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^esc]: Claude Code 공식 문서, 「How Claude Code works」. "The running tool call is canceled and Claude waits for your next instruction." / "You can interrupt at any point to steer Claude in a different direction, provide additional context, or ask it to try a different approach." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-06)
[^esc-keep]: Claude Code 공식 문서, 「Interactive mode」. "Stop the current response or tool call mid-turn so you can redirect. Claude keeps the work done so far." https://code.claude.com/docs/en/interactive-mode (확인일 2026-11-06)
[^exit]: Claude Code 공식 문서, 「Commands」. "Exit the CLI." https://code.claude.com/docs/en/commands (확인일 2026-11-06)
[^ctrl-d]: Claude Code 공식 문서, 「Terminal guide for new users」. "Type `exit` or press `Ctrl + D` twice on an empty prompt to leave Claude Code." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
