# 6장. 터미널에서 쓰기 — `agy -p`와 조용한 거절

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: `agy`는 Antigravity의 터미널 프로그램이고, `agy -p "할 일"`은 한 번 실행하고 끝납니다.
> `-p`에서는 허락이 필요한 일이 **조용히 거절**됩니다. 그런데도 **종료 코드**(프로그램이 끝날 때 남기는 번호)는 **0(성공)**이라, 결과가 비어 있어도 성공한 줄 알기 쉽습니다.

**터미널**은 명령어를 글자로 입력해 컴퓨터를 다루는 창입니다. **터미널이 처음이라면 이 장은 건너뛰어도 됩니다.** 더 알고 싶다면 [Claude Code 10장](../20-claude-code/10-terminal.md)을 보세요(선택).

이 장은 2026년 11월에 macOS에서 `agy` 1.4.12를, 12월 6일에 Linux에서 `agy` 1.5.25를 직접 실행해 본 결과를 담았습니다. 12월에 쓴 컴퓨터에서는 auto 모드를 쓸 수 없어, 이 모드의 결과는 확인하지 못했습니다(아래 「함정」 절). 내 컴퓨터에서는 결과가 다를 수 있습니다. 따라 할 때는 **터미널에서 `agy`를 직접** 실행하세요.[^howrun]

정리도구로 파일을 정리하다 보니, 같은 부탁을 다시 입력할 일이 생깁니다. 부탁 하나를 보내고 결과만 받아 보면 어떨까요? 터미널에서는 이렇게 쓸 수도 있습니다. 다만 실행이 끝났다는 표시만 보고 일을 마쳤다고 생각하면 놓치는 것이 있어요.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 설치하고 시작하기

정리도구 폴더를 열고 첫 부탁을 하려는데, 먼저 이 폴더를 믿는지 묻습니다. 내가 만든 연습 폴더인데 왜 이런 확인을 할까요?

에이전트가 파일을 살펴보기 전에, 믿고 작업할 곳인지 확인하는 절차입니다. 프로그램을 설치하는 일과 작업할 폴더를 믿는다고 등록하는 일은 따로인 셈이에요.

내가 만든 정리도구 폴더라면 믿는다고 답하면 됩니다. 안에 무엇이 있는지 모르는 폴더라면 그대로 진행하지 마세요. 이 확인 절차를 Workspace trust라고 부릅니다.

**처음 묻는 것은 이 폴더를 믿고 작업해도 되는지입니다.**

macOS·Linux의 설치 명령은 다음과 같습니다.[^install]

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

이 명령은 인터넷에서 받은 설치 프로그램을 곧바로 실행합니다. **공식 문서(antigravity.google/docs)에 적힌 명령과 같은지 확인한 뒤 실행하세요.** Windows용 명령도 공식 문서에 있습니다.

정리도구 폴더로 이동해 `agy`를 입력하면 대화 화면이 열립니다.[^tui] 아래 첫 줄의 `cd`는 그 폴더로 이동하는 명령입니다. 앱에서 이미 로그인했다면 브라우저를 열지 않아도 바로 로그인됩니다.[^keyring]

::: details 자세히 읽기 (눌러서 펼치기)

처음 실행하면 **이 폴더를 믿는지** 묻습니다. 이처럼 믿는 폴더로 등록하는 절차를 Workspace trust라고 합니다.[^trust] 정리도구 폴더는 내가 만든 폴더이니 믿는다고 답하면 됩니다.

:::

```bash
cd ~/hello-ai-연습/정리도구
agy
```

<Quiz id="ch606-install" />

## 실행 모드

정리도구의 파일을 고칠 때마다 확인하다 보니, 파일 수정은 맡겨도 되겠다는 생각이 듭니다. 그러면 컴퓨터에서 명령을 실행하는 일도 함께 허락해야 할까요?

두 가지를 따로 정할 수 있습니다. `accept-edits` 모드에서는 작업 폴더 안의 파일 수정은 자동으로 허락해요. 하지만 명령을 실행할 때는 여전히 묻습니다.

파일을 고쳐도 좋다는 허락이 모든 작업을 해도 좋다는 뜻은 아닌 거예요. 아래 표에서 내가 직접 확인할 일이 무엇인지 살펴보세요.

**`accept-edits`는 작업 폴더 안의 파일 수정을 맡기되, 명령 실행은 확인하는 모드입니다.**

대화형 `agy`에서는 Shift+Tab으로 실행 모드를 바꿉니다.[^cycle]

