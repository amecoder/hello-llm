# 11장. 훅과 화면 맞춤

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 훅(Hook)은 정해진 순간마다 **Claude Code가 직접** 실행하는 명령입니다. AI가 기억해서 하는 일이 아니므로, 꼭 해야 할 일에 씁니다.

리눅스는 컴퓨터를 움직이는 기본 프로그램입니다. 이 장의 화면은 2026년 11월 6일 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다.

파일이 바뀔 때마다 기록을 남겨 보겠습니다. 화면 아래 상태 줄과 답변 말투도 내게 맞춥니다.

## 훅이란

가게에는 문이 열릴 때마다 울리는 종이 있습니다. 누군가 매번 기억해서 종을 울릴 필요는 없습니다. Claude Code에도 어떤 일이 일어날 때마다 할 일을 정해 둘 수 있습니다.

컴퓨터에 일을 시키는 셸 명령을 미리 적어 둡니다. 그러면 Claude Code가 정해진 순간마다 실행합니다. 이 명령을 **훅**이라고 합니다. 그래서 Claude가 기억해서 해 주길 바랄 필요가 없습니다.[^hook-what]

[8장](08-memory-settings.md)에서 배운 규칙 파일 CLAUDE.md와 비교해 보세요.

- **아쉬운 예**: CLAUDE.md에 "파일을 바꾸면 변경기록.txt에 한 줄 남겨 줘"라고 적습니다. Claude가 이 규칙을 지켜야 하므로 빠뜨릴 수 있습니다.
- **나은 예**: 같은 일을 훅으로 만듭니다. Claude Code가 파일을 바꾼 뒤마다 명령을 실행합니다.

매번 반드시 해야 하는 일에는 훅을 쓰세요.[^every-time] 하지만 모든 규칙을 훅으로 옮길 필요는 없습니다. 말투나 문서 모양은 CLAUDE.md로 충분합니다. 훅은 "빠지면 곤란한 일"에만 쓰세요.

<Quiz id="ch811-what" />

## 변경기록 훅 만들기

설정 파일에 `hooks` 칸을 더하면 훅을 만들 수 있습니다.[^hook-add] 여기서는 프로젝트 설정 파일 `.claude/settings.json`에 넣습니다. [7장](07-permissions-undo.md)에서 읽지 못하게 막는 규칙을 넣었던 파일입니다.

손으로 고치면 쉼표 하나만 잘못 써도 틀립니다. 그래서 파일 전체를 아래 내용으로 바꿉니다. 7장의 거부 규칙도 들어 있으니 사라지지 않습니다.

먼저 `/exit`를 입력해 Claude Code에서 나옵니다. 글로 명령을 적는 화면인 터미널로 돌아옵니다. 연습 폴더에서 아래 내용을 통째로 붙여 넣으세요. 아직 실행되지 않았다면 Enter 키를 한 번 더 누릅니다. Enter는 입력한 명령을 실행하는 키입니다.

낯선 칸 이름을 지금 다 알 필요는 없습니다. 크게 셋으로 나뉩니다.

- `permissions`: 7장에서 만든 거부 규칙
- `hooks`: 이번에 만드는 변경기록 훅
- `statusLine`: 화면 아래 상태 줄

자세한 뜻은 상자 아래에서 하나씩 풉니다.

```bash
cat > .claude/settings.json <<'EOF'
{
  "permissions": {
    "deny": ["Read(./비밀/**)"]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          { "type": "command", "command": "date '+%F %T 파일이 바뀌었습니다' >> 변경기록.txt" }
        ]
      }
    ]
  },
  "statusLine": { "type": "command", "command": "echo 모퉁이 카페 정리 중" }
}
EOF
```

