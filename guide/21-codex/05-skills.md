# 5장. 스킬 옮기기 — `$weekly-review` 한 줄로 주간 회고

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Codex의 스킬은 Claude Code와 **같은 형식**(`SKILL.md`)을 씁니다. 다만 `.agents/skills` 폴더에 두고, `$이름`으로 부릅니다.
> 정리도구의 스킬 3개를 옮긴 뒤, `$weekly-review` 한 줄로 주간 회고를 만들어 원본과 맞춰 봅니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서와 이 가이드의 실습(Codex 터미널에서 실행)을 바탕으로 썼습니다. 스킬이 무엇이고 왜 쓰는지는 [Claude Code 7장](../20-claude-code/07-skills-plugins.md)에서 설명했습니다.

금요일에 한 주의 메모를 모았습니다. 지난번에 쓰던 회고 양식이 있는데, 도구를 바꿨다고 정리 방법까지 다시 설명해야 할까요? 이번에는 만들어 둔 스킬을 Codex로 옮겨 회고를 만들고, 메모 내용 가운데 회고에서 빠진 것은 없는지 살펴봅니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 같은 형식, 다른 위치

가게 일을 마치고 주간 회고를 정리하려 합니다. Claude Code에서 쓰던 스킬이 있는데, Codex에서 쓰려면 내용을 새로 써야 할까요?

이 실습에서는 그럴 필요가 없었습니다. 일을 어떻게 할지 적어 둔 `SKILL.md` 파일을 그대로 옮겼어요. 두 도구가 같은 파일 형식을 쓰기 때문입니다.

달라지는 것은 스킬을 두는 곳과 부르는 법입니다. 정리도구 폴더 안의 `.agents/skills`에 넣고, 이름 앞에 `$`를 붙여 부르면 됩니다.

**스킬 내용은 그대로 두고, Codex가 찾는 위치와 부르는 법을 맞춰 주세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Codex의 스킬도 `SKILL.md` 파일이 든 폴더입니다. `SKILL.md`에는 이름(`name`)과 설명(`description`)이 꼭 있어야 합니다.[^format] 스킬은 여러 도구가 함께 쓰는 공개 표준을 따르기 때문에,[^standard] Claude Code에서 만든 `SKILL.md`를 **고치지 않고** 그대로 옮겼습니다.

다른 것은 폴더를 두는 곳과 스킬을 부르는 법입니다.

:::

| | Claude Code | Codex |
|---|---|---|
| 이 폴더 전용 | `.claude/skills/` | `.agents/skills/` |
| 내 모든 폴더 | `~/.claude/skills/` | `~/.agents/skills/` |
| 부르기 | `/이름` | `$이름` |

출처: Codex 공식 문서[^where][^mention]

::: details 자세히 읽기 (눌러서 펼치기)

옮기기 전에 원래 위치에 둔 채로도 쓸 수 있는지 시험해 봤습니다. `.claude/skills`에 둔 채로 `$weekly-review`를 부르자, Codex는 스킬 목록에서 바로 찾지 못했습니다. 대신 **파일 검색으로** `SKILL.md`를 찾아냈습니다. 이번에는 찾았지만, 정해진 곳에 두는 편이 확실합니다.

:::

<Quiz id="ch505-where" />

## 스킬 옮기기

회고 스킬을 복사해 달라고 부탁했는데, 읽기만 할 수 있어 막혔다는 답이 왔습니다. 파일이 잘못된 줄 알고 스킬부터 열어 보게 됩니다.

이 실습에서는 옮겨 넣을 `.agents` 폴더가 보호되어 있어서 멈췄습니다. 스킬 내용을 고쳐야 하는 상황은 아니었어요.

허락을 묻는 화면이 나오면 무엇을 어디에 쓰려는지 살펴보세요. 실습에서는 허락을 요청할 수 없는 설정이어서, Codex가 알려 준 명령을 터미널에 직접 입력했습니다. 원래 스킬 폴더는 남겨 두고 복사했어요.

**복사가 막히면 쓰려는 내용을 확인한 뒤 허락하거나, 안내받은 명령을 직접 입력하세요.**

Codex에게 이렇게 부탁했습니다.

```
.claude/skills 폴더의 스킬 3개를 Codex가 읽는 위치인 .agents/skills 로 복사해 줘. 원래 폴더는 그대로 둬.
```

