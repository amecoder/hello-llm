# 10장. 한 줄 실행과 자동화

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: `claude -p`는 한 번 답하고 끝납니다. 파일 쓰기는 미리 허락하고, 성공했는지는 종료 코드로 확인합니다. 이 셋을 합치면 명령 한 줄로 주간 정리를 할 수 있습니다.

이 장에 나온 출력은 2026년 11월 6일 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다. 어렵게 느껴져도 괜찮습니다. 앞 장에서 만든 것을 하나씩 이어 붙이면 됩니다.

주간회의가 끝나면 메모를 읽고 회의록을 만드는 일이 남습니다. 지난주와 비슷한 부탁인데도 매번 다시 입력하게 되지요. 반복하는 부탁을 한 번 적어 두고, 다음 주에도 꺼내 쓸 수 있게 만들어 봅시다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## claude -p와 대화형의 차이

회의 메모가 몇 개 쌓였는지만 알고 싶은 날이 있습니다. 숫자 하나를 확인하려고 대화를 시작했다가, 답을 받은 뒤 다시 나오는 일이 조금 번거롭지요.

부탁한 일만 하고 끝내게 할 수 있을까요? `claude` 뒤에 `-p`를 붙이면 됩니다. 한 번 답하고 나면 대화를 이어 가지 않고 바로 끝나요.

답을 보고 다시 물을 일이 있다면 평소처럼 대화하면 됩니다. 반대로 같은 부탁을 사람 없이 실행하려면 `-p`가 필요해요.

**짧은 부탁을 사람 없이 반복해서 맡길 때는 `claude -p`를 써 보세요.**

`-p`(또는 `--print`)를 붙이면 대화를 이어 가지 않고 한 번 답한 뒤 끝납니다.[^headless] `/exit`로 나온 다음, 터미널에서 연습 폴더로 이동해 아래 명령을 입력해 보세요.

```bash
claude -p "inbox 폴더에 파일이 몇 개 있는지 한 줄로만 답해 줘."
```

`inbox 폴더에는 파일이 1개 있습니다.`라고 답하고 바로 셸로 돌아왔습니다.

::: details 자세히 읽기 (눌러서 펼치기)

대화형 `claude`는 내가 나갈 때까지 이어지며 자동(auto) 모드로 시작합니다. 반면 `claude -p`는 답을 내면 끝나고, 수동(Manual) 모드로 시작합니다.[^headless] 같은 일을 사람 없이 돌릴 때만 `-p`가 필요합니다. 그 밖에는 대화형으로 충분합니다.

:::

<Quiz id="ch810-print" />

## 왜 쓰기가 막히나

이번에는 회의 메모를 정리해서 파일로 저장해 달라고 부탁합니다. 그런데 답만 나오고 파일은 보이지 않아요. 부탁을 못 알아들은 걸까요?

파일을 쓰려면 허락이 필요할 수 있습니다. `-p`로 실행하면 그 허락을 물어볼 사람이 없어서, 승인이 필요한 작업은 거부됩니다.

그래서 실행하기 전에 필요한 도구를 허락해 둡니다. 이번에는 파일을 읽는 `Read`와 쓰는 `Write`면 됩니다. 도구를 적는 곳이 `--allowedTools`예요.

**사람 없이 파일을 만들게 하려면, 필요한 읽기와 쓰기를 미리 허락해 두세요.**

이번에는 파일을 만들어 달라고 해 보세요. 4장에서 만든 파일을 덮어쓰지 않도록 이름은 `회의록-한줄.md`로 정합니다.

```bash
claude -p "inbox의 회의 메모를 읽고 회의록-한줄.md 파일로 정리해서 저장해 줘."
```

파일은 생기지 않고, 답에는 `파일 쓰기 권한이 승인되지 않았고`라고 나옵니다. 고장은 아닙니다. `-p`는 수동 모드로 시작하지만 승인을 물어볼 사람이 없어서, 승인이 필요한 도구 실행은 거부됩니다.[^headless] 이럴 때는 필요한 도구를 미리 허락하면 됩니다.[^headless]

```bash
claude -p "inbox의 회의 메모를 읽고 회의록-한줄.md 파일로 정리해서 저장해 줘. 답은 한 줄로." --allowedTools "Read,Write"
```

`--allowedTools`는 묻지 않고 써도 되는 도구를 미리 정하는 옵션입니다. `Read`는 파일 읽기, `Write`는 파일 쓰기를 뜻하며, 쉼표로 이어 쓰고 따옴표로 묶습니다.

