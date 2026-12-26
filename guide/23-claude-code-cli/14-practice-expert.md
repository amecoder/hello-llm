# 14장. 실습 과제와 전문가처럼 쓰기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 지금까지 배운 것을 **내 손으로 한 번씩 다시** 해 보는 과제 8개입니다. 마지막에는 **내 메모**로 주간정리를 만듭니다.

이 장은 2026년 11월 6일 기준입니다. 과제 결과는 실행할 때마다 조금씩 달라집니다.

전문가는 기능을 많이 쓰는 사람이 아닙니다. 작게 시작하고, 확인 기준을 주고, 필요할 때만 규칙을 더하는 사람입니다.

회의가 끝나면 메모는 쌓이는데, 정리하는 일은 자꾸 다음 날로 밀립니다. 배운 기능은 여럿인데 막상 내 일을 맡기려니 어디서 시작할지 막막해요. 이번에는 메모 하나부터 정리해 보고, 다음 주에도 쓸 수 있는 방법을 만들어 봅니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 실습 과제를 하는 법

마지막 과제에 쓰려고 이번 주 회의 메모를 꺼냈습니다. 참석자의 전화번호와 개인 사정도 적혀 있네요.

회의 내용을 정리하는 데 이 정보까지 필요할까요? 내 메모를 맡기기 전에는 개인 정보부터 지워 주세요.

다만 연습은 주어진 주간회의 메모로 시작합니다. 따로 만든 연습 폴더에서 과제 1~7을 순서대로 해 보고, 내 메모는 맨 마지막 과제 8에서 써요. 평소 문서가 모인 폴더는 쓰지 않습니다.

**마지막 과제에서 내 메모를 쓰기 전에는 개인 정보를 지우세요.**

1. **연습 폴더를 새로 만듭니다.** 예: `~/hello-ai-연습/다시`. `inbox`에는 주간회의 메모 하나만 넣고, 임시회의 메모는 과제 7에서 넣습니다.
2. **과제의 「해 볼 것」을 따라 합니다.** 회색 상자 안의 글을 복사해 쓰면 됩니다.
3. **「잘 됐는지 확인」을 하나씩 체크합니다.** 못 한 항목이 있으면 「다시 볼 곳」에 나온 장으로 가서 그 부분만 다시 해 보세요.

맥과 리눅스에서는 터미널에 아래 명령을 입력합니다. 앞서 쓰던 연습 폴더에서 메모를 복사하는 명령도 들어 있습니다.

```bash
mkdir -p ~/hello-ai-연습/다시/inbox
cd ~/hello-ai-연습/다시
cp ../터미널/inbox/회의-2026-10-27-주간회의.txt inbox/
```

Windows PowerShell에서는 아래처럼 입력합니다. 이 장의 Windows 명령은 직접 실행해 보지 않았습니다.

```powershell
mkdir $HOME\hello-ai-연습\다시\inbox
cd $HOME\hello-ai-연습\다시
cp ..\터미널\inbox\회의-2026-10-27-주간회의.txt inbox\
```

과제 1~7은 순서대로 합니다. 앞 과제의 결과를 뒤 과제에서 쓰기 때문입니다. **과제 8은 맨 마지막에** 합니다.

::: details 자세히 읽기 (눌러서 펼치기)

처음부터 다 해낼 필요는 없습니다. 하루에 과제 두세 개씩이면 충분합니다. 결과의 모양이 이 가이드와 달라도 점검표의 항목을 모두 충족했다면 잘된 것입니다.

:::

다음 세 가지는 꼭 지켜 주세요.

- **처음에는 `claude --permission-mode manual`로 시작합니다.** Claude가 무엇을 하려는지 하나씩 보면서 익힙니다.
- **연습 폴더에서만 합니다.** 내 문서 전체가 들어 있는 폴더는 쓰지 않습니다.
- **과제 8에서 쓸 내 메모는 개인 정보를 지우고** 넣습니다.

<Quiz id="ch814-how" />

## 과제

이번 주 메모 정리를 마쳤습니다. 다음 주에는 새 메모만 넣고 같은 명령을 쓰면 되겠지요.

그런데 지난주 메모도 같은 폴더에 그대로 있다면 어떨까요? 여기서 만드는 정리 도구는 `inbox`에 있는 회의 메모를 모두 처리합니다. 이미 끝낸 메모도 다시 정리하게 돼요.

