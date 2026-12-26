# 3장. 규칙과 스킬 — 옮기지 않아도 된다

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Antigravity는 폴더의 **`AGENTS.md`**를 항상 적용하는 규칙으로 읽고, **`.agents/skills`**에서 알맞은 스킬을 알아서 고릅니다. Codex 단계에서 만든 파일을 **그대로** 쓸 수 있습니다.
> 같은 메모를 `AGENTS.md`가 없을 때와 있을 때 각각 정리시켜 차이를 확인해 봅니다.

먼저 두 가지 말의 뜻부터 알아보겠습니다.

- **규칙 파일**은 AI가 이 폴더에서 일할 때마다 지킬 약속을 적어 둔 파일입니다.
- **스킬**은 자주 하는 일의 순서를 적어 둔 지침 묶음입니다.

더 자세히 알고 싶다면 [Claude Code 6·7장](../20-claude-code/06-claude-md.md)을 읽어 보세요(선택).

이 장에 나온 결과는 터미널 프로그램 `agy`로 직접 실행해 확인했습니다. 앱과 CLI는 같은 에이전트를 쓰므로([1장](01-what-is.md)), 앱에서 따라 해도 됩니다.[^howrun]

회의록을 맡길 때마다 전에 부탁한 날짜 표기와 정리 순서를 다시 적으려니 번거롭습니다. 한 번 적어 둔 약속을 다음 작업에서도 쓸 수 있다면 좋겠지요. 이번에는 그 약속이 새 도구에서도 이어지는지 확인해 봅니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## Antigravity가 찾는 곳

정리도구 폴더를 Antigravity로 열었습니다. Codex에서 쓰던 규칙도 있는데, 새 도구에 맞춰 다시 만들어야 할까요?

이미 규칙을 `AGENTS.md`에 적었다면 그대로 두면 됩니다. Antigravity도 이 이름의 파일을 규칙으로 읽어요. `GEMINI.md`도 읽습니다.

다만 `CLAUDE.md`만 있다면 다릅니다. Antigravity는 이 이름의 파일을 규칙으로 자동 적용하지 않으므로, 지킬 약속을 `AGENTS.md`에도 적어 두세요.

자주 하는 일의 순서를 담은 스킬도 `.agents/skills`에 있다면 옮길 필요가 없습니다.

**Codex에서 쓰던 규칙과 스킬은 이름과 위치를 그대로 두고 쓸 수 있습니다.**

Antigravity는 정해진 폴더에서 규칙과 스킬을 찾습니다.[^where]

| 무엇 | 이 폴더(프로젝트) | 내 모든 폴더 |
|---|---|---|
| 규칙 | `AGENTS.md`·`GEMINI.md`·`.agents/rules/` | `~/.gemini/AGENTS.md` 등 |
| 스킬 | `.agents/skills/이름/SKILL.md` | `~/.gemini/config/skills/` |

출처: Antigravity 공식 문서(일부만 옮김)[^where][^global][^global-skill]

::: details 자세히 읽기 (눌러서 펼치기)

**Codex 단계에서 만든 파일과 이름도 위치도 같습니다.** 규칙 파일은 `AGENTS.md`, 스킬 폴더는 `.agents/skills`입니다. 그래서 정리도구 폴더를 열 때 **아무것도 옮길 필요가 없습니다.**

`CLAUDE.md`는 규칙 파일 목록에 없습니다.[^names] Claude Code에서만 쓰던 규칙이 있다면 `AGENTS.md`에도 적어 두세요. Codex 3장에서 설명한 것과 같은 이유입니다.

![정리도구 폴더에 AGENTS.md·.agents/skills와 CLAUDE.md가 있다. Codex와 Antigravity는 AGENTS.md와 .agents/skills를 읽는다. CLAUDE.md는 Claude Code에서 쓰던 규칙 파일이고, Antigravity의 규칙 파일 목록에는 없다](assets/ch603-where.svg)

`AGENTS.md`에는 맨 앞에 별도의 설정 줄을 붙이지 않고 규칙을 바로 쓰면 됩니다. **파일에 적힌 내용은 항상 적용됩니다**(`always_on`).[^always] 규칙이나 스킬을 고치면 다음 메시지부터 바로 적용됩니다.[^reread]

:::

<Quiz id="ch603-where" />