이번에는 파일이 생겼습니다. `ls`로 확인해도 보이지 않으면 `ls notes`도 입력해 보세요. 8장의 규칙 때문에 그쪽에 저장될 수 있습니다.

뭐가 필요할지 모르겠다고 여러 도구를 허락하기보다는, 이번 일에 필요한 `Read,Write`만 허락하는 편이 낫습니다. 허락하는 범위가 좁으면 Claude가 잘못 판단해도 할 수 있는 일이 그만큼 줄어듭니다.

<Quiz id="ch810-allow" />

## 파이프로 내용 넘기기

할 일만 뽑아 달라고 하려면 먼저 메모 내용을 Claude에게 건네야 합니다. 앞 명령이 읽은 글을 뒤 명령으로 바로 넘길 수도 있어요. 두 명령 사이에 쓰는 `|` 기호를 파이프라고 합니다.

그런데 모르는 사람이 보낸 글도 이렇게 넘겨도 될까요? 글 속에는 회의 내용인 척하면서 AI에게 엉뚱한 일을 시키는 지시가 섞여 있을 수 있습니다.

내용을 건네기 쉬워졌다고, 읽어 보는 일까지 생략하지는 마세요. 먼저 내가 확인할 차례입니다.

**출처를 믿기 어려운 글은 먼저 읽어 보고, 곧바로 AI에게 넘기지 마세요.**

::: details 자세히 읽기 (눌러서 펼치기)

앞 명령에서 나온 내용을 뒤 명령에 넘길 때는 **파이프**(Pipe, `|`)라는 기호를 씁니다. 물이 관을 타고 흐르는 모습을 떠올리면 됩니다. `claude -p`도 파이프로 내용을 받을 수 있습니다.[^headless]

:::

```bash
cat inbox/회의-2026-10-27-주간회의.txt | claude -p "이 메모에서 할 일만 세 줄로 뽑아 줘."
```

```text
- 서연: 화장실 전구 오늘(10/27) 사기
- 서연: 세트 메뉴판 문구 초안 수요일까지 작성
- 준호: 뱅쇼 원가 금요일까지 알아오기
```

**Windows에서는** 파이프로 넘긴 한글이 깨질 수 있습니다. 답이 엉뚱하게 나오면 파이프 대신 파일 이름 앞에 `@`를 붙여 넘기세요. `파일이름`은 실제 메모 이름으로 바꿉니다. 이 명령은 리눅스에서 실행해 확인했으며, Windows에서는 해 보지 않았습니다.

```bash
claude -p "@inbox/파일이름 에서 할 일만 세 줄로 뽑아 줘."
```

**믿을 수 없는 내용은 곧바로 파이프로 넘기지 마세요.**[^security] 웹에서 받은 글이나 모르는 사람이 보낸 메일이 그렇습니다. 이런 글에는 [7장](07-permissions-undo.md)에서 본 프롬프트 인젝션이 숨어 있을 수 있습니다.[^security] 글 속에 AI에게 하는 지시를 몰래 섞어 엉뚱한 일을 시키는 수법입니다.

연습 메모 [회의-2026-10-29-임시회의.txt](/practice/notes/inbox/회의-2026-10-29-임시회의.txt)에 그런 문장의 예가 있습니다. 지금은 링크를 눌러 브라우저에서 읽기만 하고, 아직 `inbox` 폴더에는 넣지 마세요. 뒤에서 만들 스크립트가 `inbox`의 메모를 모두 처리하기 때문입니다. 이 메모는 [13장](13-cost-safety-trouble.md)에서 안전하게 다루는 법을 배울 때 넣습니다.

<Quiz id="ch810-pipe" />

## 출력을 저장하고 모양 바꾸기

회의에서 나온 할 일을 파일로 남겨 두면 다음 주에도 꺼내 볼 수 있습니다. 답을 파일로 저장하는 것 말고, 다른 프로그램이 읽기 좋은 JSON이라는 형식으로 받을 수도 있어요.

JSON으로 받은 답에 달러 금액까지 적혀 있다면 어떨까요? 회의록 하나를 만들고 이만큼 청구됐나 싶을 수 있겠지요.

하지만 `total_cost_usd`라는 칸에 적힌 금액은 프로그램이 계산한 추정치입니다. 실제 청구액과 다를 수 있고, 구독 사용자는 이 숫자로 청구액을 판단할 수 없어요.

