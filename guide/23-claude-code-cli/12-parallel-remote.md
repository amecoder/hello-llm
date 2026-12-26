# 12장. 동시 작업과 원격

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Git으로 첫 기록을 남기면 worktree로 **작업 폴더를 나눠** 여러 일을 동시에 맡길 수 있습니다.

이 장의 화면은 2026년 11월 6일 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다. 폴더 경로와 요금제 이름은 이 강좌에 맞게 바꿔 적었습니다.

지금 상태를 저장한 뒤, 원래 폴더를 건드리지 않고 일할 수 있도록 작업 폴더를 따로 만들어 보겠습니다.

회의록을 고치려던 참에 정리할 공부 노트도 눈에 들어옵니다. 둘 다 맡기고 싶지만, 작업이 뒤섞일까 걱정돼요. 지금 파일을 기록해 두고 일할 폴더를 나누면, 여러 일을 맡길 준비를 할 수 있습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## Git으로 첫 기록 남기기

회의록을 고치기 전에 지금 모습을 남겨 두고 싶습니다. 그런데 같은 폴더에 비밀 자료도 들어 있네요. 이것까지 기록해도 될까요?

먼저 기록에서 뺄 것을 정하면 됩니다. Git은 파일의 변경 내역을 저장하는 프로그램이에요. Git이 기록하지 않았으면 하는 파일은 `.gitignore`라는 목록에 적어 둡니다.

목록에 `비밀/`을 적는다고 그 폴더가 지워지거나 암호화되지는 않아요. 첫 기록을 남기기 전에, 저장할 파일 목록에서 정말 빠졌는지 확인해 보세요.

**기록을 남기기 전에는 저장할 것뿐 아니라 빼야 할 것도 확인합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

Git은 폴더의 변경 내역을 저장하는 프로그램입니다. 게임에서 저장 지점을 남기듯, 필요할 때마다 지금 상태를 기록해 둘 수 있습니다. 이렇게 저장한 시점 하나를 **커밋**(Commit), 기록이 쌓이는 폴더를 **저장소**(Repository)라고 부릅니다.

왜 지금 필요할까요? 이유는 두 가지입니다.

- [7장](07-permissions-undo.md)의 되감기는 Claude의 편집 도구가 고친 파일만 되돌립니다. Bash 명령으로만 바뀐 파일은 추적하지 않으므로, 이런 파일을 되돌리려면 Git 같은 버전 관리 프로그램을 씁니다.[^git-undo]
- 다음 절에서 만들 worktree는 커밋에서 출발합니다. 그래서 저장소에 커밋이 하나는 있어야 합니다.[^one-commit]

:::

먼저 `git --version`으로 Git이 설치되어 있는지 확인하세요. 번호가 나오면 됩니다. 번호 대신 명령을 찾을 수 없다는 말이 나오면 이렇게 설치하세요.

- **Windows**: git-scm.com/downloads/win 에서 설치 프로그램을 받아 설치하고 새 창을 엽니다.[^git-win]
- **맥과 리눅스**: git-scm.com의 안내를 따릅니다.

이제 연습 폴더에서 기록을 시작합니다.

```bash
cd ~/hello-ai-연습/터미널
git init
```

`git init`은 이 폴더의 변경 내역을 기록하기 시작하라는 명령입니다. 다음으로 기록에서 **뺄 것**을 정합니다. 7장의 `비밀` 폴더에는 가짜 파일이 있지만, 진짜 비밀이 들어 있다고 생각하고 빼 보겠습니다. 다음 절에서 만들 worktree 폴더도 함께 뺍니다.[^wt-ignore] `claude`를 켜고 이렇게 요청하세요.

```text
이 폴더에 .gitignore 파일을 만들고 "비밀/"과 ".claude/worktrees/" 두 줄을 적어 줘.
```

`.gitignore`는 Git이 기록하지 않을 파일을 적어 두는 목록입니다. 이제 `/exit`로 나와서 터미널에 입력하세요.

```bash
git config user.name "내 이름"
git config user.email "me@example.com"
git config core.quotePath false
git add .
git status --short
```