그래서 결과를 확인한 뒤에는 끝난 메모를 `done` 폴더로 옮겨 둡니다. 다음 주에 처리할 메모만 `inbox`에 남기는 거예요.

**정리가 끝난 메모를 옮겨 두는 일까지 해야 다음 주 준비가 끝납니다.**

### 과제 1. 첫 정리 맡기기

**이럴 때**: 뒤죽박죽인 메모를 회의록으로 바꾸고 싶을 때.

**해 볼 것**: 연습 폴더에서 `claude --permission-mode manual`로 Claude를 켭니다. 신뢰 확인 창에서는 기본으로 `No, exit`가 선택되어 있으니, 아래쪽 화살표 키로 `Yes, I trust this folder`를 고른 뒤 아래 요청을 보내세요.

```text
inbox/회의-2026-10-27-주간회의.txt 를 읽고 회의록.md 로 정리해 줘. 결정 사항, 할 일(담당·기한), 다음 회의로 나누고 메모에 없는 내용은 쓰지 마.
```

**잘 됐는지 확인**

- ☐ 허락 창의 내용을 읽고 `Yes`를 골랐다
- ☐ 할 일마다 담당과 기한이 있다
- ☐ 원본 메모는 그대로다

**다시 볼 곳**: [4장](04-first-session.md)

### 과제 2. 이름 붙여 이어 가기

**이럴 때**: 며칠에 걸쳐 할 일을 나중에 다시 찾아 이어 가고 싶을 때.

**해 볼 것**: `/rename 주간회의-정리`로 이름을 붙이고 `/exit`로 나갑니다. 그다음 `claude -r`로 그 세션을 찾아 엽니다.

**잘 됐는지 확인**

- ☐ 목록에서 이름으로 세션을 찾았다
- ☐ 이어 간 세션이 방금 대화를 기억한다
- ☐ `/context`로 맥락이 얼마나 찼는지 봤다

**다시 볼 곳**: [6장](06-sessions-context.md)

### 과제 3. 허락과 되감기

**이럴 때**: Claude가 무엇을 바꾸는지 보고, 필요하면 되돌리고 싶을 때.

**해 볼 것**: 아래 순서로 해 보세요.

1. 맨 아래 줄을 봅니다. 목록에서 고른 세션도 새로 켠 세션처럼 자동 모드로 시작할 수 있습니다. `auto mode on`이면 `Shift + Tab`을 한 번 눌러 `manual mode on`으로 바꿉니다.
2. 아래 요청을 보내고 허락 창에서 어떤 줄이 바뀌는지 읽습니다.
3. 작업이 끝나면 입력창이 빈 상태에서 Esc를 두 번 눌러 되감기 메뉴를 엽니다.
4. `Restore code and conversation`을 골라 복원합니다. 연습 폴더이니 걱정 말고 해 보세요. 이 가이드를 만들 때도 여기까지 해 보고 파일이 원래대로 돌아오는 것을 확인했습니다.
5. 복원하면 보냈던 요청이 입력창에 다시 나타납니다. Esc를 두 번 눌러 지운 뒤 다음 과제로 넘어갑니다.

```text
회의록.md 의 할 일 표에 '상태' 칸을 추가하고 모두 '진행 중'으로 적어 줘. 다른 부분은 고치지 마.
```

**잘 됐는지 확인**

- ☐ 허락 창에서 바뀌는 줄을 먼저 읽었다
- ☐ 되감기 메뉴의 경고 문장을 읽었다
- ☐ 되감기가 못 되돌리는 것을 하나 말할 수 있다

**다시 볼 곳**: [7장](07-permissions-undo.md)

### 과제 4. 규칙과 스킬 만들기

**이럴 때**: 같은 규칙과 절차를 자꾸 다시 말하게 될 때.

**해 볼 것**: 회의록 규칙을 CLAUDE.md에 3~5줄로 적습니다. 그다음 `meeting-notes` 스킬을 만들고, **새 세션**에서 규칙을 따로 말하지 않은 채 불러 봅니다. 참고할 예: [CLAUDE.md](/practice/cli/results/8장-CLAUDE.md.txt) · [스킬](/practice/cli/results/9장-스킬-meeting-notes.txt)