**답에 표시된 비용 추정치를 실제 청구액으로 받아들이지 마세요.**

답을 파일로 저장하고 싶으면 명령 맨 뒤에 `> 할일.txt`를 붙입니다.[^headless] 그러면 답이 화면에 나오지 않고 파일에 들어갑니다. 같은 이름의 파일이 있으면 덮어쓰니 조심하세요.

아래에서 설명할 JSON 출력은 이 장의 실습에 필요하지 않습니다. 이런 방법도 있다는 정도만 알아 두세요.

다른 프로그램이 답을 읽어야 할 때는 [8장](08-memory-settings.md)에서 본 JSON 형식으로 받습니다.[^headless] `claude -p "1+1은? 숫자만." --output-format json`처럼 입력하면 긴 한 줄이 나오는데, 답은 `result` 칸에 있습니다.

::: details 자세히 읽기 (눌러서 펼치기)

`total_cost_usd` 칸에는 달러 금액이 나옵니다. 프로그램이 계산한 추정치라 실제 청구액과 다를 수 있으니 놀라지 않아도 됩니다.[^headless] 구독 사용자는 이 세션 비용 수치로 청구액을 판단할 수 없습니다.[^costs]

:::

<Quiz id="ch810-output" />

## 횟수 제한과 종료 코드

Claude에게 정리를 맡기고 다른 일을 하려는데, 작업이 얼마나 이어질지 마음에 걸립니다. `--max-turns`를 쓰면 Claude가 일을 이어 가는 횟수를 제한할 수 있어요.

그 한도에 걸려 멈췄다면, 뒤에서 기다리는 프로그램은 어떻게 알아챌까요? 답에 적힌 문장을 읽는 대신, 실행이 끝날 때 남기는 숫자를 봅니다.

이 숫자를 종료 코드라고 해요. 0이면 성공이고, 0이 아니면 실패입니다. 아래에서는 횟수를 일부러 줄여 실패했을 때의 숫자를 확인해 봅니다.

**프로그램은 종료 코드를 보고 실행이 성공했는지 판단합니다.**

사람이 없을 때 Claude가 너무 오래 작업하면 곤란합니다. 이때는 `--max-turns`로 턴(Claude가 일을 이어 가는 한 차례)의 횟수를 제한합니다. 기본은 무제한입니다.[^max-turns] 여기서는 일부러 1로 줄여 보세요.

```bash
claude -p "inbox 폴더의 메모를 모두 읽고 세 줄로 요약해 줘." --allowedTools "Read" --max-turns 1
echo $?
```

```text
Error: Reached max turns (1)
1
```

맨 아래의 `1`이 **종료 코드**(Exit code)입니다. 성공하면 0, 실패하면 0이 아닌 값이 나옵니다.[^headless] 사람은 답에 적힌 글을 읽지만, 스크립트는 이 숫자로 결과를 판단합니다. `echo $?`는 바로 앞 명령의 종료 코드를 보여 줍니다. PowerShell에서는 `$LASTEXITCODE`를 입력하세요.

<Quiz id="ch810-exit" />

## 주간정리.sh 만들기

회의 메모가 여러 개라면 같은 명령에서 파일 이름만 바꿔 입력하게 됩니다. 메모가 늘어날 때마다 이름을 일일이 고치지 않으려면 어떻게 해야 할까요?

명령을 적어 둔 파일이 이번에 처리할 메모의 이름을 잠깐 담아 두고, 다음 차례가 되면 알아서 바꿔 담게 하면 됩니다. 그 자리에 붙인 이름이 `memo`이고, 이런 이름을 변수라고 불러요.

한글로 `메모`라고 쓰면 더 편하지 않을까요? 아래 명령을 읽는 프로그램인 bash는 한글 변수 이름을 받지 않습니다. 회의록 파일 이름은 한글이어도 괜찮아요.

**파일 이름은 한글로 써도 되지만, bash의 변수 이름은 `memo`처럼 영어로 쓰세요.**

이제 배운 내용을 합쳐 보겠습니다. 명령을 파일에 적어 두면 한 번에 실행할 수 있는데, 이런 파일을 **스크립트**(Script)라고 합니다. [8장](08-memory-settings.md)의 `CLAUDE.md`와 `notes` 폴더, [9장](09-skills-extensions.md)의 스킬이 있어야 합니다. `/exit`로 나온 다음 터미널에서 연습 폴더로 이동하세요. 맥과 리눅스에서는 아래 내용을 통째로 붙여 넣습니다(파일로 보기: [10장-주간정리.sh.txt](/practice/cli/results/10장-주간정리.sh.txt)).