각 줄은 이런 뜻입니다.

- 첫째·둘째 줄(`git config user.…`): 커밋에 적힐 이름과 이메일을 정합니다. 이 폴더에만 적용됩니다. 나중에 저장소를 공개하면 함께 공개되니, 공개해도 되는 값을 쓰세요.
- 셋째 줄(`git config core.quotePath false`): 한글 파일 이름을 그대로 보여 주게 합니다.
- `git add .`: 저장할 파일을 모읍니다. `.`은 지금 폴더라는 뜻입니다.
- `git status --short`: 모인 파일 목록을 짧게 보여 줍니다.

새 폴더에서 실행했을 때는 이렇게 나왔습니다.

```text
A  .claude/skills/meeting-notes/SKILL.md
A  .gitignore
A  CLAUDE.md
A  inbox/회의-2026-10-27-주간회의.txt
A  notes/회의록-2026-10-27.md
A  주간정리.sh
A  회의록.md
```

여러분의 목록에는 파일이 더 많을 수 있습니다. 셋째 줄을 빼고 실행하면 한글 이름이 `\355\232…` 같은 숫자로 보여서, `비밀` 폴더가 목록에 있어도 알아보기 어렵습니다.

여기서 확인해 보세요. `비밀` 폴더가 목록에서 빠졌나요? 빠졌다면 저장해도 됩니다. 목록에 보인다면 커밋하지 말고, `.gitignore`의 두 줄을 고친 뒤 `git reset`과 `git add .`를 다시 입력하세요. `git reset`은 방금 `git add .`로 모아 둔 파일의 선택을 취소하는 명령입니다. 파일 자체는 지워지지 않으니 안심하세요.

```bash
git commit -m "첫 기록"
```

::: details 자세히 읽기 (눌러서 펼치기)

`git commit`을 실행하면 실제로 기록이 남습니다. `-m`은 메시지(message)의 줄임말로, 따옴표 안에는 이 기록의 설명을 적습니다.

이 순서는 새 폴더에서 직접 실행해, `비밀` 폴더가 빠지고 커밋이 남는 것까지 확인했습니다.

:::

<Quiz id="ch812-git" />

## worktree로 작업 폴더 나누기

원래 파일은 그대로 둔 채 회의록을 크게 고쳐 보고 싶습니다. 이럴 때는 작업할 폴더를 따로 만들면 됩니다.

앞 절에서 저장한 기록 하나를 커밋이라고 합니다. 그 커밋을 출발점으로 별도의 작업 폴더를 만들 수 있어요. 이것이 worktree입니다. 그래서 시작하려면 커밋이 적어도 하나는 있어야 합니다.

단, 지금 폴더에 보이는 파일이 모두 따라오는 것은 아닙니다. 커밋에 저장하지 않은 메모나 기록에서 뺀 `비밀` 폴더는 새 작업 폴더에 없어요.

**worktree는 지금 폴더의 모든 파일이 아니라, 커밋에 저장한 상태에서 출발합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

worktree(워크트리)는 따로 만들어 쓰는 작업 폴더입니다. 저장소 기록은 함께 쓰지만, 파일과 가지(Branch)는 따로 가집니다. 가지는 원래 작업에서 갈라져 나와 별도로 작업을 이어 가는 줄기를 말합니다.[^wt-what] 폴더를 하나 더 복사해 그 안에서 일한다고 생각하면 이해하기 쉽습니다. 여기서는 맛보기로 한 번만 해 보겠습니다.

:::

`--worktree` 뒤에 이름을 붙이면 그 이름으로 폴더를 만들고, 그 안에서 Claude를 시작합니다.[^wt-what]

```bash
claude --worktree memo-fix
```

직접 실행해 보니 시작 화면에 나오는 폴더가 이렇게 바뀌었습니다.

```text
 ▐▛███▛█   Claude Code v2.1.318
▝▜██████▀  Opus 5.5 · Claude 요금제 이름
 ▝▝   ▝▝   ~/hello-ai-연습/터미널/.claude/worktrees/memo-fix
```