그런데 **복사가 막혔습니다.** 4장에서 본 보호 폴더 때문입니다. 작업 폴더 안의 `.agents`는 기본 상태에서는 읽기만 할 수 있습니다.[^protected] Codex는 복사가 차단됐다고 알리고, 사용자가 직접 입력할 명령을 알려 줬습니다.

```bash
mkdir -p .agents/skills
cp -R .claude/skills/meeting-notes .claude/skills/study-notes .claude/skills/weekly-review .agents/skills/
```

::: details 자세히 읽기 (눌러서 펼치기)

두 줄의 뜻은 이렇습니다.

- `mkdir -p .agents/skills`: `.agents/skills` 폴더를 만듭니다. `mkdir`은 "폴더 만들기", `-p`는 "중간 폴더까지 한 번에 만들고, 이미 있으면 그냥 넘어가기"라는 뜻입니다.
- `cp -R 원본1 원본2 원본3 .agents/skills/`: 스킬 폴더 세 개를 `.agents/skills/` 안으로 복사합니다. `cp`는 "복사", `-R`은 "폴더 안의 파일까지 통째로"라는 뜻입니다. 원래 폴더는 그대로 남습니다.

이 가이드에서는 앱이 아니라 **터미널**에서 실습했습니다. 허락 방식을 미리 정해 두고 사용자에게 묻지 않도록 설정했기 때문에, Codex는 허락을 요청하지 못하고 멈췄습니다(이 방식은 7장에서 다룹니다). 앱에서는 이 상황이 어떻게 표시되는지 직접 확인하지 못했습니다. 허락을 묻는 화면이 나오면 **무엇을 어디에 쓰려는지** 읽고 판단하세요.

:::

실습에서는 Codex가 알려 준 명령을 **직접** 실행해 복사했습니다. macOS 터미널을 열고 `cd ~/hello-ai-연습/정리도구`로 폴더에 들어간 뒤, 위의 두 줄을 입력하면 됩니다. 터미널이 처음이라면 [Claude Code 10장](../20-claude-code/10-terminal.md)을 먼저 보세요.

옮긴 뒤에는 `.agents/skills` 아래에 `meeting-notes`, `study-notes`, `weekly-review` 세 폴더가 있는지 확인하세요.

<Quiz id="ch505-move" />

## `$`로 부르기

주간 회고에 적힌 판매 수가 메모와 맞습니다. 좋아요 수도 맞고요. 이제 확인을 마쳐도 될까요?

맞게 옮긴 숫자만 보면 놓치는 것이 있습니다. 이번 실습에서는 뱅쇼 원가 1,800원이 회고에 아예 없었어요. 틀린 숫자를 찾는 것과 빠진 숫자를 찾는 것은 다른 일이었습니다.

원본 메모를 옆에 놓고, 꼭 남겨야 할 내용이 회고에도 있는지 살펴보세요. 같은 내용이 자꾸 빠진다면 스킬에 그 내용을 넣으라는 규칙을 한 줄 더해 보세요.

**회고를 확인할 때는 틀린 것뿐 아니라 빠진 것도 찾아보세요.**

입력창에 `$`를 치면 스킬을 골라 부를 수 있습니다.[^dollar] 이번에는 스킬 이름 하나만 보냈습니다.

```
$weekly-review
```

복사를 마친 뒤에는 파일을 검색하지 않고 `.agents/skills/weekly-review/SKILL.md`를 **바로** 열었습니다. 이어서 회고 메모 3개를 모아 주간 회고를 만들었습니다.

![$weekly-review 를 부르면 Codex는 스킬이 .agents/skills 에 있는지 본다. 있으면 SKILL.md를 바로 열어 주간 회고를 만든다. 옮기기 전 실습(.claude/skills에 둔 채)에서는 스킬 목록에서 찾지 못하고 파일 검색으로 SKILL.md를 찾아냈다. 찾기는 했지만 정해진 자리에 두는 편이 확실하다](assets/ch505-skill-call.svg)

결과: [스킬로 만든 주간 회고](/practice/notes/results/codex/5장-주간회고-스킬로.txt)

::: details 자세히 읽기 (눌러서 펼치기)

숫자와 사실이 맞는지 원본 메모와 비교해 봤습니다.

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

