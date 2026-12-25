# 9장. 스킬과 확장

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 자꾸 반복하는 지시는 스킬로 만듭니다. 따로 맡길 일에는 전문 도우미인 서브에이전트를 씁니다. 바깥 서비스는 연결 방식인 MCP로 연결합니다. 여러 기능을 묶어 설치할 때는 기능 묶음인 플러그인을 씁니다. 처음에는 스킬 하나면 충분합니다.

이 장의 화면은 2026년 11월 6일 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다.

## 스킬 만들기

심부름할 때마다 같은 설명을 듣는다면 어떨까요? 설명을 종이에 써 두고 필요할 때 보면 편합니다. Claude에게도 일하는 순서를 파일로 적어 줄 수 있습니다. 이 기능을 **스킬**(Skill)이라고 합니다. `SKILL.md` 파일 하나로 만듭니다. 같은 지시를 채팅에 자꾸 붙여 넣는다면 만들 만합니다.[^skill] 이름을 불러 쓰는 작업 설명서입니다.

이 프로젝트 폴더에서 쓸 스킬은 `.claude/skills/<스킬이름>/SKILL.md`에 둡니다.[^skill] 먼저 `/exit`로 Claude Code에서 나옵니다. 글로 명령을 적는 화면인 터미널에서 연습 폴더로 이동합니다. 맥과 리눅스에서는 아래를 통째로 붙여 넣습니다(파일로 보기: [9장-스킬-meeting-notes.txt](/practice/cli/results/9장-스킬-meeting-notes.txt)).

```bash
mkdir -p .claude/skills/meeting-notes
cat > .claude/skills/meeting-notes/SKILL.md <<'EOF'
---
description: 회의 메모를 규칙에 맞는 회의록으로 정리한다. 회의 메모를 정리해 달라는 요청에 쓴다.
---

$ARGUMENTS 파일을 읽고 CLAUDE.md 규칙대로 회의록을 만든다.
파일 이름은 `회의록-날짜.md` 로 하고 notes 폴더에 저장한다.
끝나면 저장한 파일 이름과 할 일 개수를 한 줄로 알려 준다.
EOF
```

붙여 넣은 뒤 아직 실행되지 않았다면 Enter 키를 한 번 더 누르세요. 아무것도 안 나오면 성공입니다. `ls .claude/skills/meeting-notes`로 폴더 안을 보세요. `SKILL.md`가 생겼는지 확인하는 명령입니다.

Windows PowerShell은 터미널에서 글로 적은 명령을 받아 실행하는 프로그램입니다. 여기서는 먼저 `mkdir .claude\skills\meeting-notes`를 칩니다. 다음으로 `notepad .claude\skills\meeting-notes\SKILL.md`를 쳐서 메모장을 엽니다. `cat`으로 시작하는 줄과 `EOF` 줄은 빼세요. 그 사이의 내용만 넣습니다. 새 파일을 만들지 물으면 `예`를 누릅니다. `Ctrl + S`는 Ctrl 키를 누른 채 S 키를 누른다는 뜻입니다. 이렇게 저장한 뒤 메모장을 닫습니다. 이 방법은 실행해 보지 않았습니다.

파일은 두 부분으로 나뉩니다. `---` 사이에는 설정을 씁니다. 그 아래에는 할 일을 적습니다.[^skill]

- **폴더 이름** `meeting-notes`가 내가 칠 명령 이름이 됩니다.[^skill]
- **description**은 설명을 적는 칸입니다. Claude는 이 설명을 보고 스킬을 언제 불러올지 정합니다.[^skill]
- **`$ARGUMENTS`**는 빈칸입니다. 스킬을 부를 때 함께 쓴 글자가 여기로 들어갑니다.[^arguments] 아래 실습에서는 명령 뒤에 파일이 있는 위치를 씁니다. 그러면 Claude가 그 메모를 정리합니다. 다른 파일 위치를 쓰면 같은 스킬로 다른 메모도 정리할 수 있습니다.

```text
아쉬운 description: 회의
나은 description:   회의 메모를 규칙에 맞는 회의록으로 정리한다. 회의 메모를 정리해 달라는 요청에 쓴다.
```