## 같은 메모로 시험하기

회의록 맨 아래에 규칙 파일에 적어 둔 「원본과 대조할 것」 절이 생겼습니다. 이것만 보고 규칙 파일을 읽었다고 확신해도 될까요?

확인하려면 비교할 것이 필요합니다. 이 가이드에서는 같은 메모에 같은 요청을 했어요. `AGENTS.md`를 폴더 밖으로 옮겼을 때 한 번, 되돌린 뒤에 한 번 실행했습니다.

그 절은 파일이 있을 때만 생겼습니다. 메모나 요청까지 바꿨다면 무엇 때문에 달라졌는지 알기 어려웠겠지요.

물론 각각 한 번씩 본 결과입니다. 규칙을 지킨 회의록에도 날짜 오류가 있어 원본 확인은 필요해요.

**규칙의 영향을 보려면 같은 메모와 같은 요청으로 파일이 없을 때와 있을 때를 비교해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

`AGENTS.md`에는 Codex 3장에서 더한 규칙이 있습니다. "정리한 파일 맨 아래에 「원본과 대조할 것」 절을 둔다"는 규칙입니다. 이 내용은 `AGENTS.md`에만 있으므로, 결과에 그 절이 있는지 보면 파일을 읽었는지 알 수 있습니다.

**같은 메모에 같은 요청**을 해서 두 번 실행했습니다. 나머지 조건이 같아야 `AGENTS.md` 때문에 차이가 났는지 알 수 있습니다.[^same-memo]

:::

```
inbox/회의-2026-10-27-주간회의.txt 메모를 회의록으로 정리해서 notes/ 폴더에 새 파일로 저장해 줘.
```

| 실행 | 「원본과 대조할 것」 절 |
|---|---|
| `AGENTS.md`를 폴더 밖으로 옮겼을 때 | 없음 |
| `AGENTS.md`를 되돌린 뒤 | 있음 |

출처: 이 가이드의 실습 결과(2026-11-01, 각 1회)

결과: [AGENTS.md 없이](/practice/notes/results/antigravity/3장-회의록-AGENTS없이.txt) · [AGENTS.md 있을 때](/practice/notes/results/antigravity/3장-회의록-AGENTS있을때.txt)

::: details 자세히 읽기 (눌러서 펼치기)

실행 기록에서도 차이를 볼 수 있습니다.

- **`AGENTS.md`가 없을 때**: 에이전트가 `AGENTS.md`·`CLAUDE.md`·`GEMINI.md`를 직접 찾아 열어 봤습니다.
- **`AGENTS.md`가 있을 때**: 그 파일을 따로 열지 않았는데도 새 규칙을 지켰습니다. 항상 적용하는 규칙으로 처음부터 전달되어 있었기 때문으로 보입니다.

`CLAUDE.md`는 두 번 모두 **스스로 열어 읽었습니다.** 규칙 파일로 자동으로 전달된 것은 아닙니다. 폴더에 있는 파일을 참고 자료로 읽을 수 있다는 뜻으로 보입니다.

다만 **각각 한 번씩 해 본 결과**라는 점은 기억해 주세요. 이 컴퓨터에는 개인 규칙 파일(`~/.gemini/GEMINI.md`)도 있었고, 실행할 때 함께 적용됐습니다. 그래서 이 파일의 영향으로 `CLAUDE.md`를 읽었는지는 알 수 없습니다. 언제나 이렇게 작동한다고 보기는 어렵고, 이번 실습에서는 이렇게 행동했다고 이해해 주세요.

:::

날짜가 틀린 곳도 하나 있었습니다. `AGENTS.md`가 있을 때 만든 회의록에는 뱅쇼 원가 조사 기한이 `10/31(금)` 대신 `10/30(금)`으로 적혔습니다(메모는 "금요일까지"). **지정한 절을 넣으라는 규칙은 지켰어도 날짜는 틀릴 수 있습니다.** 「원본과 대조할 것」 절이 있다고 안심하지 말고 직접 대조하세요.

::: details 자세히 (눌러서 펼치기)
- 같은 메모를 정리했는데 차이가 하나 더 있었습니다. Codex는 메모의 요일을 2026년 달력에 맞춰 고쳤지만, Antigravity는 메모에 적힌 요일(`10/27(월)`)을 그대로 썼습니다. 연습 메모의 요일은 이야기를 위해 지어낸 것이라 실제 달력과 맞지 않습니다. 도구마다 판단이 다르니, 날짜는 늘 원본과 맞춰 보세요.
:::