틀린 항목은 없었지만 **빠진 것이 셋** 있었습니다. 회고 양식의 세 칸(잘한 것·아쉬운 것·다음 주에 할 것)에 딱 맞지 않아 뺀 것으로 보입니다. 결과를 읽을 때는 이렇게 **틀린 것뿐 아니라 빠진 것도** 확인하세요. 꼭 들어가야 할 내용이 있다면 스킬에 "뱅쇼 원가처럼 다음 회의에서 다룰 숫자는 다음 주에 할 것에 넣는다"라고 한 줄을 더하면 됩니다.

스킬을 직접 부르지 않아도, 요청이 스킬 설명과 맞으면 Codex가 알아서 고를 수 있습니다.[^implicit] 그래서 설명의 앞부분에는 **언제 쓰는지**를 분명히 적어 두는 것이 좋습니다.[^frontload]

:::

<Quiz id="ch505-call" />

## 새 스킬 만들기와 플러그인

주간 회고를 정리하다 보니 다른 일에도 쓸 만한 플러그인이 눈에 들어옵니다. 스킬과 외부 도구 연결을 한데 묶어 설치하는 꾸러미예요.

편리해 보여도 설치 전에 살펴볼 것이 있습니다. 누가 만들었고 어떤 권한을 요구하는지 확인해 보세요.

안에 자동으로 실행되는 프로그램이 들어 있을 수도 있습니다. 이를 훅이라고 해요. 내가 매번 실행하라고 말하지 않아도 돌아갈 수 있으니, 실행 전에 내용을 보고 믿을 만한지 판단해야 합니다.

**플러그인을 쓰기 전에 만든 곳과 권한, 자동으로 실행되는 훅을 확인하세요.**

처음부터 새 스킬을 만들 때는 기본으로 들어 있는 `$skill-creator`를 부르고, 목표와 작업 단계, 원하는 형식을 설명합니다.[^creator] 공식 문서에서는 첫 스킬을 만들 때 주간 보고나 회의 후속 정리처럼 **단계와 형식이 늘 같은 일**부터 시작하라고 권합니다.[^first] 정리도구의 세 스킬도 이런 일을 합니다.

::: details 자세히 읽기 (눌러서 펼치기)

이번 실습에는 **플러그인**이 필요하지 않으니, 이름과 주의할 점만 알아 두세요. 플러그인은 스킬과 외부 도구 연결을 한데 묶어 설치하는 패키지입니다.[^plugin][^shared] 플러그인에 든 훅(자동으로 실행되는 스크립트)은 실행하기 전에 내용을 살펴보고 믿을 만한지 판단하세요.[^hooks] 처음 보는 플러그인은 [Claude Code 7장](../20-claude-code/07-skills-plugins.md)에서 배운 것처럼 만든 곳과 권한을 먼저 확인하세요.

:::

<Quiz id="ch505-create" />

## 직접 해 보기

1. Codex에게 `.claude/skills`의 스킬 3개를 `.agents/skills`로 복사해 달라고 해 보세요. 허락을 물으면 내용을 읽고 판단하세요. 복사가 막히면 본문의 두 줄 명령을 터미널(앱 메뉴 「View → Open Terminal」도 됨)에서 직접 입력하세요.
2. 새 대화를 열고 입력창에 `$`를 쳐서 세 스킬이 보이는지 확인하세요.
3. `$weekly-review`를 보내고, 결과를 원본 메모와 맞춰 보세요. 틀린 것과 빠진 것을 따로 세어 보세요.
4. 빠진 것이 있으면 스킬에 한 줄을 더하고 다시 실행해 보세요.

**이어지는 과제**: 6장에서는 매주 금요일에 주간 회고가 자동으로 실행되도록 예약하는 법과 클라우드·휴대폰을 살펴봅니다.

## 정리

- 스킬 형식(`SKILL.md`)은 Claude Code와 같습니다. `.agents/skills`에 두고 `$이름`으로 부릅니다.
- `.agents`는 보호 폴더라 옮길 때 막히거나 허락이 필요할 수 있습니다(이 가이드에서는 터미널에서 막힌 것만 확인했습니다).
- `$weekly-review` 한 줄로 주간 회고가 나왔습니다. 항목 5개는 맞았고 3개가 빠졌습니다.
- 틀린 것뿐 아니라 빠진 것도 확인하세요. 같은 문제가 반복되면 스킬을 고쳐 보세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| `$` 멘션 | 달러 멘션 | Codex에서 스킬을 이름으로 부르는 법 |
| `.agents/skills` | 에이전츠 스킬스 | Codex가 현재 폴더에서 쓸 스킬을 찾는 곳 |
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