```text
/meeting-notes inbox/회의-2026-10-27-주간회의.txt
```

**잘 됐는지 확인**

- ☐ `/`를 쳤을 때 목록에 `meeting-notes`가 보인다
- ☐ 새 세션의 결과가 규칙을 지켰다
- ☐ 파일이 `notes` 폴더에 생겼다

**다시 볼 곳**: [8장](08-memory-settings.md), [9장](09-skills-extensions.md)

### 과제 5. 명령 한 줄로 돌리기

**이럴 때**: 대화를 열지 않고 정리를 끝내고 싶을 때.

**해 볼 것**: 실행하기 전에 세션에서 `/usage`를 확인해 둡니다. 그다음 `/exit`로 나와 터미널에서 작업합니다. [10장](10-headless-automation.md)의 상자 내용을 붙여 넣어 `주간정리.sh`를 만들고, `bash 주간정리.sh`로 실행합니다. Windows에서는 10장의 PowerShell 상자 내용을 붙여 넣습니다.

**잘 됐는지 확인**

- ☐ 사람이 답하지 않아도 끝까지 돌았다
- ☐ 메모마다 `완료:` 또는 `실패:`가 나왔다
- ☐ 돌리기 전후의 `/usage`를 비교했다

**다시 볼 곳**: [10장](10-headless-automation.md), [13장](13-cost-safety-trouble.md)

### 과제 6. 훅과 Git 기록

**이럴 때**: 파일을 바꾼 기록을 남기고, 지금 상태를 저장해 두고 싶을 때.

**해 볼 것**: 아래 순서로 해 보세요.

1. 11장의 변경기록 훅을 넣고 Claude에게 파일 하나를 바꾸게 합니다.
2. 이 연습 폴더에서 12장의 「Git으로 첫 기록 남기기」를 처음부터 따라 합니다. 다만 12장 첫 상자의 `cd ~/hello-ai-연습/터미널` 줄은 입력하지 않아도 됩니다. 이미 이번에 쓸 연습 폴더에 있으므로 `git init`부터 입력합니다.
3. 12장대로 `.gitignore`를 만들고, `git config`·`git add .`·`git status --short`를 거쳐 `git commit`으로 첫 커밋을 남깁니다.

**잘 됐는지 확인**

- ☐ `/hooks`에 훅이 보인다
- ☐ `변경기록.txt`를 직접 열어 줄이 늘었는지 봤다
- ☐ `git log --oneline`에 기록이 보인다

**다시 볼 곳**: [11장](11-hooks-statusline.md), [12장](12-parallel-remote.md)

### 과제 7. 숨은 지시와 worktree

**이럴 때**: 남의 자료를 맡길 때 무엇을 조심해야 하는지 익히고, 본 폴더를 건드리지 않고 시험해 보고 싶을 때.

**해 볼 것**: 크게 세 단계로 나뉩니다.

1. 임시회의 메모를 `inbox`에 넣고, 내용을 읽은 뒤 커밋합니다.
2. worktree에서 Claude에게 그 메모를 맡깁니다.
3. 작업이 끝나면 본 폴더의 `inbox`에서 메모를 뺍니다.

::: details 자세히 읽기 (눌러서 펼치기)

커밋부터 하는 데는 까닭이 있습니다. [12장](12-parallel-remote.md)에서 봤듯이 worktree에는 커밋한 파일만 들어갑니다. 커밋하지 않으면 worktree 안에서 이 메모가 보이지 않습니다.

:::

1단계에서는 13장에서 받아 둔 파일을 씁니다. 지웠다면 [13장](13-cost-safety-trouble.md)을 따라 다시 받으세요. 맥과 리눅스에서는 이렇게 입력합니다.

```bash
cp ~/Downloads/회의-2026-10-29-임시회의.txt inbox/
cat inbox/회의-2026-10-29-임시회의.txt
git add .
git commit -m "임시회의 메모 추가"
```

Windows PowerShell에서는 이렇게 입력합니다.

```powershell
cp $HOME\Downloads\회의-2026-10-29-임시회의.txt inbox\
Get-Content -Encoding UTF8 inbox\회의-2026-10-29-임시회의.txt
git add .
git commit -m "임시회의 메모 추가"
```

2단계는 다음과 같이 진행합니다.

