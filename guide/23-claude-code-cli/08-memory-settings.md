# 8장. 프로젝트 기억과 설정

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 매번 말하기 번거로운 규칙은 `CLAUDE.md`에 적습니다. 꼭 지켜야 하는 규칙은 `settings.json`의 거부 규칙으로 만듭니다.

이 장의 화면은 2026년 11월 6일 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다.

[6장](06-sessions-context.md)에서 봤듯이 새 세션은 지난 대화를 모릅니다. 그래서 "회의록은 표로 써 줘"라는 부탁도 매번 다시 해야 합니다. 이번에는 그 말을 파일에 적어 두겠습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## CLAUDE.md에 무엇을 쓰나

모퉁이 카페의 회의록을 정리하려는데, 원하는 모양이 따로 있습니다. 결정 사항부터 쓰고, 할 일과 다음 회의를 뒤에 두고 싶어요.

회의 메모만 읽어도 Claude가 이 취향을 알 수 있을까요? 메모에 적혀 있지 않다면 알기 어렵습니다.

이런 규칙을 내가 적어 두는 파일이 CLAUDE.md입니다. 프로젝트 폴더에 두면 그곳에서 Claude를 켤 때 읽어 와요.

다만 "깔끔하게 써 줘"라고 적으면 무엇을 확인해야 할지 막막합니다. "결정 사항, 할 일, 다음 회의 세 절로 써 줘"라면 결과를 보고 확인할 수 있지요.

**파일만 봐서는 알 수 없는 내 규칙을, 지켰는지 확인할 수 있게 적으세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**CLAUDE.md**는 Claude가 계속 참고할 지침을 내가 적어 두는 파일입니다. 프로젝트 폴더에 두면 그 폴더에서 `claude`를 켤 때 읽어 옵니다.[^claudemd] 새로 온 동료에게 건네는 업무 메모라고 생각하면 쉽습니다.

무엇을 쓸지 고르는 기준은 간단합니다. Claude가 파일을 읽어 봐도 알 수 없는 것만 적으세요.[^practice] 답을 쓸 언어, 회의록을 나눌 항목, 결과를 저장할 폴더 같은 내용입니다.

:::

다음 내용은 적지 않습니다.

- 폴더 구조 설명. Claude가 직접 읽어 볼 수 있습니다.[^practice]
- 여러 단계로 된 절차. 이런 내용은 [9장](09-skills-extensions.md)의 스킬에 적는 편이 좋습니다. 스킬은 절차를 적어 두고 이름으로 불러 쓰는 파일입니다.[^skill-procedure]
- 비밀번호나 인증 정보

파일 하나의 길이는 200줄을 넘기지 않는 것을 목표로 하세요.[^claudemd] 대문자나 "반드시!!"를 많이 쓸 필요도 없습니다. 강조가 많으면 오히려 규칙을 지나치게 적용하기 쉽습니다.[^practice]

```text
아쉬운 예: 회의록을 꼭!! 깔끔하게 잘 정리할 것!!
나은 예:   회의록은 결정 사항, 할 일, 다음 회의 세 절로만 쓴다.
```

::: details 자세히 읽기 (눌러서 펼치기)

나은 예는 규칙을 지켰는지 확인할 수 있습니다. 반면 "깔끔하게"만으로는 무엇을 확인해야 할지 알기 어렵습니다.

:::

<Quiz id="ch808-what" />

## CLAUDE.md 만들고 확인하기

카페 회의록에 쓸 규칙을 몇 줄 골랐습니다. 이제 파일로 만들 차례예요.

자동으로 초안을 만들어 주는 명령부터 찾아야 할까요? 회의 메모만 있는 폴더라면 직접 적는 편이 쉽습니다. 초안을 만드는 /init은 코드를 살펴보고 작업 방법을 적는 명령이기 때문이에요.

아래 내용을 따라 파일을 만든 뒤, Claude를 새로 켜서 회의록 규칙을 물어보세요. 대화에서 따로 말해 주지 않았는데도 규칙을 답하는지 보는 겁니다.