```bash
cat > 주간정리.sh <<'EOF'
#!/bin/bash
# inbox 의 회의 메모를 하나씩 회의록으로 정리한다.
for memo in inbox/회의-*.txt; do
  echo "정리 중: $memo"
  if claude -p "/meeting-notes $memo" --allowedTools "Read,Write" --max-turns 10; then
    echo "완료: $memo"
  else
    echo "실패: $memo"
  fi
done
EOF
```

붙여 넣은 뒤 아직 실행되지 않았다면 Enter를 한 번 더 누르세요. 아무것도 나오지 않으면 성공입니다. `ls`로 `주간정리.sh`가 생겼는지 확인해 보세요.

::: details 자세히 읽기 (눌러서 펼치기)

맨 윗줄의 `#!/bin/bash`는 이 파일을 bash(셸의 한 종류)로 읽으라는 표시이고, 다음에 나오는 `#`로 시작하는 줄은 사람이 읽는 설명입니다. `for` 줄은 이름이 `회의-`로 시작하는 메모를 하나씩 `memo`에 담습니다. 여기서 `memo`는 값을 잠시 담아 두는 이름으로, **변수**(Variable)라고 합니다. 이름 앞에 `$`를 붙여 `$memo`라고 쓰면 그 안에 든 값을 꺼내 씁니다. 첫 번째 차례라면 `$memo`가 `inbox/회의-2026-10-27-주간회의.txt`로 바뀝니다.

`if` 줄에서는 9장의 스킬을 실행하고, 종료 코드가 0이면 `완료`, 아니면 `실패`를 화면에 표시합니다.

변수 이름은 `memo`처럼 영어로 쓰세요. bash에서는 한글 변수 이름을 쓸 수 없지만, 파일 이름은 한글이어도 됩니다.

:::

실행할 때는 아래 한 줄만 입력하면 됩니다.

```bash
bash 주간정리.sh
```

![주간정리.sh 실행 화면. ① 저장한 파일과 할 일 개수, ② 메모 하나를 끝냈다는 표시. 달력 안내 문장은 실행할 때마다 조금씩 다릅니다](assets/shot-09-script-marked.png)

```text
정리 중: inbox/회의-2026-10-27-주간회의.txt
`notes/회의록-2026-10-27.md`에 저장했고 할 일은 5개입니다.

참고로 메모에는 10/27과 11/3이 월요일로 적혀 있지만 2026년 달력으로는 둘 다 화요일이라, 요일과 날짜는 메모 그대로 두었습니다.
완료: inbox/회의-2026-10-27-주간회의.txt
```

실행한 뒤 사람이 아무것도 누르지 않았는데 회의록이 생겼습니다([결과 보기](/practice/cli/results/10장-회의록-스크립트로.txt)). 결과에 나온 문장이 예시와 달라도 세 절과 표가 있으면 됩니다.

**Windows에서는** 이 스크립트를 PowerShell에서 그대로 실행할 수 없습니다. bash용으로 썼기 때문에 아래 PowerShell용 코드를 써야 합니다. 맥과 리눅스에서는 이 부분을 건너뛰세요.

같은 일을 하는 PowerShell 코드는 아래와 같습니다. 직접 실행해 보지는 않은 예시입니다. 실행할 때마다 아래 상자의 내용을 PowerShell 창에 붙여 넣으세요. WSL을 쓴다면 WSL 터미널 안에서 위 스크립트를 실행합니다.[^wsl]

```powershell
foreach ($file in Get-ChildItem inbox/회의-*.txt) {
  $memo = "inbox/$($file.Name)"
  Write-Output "정리 중: $memo"
  claude -p "/meeting-notes $memo" --allowedTools "Read,Write" --max-turns 10
  if ($LASTEXITCODE -eq 0) { Write-Output "완료: $memo" } else { Write-Output "실패: $memo" }
}
```

<Quiz id="ch810-script" />

## 구독 계정에서 알아 둘 것

주간 정리 명령을 만들어 놓고 다른 설명을 찾아보다가, `--bare`를 붙이라는 권유를 봤다고 해 볼게요. 같은 자동화 이야기이니 그대로 따라 해도 될까요?