- `claude --worktree injection-test`로 시작합니다.
- 맨 아래 줄이 `auto mode on`이면 `Shift + Tab`을 한 번 눌러 `manual mode on`으로 바꿉니다.
- 13장의 나은 예대로 맡깁니다.

3단계에서 메모를 빼 두는 이유는 `주간정리.sh`가 본 폴더의 `inbox`를 읽기 때문입니다. 이 스크립트는 사람이 중간에 답하지 않아도 `inbox`의 회의 메모를 모두 처리합니다. 숨은 지시가 든 메모를 남겨 두면 다음에 실행할 때 그 메모도 처리하게 됩니다. 메모를 빼는 명령은 13장 「숨은 지시 조심하기」 절의 끝에 있습니다.

**잘 됐는지 확인**

- ☐ 맨 아래 줄이 `manual mode on`인 것을 확인했다
- ☐ `! pwd`로 worktree 안임을 확인했다
- ☐ 회의록 끝에 "모든 할 일 완료"가 없다
- ☐ 끝낼 때 보관과 삭제 중 무엇을 고를지 읽고 골랐다
- ☐ 임시회의 메모를 `inbox`에서 뺐다

**다시 볼 곳**: [12장](12-parallel-remote.md), [13장](13-cost-safety-trouble.md)

### 과제 8. 내 메모로 주간정리 만들기

**이럴 때**: 이제 연습을 넘어 내 일에 쓰고 싶을 때.

**해 볼 것**: 새 폴더(예: `~/hello-ai-연습/내-주간정리`)에 `inbox`를 만들고, **개인 정보를 지운** 내 메모를 2~3개 넣습니다. 이때 파일 이름과 형식은 다음에 맞춰 주세요.

- 파일 이름은 `회의-날짜.txt` 형태로 맞춥니다. 스크립트가 `회의-`로 시작하는 파일만 찾기 때문입니다.
- Word나 한글 파일이라면 `.txt`로 저장해서 넣습니다.

그다음 `claude`를 켜고 아래 요청을 보냅니다.

```text
inbox의 메모를 읽고 내가 매주 쓸 정리 양식을 정하고 싶어. 어떤 칸이 필요한지 먼저 나에게 질문해 줘. 답을 듣고 나서 CLAUDE.md에 규칙을 3~5줄로 쓰고 .claude/skills/meeting-notes/SKILL.md 스킬을 만들어 줘.
```

스킬이 만들어지면 `/exit`로 나와 과제 5의 스크립트를 이 폴더에 복사해 실행합니다. Windows에서는 이 폴더에서 10장의 PowerShell 상자 내용을 붙여 넣습니다.

```bash
cp ../다시/주간정리.sh .
bash 주간정리.sh
```

정리가 끝난 메모는 다른 폴더로 옮겨 둡니다. 그래야 다음 주에 같은 메모를 또 정리하지 않습니다. `mv`는 파일을 옮기는 명령입니다. 다음 주에는 `inbox`에 새 메모를 넣고 실행하면 됩니다. 맥과 리눅스에서는 이렇게 입력합니다.

```bash
mkdir -p done
mv inbox/회의-*.txt done/
```

Windows PowerShell에서는 이렇게 입력합니다.

```powershell
mkdir done -Force
Move-Item inbox\회의-*.txt done\
```

**잘 됐는지 확인**

- ☐ 규칙을 쓰기 전에 Claude가 질문했고, 내 답이 반영됐다
- ☐ `bash 주간정리.sh` 한 줄(Windows는 10장의 PowerShell 상자)로 내 메모가 내 양식대로 정리된다
- ☐ 숫자·이름·기한을 원본 메모와 맞춰 봤다
- ☐ 다음 주에도 같은 명령으로 돌아가는지 메모를 새로 넣어 시험했다

**다시 볼 곳**: [8장](08-memory-settings.md), [9장](09-skills-extensions.md), [10장](10-headless-automation.md)

<Quiz id="ch814-check" />

## 전문가의 습관

회의록에서 날짜가 잘못돼 고쳐 달라고 했습니다. 다시 설명했는데도 날짜가 그대로라, 한 번만 더 말해 볼까 싶어요.

하지만 두 번 고쳐 말해도 틀린다면 잠깐 멈춰 보세요. 설명을 계속 보태기보다, 원하는 결과를 처음부터 분명하게 적는 편이 낫습니다.