Windows PowerShell은 터미널에서 적은 명령을 읽고 실행하는 프로그램입니다. Windows PowerShell을 쓰고 있다면 `notepad .claude\settings.json`을 입력합니다. 메모장이 열리면 원래 내용을 지웁니다. 위 상자에서 `cat`으로 시작하는 줄과 `EOF` 줄은 빼세요. 그 사이의 내용만 넣습니다. `Ctrl + S`는 Ctrl 키를 누른 채 S 키를 누르라는 뜻입니다. 이렇게 저장한 뒤 메모장을 닫습니다. 이 방법은 실행해 보지 않았습니다.

낯선 말을 하나씩 풀어 보겠습니다. 마지막의 `statusLine` 칸은 뒤의 「상태 줄」 절에서 봅니다.

- `PostToolUse`: Claude가 도구를 쓴 **뒤**라는 뜻입니다. 이미 끝난 일을 되돌리지는 못합니다. 도구를 쓰기 **전**에 끼어들어 막으려면 `PreToolUse`를 씁니다.[^post]
- `matcher`: 어떤 도구를 썼을 때 실행할지 정합니다. `Write|Edit`는 파일을 만드는 도구와 고치는 도구입니다. 여기서 `|`는 "또는"이라는 뜻입니다. Claude가 셸 명령으로 파일을 바꾸면 이 훅은 실행되지 않습니다.
- `command`: 실행할 명령입니다. 지금 날짜와 시각, 문장을 `변경기록.txt` 끝에 덧붙입니다. 명령을 나눠 보면 이렇습니다.
  - `date`: 지금 날짜와 시각을 찍는 명령입니다.
  - `'+%F %T 파일이 바뀌었습니다'`: 찍을 모양입니다. `%F` 자리에는 날짜(`2026-11-06`)가 들어갑니다. `%T` 자리에는 시각(`11:19:11`)이 들어갑니다.
  - `>> 변경기록.txt`: 결과를 그 파일 끝에 덧붙입니다. 10장의 `>`는 파일을 덮어쓰고, `>>`는 뒤에 이어 씁니다. 파일이 없으면 새로 만듭니다.

파일 전체를 바꾸는 대신 Claude에게 부탁해도 됩니다.[^ask-claude] 내 프로젝트의 다른 설정이 이미 있다면 이 방법이 낫습니다. `.claude` 폴더는 함부로 바꾸지 못하게 지키는 곳입니다. 그래서 허락을 묻는 창이 뜰 수 있습니다.[^protected]

```text
.claude/settings.json 에 훅을 추가해 줘. Claude가 Write나 Edit 도구를 쓴 뒤마다 아래 명령이 돌게 해 줘. 이미 있는 내용은 지우지 마.
date '+%F %T 파일이 바뀌었습니다' >> 변경기록.txt
```

이미 `hooks` 칸이 있다면 그 안에 하나 더 넣습니다. 통째로 바꾸지는 마세요.[^sibling] Windows에서는 이 훅을 실행해 보지 않았습니다. bash는 글로 적은 명령을 읽어 실행하는 프로그램입니다. 위의 `date` 명령은 bash에서 쓰는 방식으로 적었습니다. Windows PowerShell은 명령을 쓰는 방식이 다릅니다. 그래서 그대로 실행되지 않을 수 있습니다. 그럴 때는 Claude에게 내 환경에 맞게 바꿔 달라고 하세요.

이제 시험해 보겠습니다. `claude`를 켜고 이렇게 보냅니다.

```text
notes 폴더에 훅시험.md 를 만들고 "훅 시험" 한 줄만 적어 줘.
```

끝나면 `! cat 변경기록.txt`를 입력합니다. 맨 앞의 느낌표는 셸 명령을 실행하라는 표시입니다. cat은 파일 내용을 보여 주는 명령입니다. 실제로 실행했을 때는 이렇게 한 줄이 남았습니다.

```text
2026-11-06 11:19:11 파일이 바뀌었습니다
```

전체 설정 파일은 [11장-settings.json.txt](/practice/cli/results/11장-settings.json.txt)에서 볼 수 있습니다.

<Quiz id="ch811-log" />

