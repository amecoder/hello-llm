# 5장. 스킬 옮기기 — `$weekly-review` 한 줄로 주간 회고

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 자주 하는 일의 방법을 적어 둔 것이 스킬입니다. Codex의 스킬은 Claude Code와 **같은 형식**(`SKILL.md`)입니다. 두는 곳과 부르는 기호만 다릅니다. 폴더는 `.agents/skills`, 부를 때는 `$이름`입니다.
> 실습 폴더인 정리도구에 든 스킬 3개를 옮겨 봅니다. `$weekly-review` 한 줄로 한 주를 돌아보는 글을 만듭니다. 이 글을 주간 회고라고 합니다. 만든 글은 원본과 맞춰 봅니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서와 이 가이드의 실습을 바탕으로 썼습니다. 실습은 글로 명령을 적는 화면인 Codex 터미널에서 했습니다. 스킬이 무엇이고 왜 쓰는지는 [Claude Code 7장](../20-claude-code/07-skills-plugins.md)에서 설명했습니다.

## 같은 형식, 다른 위치

숙제하는 순서를 종이에 적어 두면 다시 보고 따라 할 수 있습니다. 스킬도 AI가 따라 할 방법을 파일에 적어 둡니다.

Codex의 스킬도 `SKILL.md` 파일이 든 폴더입니다. `SKILL.md`에는 이름(`name`)과 설명(`description`)이 꼭 있어야 합니다.[^format] 여러 도구가 함께 쓰도록 공개한 공통 규칙을 따릅니다. 이런 규칙을 공개 표준이라고 합니다.[^standard] 그래서 Claude Code에서 만든 `SKILL.md`를 **고치지 않고** 그대로 옮겼습니다.

다른 것은 두는 곳과 부르는 법입니다.

| | Claude Code | Codex |
|---|---|---|
| 이 폴더 전용 | `.claude/skills/` | `.agents/skills/` |
| 내 모든 폴더 | `~/.claude/skills/` | `~/.agents/skills/` |
| 부르기 | `/이름` | `$이름` |

출처: Codex 공식 문서[^where][^mention]

옮기기 전에 시험해 봤습니다. `.claude/skills`에 둔 채로 `$weekly-review`를 불렀습니다. 그러자 Codex는 스킬 목록에서 바로 찾지 못했습니다. 대신 **파일 검색으로** `SKILL.md`를 찾아냈습니다. 이번에는 찾았지만, 정해진 자리에 두는 편이 확실합니다.

<Quiz id="ch505-where" />

## 스킬 옮기기

Codex에게 이렇게 부탁했습니다.

```
.claude/skills 폴더의 스킬 3개를 Codex가 읽는 위치인 .agents/skills 로 복사해 줘. 원래 폴더는 그대로 둬.
```

**막혔습니다.** 4장에서 본 보호 폴더 때문입니다. 보호 폴더는 함부로 바꾸지 못하게 막아 둔 곳입니다. 작업 폴더 안의 `.agents`는 기본 상태에서 읽기만 됩니다.[^protected] 그래서 Codex는 복사가 막혔다고 알렸습니다. 대신 직접 칠 명령을 알려 줬습니다.

```bash
mkdir -p .agents/skills
cp -R .claude/skills/meeting-notes .claude/skills/study-notes .claude/skills/weekly-review .agents/skills/
```

두 줄의 뜻은 이렇습니다.

- `mkdir -p .agents/skills`: `.agents/skills` 폴더를 만듭니다. `mkdir`은 "폴더 만들기"입니다. `-p`는 "중간 폴더까지 한 번에 만들기"입니다. 이미 폴더가 있으면 그냥 넘어갑니다.
- `cp -R 원본1 원본2 원본3 .agents/skills/`: 스킬 폴더 세 개를 `.agents/skills/` 안으로 복사합니다. `cp`는 "복사"입니다. `-R`은 "폴더 안의 파일까지 통째로"라는 뜻입니다. 원래 폴더는 그대로 남습니다.