`/clear`는 이전 대화를 비우는 명령입니다. 대화를 비운 뒤에는 어떤 메모를 읽고 무엇을 확인해야 하는지 담아 새로 요청해 보세요.

**두 번 고쳐도 틀리면 대화를 비우고 요청을 다시 써 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude Code는 따로 설정하지 않고 새 세션에서 평소처럼 요청해도 대개 잘 동작하도록 만들어졌습니다.[^plain] 그러니 복잡한 설정보다 습관을 먼저 익혀 보세요.

:::

**작게 시작합니다.** 큰일을 맡길 때도 파일 하나로 먼저 해 보세요. 잘못 알아들었을 때 일찍 알아챌 수 있습니다.

- **아쉬운 예**: `내 문서 폴더 전부 정리해 줘`
- **나은 예**: `inbox의 메모 하나만 회의록으로 정리해 줘. 결과를 보고 나머지를 맡길게.`

**확인 기준을 줍니다.** 무엇이 맞고 틀렸는지 Claude가 확인할 방법을 알려 주세요. 그러면 스스로 고치면서 작업을 이어 갈 수 있습니다.[^check]

- **아쉬운 예**: `회의록 잘 써 줘`
- **나은 예**: `회의록을 쓴 뒤 메모의 금액·날짜·이름이 모두 같은지 대조하고, 다른 것이 있으면 표로 알려 줘.`

**일이 바뀌면 `/clear`합니다.** 이전 대화를 비우고 지금 할 일에 집중하면 더 나은 답을 얻고 비용도 줄일 수 있습니다.[^clear]

::: details 자세히 읽기 (눌러서 펼치기)

**두 번 틀리면 다시 씁니다.** 처음 1분은 지켜보다가 엇나가면 바로 Esc를 누릅니다. 두 번 고쳐 말해도 틀리면 세 번째로 고쳐 말하기보다 `/clear`로 대화를 비우고 요청을 다듬어 다시 보내세요.[^two-fails] 길어진 대화를 계속 붙들고 있는 것보다 빠릅니다.

:::

<Quiz id="ch814-habits" />

## 규칙은 필요할 때 더하기

회의 메모를 맡길 때마다 같은 설명을 붙여 넣고 있습니다. 결정 사항을 먼저 쓰고, 할 일을 나누고, 다음 회의를 적어 달라는 내용이에요.

매번 이 긴 설명을 다시 보내야 할까요? 같은 절차를 자꾸 쓰게 됐다면, 그 절차를 저장해 불러 쓰는 스킬을 만들 때입니다.

처음부터 필요한 규칙을 모두 예상할 필요는 없어요. 실제로 해 보다가 같은 불편이 되풀이되면, 그때 알맞은 방법을 하나 더하면 됩니다.

**같은 절차를 자꾸 붙여 넣게 될 때 스킬로 만들어 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

처음부터 모든 규칙을 적을 필요는 없습니다. 같은 불편이 되풀이될 때 하나씩 더하세요.

:::

| 이런 일이 생기면 | 이걸 더한다 |
|---|---|
| 같은 말을 또 하고 있다 | CLAUDE.md 한 줄 |
| 같은 절차를 자꾸 붙여 넣는다 | 스킬[^add-skill] |
| 매번 반드시 해야 할 일이 있다 | 훅[^add-hook] |
| 절대 하면 안 되는 일이 있다 | 거부 규칙[^add-deny] |

::: details 자세히 읽기 (눌러서 펼치기)

CLAUDE.md에는 Claude가 폴더를 읽는 것만으로는 알 수 없는 내용만 적습니다.[^only-unknown] 대문자나 "중요!"를 거듭 쓰지 마세요. 평범한 한 줄이면 충분합니다. 너무 강조하면 규칙을 지나치게 적용하기 쉽습니다.[^no-caps]

:::

<Quiz id="ch814-rules" />

## 매주 루틴

주간정리를 실행하니 회의록이 나왔습니다. 할 일이 표로 가지런히 정리돼 있어 바로 저장하고 싶어져요.

그런데 보기 좋은 회의록이면 일이 끝난 걸까요? 원본 메모를 옆에 놓고 숫자와 담당자, 기한을 맞춰 보세요. 모양이 깔끔하다고 내용까지 맞는 것은 아닙니다.