파일이 생겼다는 것과 그 내용을 읽어 왔다는 것은 따로 확인해야 합니다.

**규칙을 직접 적고, 새로 시작한 Claude가 그 규칙을 아는지 확인해 보세요.**

아래는 실습에 쓸 규칙입니다(파일로 보기: [8장-CLAUDE.md.txt](/practice/cli/results/8장-CLAUDE.md.txt)). `/exit`로 나온 뒤 터미널에서 연습 폴더로 이동하세요. 맥과 리눅스에서는 아래 내용을 통째로 붙여 넣으면 됩니다. `notes` 폴더도 함께 만듭니다.

```bash
mkdir notes
cat > CLAUDE.md <<'EOF'
# 모퉁이 카페 메모 정리 규칙

- 답은 한국어로 쓴다.
- 회의록은 결정 사항, 할 일, 다음 회의 세 절로만 쓴다.
- 할 일은 표로 쓴다. 열은 담당, 할 일, 기한이다.
- 메모에 없는 내용은 지어내지 않는다.
- 정리한 파일은 notes 폴더에 저장한다.
EOF
```

붙여 넣은 뒤 아직 실행되지 않았다면 Enter를 한 번 더 누르세요. 아무것도 나오지 않으면 성공입니다. `ls`로 `CLAUDE.md`와 `notes`가 생겼는지 확인해 보세요.

Windows PowerShell에서는 `mkdir notes`를 실행한 뒤 `notepad CLAUDE.md`로 메모장을 엽니다. `cat`으로 시작하는 줄과 `EOF` 줄은 빼고, 그 사이 내용만 넣으세요. 새 파일을 만들지 물으면 `예`를 누르고, `Ctrl + S`로 저장한 뒤 닫습니다. 이 방법은 실행해 보지 않았습니다.

이제 새 세션이 규칙을 아는지 터미널에서 확인해 보겠습니다. 이번에는 `claude -p`를 씁니다. `-p`를 붙이면 대화 창을 열지 않고, 질문 하나에 답을 터미널에 보여 준 뒤 바로 끝납니다. 잠깐 확인할 때 편한 방법입니다. 자세한 내용은 [10장](10-headless-automation.md)에서 다룹니다.

```bash
claude -p "이 폴더의 회의록 규칙이 뭐야? 세 줄로 답해 줘."
```

```text
1. 회의록은 결정 사항, 할 일, 다음 회의 세 절로만 쓰고, 메모에 없는 내용은 지어내지 않습니다.
2. 할 일은 담당, 할 일, 기한 열이 있는 표로 씁니다.
3. 답은 한국어로 쓰고, 정리한 파일은 notes 폴더에 저장합니다.
```

:::: details 자세히 읽기 (눌러서 펼치기)

대화에서 말한 적 없는 규칙을 답했습니다. 파일을 읽어 왔다는 뜻입니다. 모든 프로젝트에 적용할 나만의 규칙은 `~/.claude/CLAUDE.md`에 적어 두세요.[^claudemd]

이번 실습에서는 `CLAUDE.md`를 직접 쓰면 됩니다. 초안을 자동으로 만드는 `/init` 명령도 있지만, 지금은 쓰지 않습니다.

::: details `/init`은 언제 쓰나요? (눌러서 펼치기)
`/init`은 `CLAUDE.md` 초안을 자동으로 만드는 명령입니다. 코드를 분석해서 빌드 명령, 테스트 방법, 프로젝트에서 따르는 관례를 찾아 적습니다.[^init] 우리 메모 폴더에는 그런 내용이 없으니 직접 쓰는 편이 쉽습니다. 이 가이드에서도 실행해 보지 않았습니다. 나중에 코드 프로젝트를 다룰 때 써 보세요.
:::

::::

<Quiz id="ch808-make" />

## /memory와 자동 메모리