이 가이드의 실습은 앱이 아니라 **터미널**에서 했습니다. 허락 방식을 미리 정해 두고 묻지 않게 했습니다. 그래서 Codex는 허락을 물어보지 못하고 멈췄습니다. 이 방식은 7장에서 다룹니다.

앱에서 이때 어떤 화면이 나오는지는 직접 확인하지 못했습니다. 허락을 묻는 화면이 나오면 **무엇을 어디에 쓰는지** 읽고 판단하세요.

이 가이드는 알려 준 명령을 **직접** 실행해서 복사했습니다. macOS는 맥 컴퓨터를 움직이는 기본 프로그램입니다. macOS 터미널을 열고 `cd ~/hello-ai-연습/정리도구`로 폴더에 들어갑니다. 그 뒤 위의 두 줄을 칩니다. 터미널이 처음이라면 [Claude Code 10장](../20-claude-code/10-terminal.md)을 먼저 보세요.

옮긴 뒤 `.agents/skills` 아래를 확인하세요. `meeting-notes`, `study-notes`, `weekly-review` 세 폴더가 있으면 됩니다.

<Quiz id="ch505-move" />

## `$`로 부르기

입력창에 `$`를 치면 스킬을 골라 부를 수 있습니다. 이 달러 기호는 스킬을 이름으로 부를 때 씁니다.[^dollar] 이렇게 이름을 콕 집어 부르는 것을 멘션이라고 합니다. 이번에는 스킬 이름 하나만 보냈습니다.

```
$weekly-review
```

복사를 마친 뒤에는 파일 검색이 필요 없었습니다. `.agents/skills/weekly-review/SKILL.md`를 **바로** 열었습니다. 그리고 한 일을 돌아보며 쓴 메모 3개를 모았습니다. 이 메모로 주간 회고를 만들었습니다.

![$weekly-review 를 부르면 Codex는 스킬이 .agents/skills 에 있는지 본다. 있으면 SKILL.md를 바로 열어 주간 회고를 만든다. 옮기기 전 실습(.claude/skills에 둔 채)에서는 스킬 목록에서 찾지 못하고 파일 검색으로 SKILL.md를 찾아냈다. 찾기는 했지만 정해진 자리에 두는 편이 확실하다](assets/ch505-skill-call.svg)

결과: [스킬로 만든 주간 회고](/practice/notes/results/codex/5장-주간회고-스킬로.txt)

원본 메모에는 인스타에 글을 올린 일과 가격을 잘못 쓴 일이 나옵니다. 세트 수와 음료를 만드는 데 든 돈도 적혀 있습니다. 이 숫자와 사실을 주간 회고와 맞춰 봤습니다.

아래의 뱅쇼는 와인에 과일 등을 넣고 데운 음료입니다. 원가는 그것을 만드는 데 드는 돈입니다.

| 원본 메모 | 주간 회고 | 맞나 |
|---|---|---|
| 좋아요 12개 | 12개 | 맞음 |
| 가격을 6,000원으로 잘못 씀 | 6,000원 오류 | 맞음 |
| 세트 오늘 4개 | 4개 | 맞음 |
| 세트 이번 주 합계 11개 | 11개 | 맞음 |
| 인스타 3번 다 올림 | 3번 | 맞음 |
| 뱅쇼 원가 1,800원 | 없음 | 빠짐 |
| 전구를 사서 갈아 끼움 | 없음 | 빠짐 |
| 문구 쓰는 데 2시간 | 없음 | 빠짐 |

출처: 이 가이드의 실습 결과(2026-11-01)

틀린 내용은 없었지만 **빠진 것이 셋** 있었습니다. 회고에는 세 칸이 있었습니다. 잘한 것·아쉬운 것·다음 주에 할 것입니다. 빠진 내용은 이 칸에 딱 맞지 않아 뺀 것으로 보입니다. 그래서 **틀린 것뿐 아니라 빠진 것도** 확인해야 합니다.