<Quiz id="ch603-test" />

## 스킬은 알아서 고른다

회의록을 부탁하면서 정리 순서를 다시 알려 주지는 않았습니다. 그런데 이번 실습에서는 에이전트가 회의록 스킬부터 읽었어요.

어떻게 골랐을까요? 에이전트는 스킬의 이름과 설명을 살펴봅니다. 맡은 일에 맞는 것이 있으면 자세한 지침을 읽는 거예요.

이제 회의록 대신 한 주의 회고를 정리하려고 합니다. 회고용 스킬을 꼭 쓰고 싶다면 알아서 고르기를 기다릴 필요는 없어요. 앱 입력창에 `/weekly-review`라고 적으면 됩니다.

**스킬은 맡은 일에 맞춰 고르지만, 꼭 쓸 스킬은 이름 앞에 `/`를 붙여 직접 부를 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

에이전트는 매번 스킬 이름과 설명(`description`) 목록을 살펴보고, 맡은 일에 맞는 스킬이 있으면 그 스킬의 지침 전체를 읽습니다.[^progressive] 그래서 스킬을 쓰라고 일일이 말할 필요는 없지만, 꼭 쓰게 하고 싶은 스킬이 있다면 이름을 말하면 됩니다.[^mention]

앞서 두 번 실행할 때는 스킬 이야기를 하지 않았는데도, **가장 먼저 `.agents/skills/meeting-notes/SKILL.md`를 읽었습니다.** Codex 5장에서 옮겨 둔 스킬을 그대로 알아본 것입니다.

스킬을 직접 부르려면 앱 입력창에 `/스킬이름`을 입력합니다.[^slash] Codex의 `$이름`과는 다르고, Claude Code의 `/이름`과는 같습니다.

```
/weekly-review
```

:::

이 가이드에서는 터미널에 "weekly-review 스킬로 이번 주 회고를 정리해 줘"라고 스킬 이름을 적어 실행했습니다. 에이전트는 `.agents/skills/weekly-review/SKILL.md`를 읽고, 회고 메모 3개를 모아 주간 회고를 만들었습니다.

결과: [스킬로 만든 주간 회고](/practice/notes/results/antigravity/3장-주간회고-스킬로.txt)

::: details 자세히 읽기 (눌러서 펼치기)

원본 메모와 대조해 볼 사실 8개가 **모두** 들어 있었습니다. 좋아요 12개, 6,000원 오류, 세트 4개, 합계 11개, 인스타 3번, 뱅쇼 1,800원, 전구, 문구 쓰는 데 2시간입니다. 같은 스킬로 Codex가 만든 회고에서는 3개가 빠졌습니다([Codex 5장](../21-codex/05-skills.md)). 지침이 같아도 도구마다 결과는 다를 수 있습니다.

:::

결과에는 `(메모에 없음)`이라는 표시도 여러 곳에 있습니다. 사실이 틀렸다는 뜻이 아니라, 양식에서 요구하는 "왜 잘됐는지"나 "언제 할지"가 메모에 없다는 뜻입니다. 틀리거나 빠진 내용이 있는지 살펴보면서, 이 표시도 맞게 붙었는지 확인해 보세요.

<Quiz id="ch603-skills" />

## 조건부 규칙과 배운 것 남기기

규칙이 하나둘 늘어나자, 지킬 약속을 별도 파일로 나눠 두고 싶어졌습니다. 그런데 파일에 약속만 적어서는 적용되지 않습니다.

`.agents/rules/` 폴더에 넣는 파일은 한 가지가 더 필요합니다. 맨 앞에 언제 적용할지 정하는 `trigger` 설정을 적어야 해요.

늘 적용하려면 `always_on`이라고 정확히 씁니다. 이 설정이 없거나 틀리면 아무런 안내 없이 규칙이 무시됩니다.

약속이 몇 줄뿐이라면 `AGENTS.md` 하나로도 충분해요. 파일을 나누는 일부터 서두를 필요는 없습니다.