나은 예는 무슨 일을 하는지와 언제 쓰는지를 함께 말합니다. 그래서 Claude가 알맞은 때를 알아채기 쉽습니다.

이제 터미널에서 `claude`를 켭니다. `/`를 쳐서 목록에 스킬이 있는지 찾아보세요. 직접 부를 때는 이렇게 칩니다.

```text
/meeting-notes inbox/회의-2026-10-27-주간회의.txt
```

가이드를 만들며 같은 스킬을 [10장](10-headless-automation.md)의 `claude -p`로 불러 봤습니다. 이는 터미널에서 할 일을 한 줄로 보내 실행하는 명령입니다. 그러자 `notes/회의록-2026-10-27.md`가 만들어졌습니다. Claude는 이렇게 답했습니다.

```text
`notes/회의록-2026-10-27.md`에 저장했고 할 일은 5개입니다.
```

[8장](08-memory-settings.md)에서 규칙을 적어 둔 `CLAUDE.md`를 따랐습니다. 글은 결정 사항, 할 일, 다음 회의라는 세 부분으로 나뉘었습니다([결과 보기](/practice/cli/results/10장-회의록-스크립트로.txt)). 스킬 본문은 쓸 때만 불러옵니다. 그래서 평소에는 Claude가 읽어야 할 글의 양을 거의 늘리지 않습니다.[^skill]

<Quiz id="ch809-skill" />

## 스킬이 안 먹힐 때

잘못 써도 오류가 나지 않는 경우가 있습니다. 목록에 없거나 동작이 이상하면 이 순서로 보세요.

1. 폴더 이름이 내가 친 명령과 같은가?
2. 위치가 `.claude/skills/meeting-notes/SKILL.md`인가?
3. 파일의 맨 첫 줄이 `---`인가? 첫 줄일 때만 설정이 읽힙니다.[^skill-debug]
4. 설정 칸 이름의 철자가 맞나? 틀리면 오류 표시 없이 무시됩니다.[^skill-debug]
5. `claude`를 켠 폴더가 연습 폴더인가? 현재 폴더 위치를 보여 주는 `pwd`로 확인합니다.

Claude Code를 켜서 쓰는 동안을 세션이라고 합니다. 세션 도중 고친 내용은 다시 켜지 않아도 적용됩니다. 다만 세션을 켤 때 없던 스킬 폴더를 새로 만들었다면 `/reload-skills`를 실행합니다.[^skill-debug]

<Quiz id="ch809-debug" />

## 서브에이전트

모둠 숙제에서 친구에게 자료 찾기를 맡겼다고 해 보세요. 친구가 읽은 글을 모두 듣기보다 중요한 내용만 듣고 싶을 겁니다. Claude도 특정한 일을 따로 맡길 수 있습니다. 이 일을 맡는 전문 도우미가 **서브에이전트**(Subagent)입니다.

서브에이전트는 자기가 보고 쓸 내용을 담는 공간을 따로 씁니다. 이렇게 AI가 보고 쓸 내용을 담는 공간을 맥락 창이라고 합니다. 일을 마치면 요약만 돌려줍니다. 그래서 검색 결과나 작업 기록인 로그가 내 대화를 어지럽히지 않습니다.[^sub]

회의록 다섯 개가 원본 메모와 맞는지 살펴본다고 해 보세요. 내가 직접 시키면 메모와 회의록 열 개의 내용이 내 대화에 쌓입니다. 서브에이전트에게 맡기면 파일은 그 도우미가 읽습니다. 내 대화에는 "3번 회의록의 기한이 메모와 다름" 같은 결론 몇 줄만 돌아옵니다.

만드는 가장 쉬운 방법은 Claude에게 부탁하는 것입니다.[^sub] "회의록이 원본 메모와 맞는지 대조하는 서브에이전트를 이 프로젝트에 만들어 줘."처럼 말하면 됩니다. 새로 만든 것을 못 찾으면 Claude Code를 다시 켜 보세요.[^sub] 이 가이드에서 서브에이전트를 직접 만들어 보지는 않았습니다.

옛날 글에는 `/agents` 화면에서 만들라고 나올 수 있습니다. 지금은 순서대로 만들기를 돕는 화면인 마법사가 없어졌습니다. `/agents`를 치면 안내 글자만 나옵니다. Claude에게 부탁하거나 파일을 직접 고치라는 내용입니다.[^sub]