## 훅 확인하기

Claude Code와 대화하는 동안 `/hooks`를 입력해 보세요. 훅이 들어 있는지 확인할 수 있습니다.[^hooks-menu] 이 화면은 **보기 전용**입니다. 여기서 훅을 만들거나 고칠 수는 없습니다. 화면에도 그렇게 적혀 있습니다.

```text
  Hooks
  1 hook on 1 event

  This menu is read-only. To add or change a hook, edit settings.json or ask Claude. Learn more

    PostToolUse  after tool execution
  ❯ [Project] date '+%F %T 파일이 바뀌었습니다' >> 변경기록.txt   Write|Edit · command

    All events

  Enter to view · Esc to close
```

훅이 실행되지 않으면 먼저 스스로 물어보세요. `/hooks`에 보이나? `PostToolUse` 아래에 있나?[^hooks-menu]

그래도 없다면 설정 파일을 쓰는 규칙을 살펴보세요. 이 파일은 JSON이라는 글자 형식으로 씁니다. **마지막 항목 뒤에 쉼표를 남기면 안 됩니다.** **설명을 덧붙이는 주석도 쓸 수 없습니다.**[^json] 앞의 상자로 다시 덮어쓰는 것이 가장 빠릅니다.

<Quiz id="ch811-check" />

## 남이 준 폴더의 훅

내가 직접 만든 연습 폴더라면 위험이 낮습니다. 조심할 것은 남에게 받은 폴더입니다.

남이 준 폴더에는 그 사람이 적은 훅이 있을 수 있습니다.[^hook-share] `claude -p`로 실행하면 주의가 필요합니다. 여기서 -p는 대화 화면을 열지 않고 답을 받은 뒤 끝내라는 표시입니다. 이 방식에서는 믿을 만한 폴더라고 답한 적이 없어도 훅이 실행됩니다.[^p-untrusted]

그러니 그 훅은 내 컴퓨터에서 내 계정으로 실행된다고 생각하는 편이 안전합니다. 받은 폴더는 Claude를 켜기 **전에** 설정 파일부터 읽어 보세요. 이는 공식 문서의 문장이 아니라 이 가이드의 판단입니다.

```bash
cat .claude/settings.json
```

`hooks`와 `statusLine` 칸에 무슨 명령이 있는지 보세요. 뜻을 모르겠으면 그 폴더 밖에서 채팅으로 물어보세요.

[9장](09-skills-extensions.md)의 기능을 더하는 도구인 플러그인도 조심해야 합니다. 컴퓨터가 할 일을 글로 적은 것이 코드입니다. 플러그인은 내 계정에 허용된 범위, 즉 내 권한으로 코드를 실행할 수 있습니다.[^plugin-run] 훅과 마찬가지로 살펴보세요.

<Quiz id="ch811-trust" />

## 상태 줄

게임 화면 아래에는 지금 상태를 알려 주는 글이 보이기도 합니다. Claude Code 화면 아래에도 내가 정한 글을 띄울 수 있습니다. 셸 명령을 적어 둔 글을 셸 스크립트라고 합니다. 이것을 실행하면 나온 글이 화면 아래에 보입니다. 이 줄을 **상태 줄**(Status line)이라고 합니다.[^status-what]

설정 파일에 `statusLine` 칸을 넣으면 됩니다.[^status-set] 앞에서 바꾼 설정에 이미 아래 줄이 들어 있습니다. 따로 고칠 것은 없습니다.

```json
"statusLine": { "type": "command", "command": "echo 모퉁이 카페 정리 중" }
```

실제로 실행하니 입력창 아래에 이렇게 보였습니다.

```text
  모퉁이 카페 정리 중
```

폴더를 믿을지 묻는 창에서 허락하기 전에는 상태 줄이 비어 있습니다.[^status-trust] 이 기능도 셸 명령을 실행하기 때문입니다. 그래서 훅과 같은 신뢰 규칙을 따릅니다. 앞 절에서 말한 주의도 그대로 지켜야 합니다.