회의록을 몇 번 고치다 보면 "내가 알려 준 방식을 다음에도 참고해 주면 좋겠다"는 생각이 듭니다. 그런데 내가 파일에 쓴 규칙과 Claude가 스스로 남긴 메모는 같은 것일까요?

CLAUDE.md는 내가 쓰는 지침입니다. 반면 Claude가 내가 고쳐 준 내용이나 선호하는 방식을 보고 스스로 적는 메모도 있어요. 이것을 자동 메모리라고 합니다.

둘 다 다음 작업에 참고할 내용이지만, 누가 적었는지가 다릅니다. 카페 회의록에서 늘 지켜야 할 형식이라면 내가 직접 지침에 적는 편이 분명해요.

**자동 메모리는 Claude가 쓰고, 늘 지킬 규칙은 내가 CLAUDE.md에 적습니다.**

세션 안에서 `/memory`를 입력하면 지침 파일 목록이 나옵니다.[^memory]

```text
  ❯ Auto-memory  true

  ❯ Project instructions   Checked in at ./CLAUDE.md
    User instructions      Saved in ~/.claude/CLAUDE.md
    Open auto-memory folder
```

::: details 자세히 읽기 (눌러서 펼치기)

첫 줄의 **자동 메모리**(Auto memory)는 내가 고쳐 준 내용이나 선호하는 방식을 보고 Claude가 스스로 적는 메모입니다. `CLAUDE.md`는 내가 쓰고, 자동 메모리는 Claude가 씁니다. 로컬 세션에서는 기본으로 켜져 있습니다.[^memory]

:::

자동 메모리는 프로젝트마다 `~/.claude/projects/<project>/memory/` 폴더에 저장됩니다. 일반 마크다운 파일이어서 언제든 고치거나 지울 수 있습니다. 끄고 싶으면 `/memory` 안의 켜기·끄기 스위치를 쓰세요.[^memory]

::: details 자세히 읽기 (눌러서 펼치기)

"기억해 줘"라고 말하면 자동 메모리에 저장합니다.[^memory] 다만 이 폴더에서 늘 지켜야 할 규칙이라면 `CLAUDE.md`에 직접 적으세요. 내가 직접 쓰면 어떤 규칙을 적었는지 분명히 알 수 있습니다.

:::

<Quiz id="ch808-memory" />

## settings.json 세 위치

설정을 하나 바꾸려는데, 다른 프로젝트까지 영향을 받을까 신경 쓰입니다. 이 프로젝트에서 나만 쓰려면 어디에 적어야 할까요?

Claude Code의 동작을 바꾸는 settings.json은 두는 위치에 따라 적용 범위가 달라집니다. 내 모든 프로젝트에 쓸 수도 있고, 같은 폴더에서 일하는 사람들과 함께 쓸 수도 있어요.

이 프로젝트에서 나에게만 적용하려면 .claude/settings.local.json에 적습니다. 아래 표에서 세 위치를 나란히 살펴보세요.

**설정 파일은 누구에게, 어느 프로젝트까지 적용할지를 생각해서 고릅니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**settings.json**은 Claude Code의 동작을 바꾸는 설정 파일입니다.[^settings] 내용은 JSON 형식으로 씁니다. JSON에서는 항목 이름과 값을 정해진 형식에 맞춰 적습니다. [7장](07-permissions-undo.md)에서 만든 거부 규칙도 이 파일에 들어 있습니다. 파일을 두는 곳은 세 군데입니다.[^settings]

:::

| 파일 | 적용 범위 |
|---|---|
| `~/.claude/settings.json` | 내 컴퓨터의 모든 프로젝트 |
| `.claude/settings.json` | 이 폴더에서 일하는 모두 |
| `.claude/settings.local.json` | 나만, 이 프로젝트에서만 |

같은 설정이 여러 곳에 있으면 표에서 적용 범위가 좁은 쪽을 따릅니다.[^settings][^managed] 예를 들어 첫째 줄 파일과 셋째 줄 파일의 설정이 다르면 셋째 줄(나만, 이 프로젝트에서만)을 따릅니다.