서브에이전트가 AI를 쓴 양도 내가 쓴 양에 더해집니다. 사용량 한도는 AI를 쓸 수 있는 양의 제한입니다. 내 대화와 서브에이전트는 이 한도를 함께 나누어 씁니다.[^sub] 그래서 작은 일이라면 그냥 부탁하는 편이 낫습니다.

<Quiz id="ch809-subagent" />

## MCP

게임에서 친구와 함께하려면 먼저 연결해야 합니다. Claude Code도 바깥 서비스를 쓰려면 연결이 필요합니다. 이 연결에 쓰는 방식이 **MCP**(Model Context Protocol)입니다. Claude Code가 기본 도구 밖의 일을 하게 해 줍니다. 할 일과 오류 신고를 모은 목록인 이슈 트래커를 검색할 수 있습니다. 자료를 쌓아 둔 데이터베이스를 찾아보거나 웹 브라우저를 움직이는 일도 할 수 있습니다.[^mcp]

명령을 치는 곳은 둘로 나뉩니다. `claude mcp add`는 `claude`를 켜기 전의 터미널에서 칩니다. 여기서 명령을 받아 실행하는 프로그램을 셸이라고 합니다. `/mcp`는 세션 안에서 칩니다. 이미 추가한 서버, 즉 연결할 서비스를 제공하는 쪽을 확인할 때 씁니다.[^mcp] 공식 문서의 예시 서버를 추가하고 확인한 뒤 지워 봤습니다.

```bash
claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp
claude mcp list
claude mcp remove claude-code-docs
```

첫 줄을 끊어 읽어 봅니다.

- `claude mcp add`: MCP 서버를 추가합니다.
- `--transport http`: 웹에서 자료를 주고받는 HTTP 방식으로 연결한다는 뜻입니다. 다른 곳에 있는 서버에 연결합니다.
- `claude-code-docs`: 내가 붙이는 서버 이름입니다.
- `https://…`: 서버 주소입니다.

`list`는 목록을 보는 명령입니다. `remove` 뒤에는 지울 서버 이름을 씁니다. 세 명령을 실행하면 차례로 이런 줄이 나옵니다.

```text
Added HTTP MCP server claude-code-docs with URL: https://code.claude.com/docs/mcp to local config
claude-code-docs: https://code.claude.com/docs/mcp (HTTP) - ✔ Connected
Removed MCP server "claude-code-docs" from local config
```

`✔ Connected`가 연결됐다는 표시입니다. 따로 바꾸지 않았을 때의 사용 범위는 `local`입니다. 나만, 이 프로젝트에서만 쓴다는 뜻입니다.[^mcp]

**믿을 수 있는 서버만 연결하세요.** 가져온 글 속에 AI를 조종하려는 지시가 숨어 있을 수 있습니다. 이런 수법을 프롬프트 인젝션이라고 합니다. 바깥 내용을 가져오는 서버에는 이런 위험이 있을 수 있습니다.[^mcp-trust] 그래서 누가 만들었는지 모르는 서버는 추가하지 마세요.[^mcp-audit]

<Quiz id="ch809-mcp" />

## 플러그인

레고 부품을 따로 모으기보다 한 상자로 받으면 편할 때가 있습니다. Claude Code의 기능도 한 묶음으로 설치할 수 있습니다. 스킬, 일을 맡는 에이전트, 훅, MCP 서버 등을 묶은 폴더를 **플러그인**(Plugin)이라고 합니다. 훅은 정해진 순간마다 자동으로 실행되는 명령입니다. [11장](11-hooks-statusline.md)에서 배웁니다. 앞의 기능들은 플러그인 없이도 따로 쓸 수 있습니다. 여러 개를 묶어서 쓰고 싶을 때만 필요합니다.[^plugin]

이 장의 회의록 스킬과 내용을 맞춰 보는 서브에이전트를 묶었다고 해 보세요. 함께 일하는 사람은 둘을 하나씩 만들 필요가 없습니다. 플러그인 하나만 설치하면 됩니다.