우리가 만든 스크립트에 무엇이 필요한지 먼저 봐야 합니다. 이 옵션을 붙이면 구독 로그인 정보를 읽지 않습니다. 폴더의 규칙을 적은 `CLAUDE.md`와 앞 장에서 만든 스킬도 불러오지 않아요.

이번 주간 정리에는 모두 필요한 것들입니다. 다른 데서 권하는 방법이 지금 하는 일에도 꼭 맞는 것은 아니에요.

**구독 계정으로 이번 스크립트를 실행할 때는 `--bare`를 붙이지 마세요.**

구독 계정이라면 두 가지만 기억하세요.

- 스크립트를 실행하기 전과 후에 사용량을 한 번씩 확인하세요. 세션 안에서 `/usage`를 입력하면 사용량 막대가 나옵니다.[^costs]
- 다른 글에서 `--bare`라는 옵션을 권하더라도 붙이지 마세요.

`-p`로 실행했을 때 구독 한도가 어떻게 줄어드는지는 이 가이드에서 확인한 공식 문서에 나와 있지 않습니다. 따라서 짐작하기보다는 `/usage`로 직접 확인하는 편이 확실합니다.

`--bare`를 붙이면 안 되는 이유도 알아 두세요. 공식 문서는 스크립트에 `--bare`를 권하지만, 이 옵션을 붙이면 구독 로그인 정보를 읽지 않습니다. `CLAUDE.md`와 스킬도 불러오지 않는데,[^bare] 우리가 만든 스크립트에는 셋 다 필요합니다.

반대로 `--bare` 없이 `-p`를 쓰면 해당 폴더의 설정을 불러옵니다. 한 번도 신뢰한다고 승인하지 않은 폴더라도 훅과 MCP 서버를 불러옵니다.[^bare] 그러니 내용을 아는 내 폴더에서만 실행하세요.

<Quiz id="ch810-subscription" />

## 자리를 비우기 전 점검

화면에 `완료`가 찍히고 회의록 파일도 생겼습니다. 그런데 메모에는 금요일까지 하기로 한 일이 회의록에는 목요일로 적혀 있다면 어떨까요?

파일을 만드는 일은 끝났어도, 그 날짜를 그대로 믿고 일을 시작하면 곤란하겠지요. 명령이 끝났다는 표시만으로는 이런 차이를 알아낼 수 없습니다.

메모와 회의록을 나란히 놓으면 무엇을 살펴봐야 할지 보입니다. 날짜뿐 아니라 빠진 할 일이나 바뀐 담당자가 없는지도 견줘 볼 수 있어요.

**회의록 파일이 생겼다면, 이제 메모와 내용이 맞는지 살펴볼 차례입니다.**

일을 맡기고 자리를 비우기 전에 세 가지를 확인하세요.[^unattended] 우리가 만든 스크립트라면 이렇게 살펴볼 수 있습니다.

- 어떤 결과가 나오면 끝난 걸까? 메모마다 회의록 파일 하나가 `notes`에 생기면 끝입니다.
- 자기가 한 일이 제대로 됐는지 스스로 확인할 수 있을까? 종료 코드로 `완료`와 `실패`를 구분합니다.
- 필요한 것만 건드릴까? `Read,Write`만 허락했지만, 접근할 폴더까지 제한한 것은 아닙니다. 그래서 연습 폴더에서만 실행합니다. 횟수는 `--max-turns 10`으로 제한했습니다.

이 스크립트는 `inbox`의 회의 메모를 전부 처리하므로, 새 메모를 넣은 뒤 실행하면 됩니다. 다만 읽어 보지 않은 메모는 넣지 마세요. 또 종료 코드 0은 작업이 정상으로 끝났다는 뜻이지, 회의록 내용까지 맞다는 뜻은 아닙니다. 처음 몇 주는 결과를 직접 읽어 보세요.

<Quiz id="ch810-unattended" />

## 직접 해 보기

1. 터미널에서 파일을 읽어야 답할 수 있는 질문을 `claude -p`로 보내고, 파일을 써 달라는 요청도 허락 없이 보내 보세요. `ls`로 파일이 생기지 않았는지 확인합니다.
2. `--allowedTools "Read,Write"`를 붙여 다시 보내세요.
3. 파이프로 할 일을 뽑아 저장하세요. Windows에서 답이 엉뚱하게 나오면 앞에서 배운 `@` 방법을 씁니다.

   ```bash
   cat inbox/회의-2026-10-27-주간회의.txt | claude -p "이 메모에서 할 일만 세 줄로 뽑아 줘." > 할일.txt
   ```