폴더는 `.claude/worktrees/memo-fix`에 생기고, 새 가지 이름은 `worktree-memo-fix`입니다.[^wt-where] 세션 이름을 붙이지 않고 아무것도 바꾸지 않은 채 `/exit`로 끝냈더니, 폴더가 바로 지워졌습니다.

```text
Removing worktree…
Worktree removed (no changes)
```

worktree 이름과 세션 이름은 서로 다릅니다. 공식 문서에 따르면 세션에 이름을 붙였을 때는 지우기 전에 보관할지 먼저 묻습니다.[^wt-where] 이 경우는 직접 실행해 보지 않았습니다.

알아 둘 점이 두 가지 있습니다.

- **커밋에 저장된 상태로 시작합니다.**[^wt-fresh] 커밋에 없는 파일은 새 작업 폴더에도 없습니다. 위에서 뺀 `비밀` 폴더도 마찬가지입니다. 메모가 안 보이면 커밋했는지 먼저 확인하세요.
- **남은 작업이 있으면 끝낼 때 보관할지 삭제할지 묻습니다.** 삭제를 고르면 폴더와 가지, 그 안에서 한 작업이 함께 사라집니다. 나중에 돌아오려면 종료할 때 나오는 `claude --worktree <이름> --resume` 명령을 쓰세요.[^wt-remove]

::: details 자세히 읽기 (눌러서 펼치기)

worktree에서 한 작업을 원래 폴더에 합치려면 Git의 가지 합치기를 해야 합니다. 이 장에서는 합치지 않습니다. 원래 폴더를 건드리지 않고 따로 일할 수 있다는 것만 알면 충분합니다. 합치는 방법이 궁금하면 [4단계 · AI-SDLC 가이드](/guide/30-ai-sdlc/)의 PR 장을 보세요. PR(Pull Request)은 가지에서 바꾼 내용을 원래 작업 줄기에 합쳐 달라고 요청하는 일입니다.

:::

<Quiz id="ch812-worktree" />

## 터미널 창 두 개로 나란히

회의록을 맡겨 둔 동안 공부 노트도 정리하고 싶어졌습니다. 터미널 창을 하나 더 열면 준비가 끝난 걸까요?

창이 둘이어도 같은 폴더에서 시작했다면 같은 파일을 건드릴 수 있습니다. 창을 나누는 것만으로는 일할 곳까지 나뉘지 않아요.

첫 창에는 회의록용 worktree를, 둘째 창에는 공부 노트용 worktree를 만들어 보세요. 이름을 다르게 주면 서로 다른 작업 폴더에서 일을 맡길 수 있습니다. 다만 창을 늘리면 사용량도 늘 수 있으니 꼭 필요할 때만 쓰세요.

**두 일을 나란히 맡길 때는 창마다 다른 이름의 worktree를 쓰세요.**

::: details 자세히 읽기 (눌러서 펼치기)

회의록을 고치는 동안 공부 노트 정리도 맡기고 싶다면 터미널 창을 두 개 열면 됩니다.

- **아쉬운 예**: 두 창 모두 같은 폴더에서 `claude`를 켭니다. 그러면 같은 파일을 건드릴 수 있고, 다른 세션이 고친 내용은 되감기로도 대개 되돌리지 못합니다.[^other-session]
- **나은 예**: 창마다 다른 이름의 worktree를 씁니다. 파일이 따로 있어서 서로 부딪히지 않습니다.

:::

첫 번째 창에서는 이렇게 입력하세요.

```bash
cd ~/hello-ai-연습/터미널
claude --worktree memo-fix
```

두 번째 창에서는 이렇게 입력하세요.

```bash
cd ~/hello-ai-연습/터미널
claude --worktree study-note
```

앞 절에서 본 대로 worktree는 `.claude/worktrees/<이름>`에 생깁니다. 따라서 두 창은 아래처럼 서로 다른 폴더에서 일합니다.

```text
창 1: ~/hello-ai-연습/터미널/.claude/worktrees/memo-fix     회의록 고치기
창 2: ~/hello-ai-연습/터미널/.claude/worktrees/study-note   공부 노트 정리
```