다만 거부 규칙은 예외입니다. 어느 단계에서든 거부한 도구는 다른 단계에서 허용할 수 없습니다.[^permissions]

- 저장하면 대부분은 재시작하지 않아도 실행 중인 세션에 반영됩니다.[^settings]
- 어떤 파일을 읽어 왔는지는 `/status`의 Setting sources 줄에서 확인합니다.[^settings]
- 마지막 항목 뒤에는 쉼표를 붙일 수 없고, 주석도 쓸 수 없습니다.[^json-rule] 직접 고친 뒤 설정이 적용되지 않으면 쉼표부터 확인해 보세요.

```text
틀린 예: { "deny": ["Read(./비밀/**)"], }
맞는 예: { "deny": ["Read(./비밀/**)"] }
```

틀린 예는 `]` 뒤에 쉼표가 남아 있습니다.

<Quiz id="ch808-settings" />

## .claude 폴더 구조

Claude Code가 쓰는 폴더 구조를 펼쳐 보니, 낯선 파일 이름이 여럿 보입니다. 카페 회의록 하나 정리하려다 외울 것이 갑자기 늘어난 느낌이에요.

이 파일을 전부 알아야 할까요? 처음에는 대부분 CLAUDE.md와 settings.json만 고치면 됩니다.

회의록을 어떤 형식으로 쓸지는 CLAUDE.md에 적으세요. Claude Code의 동작을 바꾸는 설정은 settings.json에 넣으면 됩니다.

나머지 폴더는 필요해졌을 때 살펴봐도 괜찮습니다. 지금은 내가 바꾸려는 것이 글로 적은 지침인지, 프로그램 설정인지 구별해 보세요.

**처음에는 CLAUDE.md와 settings.json의 역할부터 익히면 됩니다.**

Claude Code는 프로젝트 폴더와 내 홈 폴더의 `~/.claude`에서 지침, 설정, 메모리를 읽습니다.[^folder] 이름이 점으로 시작하는 폴더는 평소에 숨겨져 있으므로 `ls -a`(PowerShell은 `ls -Force`)로 확인하세요.

```text
~/hello-ai-연습/터미널/        이 프로젝트
├── CLAUDE.md                  공유 지침
├── CLAUDE.local.md            나만 쓰는 지침
└── .claude/
    ├── settings.json          공유 설정
    ├── settings.local.json    나만 쓰는 설정
    ├── skills/                이 프로젝트의 스킬
    └── agents/                이 프로젝트의 서브에이전트

~/.claude/                     내 모든 프로젝트
├── CLAUDE.md, settings.json   개인 지침과 설정
├── skills/, agents/           개인 스킬과 서브에이전트
└── projects/                  대화 기록과 자동 메모리
```

::: details 자세히 읽기 (눌러서 펼치기)

`skills/`와 `agents/`는 [9장](09-skills-extensions.md)에서 배웁니다. 스킬은 이름으로 불러 쓰는 작업 설명서이고, 서브에이전트는 일부 작업을 따로 맡는 도우미입니다. 지금은 이런 폴더가 있다는 것만 알아 두세요.

모두 외울 필요는 없습니다. 대부분은 `CLAUDE.md`와 `settings.json`만 고치면 됩니다.[^folder]

:::

<Quiz id="ch808-folder" />

## 말로 하는 규칙과 강제되는 규칙

카페 회의록의 표 모양이 틀리면 다시 고치면 됩니다. 하지만 읽으면 안 되는 비밀 파일을 읽었다면, 답을 고친다고 없던 일이 되지는 않아요.

CLAUDE.md에 "비밀 폴더는 읽지 않는다"라고 써 두면 충분할까요?

그 말은 Claude가 무엇을 시도할지에 영향을 줍니다. 프로그램이 허용하는 범위까지 바꾸지는 못해요.