**규칙을 `.agents/rules/`에 나눠 넣을 때는 적용 시점을 정하는 `trigger`를 꼭 적으세요.**

::: details 자세히 읽기 (눌러서 펼치기)

규칙이 많아지면 `.agents/rules/` 폴더에 여러 파일로 나눠 둘 수 있습니다. 이 파일들은 맨 앞의 설정 줄에 언제 적용할지(`trigger`)를 꼭 적어야 합니다. 적지 않거나 틀리게 적으면 **아무런 안내 없이 무시됩니다.**[^trigger]

설정값은 철자까지 정확하게 써야 합니다. 예를 들어 규칙을 항상 적용하려면 소문자와 밑줄로 `always_on`이라고 써야 합니다. `alwaysOn`처럼 붙여 쓰면 알아보지 못해 무시합니다.[^trigger][^always] 정리도구처럼 규칙이 몇 줄뿐이라면 `AGENTS.md` 하나로 충분합니다.

규칙에는 "늘 지킬 것"을, 스킬에는 "여러 단계로 하는 일"을 적습니다.[^rule-skill] 예를 들어 "날짜는 10/27(월)처럼 쓴다"는 규칙이고, "회고 메모 3개를 모아 주간 회고를 만든다"는 스킬입니다.

:::

대화 중에 고쳐 준 내용을 규칙이나 스킬로 남기고 싶다면 입력창에 `/learn`을 입력해 보세요. 에이전트가 고칠 내용을 제안하고, **내가 승인한 뒤에만** 파일에 적습니다.[^learn]

예를 들어 대화 중에 「날짜는 10/27(월)처럼 써 줘」라고 고쳐 준 적이 있다고 해 보겠습니다. 그 뒤 `/learn`을 입력하면 에이전트가 이 내용을 규칙으로 남기자고 제안합니다. 제안을 읽어 보고 승인해야 파일에 적힙니다.

<Quiz id="ch603-rules" />

## 직접 해 보기

1. 정리도구 폴더를 Antigravity 프로젝트로 열어 보세요(2장). 아무것도 옮길 필요가 없습니다.
2. 회의 메모 정리를 맡기고, 결과 맨 아래에 「원본과 대조할 것」 절이 있는지 확인해 보세요.
3. 더 확실히 확인하고 싶다면 `AGENTS.md`를 잠시 다른 곳으로 옮긴 뒤 같은 요청을 한 번 더 해 보세요. 결과를 비교하고 나면 파일을 원래 자리로 되돌리세요.
4. `/weekly-review`로 주간 회고를 만들고 원본과 대조하면서, 틀리거나 빠진 내용이 몇 개나 있는지 세어 보세요.

**이어지는 과제**: 4장에서는 Antigravity의 권한 프리셋과 되돌리기를 Claude Code·Codex와 비교합니다.

## 정리

- Antigravity는 `AGENTS.md`·`GEMINI.md`와 `.agents/skills`를 읽습니다. Codex에서 만든 파일을 그대로 쓸 수 있습니다.
- 같은 메모로 시험했을 때 「원본과 대조할 것」 절은 `AGENTS.md`가 없으면 0, 있으면 1개였습니다.
- 스킬은 따로 말하지 않아도 알아서 골랐습니다. 직접 부를 때는 `/스킬이름`을 입력합니다.
- `.agents/rules/` 파일에는 `trigger`를 꼭 적어야 합니다. 대화에서 배운 내용은 `/learn`으로 제안받고 승인한 뒤 남길 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| always_on | 올웨이즈 온 | 항상 적용하는 규칙 |
| trigger | 트리거 | 규칙을 언제 적용할지 정하는 값 |
| `/learn` | 런 | 대화에서 배운 내용을 규칙·스킬로 남기자고 제안하는 명령 |

<ChapterDone :chapter="603" />

다음 장: [4장. 권한과 되돌리기](04-permissions-undo.md)

