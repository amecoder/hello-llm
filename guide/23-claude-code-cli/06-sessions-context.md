# 6장. 세션과 맥락

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 대화는 폴더별로 저장되어 언제든 다시 열 수 있습니다. 대화가 길어지면 `/compact`로 줄이고, 다른 일로 넘어가면 `/clear`로 비웁니다.

어제 하던 일을 오늘 이어 가려면 어떻게 해야 할까요? 대화가 길어져 답이 엉뚱해질 때는 어떻게 하면 좋을까요? 이 장에서는 이 두 가지를 다룹니다.[^run]

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 세션이란

어제 회의 메모를 정리하다가 퇴근했습니다. 오늘 Claude를 켜고 이어서 정리해 달라고 하면, 어제 하던 일을 알까요?

그냥 새로 켜면 지난 대화 없이 시작합니다. 어제 대화가 사라진 것은 아니에요. 저장된 대화를 직접 열어야 이어 갈 수 있습니다.

대화는 작업하던 폴더에 묶여 저장됩니다. 기본 목록에도 그 폴더에서 나눈 대화만 나오니, 먼저 어제 쓰던 폴더로 가야 해요.

이렇게 저장된 대화 한 묶음을 "세션"이라고 부릅니다. 이 장의 명령도 모두 연습 폴더로 이동한 뒤에 입력하세요. 이동하는 방법은 바로 아래에 있습니다.

**어제 일을 이어 가려면, 같은 폴더에서 지난 대화를 다시 여세요.**

::: details 자세히 읽기 (눌러서 펼치기)

`claude`를 켜고 나눈 대화는 프로젝트 폴더에 묶여 저장됩니다. 이렇게 저장된 대화 한 묶음을 **세션**(Session)이라고 부릅니다.[^session-names]

여기서 중요한 말은 "폴더에 묶여"입니다. 기본 목록에는 그 폴더에서 나눈 대화만 나오기 때문입니다. 그래서 이 장의 명령은 모두 터미널에서 연습 폴더로 이동한 뒤에 입력합니다.

:::

```bash
cd ~/hello-ai-연습/터미널
```

::: details 자세히 읽기 (눌러서 펼치기)

새로 `claude`를 켜면 이전 대화 없이 새 세션을 시작하므로 Claude는 지난 대화를 모릅니다.[^fresh] 어제 이야기를 이어 가려면 지난 세션을 직접 열어야 합니다.

:::

<Quiz id="ch806-session" />

## 이름 붙이고 다시 열기

며칠 뒤, 지난주 회의에서 정한 일을 다시 확인하려고 합니다. 대화 목록을 열었는데 비슷한 제목이 여럿이면 어느 것을 골라야 할지 망설이게 되지요.

회의를 정리할 때 알아볼 만한 이름을 붙여 두면 어떨까요? "주간회의-정리"처럼 내가 기억할 이름이면 됩니다.

대화 안에서 `/rename 주간회의-정리`를 입력해 보세요. 나중에 같은 폴더의 터미널에서 `claude -r 주간회의-정리`를 입력하면 그 대화를 다시 열 수 있습니다.

**며칠에 걸쳐 할 일에는, 다시 찾을 수 있는 이름을 붙여 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

며칠에 걸쳐 할 일이라면 세션에 이름을 붙여 두세요.[^rename-tip] 나중에 찾기가 쉬워집니다. 세션 안에서 이렇게 입력합니다.

```text
❯ /rename 주간회의-정리
  ⎿  Session renamed to: 주간회의-정리
```

이름을 안 붙여도 괜찮습니다. Claude Code가 첫 요청을 요약해서 제목을 만들어 줍니다.[^session-names]

:::

지난 대화를 다시 여는 방법은 세 가지입니다. 모두 `/exit`로 나온 뒤 터미널에서 입력합니다.

| 명령 | 언제 쓰나 |
|---|---|
| `claude -c` | 이 폴더의 가장 최근 대화 열기[^continue-resume] |
| `claude -r` | 목록에서 고르기[^continue-resume] |
| `claude -r 주간회의-정리` | 이름으로 바로 열기[^continue-resume] |

방금 끝낸 대화라면 `claude -c`가 가장 빠릅니다. 이어 갈 대화가 없는 폴더에서 입력하면 `No conversation found to continue`라고 알려 주고 끝납니다.[^no-conversation] 이 안내가 보이면 폴더부터 확인해 보세요. `pwd`를 입력하면 지금 어느 폴더에 있는지 알 수 있습니다.