| 모드 | 파일 수정 | 명령 실행 |
|---|---|---|
| `default` | 바뀐 내용을 보여 주고 확인 | 묻기 |
| `accept-edits` | 작업 폴더 안은 자동 | 묻기 |
| `auto` | 작업 폴더 안은 자동 | 울타리 안은 자동, 밖은 알아서 판단 |

출처: Antigravity 공식 문서(일부만 옮김)[^modes]

`agy` 1.5.7부터는 내 계정과 컴퓨터가 지원하면 **`auto` 모드로 시작합니다.**[^auto-default] auto 모드는 명령이 실행되는 범위를 제한하는 울타리를 자동으로 켭니다. 울타리 밖에서 실행해야 하는 명령은 안전하고 되돌릴 수 있으면 묻지 않고, 그렇지 않으면 허락을 묻습니다.[^auto-row]

auto를 쓸 수 없으면 `default` 모드로 시작합니다. 이때는 파일을 쓰거나 명령·웹 도구를 쓰기 전에 허락을 묻고, 울타리는 꺼져 있습니다([4장](04-permissions-undo.md)). 이 가이드에서 12월에 쓴 Linux 컴퓨터도 울타리를 켤 수 없어 auto를 쓸 수 없었습니다.[^noauto]

<Quiz id="ch606-modes" />

## `agy -p` — 한 번 묻고 끝내기

이번에는 정리도구 폴더의 파일 목록만 부탁하고 답을 받으면 끝내려고 합니다. 요청 하나를 보내고 끝내는 `agy -p`가 이런 방식이에요.

그런데 일을 하다가 허락이 필요해지면 어떻게 될까요? 이 방식에는 허락을 묻는 창이 없습니다. 허락을 받을 수 없는 동작은 거절하고 계속 진행합니다.

주의할 점은 그다음입니다. 끝날 때 남기는 번호인 종료 코드는 여전히 0, 곧 성공으로 표시됩니다. 무엇이 거절됐는지는 답과 별도로 나오는 안내인 stderr에만 남아요. 이를 조용한 거절이라고 부릅니다.

**`agy -p`가 성공으로 끝나도, 허락이 필요한 작업은 거절됐을 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

`-p`는 요청 하나를 보내고 답을 받은 뒤 끝나는 방식입니다. 허락을 묻는 창이 없어서, 허락이 필요한 일은 미리 정한 규칙에 따라 처리합니다.[^headless] 프로그램이 내보내는 글은 두 종류로 나뉩니다.[^stdout]

- **표준 출력**(stdout, 스탠다드 아웃): 요청한 답입니다. 예를 들면 내가 달라고 한 파일 목록 표가 여기에 나옵니다.
- **표준 오류**(stderr, 스탠다드 에러): 진행 상황과 오류를 알립니다. 셸 명령이 거절되었다는 안내가 여기에 나옵니다.

터미널 화면에서는 보통 둘이 함께 보이므로, 답과 안내가 섞여 나와도 놀라지 마세요.

`-p`도 모드를 따로 정하지 않으면 1.5.7부터 auto 모드로 실행되고, auto를 쓸 수 없을 때만 default 모드로 실행됩니다.[^headless-auto] 어느 모드든 허락이 필요한데 받을 수 없는 동작은 **조용히 거절**(soft-deny)됩니다. default 모드에서는 셸 명령을 실행하기 전에 기본적으로 허락을 물어야 하는데, 물을 수 없으니 거절됩니다.[^policy] 조용히 거절되어도 실행은 멈추지 않고 **종료 코드 0**으로 끝납니다. 무엇이 막혔는지는 stderr에만 알립니다.[^soft]

![agy -p의 흐름: 요청 → auto 모드(울타리 자동 켜짐) → 작업 폴더 안 읽기·쓰기와 울타리 안 명령은 실행 → 울타리 밖 명령은 안전하고 되돌릴 수 있으면 실행, 아니면 묻는 창이 없어 조용히 거절(soft-deny) → 실행은 멈추지 않고 종료 코드 0으로 끝나며 답은 stdout, 거절 안내는 stderr로 나온다](assets/ch606-agy-p.svg)

:::

<Quiz id="ch606-headless" />

## 이 가이드가 겪은 함정

정리도구에서 전에 잘됐던 부탁을 다시 해 봅니다. 문장은 그대로인데 이번에는 원하는 표가 나오지 않아요. 지난번에 됐으니 한 번 더 해 보면 될까요?