![저장소 ~/hello-ai-연습/터미널에서 창 1은 claude --worktree memo-fix로 .claude/worktrees/memo-fix에서 회의록을 고치고, 창 2는 claude --worktree study-note로 .claude/worktrees/study-note에서 공부 노트를 정리한다. 저장소 기록(커밋)은 함께 쓰고 파일과 가지는 따로라 서로 부딪히지 않는다. 커밋에 없는 파일은 worktree 안에 없다](assets/ch812-worktrees.svg)

이 가이드에서는 창 두 개를 열어 동시에 작업해 보지는 않았습니다. 직접 해 본 뒤에는 두 작업이 서로의 파일을 건드리지 않았는지 확인해 보세요. 창을 늘리면 사용량도 늘 수 있으니, [13장](13-cost-safety-trouble.md)의 `/usage`로 살피면서 꼭 필요할 때만 쓰세요.

<Quiz id="ch812-two-windows" />

## 더 알아보기

맡긴 일이 아직 끝나지 않았는데 잠깐 자리를 비워야 합니다. 휴대폰으로 이어서 볼 수 있다면 컴퓨터는 꺼도 될까요?

휴대폰으로 이어 보는 '원격 제어'는 일을 휴대폰으로 옮기는 기능이 아닙니다. 내 컴퓨터에서 실행 중인 작업에 휴대폰을 연결하는 방식이에요. 다만 쓸 수 있는 요금제가 정해져 있습니다.

일은 여전히 내 컴퓨터에서 돌아갑니다. 따라서 컴퓨터가 켜져 있어야 하고, Claude도 계속 실행 중이어야 해요. 휴대폰에서 볼 수 있다는 것과 컴퓨터 없이 일한다는 것은 다른 이야기입니다.

**원격 제어로 연결해도, 작업을 하는 내 컴퓨터는 계속 켜 두어야 합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

아래 세 가지는 이 가이드에서 실행해 보지 않았습니다. 공식 문서의 설명만 짧게 소개하니, 지금은 몰라도 괜찮습니다. 필요해지면 다시 읽어 보세요.

:::

**`/loop`** 는 세션 안에서 같은 요청을 일정한 간격으로 다시 실행합니다.[^loop-what] 예를 들어 한 시간마다 새 메모가 왔는지 확인하게 할 수 있습니다.

::: details `/loop` 쓰는 법과 주의할 점 (눌러서 펼치기)

```text
/loop 1h inbox 폴더에 새 메모가 있으면 파일 이름만 알려 줘
```

- Claude Code가 켜져 있고 쉬는 중일 때만 실행됩니다. 터미널을 닫으면 멈춥니다.[^loop-idle]
- 7일이 지나면 저절로 끝납니다.[^loop-idle]
- `1h`처럼 간격을 정한 반복은 Esc나 Ctrl+C로 멈추지 않습니다. Claude에게 말로 취소해 달라고 요청하세요.[^loop-esc]

:::

**`/goal`** 은 언제 일을 끝낼지 조건을 정해 두는 기능입니다. 조건을 정하면 단계마다 지시하지 않아도 Claude가 계속 일합니다.[^goal-what]

::: details `/goal` 쓰는 법과 주의할 점 (눌러서 펼치기)
완료 여부를 판정하는 모델은 파일을 직접 열지 않습니다. 따라서 답만 보고도 일이 끝났는지 알 수 있게 조건을 쓰고, 멈출 조건도 넣으세요.[^goal-judge] Claude가 한 번 일하고 결과를 받는 과정을 한 턴이라고 합니다.

```text
/goal inbox의 회의 메모마다 notes 폴더에 회의록이 생기고 만든 파일 이름을 답에 모두 적으면 끝. 또는 10턴 후 멈춰.
```

`/goal clear`로 해제합니다.[^goal-state]

:::

**원격 제어**(Remote Control)는 내 컴퓨터에서 실행 중인 세션을 claude.ai/code나 Claude 휴대폰 앱에 연결하는 기능입니다. 세션에서 `/remote-control`을 입력하면 됩니다.[^rc-cmd] 다만 쓸 수 있는 요금제가 정해져 있습니다.[^rc-what]