세션 안에서 `/plugin`을 칩니다. 그러면 Discover 탭에서 플러그인을 고를 수 있습니다.[^plugin] 설치 명령은 `/plugin install commit-commands@claude-plugins-official` 같은 모양입니다. 세션에서 치면 바로 설치되지는 않습니다. 자세한 설명 화면이 먼저 열립니다.[^plugin-install] 이 가이드에서는 설치까지 실행해 보지 않았습니다.

**플러그인은 내 권한으로 실행됩니다.** 권한은 컴퓨터에서 어떤 일을 하도록 허락된 범위입니다. 코드는 컴퓨터가 할 일을 적은 명령입니다. 어디서 받은 플러그인이든 나와 똑같은 권한으로 이 명령을 실행할 수 있습니다.[^plugin] 그래서 설치 전에 자세한 설명 화면을 읽어야 합니다.[^plugin-install] 내가 직접 실행하는 프로그램처럼 대하세요.

켜 둔 플러그인은 그 기능을 쓰지 않는 세션에도 함께 불러와집니다. 그래서 그 세션의 일부를 차지합니다.[^plugin] 안 쓰는 플러그인은 `/plugin`의 Installed 탭을 열어 끄거나 지우세요.[^plugin-install]

<Quiz id="ch809-plugin" />

## 언제 무엇을 쓰나

| 이럴 때 | 쓸 것 |
|---|---|
| 늘 지킬 규칙이 있다 | `CLAUDE.md` |
| 같은 순서로 일을 반복한다 | 스킬 |
| 큰 일을 따로 떼어 맡긴다 | 서브에이전트 |
| 바깥 서비스를 쓴다 | MCP |
| 여러 개를 묶어 받는다 | 플러그인 |
| 매번 꼭 실행돼야 한다 | 훅([11장](11-hooks-statusline.md)) |

다 설치할 필요는 없습니다. 먼저 스스로 물어보세요. 지금 불편한 일이 있나? 없다면 아직 만들지 않아도 됩니다.

<Quiz id="ch809-choose" />

## 직접 해 보기

1. 터미널에서 스킬을 만듭니다. `claude`를 켜고 `/`를 쳐서 `meeting-notes`가 보이는지 확인합니다.
2. `/meeting-notes inbox/회의-2026-10-27-주간회의.txt`를 실행합니다. `notes`에 파일이 생겼나요? 내용이 메모와 맞나요?
3. `/exit`로 나와 터미널에서 `claude mcp` 세 명령을 차례로 칩니다. 지워졌는지 `claude mcp list`로 확인합니다.

스스로 물어보세요. 같은 스킬로 다른 메모도 정리할 수 있겠나? 지금 내게 꼭 필요한 추가 기능이 있나?

## 정리

- 스킬은 `.claude/skills/<이름>/SKILL.md` 하나로 만듭니다. 폴더 이름이 명령 이름입니다.
- 잘 안 되면 폴더 이름, 첫 줄의 `---`, 칸 이름의 철자를 봅니다.
- `/agents` 마법사는 없어졌습니다. 서브에이전트는 Claude에게 부탁하거나 파일로 만듭니다.
- `claude mcp add` 등은 셸에서 칩니다. `/mcp`는 세션 안에서 칩니다.
- MCP 서버와 플러그인은 믿을 수 있는 것만 씁니다. 플러그인은 나와 똑같은 권한으로 코드를 실행할 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Skill | 스킬 | 이름으로 불러 쓰는 작업 설명서 |
| Subagent | 서브에이전트 | 따로 내용을 읽고 일을 맡는 도우미 |
| MCP | 엠씨피 | 바깥 도구를 연결하는 방식 |
| Plugin | 플러그인 | 여러 기능을 묶어 설치하는 폴더 |

<ChapterDone :chapter="809" />

다음 장: [10장. 한 줄 실행과 자동화](10-headless-automation.md)

