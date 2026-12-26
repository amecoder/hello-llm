# 9장. 스킬과 확장

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 자꾸 반복하는 지시는 스킬로 만들어 보세요. 따로 맡길 일에는 서브에이전트, 외부 서비스 연결에는 MCP, 여러 기능을 한꺼번에 설치할 때는 플러그인을 씁니다. 처음에는 스킬 하나면 충분합니다.

이 장의 화면은 2026년 11월 6일 리눅스에서 Claude Code 2.1.318로 실행한 결과입니다.

이번 주 회의 메모도 정리해야 합니다. 지난번에 Claude에게 써 보낸 지시를 찾으려고 대화를 한참 거슬러 올라가요. 매주 하는 일인데 준비부터 다시 하는 셈입니다. 한 번 적어 둔 절차를 다음에도 꺼내 쓸 수 있다면 어떨까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 스킬 만들기

회의록을 맡은 사람이 바뀌면, 메모를 어디에 저장하고 끝에 무엇을 알려 줄지 다시 설명해야 합니다. 설명을 파일 하나에 적어 두면 누가 맡든 그 파일을 보고 하면 되겠지요.

Claude에게 반복해서 맡기는 일도 그렇게 해 보세요. 일하는 절차를 SKILL.md라는 파일에 적어 두는 것입니다. 이것을 스킬이라고 합니다.

그럼 적어 둔 절차는 어떻게 부를까요? 파일을 넣은 폴더 이름 앞에 /를 붙이면 됩니다. 프로젝트의 .claude/skills 안에 meeting-notes 폴더를 만들어 넣었다면 /meeting-notes로 부르는 거예요.

**반복하는 절차는 스킬에 적고, 폴더 이름으로 불러 쓰세요.**

같은 지시를 채팅에 자꾸 붙여 넣고 있다면 `SKILL.md` 파일에 적어 두세요. Claude에게 일하는 절차를 알려 주는 이 기능을 **스킬**(Skill)이라고 합니다.[^skill] 이름을 불러 쓰는 작업 설명서라고 보면 됩니다.

프로젝트에서 쓸 스킬은 `.claude/skills/<스킬이름>/SKILL.md`에 둡니다.[^skill] 먼저 `/exit`로 나와 터미널에서 연습 폴더로 이동하세요. 맥과 리눅스에서는 아래 내용을 통째로 붙여 넣습니다(파일로 보기: [9장-스킬-meeting-notes.txt](/practice/cli/results/9장-스킬-meeting-notes.txt)).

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

붙여 넣은 뒤 아직 실행되지 않았다면 Enter를 한 번 더 누르세요. 아무것도 나오지 않으면 성공입니다. `ls .claude/skills/meeting-notes`를 입력해 `SKILL.md`가 생겼는지 확인해 보세요.

Windows PowerShell에서는 `mkdir .claude\skills\meeting-notes`를 입력한 다음, `notepad .claude\skills\meeting-notes\SKILL.md`로 메모장을 엽니다. `cat`으로 시작하는 줄과 `EOF` 줄은 빼고 그 사이 내용만 넣으세요. 새 파일을 만들지 물으면 `예`를 누르고, `Ctrl + S`로 저장한 뒤 닫습니다. 이 방법은 직접 실행해 보지 않았습니다.

::: details 자세히 읽기 (눌러서 펼치기)

파일은 두 부분으로 나뉩니다. `---` 사이에는 설정을 쓰고, 그 아래에는 지시문을 씁니다.[^skill]

- **폴더 이름** `meeting-notes`가 입력할 명령 이름이 됩니다.[^skill]
- **description**에는 이 스킬을 언제 쓸지 적습니다. Claude는 이 설명을 보고 스킬을 불러올지 정합니다.[^skill]
- **`$ARGUMENTS`** 자리에는 스킬을 부를 때 함께 입력한 글자가 들어갑니다.[^arguments] 실습에서는 명령 뒤에 파일 경로를 써서 그 메모를 정리했습니다. 파일 경로만 바꾸면 같은 스킬로 다른 메모도 정리할 수 있습니다.

```text
아쉬운 description: 회의
나은 description:   회의 메모를 규칙에 맞는 회의록으로 정리한다. 회의 메모를 정리해 달라는 요청에 쓴다.
```

나은 예에는 무슨 일을 하는지와 언제 쓰는지가 함께 적혀 있습니다. 이렇게 쓰면 Claude가 이 스킬을 언제 써야 할지 판단하기 쉽습니다.

:::

이제 터미널에서 `claude`를 켜고 `/`를 입력해 목록에서 찾아보세요. 직접 부르려면 이렇게 입력합니다.

```text
/meeting-notes inbox/회의-2026-10-27-주간회의.txt
```

::: details 자세히 읽기 (눌러서 펼치기)