읽기를 막으려면 settings.json에 거부 규칙을 만들어야 합니다. 그 규칙에 따라 허용 여부를 정하는 것은 Claude Code 프로그램입니다.

**말투와 형식은 지침에 적고, 허용하면 안 되는 행동은 권한 규칙으로 막으세요.**

::: details 자세히 읽기 (눌러서 펼치기)

이 장에서 가장 중요한 부분입니다. 아래 두 줄은 비슷해 보이지만 작동하는 방식이 다릅니다.

:::

```text
CLAUDE.md 에 적기:     비밀 폴더는 읽지 않는다.
settings.json 에 적기: "deny": ["Read(./비밀/**)"]
```

`CLAUDE.md`에 적은 말은 Claude가 **무엇을 시도할지**에 영향을 줍니다. 하지만 Claude Code가 **무엇을 허용할지**는 바꾸지 못합니다. 권한 규칙을 강제로 지키게 하는 것은 모델이 아니라 Claude Code 프로그램입니다.[^permissions] 회사에 비유하면 `CLAUDE.md`는 업무 안내문이고, 권한 규칙은 출입문의 잠금장치입니다.

그래서 정말 중요한 금지 사항은 거부 규칙으로 정하세요.[^practice] 다음처럼 나누면 됩니다.

- 틀려도 다시 고치면 되는 일(말투, 형식)은 `CLAUDE.md`에 적습니다.
- 해서는 안 되는 일(비밀 파일 읽기)은 거부 규칙으로 막습니다.
- 매번 꼭 실행해야 하는 일이 있다면 [11장](11-hooks-statusline.md)의 훅을 씁니다. 훅은 정해진 순간마다 Claude Code가 자동으로 실행하는 명령입니다.[^hook]

<Quiz id="ch808-enforce" />

## 직접 해 보기

1. 터미널에서 위의 `CLAUDE.md`와 `notes` 폴더를 만들고 `claude -p`로 규칙을 물어보세요.
2. `claude`를 켜고 "@inbox/회의-2026-10-27-주간회의.txt 이 메모를 회의록으로 정리해 줘."라고 부탁해 보세요. 표를 쓰라고 말하지 않았는데도 표가 나오나요? 파일이 `notes`에 저장됐나요?
3. `/memory`와 `/status`를 열어 보고 Esc로 닫으세요.
4. `/exit`로 나온 뒤 터미널에서 `ls -a`(PowerShell은 `ls -Force`)로 `.claude` 폴더를 찾아보세요.

스스로 물어보세요. 새 세션에서도 규칙을 지켰나? 내 규칙 중 말로만 부탁해 두면 곤란한 것이 있나?

## 정리

- `CLAUDE.md`에는 Claude가 파일을 읽어도 알 수 없는 것만 적습니다. 규칙을 지켰는지 확인할 수 있도록 씁니다.
- `/init`은 코드 폴더를 바탕으로 초안을 만듭니다. 메모 폴더에서는 직접 쓰는 편이 쉽습니다.
- 자동 메모리는 Claude가 쓰며, `/memory`에서 확인하거나 끌 수 있습니다.
- `settings.json`은 세 위치에 둘 수 있고 적용 범위가 좁은 쪽을 따릅니다. 거부 규칙은 어느 위치에 있든 우선합니다.
- 말로 한 규칙은 무엇을 시도할지에 영향을 주고, 권한 규칙은 무엇을 허용할지 정합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| CLAUDE.md | 클로드 엠디 | Claude가 계속 참고하도록 내가 쓰는 지침 파일 |
| Auto memory | 오토 메모리 | Claude가 스스로 적는 메모 |
| settings.json | 세팅스 제이슨 | 동작을 바꾸는 설정 파일 |

<ChapterDone :chapter="808" />

다음 장: [9장. 스킬과 확장](09-skills-extensions.md)