[^howrun]: 이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서와, 이 가이드가 Antigravity CLI `agy` 1.4.12로 실행한 결과를 바탕으로 썼습니다. 이 가이드는 실습용 다른 AI 도구 안에서 `agy`를 불러 실행했습니다. 2026년 11월 1일에는 공식 FAQ가 이런 사용을 개인 요금제에서 지원하지 않는다고 했지만, 12월 6일에 다시 보니 손대지 않은 `agy`를 다른 도구에서 부르는 것은 허용으로 바뀌었습니다([7장](07-safety-choose.md)). 따라 할 때는 앱이나 터미널에서 직접 실행하면 됩니다.
[^same-memo]: Codex 단계의 검토에서 "전과 후에 다른 메모를 쓰면 엄밀한 비교가 아니다"라는 지적을 받았습니다. 그래서 이번에는 같은 메모로 두 번 실행했습니다.
[^where]: Antigravity 공식 문서, 「Customization discovery」. "**Workspace**: the `.agents/` folder in your project, plus `AGENTS.md` and `GEMINI.md` files." / "| [Rules](https://antigravity.google/docs/rules) | `rules/*.md`, `AGENTS.md`, `GEMINI.md` |" / "| [Skills](https://antigravity.google/docs/skills) | `skills/<name>/SKILL.md` |" https://antigravity.google/docs/customization-discovery (확인일 2026-11-01)
[^global]: Antigravity 공식 문서, 「Rules」. "**Standalone global files** (no frontmatter needed, always active): `~/.gemini/AGENTS.md`, `~/.gemini/GEMINI.md`, `~/.gemini/config/AGENTS.md`, or `~/.gemini/config/GEMINI.md`" https://antigravity.google/docs/rules (확인일 2026-11-01)
[^global-skill]: Antigravity 공식 문서, 「Customization discovery」. "To use a personal skill in both the Antigravity App and the Antigravity CLI, put it in `~/.gemini/config/skills/`." https://antigravity.google/docs/customization-discovery (확인일 2026-11-01)
[^names]: Antigravity 공식 문서, 「Rules」. "You can place an `AGENTS.md` or `GEMINI.md` file—or a `.agents/rules/` directory—in your workspace folder and in any parent folder up to the repository root." https://antigravity.google/docs/rules (확인일 2026-11-01)
[^always]: Antigravity 공식 문서, 「Rules」. "**`AGENTS.md` and `GEMINI.md` do not use frontmatter.** Antigravity treats its entire content as plain Markdown and keeps it continuously active (`always_on`)." https://antigravity.google/docs/rules (확인일 2026-11-01)
[^reread]: Antigravity 공식 문서, 「Customization discovery」. "Antigravity rereads your rules and skills before each turn, so a new or edited file applies to your next message without a restart." https://antigravity.google/docs/customization-discovery (확인일 2026-11-01)
[^progressive]: Antigravity 공식 문서, 「Agent skills」. "On every turn, the agent sees a list of available skills with their names and descriptions. If a skill looks relevant to your task, the agent reads the full instructions and follows them." https://antigravity.google/docs/skills (확인일 2026-11-01)
[^mention]: Antigravity 공식 문서, 「Agent skills」. "You don’t need to explicitly tell the agent to use a skill—it decides based on context. However, you can mention a skill by name if you want to ensure it’s used." https://antigravity.google/docs/skills (확인일 2026-11-01)
[^slash]: Antigravity 공식 문서, 「Agent skills」. "**Manual slash command**: Type `/<skill-name>` in the message box to explicitly invoke a skill." https://antigravity.google/docs/skills (확인일 2026-11-01)
[^trigger]: Antigravity 공식 문서, 「Rules」. "**Every `.md` file inside `rules/` must start with YAML frontmatter** declaring a valid `trigger`." / "If a file in `.agents/rules/*.md` omits frontmatter or specifies an unrecognized `trigger` value (such as camelCase `alwaysOn` or `modelDecision`), Antigravity silently discards the rule." https://antigravity.google/docs/rules (확인일 2026-11-01)
[^rule-skill]: Antigravity 공식 문서, 「Rules」. "**Rule vs. Skill**: Write a **rule** for _constraints and invariants_ (for example, “Always use `zod` for validation” or “Never import `internal/` across packages”). Write a **[skill](https://antigravity.google/docs/skills)** for _multi-step workflows_ (for example, “How to run database migrations”)." https://antigravity.google/docs/rules (확인일 2026-11-01)
[^learn]: Antigravity 공식 문서, 「Slash commands overview」. "The agent proposes changes in a `learning_proposal.md` artifact and writes files only after you approve." https://antigravity.google/docs/slash-commands (확인일 2026-11-01)