며칠 전 대화라면 `claude -r`로 목록을 여세요. 이렇게 보입니다.

```text
  Resume session
  ╭──────────────────────────────────────────────────────────────────────────────────────────────╮
  │ ⌕ Search…                                                                                    │
  ╰──────────────────────────────────────────────────────────────────────────────────────────────╯
    터미널

  ❯ 주간회의-정리
    4 seconds ago · HEAD · 320.7KB

    Ctrl+A to show all projects · Ctrl+B to only show current branch · Space to preview · Ctrl+R
    to rename · Type to search · Esc to cancel
```

위아래 화살표로 대화를 고르고 Enter를 누르면 열립니다. 여기서는 두 군데만 보면 됩니다.

- **`❯` 줄**: 지금 고른 대화의 이름입니다.
- **그 아래 줄**: 언제 나눈 대화인지(`4 seconds ago`)와 크기(`320.7KB`)를 보여 줍니다. 가운데 `HEAD`는 무시해도 됩니다.

맨 아래 두 줄은 사용할 수 있는 키를 안내합니다. 글자를 입력하면 검색되고, Space를 누르면 미리 볼 수 있습니다. Ctrl+R은 이름 바꾸기, Esc는 취소이며 나머지 키는 지금 쓰지 않아도 됩니다.

이미 `claude` 안에 있다면 `/resume`을 입력하세요. 같은 목록이 열립니다.[^session-names] 대화를 다시 열면 같은 세션에 새 메시지가 이어서 쌓입니다.[^same-session]

<Quiz id="ch806-resume" />

## 맥락 창이란

회의 메모를 하나 읽힌 뒤, 지난달 회의록도 읽혔습니다. 내가 직접 쓴 말은 몇 줄뿐인데, Claude가 참고할 내용도 그만큼 적을까요?

그렇지는 않습니다. 읽힌 파일 내용도 함께 들어가요. 명령을 실행했다면 그 결과도 들어갑니다.

이렇게 Claude가 지금 보고 참고할 수 있는 전체 범위를 "맥락 창"이라고 부릅니다. 이 공간이 차면 대화를 자동으로 줄이는데, 초반에 부탁한 내용이 빠질 수도 있어요.

오래 지켜야 할 규칙은 프로젝트 규칙을 적는 파일인 `CLAUDE.md`에 남겨 두세요.

**Claude가 참고하는 공간에는 내 말뿐 아니라 읽은 파일과 명령의 결과도 들어갑니다.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude가 지금 보고 참고할 수 있는 내용 전체를 **맥락 창**(Context window)이라고 합니다. 책상 위에 펼쳐 놓은 자료라고 생각하면 쉽습니다.

책상 위에는 내가 보낸 말만 있는 것이 아닙니다. 대화 기록, Claude가 읽은 파일 내용, 명령을 실행한 결과도 함께 놓여 있습니다. `CLAUDE.md`에 적어 둔 규칙, Claude가 스스로 남긴 자동 메모리, 불러온 스킬, 시스템 지시도 들어 있습니다.[^window] `CLAUDE.md`와 자동 메모리는 8장, 스킬은 9장에서 배우니 지금은 이름만 알아 두세요.

이 공간에 들어가는 글의 양은 **토큰**(Token)으로 셉니다. AI가 글을 잘게 나눠 세는 단위인데, 단어 하나가 한 조각이 되기도 하고 여러 조각으로 나뉘기도 합니다([1단계 1장](../00-common/01-what-is-llm.md)에서 본 그 조각입니다). 긴 파일을 하나 읽히면 그만큼 많은 토큰이 책상 위 자리를 차지합니다.

대화가 길어져 공간이 차면 Claude Code가 대화를 자동으로 압축합니다. 다만 이 과정에서 대화 초반에 준 지시는 잊힐 수 있습니다.[^works-context] 처음에 "표로 써 줘"라고 말했는데 어느 순간 표가 사라졌다면 이런 경우일 수 있습니다.

그래서 오래 지켜야 할 규칙은 대화로만 말하지 말고 `CLAUDE.md`에 적어 두세요. 프로젝트에서 지킬 규칙을 적는 파일입니다.[^works-context] 만드는 법은 [8장](08-memory-settings.md)에서 다룹니다.

:::

<Quiz id="ch806-window" />

## 맥락을 다루는 세 명령