이 가이드에서도 예전에 통했던 방법으로 다시 실행했지만, 같은 결과를 얻지 못했습니다. 프로그램 버전도 컴퓨터 환경도 달라져서 무엇 때문인지는 가려내지 못했어요.

전에 됐다는 경험은 참고가 됩니다. 하지만 지금 내 컴퓨터에서도 되는지는 따로 살펴봐야 합니다. 아래에는 직접 겪은 일과 그때 확인할 것을 함께 적었습니다.

**전에 성공한 방법도, 이번 결과를 보고 다시 확인해야 합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

이 가이드에서는 `agy -p`를 두 차례(11월·12월) 직접 실행해 봤습니다. 2026년 11월에는 macOS에서 `agy` 1.4.12를, 2026년 12월 6일에는 Linux에서 `agy` 1.5.25를 썼습니다. 12월에는 정리도구 폴더와 같은 구조로 임시 폴더를 만들고, 실험마다 한 번씩 실행했습니다.

:::

먼저 알아 둘 점이 있습니다. 12월에 쓴 Linux 컴퓨터에서는 auto 모드를 쓸 수 없어 `default` 모드로 실행되었습니다. `--mode`를 붙이지 않으면 화면에 아무 알림도 나오지 않았습니다. `--mode auto`를 붙였을 때만 "auto를 쓸 수 없어 default 모드로 계속한다"는 경고가 stderr에 나왔습니다.[^noauto] 그래서 auto 모드에서 어떤 결과가 나오는지는 확인하지 못했습니다.

1. **결과가 비었는데도 성공 — 지금도 나타남.** 폴더 목록을 보는 셸 명령(`ls`, 터미널에 입력하는 명령)이 거절되자, 아무 답도 내놓지 않고 종료 코드 0으로 끝났습니다. 1.4.12에서 세 번, 1.5.25에서 네 번 모두 그랬고, `--mode accept-edits`를 붙여도 같았습니다. 1.5.25는 stderr에 "셸 명령 허락이 필요했지만 물을 수 없어 거절했다"는 안내를 남겼습니다.[^denied]
   - 할 일: 결과가 비어 있으면 stderr의 안내부터 읽고, 결과 파일이 실제로 생겼는지도 확인하세요.
2. **예전 해결책이 통하지 않음 — 달라짐.** 1.4.12에서는 `--mode accept-edits`를 붙이고 "셸 명령은 쓰지 말고 파일 읽기만 해 줘"를 덧붙이자 모두 성공했습니다. 그런데 1.5.25에서는 같은 명령을 실행해도 파일 목록 표가 나오지 않았습니다. 대신 "폴더 목록을 볼 도구가 없다"며, `ls`를 허락하거나 파일 이름을 알려 주면 표를 만들겠다는 답이 왔습니다. `--mode` 없이 같은 문장으로 실행했을 때도 같은 답이 왔고, 두 번 모두 종료 코드는 0이었습니다.
   - 할 일: 아래 명령처럼 이번에 실행할 때 필요한 명령 하나만 허락하세요.
   - 모든 것을 허락하는 `--dangerously-skip-permissions` 옵션은 쓰지 마세요.
3. **믿는 폴더로 등록하지 않은 곳에서 읽기·쓰기 거절 — 이번엔 나타나지 않음.** 1.4.12에서는 연습 폴더의 파일을 읽고 쓰는 일까지 거절된 적이 있습니다. 1.5.25에서는 믿는 폴더로 등록하지 않은 임시 폴더에서도 파일을 읽고 새 파일을 쓰는 데 성공했습니다(한 번 측정).
   - 할 일: 그래도 내용이 무엇인지 모르는 폴더에서는 `agy`를 실행하지 마세요.
4. **답에서 파일이 빠짐 — 이번엔 나타나지 않음.** 1.4.12에서는 notes 폴더에 정리해 둔 파일 3개 중 임시회의 회의록이 표에서 빠지고, 대신 빈 파일 `.gitkeep`이 들어갔습니다. 1.5.25에서는 3개가 모두 맞게 나왔습니다(한 번 측정).
   - 할 일: 한 번 맞았다고 늘 맞는 것은 아닙니다. 확인해야 할 파일 수는 직접 세어 보세요.

:::: details 자세히 읽기 (눌러서 펼치기)

1.4.12와 1.5.25의 결과가 달랐던 것이 버전 때문인지, macOS와 Linux의 차이 때문인지는 확인하지 못했습니다.