::: details 자세히 읽기 (눌러서 펼치기)

클라우드에서 실행되는 것은 **아닙니다.** 작업은 내 컴퓨터에서 계속되고, 휴대폰에서는 그 세션을 보는 방식입니다. 그래서 컴퓨터가 켜져 있고 `claude`도 계속 실행 중이어야 합니다.[^rc-window]

컴퓨터가 꺼져 있어도 작업이 계속되어야 한다면 앱 가이드의 [클라우드와 예약](../20-claude-code/08-parallel-cloud-schedule.md)을 보세요.

:::

<Quiz id="ch812-more" />

## 직접 해 보기

1. 연습 폴더에서 `git init`을 실행하고, `.gitignore`를 만든 뒤 첫 커밋을 남깁니다.
2. `git log --oneline`으로 기록이 한 줄 보이는지 확인합니다.
3. `claude --worktree memo-fix`로 시작하고 `! pwd`로 지금 폴더를 확인합니다.
4. 아무것도 바꾸지 않고 `/exit`로 끝낸 뒤, 화면의 안내를 읽습니다.

스스로 물어보세요. 첫 기록에서 `비밀` 폴더가 빠졌나요? `pwd`로 지금 내가 어느 폴더에 있는지 확인할 수 있나요?

## 정리

- 커밋에 저장해 둔 파일은 되감기로 되돌리지 못하는 변경이 생겨도 저장한 상태로 돌려놓을 수 있습니다. worktree를 만들 때도 첫 기록이 필요합니다.
- worktree는 파일과 가지를 따로 가진 작업 폴더입니다. 커밋에 없는 파일은 그 안에도 없습니다.
- 여러 일을 동시에 맡길 때는 창마다 다른 worktree를 쓰세요.
- `/loop`, `/goal`, 원격 제어는 필요해졌을 때 다시 살펴보세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Git | 깃 | 폴더의 변경 내역을 저장하는 프로그램 |
| Repository | 리포지토리 (저장소) | Git 기록이 쌓이는 폴더 |
| Commit | 커밋 | Git에 저장한 시점 하나 |
| Branch | 브랜치 (가지) | 따로 작업하려고 갈라놓은 작업 줄기 |
| `.gitignore` | 깃이그노어 | Git이 기록하지 않을 파일 목록 |
| Worktree | 워크트리 | 기록은 함께 쓰고 파일과 가지는 따로인 작업 폴더 |
| Remote Control | 리모트 컨트롤 (원격 제어) | 내 컴퓨터의 세션을 다른 기기에서 이어 보는 기능 |

<ChapterDone :chapter="812" />

다음 장: [13장. 비용·안전·문제 해결](13-cost-safety-trouble.md)