회의록을 오래 다듬다 보니 답이 엉뚱해졌습니다. 회의록을 아직 다 못 끝냈는데, 지금까지 나눈 말을 모두 비워도 될까요?

같은 일을 계속한다면 필요한 내용을 남기며 줄이는 편이 좋습니다. `/compact` 뒤에 남길 내용을 적어 보세요. 회의록 형식처럼 계속 필요한 내용이 요약에서 빠질 일이 줄어듭니다.

회의록을 끝내고 전혀 다른 일을 시작한다면 `/clear`로 비우면 됩니다. 이전 대화는 저장되어 있어 `/resume`으로 돌아갈 수 있어요.

**같은 일을 이어 가면 요약해서 줄이고, 다른 일을 시작하면 비워 주세요.**

::: details 자세히 읽기 (눌러서 펼치기)

처음부터 신경 쓸 필요는 없습니다. 답이 엉뚱해졌다 싶을 때 이 세 가지 명령을 떠올리면 됩니다.

:::

**`/context` — 얼마나 찼는지 보기.** 맥락 창이 얼마나 찼는지 격자에 색을 채워 보여 줍니다.[^context-grid] 어떤 내용이 공간을 얼마나 차지하는지 보여 주고, 개선할 점도 제안합니다.[^context-doc] 결과는 대화 안에 글로 나오므로 따로 닫을 필요 없이 이어서 입력하면 됩니다.

**`/compact` — 요약해서 줄이기.** 지금까지의 대화를 요약해서 공간을 비웁니다.[^compact-cmd] 명령 뒤에 무엇을 남길지 적을 수도 있습니다.[^context-doc] 이렇게 적어 두면 필요한 내용이 요약에서 빠질 일이 줄어듭니다.

```text
아쉬운 예: /compact
나은 예:   /compact 회의록 형식에 대해 정한 내용만 남겨 줘
```

대화가 거의 없을 때 입력하면 줄일 것이 없다고 알려 줍니다.

```text
❯ /compact
  ⎿  Not enough messages to compact.
```

대화가 쌓인 뒤에 입력하면 내용을 줄이고 `Compacted (ctrl+o to see full summary)`라고 알려 줍니다.

**`/clear` — 비우고 새로 시작하기.** 맥락을 비우고 새 대화를 시작합니다. 이전 대화는 저장되어 있어서 `/resume`으로 돌아갈 수 있습니다.[^compact-cmd] 관련 없는 일로 넘어갈 때 쓰면 오래된 대화가 다음 작업에 필요한 파일의 자리를 차지하지 않습니다.[^context-doc]

::: details 자세히 읽기 (눌러서 펼치기)

둘 중 무엇을 쓸지 헷갈린다면 스스로 이렇게 물어보세요.

- 같은 일을 계속하나? 그러면 `/compact`.
- 다른 일로 넘어가나? 그러면 `/clear`.

:::

![답이 흐려졌다 싶으면 /context로 맥락이 얼마나 찼는지 본다. 같은 일을 계속하면 /compact로 요약해서 줄이고, 다른 일로 넘어가면 /clear로 비우고 새로 시작한다. 이전 대화는 /resume 으로 돌아갈 수 있다](assets/ch806-compact-or-clear.svg)

::: details 자세히 (눌러서 펼치기)
`/clear`를 쓰면 같은 이름의 세션이 둘이 될 수 있습니다. 이때 `claude -r 이름`을 입력하면 그 이름이 붙은 세션 목록이 나옵니다. 시간과 크기를 보고 고르면 됩니다.
:::

한 가지 요령이 더 있습니다. 두 번 고쳐 말해도 답이 계속 빗나가면 세 번째로 고쳐 말하지 마세요. `/clear`로 비우고 요청을 더 잘 써서 다시 시작하는 편이 낫습니다.[^two-corrections] 이렇게 하면 앞서 잘못 시도한 내용이 대화에 남지 않기 때문입니다.

대화가 너무 길어지면 이런 안내가 뜰 수 있습니다.

```text
Context limit reached · /compact or /clear to continue
```

당황하지 않아도 됩니다.[^context-limit] 안내에 적힌 대로 둘 중 하나를 입력하면 됩니다.

<Quiz id="ch806-manage" />

## 대화 기록은 내 컴퓨터에 남습니다

지난 대화를 다시 열 수 있어 편리합니다. 그런데 회사에서 여럿이 쓰는 컴퓨터라면, 그 대화가 어디에 남는지도 생각해 봐야겠지요.