`/statusline` 뒤에 원하는 모양을 말로 적어도 됩니다.[^status-nl] 이 기능은 이 가이드에서 실행해 보지 않았습니다.

<Quiz id="ch811-statusline" />

## 출력 스타일과 테마

처음부터 바꿀 필요는 없습니다. 필요할 때 꺼내 쓰세요. 이 둘은 이 가이드에서 실행해 보지 않았습니다. 아래는 공식 문서가 설명하는 내용입니다.

숙제 설명을 들을 때 결과부터 듣고 싶을 수 있습니다. Claude의 답변도 이런 식으로 맞출 수 있습니다. 이때 쓰는 설정을 **출력 스타일**(Output style)이라고 합니다. 이 설정은 Claude가 어떤 일을 맡아 답할지 정합니다. 답변의 말투와 모양도 정합니다. 그래서 한 번의 대화에서 모든 답변에 적용됩니다.

예를 들어 `Concise`는 결과부터 말합니다. 시작하는 말과 요약도 줄입니다.[^style-what]

```text
/output-style Concise
```

화면에 쓰는 색을 고르는 설정은 **테마**입니다. 글자가 잘 안 보이면 `/theme`을 입력하세요. 터미널에 맞는 색을 고를 수 있습니다.[^theme]

<Quiz id="ch811-style" />

## 직접 해 보기

1. `/exit`로 나와 터미널에서 설정 상자를 붙여 넣습니다.
2. `claude`를 켭니다. 입력창 아래에 `모퉁이 카페 정리 중`이 보이는지 봅니다.
3. `/hooks`를 입력합니다. `PostToolUse` 아래에 훅이 보이는지 확인합니다. 화면을 닫는 Esc 키를 누릅니다.
4. 훅시험 요청을 보냅니다. 끝나면 `! cat 변경기록.txt`로 한 줄이 늘었는지 봅니다.

스스로 물어보세요. 훅이 정말 실행됐나? Claude의 답만으로 판단하지 마세요. `변경기록.txt`를 직접 열어 보면 확인할 수 있습니다.

## 정리

- 훅은 Claude Code가 정해진 순간마다 실행하는 명령입니다. 꼭 해야 할 일에 씁니다.
- `/hooks`는 보기 전용입니다. 훅을 만들거나 고칠 때는 설정 파일을 바꿉니다.
- 설정 파일의 글자 형식인 JSON에는 끝 쉼표와 주석을 쓰지 않습니다.
- 남이 준 폴더는 켜기 전에 `.claude/settings.json`부터 읽습니다. 이는 이 가이드의 판단입니다.
- 상태 줄, 출력 스타일, 테마는 필요할 때만 바꿉니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Hook | 훅 | 정해진 순간마다 자동으로 실행하는 명령 |
| `PostToolUse` | 포스트 툴 유즈 | 도구를 쓴 뒤 |
| `PreToolUse` | 프리 툴 유즈 | 도구를 쓰기 전 |
| JSON | 제이슨 | 설정 파일에 쓰는 글자 형식 |
| Status line | 스테이터스 라인 (상태 줄) | 화면 아래에 명령의 결과를 보여 주는 줄 |
| Output style | 아웃풋 스타일 | 답변의 역할·말투·모양 묶음 |

<ChapterDone :chapter="811" />

다음 장: [12장. 동시 작업과 원격](12-parallel-remote.md)