[^skill]: Claude Code 공식 문서, 「Extend Claude with skills」. "Create a `SKILL.md` file with instructions, and Claude adds it to its toolkit." / "Create a skill when you keep pasting the same instructions, checklist, or multi-step procedure into chat, or when a section of CLAUDE.md has grown into a procedure rather than a fact." / "Commit it so your team gets it too" / "Every skill needs a `SKILL.md` file with two parts: YAML frontmatter between `---` markers that tells Claude when to use the skill, and markdown content with the instructions Claude follows when the skill runs." / "The directory name, or the frontmatter `name` when you set one, becomes the command you type, and the `description` helps Claude decide when to load the skill automatically." / "Unlike CLAUDE.md content, a skill's body loads only when it's used, so long reference material costs almost nothing until you need it." https://code.claude.com/docs/en/skills (확인일 2026-11-06)
[^skill-debug]: Claude Code 공식 문서, 「Extend Claude with skills」. "Claude Code reads the frontmatter only when the opening `---` is the file's first line." / "Claude Code ignores a field it doesn't recognize without reporting an error." / "When you add, edit, or remove a skill under `~/.claude/skills/`, the project `.claude/skills/`, or a `.claude/skills/` inside an `--add-dir` directory, Claude Code picks up the change within the current session, without a restart." / "Claude Code isn't watching that directory yet, so run `/reload-skills` again after each later change there." https://code.claude.com/docs/en/skills (확인일 2026-11-06)
[^sub]: Claude Code 공식 문서, 「Create custom subagents」. "Subagents are specialized AI assistants that handle specific types of tasks." / "Use one when a side task would flood your main conversation with search results, logs, or file contents you won't reference again: the subagent does that work in its own context and returns only the summary." / "Running `/agents` prints a reminder to ask Claude or edit `.claude/agents/` and `~/.claude/agents/` directly." / "To create one, ask Claude to write it for you, or write the file yourself." / "If Claude can't find the new subagent, restart Claude Code and try again." / "It also sends its own requests, which count toward the same usage limits as your main conversation." https://code.claude.com/docs/en/sub-agents (확인일 2026-11-06)
[^mcp]: Claude Code 공식 문서, 「Connect to MCP servers」. "lets Claude Code use tools beyond its built-in set, such as searching an issue tracker, querying a database, or controlling a web browser." / "Run this in your terminal, not inside a `claude` session: you're configuring the server before starting a conversation." / "Inside a `claude` session, use the `/mcp` command to check and manage servers you've already added." / "By default it registers the server at `local` scope: private to you, active only in the current project." https://code.claude.com/docs/en/mcp-quickstart (확인일 2026-11-06)
[^mcp-trust]: Claude Code 공식 문서, 「Connect Claude Code to tools via MCP」. "Verify you trust each server before connecting it." / "Servers that fetch external content can expose you to prompt injection risk." https://code.claude.com/docs/en/mcp (확인일 2026-11-06)
[^mcp-audit]: Anthropic이 MCP 서버를 보안 점검해 주는 것도 아닙니다. Claude Code 공식 문서, 「Security」. "Anthropic reviews connectors against its listing criteria before adding them to the Anthropic Directory, but does not security-audit or manage any MCP server." https://code.claude.com/docs/en/security (확인일 2026-11-06)
[^plugin]: Claude Code 공식 문서, 「Plugins overview」. "A Claude Code plugin is a directory of skills, agents, hooks, MCP servers, or other components that Claude Code installs and loads as one unit." / "Skills, subagents, hooks, and MCP servers all work on their own, without a plugin." / "To try a plugin now, run `/plugin` in a Claude Code terminal session and install one from the Discover tab, which lists the plugins from your marketplaces." / "Whatever the tier, a plugin you install can run code with your user privileges." / "An enabled plugin is part of every session, not only the sessions where you use it." https://code.claude.com/docs/en/plugins/overview (확인일 2026-11-06)
[^plugin-install]: Claude Code 공식 문서, 「Install and manage plugins」. "/plugin install commit-commands@claude-plugins-official" / "In a session, this command doesn't install right away: it opens the `/plugin` panel on that plugin's details so you can review it and choose a scope first." / "A plugin can run hooks and MCP servers, so read the pane before you install." / "The Installed tab in `/plugin` lists your plugins with actions to enable, disable, update, or uninstall each one." https://code.claude.com/docs/en/plugins/install (확인일 2026-11-06)
[^arguments]: Claude Code 공식 문서, 「Extend Claude with skills」. "All arguments passed when invoking the skill." https://code.claude.com/docs/en/skills (확인일 2026-11-06)