대화 기록은 내 컴퓨터에 암호를 걸지 않은 글로 남습니다. 이렇게 누구나 읽을 수 있는 글을 "평문"이라고 합니다. 기록의 기본 보관 기간은 30일입니다.

내가 직접 입력한 말만 남는 것도 아니에요. Claude가 도구로 읽은 파일 내용도 기록에 남을 수 있습니다. 비밀번호가 든 파일이라면, 대화창에 붙여 넣지 않았어도 안심할 수는 없어요.

**비밀이 든 파일은 읽히지 마세요. 읽은 내용도 대화 기록에 남을 수 있습니다.**

세션을 다시 열 수 있는 것은 기록이 내 컴퓨터에 저장되기 때문입니다. 대화 기록은 `~/.claude/projects/` 폴더에 평문으로 저장됩니다. 평문은 암호를 걸지 않아 누구나 읽을 수 있는 글이라는 뜻입니다. 대화 기록의 기본 보관 기간은 30일입니다.[^local-history]

::: details 자세히 읽기 (눌러서 펼치기)

여기에는 내가 입력한 말뿐 아니라 도구로 읽거나 처리한 내용도 남습니다. 파일 내용, 명령을 실행한 결과, 붙여 넣은 글이 여기에 들어갑니다.[^transcript]

:::

그러니 다음 두 가지를 기억해 두세요.

- 비밀번호나 인증 정보가 든 파일은 Claude에게 읽히지 마세요. 읽는 순간 기록에도 남을 수 있습니다.
- 다른 사람과 같이 쓰는 컴퓨터라면 이 폴더가 있다는 것을 기억해 두세요.

[7장](07-permissions-undo.md)에서는 Claude가 파일을 아예 읽지 못하게 막는 연습을 해 봅니다.

::: details 자세히 (눌러서 펼치기)
- 한 프로젝트의 기록을 지우는 `claude purge` 명령도 있습니다.[^purge] 되돌리기 어려우니 연습 삼아 실행하지는 마세요. 이 가이드에서도 실행하지 않았습니다.
- 서버 쪽 보관 기간은 [13장](13-cost-safety-trouble.md)에서 다룹니다.
:::

<Quiz id="ch806-history" />

## 직접 해 보기

연습 폴더 `~/hello-ai-연습/터미널`에서 해 보세요.

1. `claude`를 켜고 이렇게 물어보세요.

   ```text
   @inbox/회의-2026-10-27-주간회의.txt 이 메모에서 결정된 일을 두 줄로 알려 줘.
   ```

2. `/rename 주간회의-정리`로 이름을 붙이고 `/exit`로 나옵니다.
3. 터미널에서 `claude -c`로 다시 열고 "방금 내가 뭘 물어봤지?"라고 물어보세요. 앞 대화를 기억하면 잘 이어진 것입니다.
4. `/exit`로 나온 뒤 터미널에서 `claude -r`을 입력합니다. 목록에서 `주간회의-정리`를 찾아 Enter로 여세요.
5. `/context`를 입력해서 무엇이 공간을 차지하는지 보세요.
6. `/compact 결정된 일만 남겨 줘`를 입력합니다. 대화가 짧아서 줄일 것이 없다는 안내가 나와도 괜찮습니다.
7. `/clear`로 비운 뒤 "방금 내가 뭘 물어봤지?"라고 다시 물어보세요. 모른다고 답하면 맥락이 비워진 것입니다. `/resume`으로 앞 세션을 다시 찾아보세요.

스스로 물어보세요. 어제 대화를 찾아 이어 갈 수 있겠나? 언제 `/compact`를 쓰고 언제 `/clear`를 쓸지 말할 수 있나?

## 정리

- 세션은 폴더에 묶여 저장된 대화입니다. 새로 켜면 지난 대화를 모릅니다.
- `/rename`으로 이름을 붙이고, `claude -c`나 `claude -r`로 다시 엽니다.
- 맥락 창에는 대화뿐 아니라 파일 내용과 명령을 실행한 결과도 들어갑니다.
- 자동 압축 뒤에는 초반 지시가 잊힐 수 있으니 오래 지킬 규칙은 `CLAUDE.md`에 적어 두세요.
- 같은 일을 이어 가면 `/compact`, 다른 일로 넘어가면 `/clear`를 씁니다.
- 대화 기록은 내 컴퓨터에 평문으로 남으며, 기본 보관 기간은 30일입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Session | 세션 | 폴더에 묶여 저장된 대화 |
| Context window | 컨텍스트 윈도 | Claude가 지금 보고 참고할 수 있는 내용 전체 |
| Token | 토큰 | AI가 글을 잘게 나눠 세는 단위 |
| Compact | 컴팩트 | 대화를 요약해 공간을 비우는 일 |
| Plaintext | 플레인텍스트 | 암호를 걸지 않은 평문 |