꼭 들어가야 할 내용이 있다면 스킬에 한 줄 더하세요. 예를 들면 "뱅쇼처럼 다음 회의에서 이야기할 숫자는 다음 주에 할 것에 넣는다"라고 적으면 됩니다.

이름으로 부르지 않아도 스킬을 쓸 수 있습니다. 요청이 스킬 설명과 맞으면 Codex가 알아서 고를 수 있습니다.[^implicit] 그래서 설명의 앞부분에 **언제 쓰는지**를 분명히 적어 두는 것이 좋습니다.[^frontload]

<Quiz id="ch505-call" />

## 새 스킬 만들기와 플러그인

처음부터 새 스킬을 만들 때는 기본으로 들어 있는 `$skill-creator`를 부릅니다. 무엇을 할지, 어떤 순서로 할지 설명하세요. 결과를 어떤 모양으로 쓸지도 알려 줍니다.[^creator] 공식 문서는 **단계와 형식이 늘 같은 일**을 첫 스킬로 권합니다. 주간 보고나 회의 뒤에 할 일 정리가 그런 일입니다.[^first] 정리도구의 세 스킬도 딱 그런 예입니다.

이번 실습에는 **플러그인**이 필요 없습니다. 이름과 주의할 점만 알아 두세요. 레고 부품을 한 상자에 담듯, 여러 기능을 함께 묶어 설치하는 꾸러미가 있습니다. 여기에는 스킬과, Codex가 다른 프로그램의 도구를 쓸 수 있게 연결하는 기능이 들어 있습니다. 이것을 플러그인이라고 합니다.[^plugin][^shared]

플러그인에는 자동으로 실행되는 명령 묶음이 들기도 합니다. 이 명령 묶음을 훅이라고 합니다. 훅을 실행하기 전에 내용을 직접 살펴보세요. 믿을 만한지도 판단해야 합니다.[^hooks] 처음 보는 플러그인은 만든 곳을 먼저 확인하세요. 무엇을 읽거나 바꾸도록 허락하는지, 즉 권한도 확인하세요. [Claude Code 7장](../20-claude-code/07-skills-plugins.md)에서 배운 방법입니다.

<Quiz id="ch505-create" />

## 직접 해 보기

1. Codex에게 `.claude/skills`의 스킬 3개를 `.agents/skills`로 복사해 달라고 하세요. 허락을 물으면 내용을 읽고 판단하세요. 막히면 본문의 두 줄 명령을 터미널에서 직접 치세요. 앱 메뉴 「View → Open Terminal」을 열어도 됩니다.
2. 새 대화를 열고 입력창에 `$`를 쳐 보세요. 세 스킬이 보이는지 확인합니다.
3. `$weekly-review`를 보내세요. 결과를 원본 메모와 맞춰 봅니다. 틀린 것과 빠진 것을 따로 세어 보세요.
4. 빠진 것이 있으면 스킬에 한 줄을 더하세요. 다시 실행해서 빠진 내용이 들어갔는지 봅니다.

**이어지는 과제**: 6장에서는 매주 금요일에 주간 회고가 저절로 실행되도록 예약합니다. 인터넷 너머의 컴퓨터를 쓰는 클라우드와 휴대폰도 살펴봅니다.

## 정리