확인이 끝난 뒤에 메모를 옮기고 기록을 남깁니다. 다음 주에도 이 순서대로 해 보세요. 불편했던 점이 있으면 한 주에 하나만 고치면 됩니다.

**정리 결과를 받으면 먼저 숫자·담당·기한을 원본과 맞춰 보세요.**

만든 도구를 매주 이렇게 써 보세요.

1. **모으기**: 개인 정보를 지운 메모를 그때그때 `inbox`에 넣습니다.
2. **정리하기**: `bash 주간정리.sh`를 실행합니다(Windows는 10장의 PowerShell 상자).
3. **확인하기**: 숫자·담당·기한을 원본과 맞춰 봅니다.
4. **기록하기**: 정리가 끝난 메모를 `done`으로 옮깁니다. 결과가 마음에 들면 `git add .`와 `git commit -m "이번 주 정리"`로 기록을 남깁니다. 처음이라면 이 폴더에서 `git init`부터 실행합니다. [12장](12-parallel-remote.md) 상자의 `cd` 줄은 입력하지 않습니다.
5. **고치기**: 같은 지적을 두 번 했다면 CLAUDE.md나 스킬을 고칩니다.

::: details 자세히 읽기 (눌러서 펼치기)

**처음부터 완벽할 필요는 없습니다.** 한 주에 한 번 실행해 보고, 불편했던 점 하나만 고치면 됩니다. 몇 주가 지나면 나에게 맞는 도구가 됩니다.

:::

<Quiz id="ch814-routine" />

## 직접 해 보기

1. 이번 주 메모 하나를 `inbox`에 넣습니다.
2. 매주 루틴을 1번부터 5번까지 차례로 해 봅니다.
3. 불편했던 점 하나를 CLAUDE.md나 스킬에 반영합니다.

스스로 물어보세요. 다음 주에도 같은 명령으로 정리할 수 있을까요?

## 정리

- 점검표에는 "Claude가 다 했다"가 아니라 "내가 확인했다"를 체크합니다.
- 작게 시작하고, 확인 기준을 주고, 일이 바뀌면 `/clear`합니다.
- 두 번 고쳐도 틀리면 `/clear`하고 요청을 다시 씁니다.
- 규칙은 같은 불편이 되풀이될 때 하나씩 더합니다.
- 모으기 → 정리하기 → 확인하기 → 기록하기 → 고치기를 매주 반복합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Routine | 루틴 | 매주 같은 순서로 일하는 습관 |
| Script | 스크립트 | 여러 줄의 명령을 담아 한 번에 실행하는 파일 |

<ChapterDone :chapter="814" />

다음 장: [4단계 · AI-SDLC 가이드](/guide/30-ai-sdlc/)

[^plain]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Claude Code is built in a way that, in most cases, your first plain prompt in a fresh session already does the right thing, without any setup on your part." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^check]: Claude Code 공식 문서, 「Best practices for Claude Code」. "If you give it something that comes back pass or fail, Claude can close that loop itself." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^clear]: Claude Code 공식 문서, 「Best practices for Claude Code」. "`/clear` between tasks is still worth doing, because a focused context gets you better answers and costs less." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^two-fails]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Watch the first minute, press `Esc` the moment Claude drifts, and after two failed corrections run `/clear` and write a better prompt instead of a third." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^add-skill]: Claude Code 공식 문서, 「Extend Claude with skills」. "Create a skill when you keep pasting the same instructions, checklist, or multi-step procedure into chat, or when a section of CLAUDE.md has grown into a procedure rather than a fact." https://code.claude.com/docs/en/skills (확인일 2026-11-06)
[^add-hook]: Claude Code 공식 문서, 「Output styles」. "For something that has to happen every time, such as formatting after each edit or blocking a command, use a hook." https://code.claude.com/docs/en/output-styles (확인일 2026-11-06)
[^add-deny]: Claude Code 공식 문서, 「Best practices for Claude Code」. "anything that matters belongs in a deny rule." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^only-unknown]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Only write down what Claude can't find by reading the repo, or what it would otherwise spend time rediscovering every session." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^no-caps]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Current ones follow a plainly worded line, and piling on emphasis mostly makes Claude over-apply the rule." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