같은 스킬을 [10장](10-headless-automation.md)의 `claude -p`로 불렀더니 `notes/회의록-2026-10-27.md`가 만들어졌고, Claude가 이렇게 답했습니다.

```text
`notes/회의록-2026-10-27.md`에 저장했고 할 일은 5개입니다.
```

완성된 회의록은 [8장](08-memory-settings.md)의 `CLAUDE.md` 규칙대로 결정 사항, 할 일, 다음 회의의 세 부분으로 나뉘어 있었습니다([결과 보기](/practice/cli/results/10장-회의록-스크립트로.txt)). 스킬 본문은 쓸 때만 불러오므로 평소에는 부담이 거의 없습니다.[^skill]

:::

<Quiz id="ch809-skill" />

## 스킬이 안 먹힐 때

회의록 스킬에 적어 둔 설정이 반영되지 않는 것 같습니다. 잘못됐다는 말도 없으니 어디부터 봐야 할지 막막해요.

오류가 안 나왔으면 제대로 만든 걸까요? 스킬은 잘못 적은 부분을 조용히 무시할 때도 있습니다.

우선 SKILL.md를 열어 맨 첫 줄에 ---가 있는지 보세요. 이 표시가 첫 줄에 있어야 설정을 읽습니다. 설정 칸 이름의 철자도 함께 살펴보세요.

지시문을 고치는 일은 설정이 제대로 읽히는지 확인한 다음에 해도 늦지 않습니다.

**설정이 반영되지 않는다면, 파일의 첫 줄과 설정 칸 이름의 철자부터 확인하세요.**

스킬 파일을 잘못 작성해도 오류가 나오지 않을 때가 있습니다. 목록에 보이지 않거나 예상과 다르게 동작하면 다음 순서로 확인해 보세요.

1. 폴더 이름이 내가 입력한 명령과 같은가?
2. 위치가 `.claude/skills/meeting-notes/SKILL.md`인가?
3. 파일의 맨 첫 줄이 `---`인가? 첫 줄에 있어야 설정을 읽습니다.[^skill-debug]
4. 설정 칸 이름의 철자가 맞나? 틀리면 오류 없이 무시됩니다.[^skill-debug]
5. `claude`를 켠 곳이 연습 폴더인가? `pwd`로 확인합니다.

세션 도중 파일을 고치면 재시작하지 않아도 반영됩니다. 다만 세션을 시작할 때 없던 스킬 폴더를 새로 만들었다면 `/reload-skills`를 실행하세요.[^skill-debug]

<Quiz id="ch809-debug" />

## 서브에이전트

회의록 다섯 개를 정리했으니 이제 원본 메모와 맞는지 대조할 차례입니다. 확인할 자료가 많아도 내가 먼저 알고 싶은 것은 어디가 다른지겠지요.

이 일을 별도 도우미에게 맡길 수 있습니다. 도우미는 내 대화와 따로 자료를 읽고, 결과를 요약해서 돌려줍니다. 이런 도우미를 서브에이전트라고 해요.

만들려면 어디서 시작할까요? Claude에게 회의록과 원본을 대조하는 도우미를 만들어 달라고 부탁하는 것이 가장 쉽습니다. 다만 도우미가 일한 만큼 내 사용량에 더해지니, 작은 일은 도우미 없이 내 대화에서 바로 부탁하는 편이 낫습니다.

**대조할 양이 많다면, 그 일을 따로 맡을 서브에이전트를 만들어 달라고 부탁해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**서브에이전트**(Subagent)는 특정 종류의 일을 맡는 전문 도우미입니다. 내 대화와 별개인 맥락 창에서 일한 뒤 요약만 돌려주므로, 내 대화에 검색 결과나 로그가 쌓이지 않습니다.[^sub] 보조 직원에게 자료 조사를 맡기고 결론만 듣는 것과 비슷합니다.

예를 들어 회의록 다섯 개가 원본 메모와 맞는지 하나씩 대조한다고 해 보겠습니다. 내 대화에서 직접 시키면 메모와 회의록 열 개의 내용이 대화에 줄줄이 쌓입니다. 서브에이전트에게 맡기면 파일은 서브에이전트가 읽고, 내 대화에는 "3번 회의록의 기한이 메모와 다름" 같은 결론 몇 줄만 돌아옵니다.

가장 쉽게 만드는 방법은 Claude에게 부탁하는 것입니다.[^sub] "회의록이 원본 메모와 맞는지 대조하는 서브에이전트를 이 프로젝트에 만들어 줘."처럼 말해 보세요. 새로 만든 서브에이전트를 찾지 못하면 Claude Code를 재시작해 보세요.[^sub] 이 가이드에서는 서브에이전트를 직접 만들어 보지는 않았습니다.

:::