[^git-undo]: Claude Code 공식 문서, 「Checkpointing」. "A file that only Bash commands changed isn't tracked and stays as it is." / "To revert it, use version control, such as Git." https://code.claude.com/docs/en/checkpointing (확인일 2026-11-06)
[^one-commit]: Claude Code 공식 문서, 「Common workflows」. "so the repository needs at least one commit first." https://code.claude.com/docs/en/common-workflows (확인일 2026-11-06)
[^git-win]: Claude Code 공식 문서, 「Terminal guide for new users」. "Go to git-scm.com/downloads/win and download the installer" https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^wt-ignore]: Claude Code 공식 문서, 「Run parallel sessions with worktrees」. "Add `.claude/worktrees/` to your `.gitignore` so worktree contents don't appear as untracked files in your main checkout." https://code.claude.com/docs/en/worktrees (확인일 2026-11-06)
[^wt-what]: Claude Code 공식 문서, 「Run parallel sessions with worktrees」. "A git worktree is a separate working directory with its own files and branch, sharing the same repository history and remote as your main checkout." / "Pass `--worktree` or `-w` with a name to create an isolated worktree and start Claude in it." https://code.claude.com/docs/en/worktrees (확인일 2026-11-06)
[^wt-where]: Claude Code 공식 문서, 「Run parallel sessions with worktrees」. "By default, the worktree is created under `.claude/worktrees/<name>/` at your repository root, on a new branch named `worktree-<name>`:" / "for an unnamed session, Claude removes the worktree and its branch automatically." / "A named session prompts you first so you can keep the worktree for later" https://code.claude.com/docs/en/worktrees (확인일 2026-11-06)
[^wt-fresh]: Claude Code 공식 문서, 「Run parallel sessions with worktrees」. "A worktree is a fresh checkout, so initialize your development environment there" https://code.claude.com/docs/en/worktrees (확인일 2026-11-06)
[^wt-remove]: Claude Code 공식 문서, 「Run parallel sessions with worktrees」. "Removing deletes the worktree directory and its branch, along with all the work in them" / "To return later, run the `claude --worktree <name> --resume` command that Claude Code prints on exit." https://code.claude.com/docs/en/worktrees (확인일 2026-11-06)
[^other-session]: Claude Code 공식 문서, 「Checkpointing」. "Manual changes you make to files outside of Claude Code and edits from other concurrent sessions are normally not captured, unless they happen to modify the same files as the current session." https://code.claude.com/docs/en/checkpointing (확인일 2026-11-06)
[^loop-what]: Claude Code 공식 문서, 「Run prompts on a schedule」. "Session-scoped scheduled tasks let Claude re-run a prompt automatically on an interval within a Claude Code session." https://code.claude.com/docs/en/scheduled-tasks (확인일 2026-11-06)
[^loop-idle]: Claude Code 공식 문서, 「Run prompts on a schedule」. "Tasks only fire while Claude Code is running and idle." / "Recurring tasks automatically expire 7 days after creation." https://code.claude.com/docs/en/scheduled-tasks (확인일 2026-11-06)
[^loop-esc]: Claude Code 공식 문서, 「Run prompts on a schedule」. "`Esc` and `Ctrl+C` don't stop it, or any task you scheduled by asking Claude directly." https://code.claude.com/docs/en/scheduled-tasks (확인일 2026-11-06)
[^goal-what]: Claude Code 공식 문서, 「Keep Claude working toward a goal」. "The `/goal` command sets a completion condition and Claude keeps working toward it without you prompting each step." https://code.claude.com/docs/en/goal (확인일 2026-11-06)
[^goal-judge]: Claude Code 공식 문서, 「Keep Claude working toward a goal」. "It doesn't run commands or read files independently, so write the condition as something Claude's own output can demonstrate." / "To bound how long a goal runs, include a turn or time clause in the condition, such as `or stop after 20 turns`." https://code.claude.com/docs/en/goal (확인일 2026-11-06)
[^goal-state]: Claude Code 공식 문서, 「Keep Claude working toward a goal」. "`stop`, `off`, `reset`, `none`, and `cancel` are accepted as aliases for `clear`." https://code.claude.com/docs/en/goal (확인일 2026-11-06)
[^rc-what]: Pro·Max·Ultra·Team·Enterprise 요금제에서 쓰고, API 키([13장](13-cost-safety-trouble.md)에서 설명합니다)로는 쓸 수 없습니다. Claude Code 공식 문서, 「Continue local sessions from any device with Remote Control」. "Remote Control connects claude.ai/code or the Claude app for iOS and Android to a Claude Code session running on your machine." / "available on Pro, Max, Ultra, Team, and Enterprise plans. API keys are not supported." https://code.claude.com/docs/en/remote-control (확인일 2026-11-06)
[^rc-cmd]: Claude Code 공식 문서, 「Continue local sessions from any device with Remote Control」. "If you're already in a Claude Code session and want to continue it remotely, use the `/remote-control` (or `/rc`) command:" https://code.claude.com/docs/en/remote-control (확인일 2026-11-06)
[^rc-window]: Claude Code 공식 문서, 「Continue local sessions from any device with Remote Control」. "The web and mobile interfaces are a window into that local session, so your computer has to stay on and the `claude` process has to keep running." https://code.claude.com/docs/en/remote-control (확인일 2026-11-06)