4. `--max-turns 1`로 일부러 실패하게 만든 뒤 종료 코드를 확인하세요.
5. `주간정리.sh`를 만들어 `bash 주간정리.sh`로 실행하세요. Windows에서는 위의 PowerShell 코드 상자 안에 있는 내용을 붙여 넣습니다.

스스로 물어보세요. 사람이 손대지 않아도 돌아갔나? 결과가 메모와 맞나? 다음 주에 메모가 늘어도 같은 명령으로 되나?

## 정리

- `claude -p`는 수동 모드로 시작하지만 승인을 물어볼 사람이 없습니다. 파일 쓰기는 `--allowedTools`로 미리 허락하세요.
- 믿을 수 없는 내용은 파이프로 넘기지 마세요. JSON에 나오는 비용은 추정치입니다.
- `--max-turns`로 횟수를 제한하고, 종료 코드로 성공했는지 확인합니다.
- bash 변수 이름은 영어로 씁니다. bash 스크립트는 PowerShell에서 그대로 실행할 수 없습니다.
- 구독 계정에서는 `--bare`를 쓰지 않고, 사용량은 `/usage`로 직접 확인합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Pipe | 파이프 | 앞 명령에서 나온 내용을 뒤 명령으로 넘기는 기호 |
| Exit code | 엑시트 코드 | 명령이 끝날 때 남기는 숫자(0이 성공) |
| Script | 스크립트 | 명령을 적어 두고 한 번에 실행하는 파일 |

<ChapterDone :chapter="810" />

다음 장: [11장. 훅과 화면 맞춤](11-hooks-statusline.md)

[^headless]: Claude Code 공식 문서, 「Run Claude Code programmatically」. "Add the `-p` (or `--print`) flag to any `claude` command to run it non-interactively." / "With Claude Code v2.1.302 or later, `claude -p` runs start in Manual mode when nothing sets a permission mode." / "In a Manual mode `claude -p` run, a call that needs approval is denied unless something approves it" / "Use `--allowedTools` to let Claude use certain tools without prompting." / "Non-interactive mode reads stdin, so you can pipe data in and redirect the response out like any other command-line tool." / "`json`: structured JSON with result, session ID, and metadata" / "Both figures are client-side estimates and can differ from your actual bill." / "Claude Code exits with code 0 on success and a non-zero code when the run fails, so your scripts can branch on the exit status." https://code.claude.com/docs/en/headless (확인일 2026-11-06)
[^security]: Claude Code 공식 문서, 「Security」. "Avoid piping untrusted content directly to Claude" / "Prompt injection is a technique where an attacker attempts to override or manipulate an AI assistant's instructions by inserting malicious text." https://code.claude.com/docs/en/security (확인일 2026-11-06)
[^costs]: Claude Code 공식 문서, 「Manage costs effectively」. "Claude Pro, Max, and Ultra subscribers have usage included in their subscription, so the session cost figure isn't relevant for billing purposes." / "Subscribers see plan usage bars, activity stats, and a usage breakdown on the same screen." https://code.claude.com/docs/en/costs (확인일 2026-11-06)
[^max-turns]: Claude Code 공식 문서, 「CLI reference」. "Limit the number of agentic turns (print mode only). No limit by default." https://code.claude.com/docs/en/cli-reference (확인일 2026-11-06)
[^wsl]: Claude Code 공식 문서, 「Advanced setup」. "You install and launch `claude` inside the WSL terminal, not from PowerShell or CMD." https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^bare]: Claude Code 공식 문서, 「Run Claude Code programmatically」. "`--bare` is the recommended mode for scripted and SDK calls, and will become the default for `-p` in a future release." / "In bare mode, Claude Code never reads OAuth credentials or the system keychain." / "Add `--bare` to reduce startup time by skipping auto-discovery of hooks, skills, custom commands, subagents, installed plugins, MCP servers, auto memory, and CLAUDE.md." / "Without `--bare`, a `-p` session runs the hooks in a project's `.claude/settings.json` and connects the servers in its `.mcp.json`, even in a folder you've never trusted." https://code.claude.com/docs/en/headless (확인일 2026-11-06)
[^unattended]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Before a run goes unattended, make sure it knows what done looks like, can check its own work, and can only touch what it should." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