예전 글에서는 `/agents` 화면에서 만들라고 안내할 수 있습니다. 하지만 지금은 만드는 과정을 안내하던 마법사 화면이 없어졌습니다. `/agents`를 입력하면 Claude에게 부탁하거나 파일을 직접 고치라는 안내만 나옵니다.[^sub]

::: details 자세히 읽기 (눌러서 펼치기)

서브에이전트가 요청한 만큼도 내 대화의 사용량에 더해져 같은 한도를 적용받습니다.[^sub] 따라서 작은 일이라면 내 대화에서 바로 부탁하는 편이 낫습니다.

:::

<Quiz id="ch809-subagent" />

## MCP

회의에서 나온 할 일을 외부 서비스에 모아 두었다고 해 볼게요. 회의록을 정리하면서 그곳의 자료도 찾아보고 싶습니다.

Claude Code의 기본 도구로 할 수 없는 일이라면, 외부 서비스를 연결하는 방법을 쓸 수 있습니다. 이 연결에 쓰는 것이 MCP입니다.

여기서는 명령을 입력할 곳을 구별해야 해요. 연결을 추가하는 claude mcp add는 Claude Code를 켜기 전의 터미널에 입력합니다. 대화 안에서 입력하는 /mcp로는 이미 추가한 연결을 확인합니다. 외부에서 가져온 글에 AI를 조종하려는 지시가 숨어 있을 수도 있으니, 누가 만들었는지 모르는 서버는 연결하지 마세요.

**외부 연결을 추가할 때는 터미널에서, 추가한 연결을 확인할 때는 대화 안에서 명령을 쓰세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude Code에서 기본 도구로 할 수 없는 일을 하려면 **MCP**(Model Context Protocol)로 외부 서비스를 연결할 수 있습니다. 할 일이나 오류 신고를 모아 둔 이슈 트래커를 검색하거나, 데이터베이스에 저장된 자료를 조회하거나, 웹 브라우저를 조작하는 일 등이 가능합니다.[^mcp]

:::

명령을 어디에 입력하는지 구분해 두세요. `claude mcp add`는 `claude`를 켜기 전의 터미널(셸)에 입력하고, `/mcp`는 세션 안에서 이미 추가한 서버를 확인할 때 씁니다.[^mcp] 공식 문서의 예시 서버로 추가, 확인, 삭제를 해 봤습니다.

```bash
claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp
claude mcp list
claude mcp remove claude-code-docs
```

첫 줄을 나눠서 살펴보겠습니다.

- `claude mcp add`: MCP 서버를 추가합니다.
- `--transport http`: HTTP 방식으로 연결하는 원격 서버라는 뜻입니다.
- `claude-code-docs`: 내가 붙이는 서버 이름입니다.
- `https://…`: 서버 주소입니다.

`list`는 목록을 확인하는 명령이고, `remove` 뒤에는 지울 서버 이름을 씁니다. 세 명령을 실행하면 차례로 다음과 같은 줄이 나옵니다.

```text
Added HTTP MCP server claude-code-docs with URL: https://code.claude.com/docs/mcp to local config
claude-code-docs: https://code.claude.com/docs/mcp (HTTP) - ✔ Connected
Removed MCP server "claude-code-docs" from local config
```

`✔ Connected`는 연결됐다는 표시입니다. 기본 설정인 `local`은 나만 쓸 수 있고, 이 프로젝트 안에서만 쓴다는 뜻입니다.[^mcp]

**믿을 수 있는 서버만 연결하세요.** 외부 내용을 가져오는 서버는 프롬프트 인젝션에 노출될 수 있습니다. 글 속에 지시를 숨겨 AI를 조종하려는 수법입니다.[^mcp-trust] 누가 만들었는지 모르는 서버는 추가하지 마세요.[^mcp-audit]

<Quiz id="ch809-mcp" />

## 플러그인

동료도 회의록 정리와 원본 대조를 같은 방식으로 하고 싶어 합니다. 스킬과 서브에이전트를 하나씩 준비하는 대신, 둘을 묶어서 건네면 어떨까요? 여러 기능을 함께 설치하도록 묶은 것이 플러그인입니다.

편하게 설치할 수 있다는 이유만으로 골라도 될까요?

플러그인은 내 사용자 권한으로 코드를 실행할 수 있습니다. 내가 프로그램을 직접 실행할 때처럼 살펴봐야 해요. 어디서 가져왔든 설치 전에 상세 화면을 읽어 보세요.

**플러그인은 기능 묶음이면서 내 권한으로 실행되는 프로그램이므로, 설치 전에 내용을 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**플러그인**(Plugin)은 스킬, 에이전트, 훅, MCP 서버 등을 한꺼번에 설치할 수 있도록 묶어 둔 폴더입니다. 여기서 훅은 정해진 순간마다 자동으로 실행되는 명령으로, [11장](11-hooks-statusline.md)에서 배웁니다. 이 기능들은 플러그인 없이도 따로 쓸 수 있으니, 여러 개를 묶어서 쓰고 싶을 때만 플러그인이 필요합니다.[^plugin]