[^hook-what]: Claude Code 공식 문서, 「Automate actions with hooks」. "Hooks are user-defined shell commands." / "Claude Code runs them at specific points in its lifecycle, which gives you deterministic control: certain actions always happen rather than relying on the LLM to choose to run them." https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^every-time]: Claude Code 공식 문서, 「Output styles」. "For something that has to happen every time, such as formatting after each edit or blocking a command, use a hook." https://code.claude.com/docs/en/output-styles (확인일 2026-11-06)
[^hook-add]: Claude Code 공식 문서, 「Automate actions with hooks」. "To create a hook, add a `hooks` block to a settings file." https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^post]: Claude Code 공식 문서, 「Automate actions with hooks」. "`PostToolUse` hooks can't undo actions since the tool has already executed." / "Before a tool call executes. Can block it" https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^ask-claude]: Claude Code 공식 문서, 「Automate actions with hooks」. "You can also ask Claude to write the hook for you by describing what you want in the CLI." https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^protected]: `.claude` 폴더는 보호 경로라서 쓰기가 그냥 승인되지 않습니다. 수동 모드에서는 허락 창이 뜨고, 자동 모드에서는 행동을 미리 살피는 별도의 AI가 판단합니다. Claude Code 공식 문서, 「Choose a permission mode」. "Writes to a small set of paths are never auto-approved" / 표의 `auto` 행: "Routed to the classifier" https://code.claude.com/docs/en/permission-modes (확인일 2026-11-06)
[^sibling]: Claude Code 공식 문서, 「Automate actions with hooks」. "If your settings file already has a `hooks` key, add `Notification` as a sibling of the existing event keys rather than replacing the whole object." https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^hooks-menu]: Claude Code 공식 문서, 「Automate actions with hooks」. "Type `/hooks` at the Claude Code prompt to open the hooks browser." / "Run `/hooks` and confirm the hook appears under the correct event" https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^json]: Claude Code 공식 문서, 「Automate actions with hooks」. "Verify your JSON is valid: trailing commas and comments aren't allowed" https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^hook-share]: Claude Code 공식 문서, 「Automate actions with hooks」. `.claude/settings.json` 행의 공유 여부 칸: "Yes, can be committed to the repo" https://code.claude.com/docs/en/hooks-guide (확인일 2026-11-06)
[^p-untrusted]: Claude Code 공식 문서, 「Run Claude Code programmatically」. "Without `--bare`, a `-p` session runs the hooks in a project's `.claude/settings.json` and connects the servers in its `.mcp.json`, even in a folder you've never trusted." https://code.claude.com/docs/en/headless (확인일 2026-11-06)
[^plugin-run]: Claude Code 공식 문서, 「Plugins overview」. "Whatever the tier, a plugin you install can run code with your user privileges." https://code.claude.com/docs/en/plugins/overview (확인일 2026-11-06)
[^status-what]: Claude Code 공식 문서, 「Customize your status line」. "The status line is a customizable bar at the bottom of Claude Code that runs any shell script you configure." https://code.claude.com/docs/en/statusline (확인일 2026-11-06)
[^status-set]: Claude Code 공식 문서, 「Customize your status line」. "Add a `statusLine` field to your user settings (`~/.claude/settings.json`, where `~` is your home directory) or project settings." https://code.claude.com/docs/en/statusline (확인일 2026-11-06)
[^status-trust]: Claude Code 공식 문서, 「Customize your status line」. "Until you accept the workspace trust dialog, the status line stays blank." / "Because `statusLine` executes a shell command" https://code.claude.com/docs/en/statusline (확인일 2026-11-06)
[^status-nl]: Claude Code 공식 문서, 「Customize your status line」. "The `/statusline` command accepts natural language instructions describing what you want displayed." https://code.claude.com/docs/en/statusline (확인일 2026-11-06)
[^style-what]: Claude Code 공식 문서, 「Output styles」. "An output style is a set of instructions that sets Claude's role, tone, and response format for every response in a session." / "Responses lead with the result and leave out preamble, narration, and recaps" https://code.claude.com/docs/en/output-styles (확인일 2026-11-06)
[^theme]: Claude Code 공식 문서, 「Configure your terminal for Claude Code」. "Use the `/theme` command, or the theme picker in `/config`, to choose a Claude Code theme that matches your terminal." https://code.claude.com/docs/en/terminal-config (확인일 2026-11-06)