::: details 자세히 (눌러서 펼치기)
- 공식 문서는 자동으로 실행할 때 `--mode`로 모드를 정해 두라고 권합니다.[^pin] 다만 12월에 쓴 Linux 컴퓨터에서는 `--mode auto`로 정해도 경고가 나오면서 default 모드로 실행되었습니다.[^noauto]
- 1.5.25에서 `--mode default`를 붙이면 "모르는 값"이라는 경고가 나왔습니다. `--mode`에 쓸 수 있는 값은 `accept-edits`·`auto`·`plan`입니다.
- 모든 것을 허락하는 `--dangerously-skip-permissions`는 쓰지 않았습니다. 공식 문서도 허용 범위를 좁힌 규칙을 권합니다.[^skip]
:::

::::

따라 할 때는 아래 명령을 쓰세요. 12월에는 같은 요청을 임시 폴더에서 `agy` 1.5.25로 실행했습니다.

```bash
cd ~/hello-ai-연습/정리도구
agy -p "notes 폴더의 파일 목록을 보여 주고, 각 파일이 어떤 양식(templates 중 무엇)으로 쓰였는지 한 줄씩 알려 줘. 파일은 고치지 마. 답은 짧게 표로만." --settings '{"permissions":{"allow":["command(ls)"]}}'
```

- 명령 뒤에 붙여 실행 방식을 바꾸는 것을 **옵션**이라고 합니다. 여기서는 `--`로 시작하는 부분입니다.
- `--settings '…'`는 이번 실행에만 쓸 설정을 붙이는 옵션입니다. 설정 파일에는 저장되지 않습니다.[^settings]
- 그 안의 `"allow":["command(ls)"]`는 `ls`로 시작하는 명령만 묻지 않고 허락한다는 뜻입니다.[^perm] default 모드에서는 다른 셸 명령에 여전히 허락이 필요합니다(이 조합은 이 가이드에서 따로 확인하지 않았습니다).

결과: [agy -p 출력(1.5.25, Linux)](/practice/notes/results/antigravity/6장-agy-p-출력-1.5.25.txt)(임시 폴더 경로는 `<임시 폴더>`로 바꿈) · [11월 결과(1.4.12, macOS)](/practice/notes/results/antigravity/6장-agy-p-출력.txt)(`--mode accept-edits`와 "셸 명령은 쓰지 말고" 문장으로 실행, 내 컴퓨터의 경로는 `~`로 바꿈)

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 한 번 실행 | `claude -p` | `codex exec` | `agy -p` |
| 기본 파일 쓰기 | 허락 필요 | 읽기 전용 | 작업 폴더 안 자동(문서) |
| 막히면 | 거절 | 멈춤 | 조용히 거절, 종료 코드 0 |

출처: 이 가이드의 정리(각 도구의 터미널 장과 실습)

<Quiz id="ch606-pitfalls" />

## 이어 가기와 사용량

어제 정리도구에서 하던 일을 오늘 마저 하려고 앉았습니다. 부탁을 새로 적으려니, 어제 어떤 이야기를 했는지부터 떠올려야 하네요.

남아 있는 대화를 이어 쓰면 어떨까요? 처음 설명했던 내용부터 다시 적는 수고를 덜 수 있습니다. 다만 대화 기록은 실행한 폴더별로 나뉘니 같은 폴더에서 열어야 하고, 그 폴더의 마지막 대화가 오늘 필요한 대화인지도 살펴봐야 해요.

어제 마지막으로 하던 일을 계속할 수도 있고, 그보다 앞서 나눈 대화로 돌아가고 싶을 수도 있습니다. 아래에서 두 경우에 맞는 방법을 골라 보세요.

**새로 설명하기 전에, 이어 쓸 대화가 있는지 먼저 살펴보세요.**

터미널의 대화 기록은 **실행한 폴더별로** 나뉩니다.[^per-folder] `agy -c`로 그 폴더의 마지막 대화를 바로 이어 가거나, `/resume`으로 대화를 골라 이어 갈 수 있습니다.[^resume] `/rewind`(또는 `/undo`)는 대화를 앞의 메시지로 되돌립니다([4장](04-permissions-undo.md)). 파일까지 되돌리는지는 공식 문서에 나와 있지 않으므로, 파일을 되돌릴 때는 Git 기록을 이용하세요.

사용량은 `/usage`로 확인합니다.[^usage]