<ChapterDone :chapter="806" />

다음 장: [7장. 허락과 되돌리기](07-permissions-undo.md)

[^run]: 이 장의 화면은 2026년 11월 6일 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다.
[^session-names]: Claude Code 공식 문서, 「Manage sessions」. "A session is a saved conversation tied to a project directory." / "if you don't name a session, Claude Code generates a session title for it." / "Run `/resume` inside a session, or `claude --resume` with no arguments, to open the interactive session picker." https://code.claude.com/docs/en/sessions (확인일 2026-11-06)
[^fresh]: Claude Code 공식 문서, 「How Claude Code works」. "Each new session starts with a fresh context window, without the conversation history from previous sessions." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-06)
[^rename-tip]: Claude Code 공식 문서, 「Best practices for Claude Code」. "for work that spans several days, `/rename oauth-migration` in the session names it" https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^continue-resume]: Claude Code 공식 문서, 「CLI reference」. "Load the most recent conversation in the current directory" / "Resume a specific session by ID or name, or show an interactive picker to choose a session." https://code.claude.com/docs/en/cli-reference (확인일 2026-11-06)
[^no-conversation]: Claude Code 공식 문서, 「Common workflows」. "it prints `No conversation found to continue` and exits." https://code.claude.com/docs/en/common-workflows (확인일 2026-11-06)
[^same-session]: Claude Code 공식 문서, 「How Claude Code works」. "Resuming a session with `claude --continue` or `claude --resume` reopens it under the same session ID and appends new messages to the existing conversation." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-06)
[^window]: Claude Code 공식 문서, 「How Claude Code works」. "Claude's context window holds your conversation history, file contents, command outputs, CLAUDE.md, auto memory, loaded skills, and system instructions." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-06)
[^works-context]: Claude Code 공식 문서, 「How Claude Code works」. "Claude compacts automatically, but instructions from early in the conversation can get lost." / "Put persistent rules in CLAUDE.md, and run `/context` to see what's using space." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-06)
[^context-grid]: Claude Code 공식 문서, 「Commands」. "Visualize current context usage as a colored grid." https://code.claude.com/docs/en/commands (확인일 2026-11-06)
[^context-doc]: Claude Code 공식 문서, 「Explore the context window」. "run `/context` for a live breakdown by category with optimization suggestions, including which CLAUDE.md and auto memory files loaded." / "run `/compact` with instructions, like `/compact focus on the auth bug fix`, before starting a long new task." / "Old conversation crowds out the files you need next and costs tokens on every message." https://code.claude.com/docs/en/context-window (확인일 2026-11-06)
[^compact-cmd]: Claude Code 공식 문서, 「Commands」. "Free up context by summarizing the conversation so far." / "Start a new conversation with empty context." / "Resume the previous conversation with `/resume`" https://code.claude.com/docs/en/commands (확인일 2026-11-06)
[^two-corrections]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Watch the first minute, press `Esc` the moment Claude drifts, and after two failed corrections run `/clear` and write a better prompt instead of a third." https://code.claude.com/docs/en/best-practices (확인일 2026-11-06)
[^context-limit]: Claude Code 공식 문서, 「Error reference」. "Context limit reached · /compact or /clear to continue" https://code.claude.com/docs/en/errors (확인일 2026-11-06)
[^local-history]: Claude Code 공식 문서, 「Data usage」. "Claude Code clients store session transcripts locally in plaintext under `~/.claude/projects/` for 30 days by default to enable session resumption." https://code.claude.com/docs/en/data-usage (확인일 2026-11-06)
[^transcript]: Claude Code 공식 문서, 「Explore the .claude directory」. "Anything that passes through a tool is written to a transcript on disk: file contents, command output, pasted text." https://code.claude.com/docs/en/claude-directory (확인일 2026-11-06)
[^purge]: Claude Code 공식 문서, 「Explore the .claude directory」. "Run `claude purge` to delete the state Claude Code holds for one project." https://code.claude.com/docs/en/claude-directory (확인일 2026-11-06)