예를 들어 이 장의 회의록 스킬과 대조용 서브에이전트를 플러그인 하나로 묶었다고 해 보세요. 동료는 둘을 하나씩 만들 필요 없이 플러그인 하나만 설치하면 됩니다.

:::

세션 안에서 `/plugin`을 입력하면 Discover 탭에서 플러그인을 고를 수 있습니다.[^plugin] 설치 명령은 `/plugin install commit-commands@claude-plugins-official` 같은 형태입니다. 세션에서 이 명령을 입력하면 바로 설치되지 않고 상세 화면이 먼저 열립니다.[^plugin-install] 이 가이드에서는 설치까지 해 보지는 않았습니다.

::: details 자세히 읽기 (눌러서 펼치기)

**플러그인은 내 권한으로 실행됩니다.** 어디서 가져왔든 설치한 플러그인은 내 사용자 권한으로 코드를 실행할 수 있습니다.[^plugin] 그러니 설치 전에 상세 화면을 읽어 보세요.[^plugin-install] 내가 직접 실행하는 프로그램처럼 생각하면 됩니다.

:::

켜 둔 플러그인은 해당 플러그인을 사용하지 않는 세션에도 포함됩니다.[^plugin] 쓰지 않는다면 `/plugin`의 Installed 탭에서 끄거나 지우세요.[^plugin-install]

<Quiz id="ch809-plugin" />

## 언제 무엇을 쓰나

회의록 하나를 편하게 만들려던 참인데, 어느새 낯선 기능 이름이 여럿 나왔습니다. 전부 준비해야 일을 시작할 수 있을까요?

지금 반복해서 하는 일이 무엇인지부터 떠올려 보세요. 매번 같은 정리 절차를 붙여 넣는 것이 번거롭다면 스킬 하나부터 만들면 됩니다.

원본 대조를 따로 맡기거나 외부 자료를 가져올 필요가 생기면, 그때 맞는 기능을 고르면 돼요. 아직 불편한 일이 없다면 아무것도 더 만들지 않아도 괜찮습니다.

**기능을 모두 갖추기보다, 지금 반복하는 수고를 덜어 줄 것 하나부터 고르세요.**

| 이럴 때 | 쓸 것 |
|---|---|
| 늘 지킬 규칙이 있다 | `CLAUDE.md` |
| 같은 절차를 반복한다 | 스킬 |
| 큰 일을 따로 맡긴다 | 서브에이전트 |
| 외부 서비스를 쓴다 | MCP |
| 여러 개를 묶어 설치한다 | 플러그인 |
| 매번 꼭 실행돼야 한다 | 훅([11장](11-hooks-statusline.md)) |

::: details 자세히 읽기 (눌러서 펼치기)

모두 설치할 필요는 없습니다. 먼저 "지금 불편한 일이 있나?" 하고 스스로 물어보세요. 없다면 아직 만들지 않아도 됩니다.

:::

<Quiz id="ch809-choose" />

## 직접 해 보기

1. 터미널에서 스킬을 만듭니다. `claude`를 켜고 `/`를 입력해 `meeting-notes`가 보이는지 확인하세요.
2. `/meeting-notes inbox/회의-2026-10-27-주간회의.txt`를 실행합니다. `notes`에 파일이 생겼나요? 내용이 메모와 맞나요?
3. `/exit`로 나와 터미널에서 `claude mcp` 세 명령을 차례로 입력합니다. 서버가 지워졌는지 `claude mcp list`로 확인하세요.

스스로 물어보세요. 같은 스킬로 다른 메모도 정리할 수 있겠나? 지금 내게 꼭 필요한 확장이 있나?

## 정리

- 스킬은 `.claude/skills/<이름>/SKILL.md` 하나로 만듭니다. 폴더 이름이 명령 이름이 됩니다.
- 스킬이 동작하지 않으면 폴더 이름, 첫 줄의 `---`, 설정 칸 이름의 철자를 확인하세요.
- `/agents` 마법사는 없어졌습니다. 서브에이전트는 Claude에게 부탁하거나 파일로 만듭니다.
- `claude mcp add` 등은 셸에, `/mcp`는 세션 안에 입력합니다.
- MCP 서버와 플러그인은 믿을 수 있는 것만 쓰세요. 플러그인은 내 권한으로 실행됩니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Skill | 스킬 | 이름으로 불러 쓰는 작업 설명서 |
| Subagent | 서브에이전트 | 별도의 맥락에서 일을 맡아 하는 도우미 |
| MCP | 엠씨피 | 외부 도구를 연결하는 방식 |
| Plugin | 플러그인 | 여러 확장을 한꺼번에 설치하는 묶음 |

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