<Quiz id="ch606-resume" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Google Antigravity CLI Full Walkthrough](https://www.youtube.com/watch?v=am0lg5-ofvQ)** · Google Antigravity · 터미널에서 쓰는 Antigravity CLI를 처음부터 살펴보고 싶은 분 (2026년 5월, 7분)

<YouTube id="am0lg5-ofvQ" title="Google Antigravity CLI Full Walkthrough" />

## 직접 해 보기

1. 공식 문서의 설치 명령과 위 명령이 같은지 확인한 뒤 설치하세요(이미 설치했다면 `agy --version`).
2. 정리도구 폴더에서 대화형 `agy`를 한 번 열고, 폴더를 믿는지 묻는 말에 답하세요.
3. 위의 `agy -p`(`ls` 하나만 허락)를 실행하고, 표에 나온 파일 수가 notes 폴더의 파일 수와 맞는지 세어 보세요.
4. 결과가 비어 있으면 stderr의 거절 안내를 읽고 무엇이 막혔는지 확인하세요.

**이어지는 과제**: 7장에서는 비용·데이터·안전을 정리하고, 세 도구를 어떻게 함께 쓸지 정합니다.

## 정리

- `agy`는 대화하며 쓰고, `agy -p`는 한 번 실행하고 끝납니다. 대화 기록은 폴더별로 나뉩니다.
- `-p`에서 허락이 필요한 일은 조용히 거절되지만 종료 코드는 0입니다. 결과 파일을 직접 확인하세요.
- 1.5.7부터 기본 실행 모드는 auto입니다. 울타리가 자동으로 켜지고 안전한 명령은 묻지 않습니다.
- auto를 쓸 수 없으면 default 모드로 실행됩니다. 이 가이드에서 쓴 Linux 컴퓨터(1.5.25)에서는 `--mode`를 붙이지 않으면 아무 알림도 나오지 않았습니다.
- 셸 명령이 막히면 `--settings`로 이번에 실행할 때 필요한 명령 하나만 허락하세요. 답에 나온 파일 수를 직접 세어 빠진 파일이 없는지도 확인하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Headless | 헤드리스 | 대화 화면 없이 한 번 실행하는 방식 |
| Soft-deny | 소프트 디나이 | 실행은 멈추지 않고 해당 동작만 조용히 거절하는 것 |
| Workspace trust | 워크스페이스 트러스트 | 이 폴더를 믿는다고 등록하는 절차 |
| Exit code | 엑싯 코드 | 프로그램이 끝날 때 성공·실패를 알리는 번호 |

<ChapterDone :chapter="606" />

다음 장: [7장. 비용·데이터·안전, 그리고 세 도구 고르기](07-safety-choose.md)

[^howrun]: 이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서와, macOS에서 `agy` 1.4.12를 실행한 결과를 바탕으로 썼습니다. 2026년 12월 6일에 공식 문서를 다시 확인해 바뀐 곳을 고쳤습니다. 이 가이드는 실습용 다른 AI 도구 안에서 `agy`를 불러 실행했습니다. 2026년 11월 1일에는 공식 FAQ가 이런 사용을 개인 요금제에서 지원하지 않는다고 했지만, 12월 6일에 다시 보니 손대지 않은 `agy`를 다른 도구에서 부르는 것은 허용으로 바뀌었습니다([7장](07-safety-choose.md)). 같은 날 Linux에서 `agy` 1.5.25로 「함정」 절의 실험을 다시 돌렸습니다.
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
[^noauto]: 이 가이드가 2026년 12월 6일 Linux에서 `agy` 1.5.25를 실행한 결과입니다. `--mode auto`를 붙이자 stderr에 `warning: --mode auto is not available: AppArmor restricts unprivileged user namespaces (…); continuing in the default mode.`가 나왔습니다. `--mode`를 붙이지 않았을 때는 화면에 아무것도 나오지 않고, `agy`의 기록 파일에만 `auto mode is unavailable because the terminal sandbox is unavailable, falling back to default`가 남았습니다.
[^denied]: 이 가이드가 2026년 12월 6일 Linux에서 `agy` 1.5.25를 실행한 결과입니다. stdout은 비어 있었고 stderr에는 `jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied. Add an allow-rule under permissions.allow in settings.json (e.g. command(<target>)).`가 나왔습니다. 종료 코드는 0이었습니다.
[^settings]: `agy --help`(1.5.25)의 `--settings` 설명. `Settings for this session only, never saved: a JSON object of settings.json keys, inline or as a file path` (확인일 2026-12-06)
[^perm]: Antigravity 공식 문서, 「Permissions」. "Every sensitive operation the agent performs is represented as a **permission resource** formatted as `action(target)`." / "Matches command prefixes word-by-word literally by default on POSIX shells." https://antigravity.google/docs/permissions (확인일 2026-12-06)