- 스킬 형식(`SKILL.md`)은 Claude Code와 같습니다. 위치는 `.agents/skills`, 부르기는 `$이름`입니다.
- `.agents`는 보호 폴더입니다. 그래서 옮길 때 막히거나 허락이 필요할 수 있습니다. 이 가이드는 터미널에서 막힌 것만 확인했습니다.
- `$weekly-review` 한 줄로 주간 회고가 나왔습니다. 항목 5개는 맞았고 3개가 빠졌습니다.
- 틀린 것뿐 아니라 빠진 것도 확인하세요. 같은 일이 반복되면 스킬을 고칩니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| `$` 멘션 | 달러 멘션 | Codex에서 스킬을 이름으로 부르는 법 |
| `.agents/skills` | 에이전츠 스킬스 | Codex가 이 폴더의 스킬을 찾는 곳 |
| skill-creator | 스킬 크리에이터 | 새 스킬 만들기를 돕는 기본 스킬 |

<ChapterDone :chapter="505" />

다음 장: [6장. 예약·클라우드·휴대폰](06-schedule-cloud.md)

[^format]: Codex 공식 문서, 「Build skills」. "A skill is a directory with a `SKILL.md` file plus optional scripts and references. The `SKILL.md` file must include `name` and `description`." https://learn.chatgpt.com/docs/build-skills (확인일 2026-11-01)
[^standard]: Codex 공식 문서, 「Build skills」. "Skills build on the [open agent skills standard](https://agentskills.io)." https://learn.chatgpt.com/docs/build-skills (확인일 2026-11-01)
[^where]: Codex 공식 문서, 「Build skills」. "For repositories, Codex scans `.agents/skills` in every directory from your current working directory up to the repository root." / "`$HOME/.agents/skills` <br /> Any skills checked into the user's personal folder." https://learn.chatgpt.com/docs/build-skills (확인일 2026-11-01)
[^mention]: Codex 공식 문서, 「Skills & Plugins」. "ChatGPT supports `@` mentions, while Codex supports `$` mentions for skills." https://learn.chatgpt.com/docs/skills-and-plugins (확인일 2026-11-01)
[^protected]: Codex 공식 문서, 「Agent approvals & security」. "`<writable_root>/.agents` is protected as read-only when it exists as a directory." https://learn.chatgpt.com/docs/agent-approvals-security (확인일 2026-11-01)
[^dollar]: Codex 공식 문서, 「Slash commands」. "You can also explicitly invoke skills by typing `$` in the chat composer." https://learn.chatgpt.com/docs/reference/slash-commands (확인일 2026-11-01)
[^implicit]: Codex 공식 문서, 「Build skills」. "**Implicit invocation:** ChatGPT or Codex can choose a skill when your task matches the skill `description`." https://learn.chatgpt.com/docs/build-skills (확인일 2026-11-01)
[^frontload]: Codex 공식 문서, 「Build skills」. "Front-load the key use case and trigger words so a host can still match the skill if descriptions are shortened." https://learn.chatgpt.com/docs/build-skills (확인일 2026-11-01)
[^creator]: Codex 공식 문서, 「Skills & Plugins」. "In ChatGPT, start with `@skill-creator`; in Codex, use `$skill-creator`." https://learn.chatgpt.com/docs/skills-and-plugins (확인일 2026-11-01)
[^first]: Codex 공식 문서, 「Skills & Plugins」. "Good first skills include a weekly update, a campaign brief, a meeting follow-up, or any task where the steps and format should stay consistent." https://learn.chatgpt.com/docs/skills-and-plugins (확인일 2026-11-01)
[^plugin]: Codex 공식 문서, 「Skills & Plugins」. "A **plugin** is an installable bundle that can include skills and Model Context Protocol (MCP) servers." https://learn.chatgpt.com/docs/skills-and-plugins (확인일 2026-11-01)
[^shared]: ChatGPT와 Codex는 플러그인 목록 하나를 함께 씁니다. Codex 공식 문서, 「Skills & Plugins」. "ChatGPT and Codex share one universal plugin directory." https://learn.chatgpt.com/docs/skills-and-plugins (확인일 2026-11-01)
[^hooks]: Codex 공식 문서, 「Plugins」. "Review and trust plugin hooks before they run." https://learn.chatgpt.com/docs/plugins (확인일 2026-11-01)