[^claudemd]: Claude Code 공식 문서, 「How Claude remembers your project」. "CLAUDE.md files: instructions you write to give Claude persistent context." / "Claude Code loads `CLAUDE.md` and `CLAUDE.local.md` from your current working directory and every directory above it." / "target under 200 lines per CLAUDE.md file." / "Personal preferences for all projects" https://code.claude.com/docs/en/memory (확인일 2026-11-06)
[^practice]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Only write down what Claude can't find by reading the repo, or what it would otherwise spend time rediscovering every session." / "Claude reads the repo itself. Only write down what isn't in there." / "Current ones follow a plainly worded line, and piling on emphasis mostly makes Claude over-apply the rule." / "anything that matters belongs in a deny rule." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^skill-procedure]: Claude Code 공식 문서, 「Extend Claude with skills」. "Create a skill when you keep pasting the same instructions, checklist, or multi-step procedure into chat, or when a section of CLAUDE.md has grown into a procedure rather than a fact." https://code.claude.com/docs/en/skills (확인일 2026-11-06)
[^init]: Claude Code 공식 문서, 「How Claude remembers your project」. "Run `/init` to generate a starting CLAUDE.md automatically." / "Claude analyzes your codebase and creates a file with build commands, test instructions, and project conventions it discovers." https://code.claude.com/docs/en/memory (확인일 2026-11-06)
[^memory]: Claude Code 공식 문서, 「How Claude remembers your project」. "The `/memory` command lists your CLAUDE.md, CLAUDE.local.md, and other memory file locations across user and project scopes." / "Auto memory: notes Claude writes itself based on your corrections and preferences" / "Auto memory is on by default in local sessions." / "Each project gets its own memory directory at `~/.claude/projects/<project>/memory/`." / "Auto memory files are plain markdown you can edit or delete at any time." / "To toggle it, open `/memory` in a session and use the auto memory toggle" / "Claude saves it to auto memory." https://code.claude.com/docs/en/memory (확인일 2026-11-06)
[^settings]: Claude Code 공식 문서, 「Settings files and precedence」. "Settings are the JSON keys that change how Claude Code behaves" / "You, in every project on this machine" / "Everyone working in the folder that contains it. In a git repository, commit it so teammates get it" / "You, in this one project only." / "When the same key appears in more than one place, Claude Code uses the value from the highest level that sets it." / "Settings precedence, highest first: managed settings, command line, project local, shared project, user." / "Claude Code watches your settings files and reloads them when they change, so it applies most edits to the running session without a restart" / "Run `/status` inside Claude Code to see which settings sources are active." https://code.claude.com/docs/en/settings (확인일 2026-11-06)
[^permissions]: Claude Code 공식 문서, 「Configure permissions」. "If a tool is denied at any level, no other level can allow it." / "Instructions in your prompt or `CLAUDE.md` shape what Claude tries to do, but they don't change what Claude Code allows." / "Permission rules are enforced by Claude Code, not by the model." https://code.claude.com/docs/en/permissions (확인일 2026-11-06)
[^json-rule]: Claude Code 공식 문서, 「Automate actions with hooks」. "Verify your JSON is valid: trailing commas and comments aren't allowed" https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^managed]: 회사 컴퓨터라면 관리자가 정한 설정(managed settings)이 이 셋보다 먼저입니다. 근거는 같은 문서의 "Settings precedence, highest first: managed settings, command line, project local, shared project, user."입니다. https://code.claude.com/docs/en/settings (확인일 2026-11-06)
[^folder]: Claude Code 공식 문서, 「Explore the .claude directory」. "Claude Code reads instructions, settings, skills, subagents, and memory from your project directory and from `~/.claude` in your home directory." / "Most users only edit `CLAUDE.md` and `settings.json`." https://code.claude.com/docs/en/claude-directory (확인일 2026-11-06)
[^hook]: Claude Code 공식 문서, 「Output styles」. "For something that has to happen every time, such as formatting after each edit or blocking a command, use a hook." https://code.claude.com/docs/en/output-styles (확인일 2026-11-06)
