# 12장. 전문가처럼 쓰기 — 일에 맞게 고르고, 필요할 때 하나씩 쌓기

<Badge type="warning" text="심화" /> 앞 장을 익힌 뒤 더 잘 쓰고 싶을 때 읽으세요.

> **한 줄 요약**: 전문가는 **일의 크기에 맞는 기능을 고르는** 사람입니다. 기능을 많이 쓴다고 전문가가 되는 것은 아닙니다. 처음부터 다 설정하지 말고, **같은 불편이 반복될 때** 하나씩 더해 보세요.
> 이 장에서는 3단계에서 만든 「정리 도구」를 매주 써 봅니다. 같은 순서로 되풀이하는 습관인 루틴을 만드는 것입니다.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서를 바탕으로 썼습니다. 어느 AI에나 통하는 "전문가처럼 쓰기" 원리는 [1단계 11장](../00-common/11-expert.md)에 있습니다. 여기서는 Claude Code의 기능을 고르고 하나씩 더하는 법을 배웁니다.

## 일의 크기에 맞게 고르기

숙제 한 문제를 물을 때와 파일을 여러 개 고칠 때는 필요한 기능이 다릅니다. 아래 표에서 내 일에 맞는 기능을 찾아보세요.

Code 탭에서 일을 이어 가는 한 묶음을 세션이라고 합니다. CLAUDE.md는 Claude가 따를 규칙을 적는 파일입니다. 자주 쓰는 절차를 저장해 다시 부르는 기능은 스킬입니다.

| 이런 일이면 | 이걸 쓴다 | 배운 곳 |
|---|---|---|
| 질문 하나, 글 한 편 | 채팅(Claude 앱의 Chat) | [2단계](../10-claude/) |
| 내 폴더의 파일 읽고 고치기 | Code 탭 세션 | [2장](02-install.md) |
| 크고 방법이 여러 가지인 일 | 「계획」 모드로 방법부터 | [5장](05-delegate-well.md) |
| 매번 다시 말하는 규칙 | CLAUDE.md | [6장](06-claude-md.md) |
| 같은 절차를 자주 하는 일 | 스킬(`/이름`) | [7장](07-skills-plugins.md) |
| 정해진 때 저절로 할 일 | 예약 작업 | [8장](08-parallel-cloud-schedule.md) |
| 한 줄로 확인하거나 일을 자동으로 처리하기 | 터미널의 `claude -p` | [10장](10-terminal.md) |
| 잘못되면 되돌려야 하는 일 | 되감기 + Git 기록 | [4장](04-permissions-undo.md) |

`/이름`은 빗금 뒤에 스킬 이름을 적어 부른다는 뜻입니다. 터미널은 글로 명령을 적는 화면입니다. `claude -p`는 그 화면에서 한 번 요청하고 끝내는 명령입니다. 되감기는 앞선 시점을 골라 대화나 파일 변경을 되돌리는 기능입니다. Git은 파일을 바꾼 기록을 남기는 도구입니다.

공식 문서도 기능을 쓰는 때에 따라 나눕니다. CLAUDE.md는 세션마다 늘 보고, 스킬은 필요할 때 부릅니다. 정해진 때 저절로 도는 기능도 있습니다.[^match] 큰 기능을 쓰면 할 수 있는 일이 늘어납니다. 하지만 그만큼 확인할 것도 늘어납니다.

내 일 하나를 떠올려 표에서 맞는 줄을 찾아보세요. "매주 금요일 저녁에 이번 주를 돌아보는 글 만들기"라면 어떨까요? 「정해진 때 저절로 할 일」에 맞으니 예약 작업을 씁니다. 맞는 줄이 없으면 대개 채팅이나 Code 탭 세션 하나로 충분합니다.

<Quiz id="ch412-choose" />

## 한 번에 다 만들지 말고 쌓아 가기

**처음부터 모든 것을 설정할 필요는 없습니다.** 공식 문서는 기능을 더하면 좋을 때를 알려 줍니다.[^build]

| 이런 일이 생기면 | 이걸 더한다 |
|---|---|
| Claude가 같은 규칙이나 명령을 두 번 잘못 따른다 | CLAUDE.md에 적기 |
| 같은 요청으로 일을 자꾸 시작한다 | 스킬로 저장하기 |
| 같은 절차를 세 번째 붙여 넣는다 | 스킬로 저장하기 |
| 브라우저에서 자료를 자꾸 복사해 온다 | 커넥터로 서비스 연결하기 |
| 묻지 않아도 매번 해야 할 일이 있다 | 훅으로 명령 돌리기 |

출처: Claude Code 공식 문서(일부만 옮김)[^build]

표의 마지막 두 기능은 이 가이드에서 깊이 다루지 않았습니다.

- Gmail·캘린더의 내용을 자꾸 복사해 온다면 Claude에 연결할 수 있습니다. 그러면 직접 복사해 붙여 넣지 않아도 Claude가 내용을 읽습니다. 이렇게 외부 서비스를 연결하는 기능이 **커넥터**입니다([7장](07-skills-plugins.md)).
- 파일을 고칠 때마다 맞춤법 검사를 돌리고 싶을 수 있습니다. 이처럼 정해진 순간에 명령이 저절로 돌게 하는 기능이 **훅**(Hook)입니다. 같은 일이 자꾸 반복되어 훅이 필요해지면 공식 문서를 찾아보세요.

이 가이드의 정리 도구도 조금씩 자랐습니다. 2장의 긴 요청 → 5장의 양식 → 6장의 CLAUDE.md → 7장의 스킬 순서입니다. **불편을 먼저 겪고, 그다음에 도구를 만든** 것입니다.

**이미 만든 것을 고칠 때**도 같은 기준을 씁니다. 같은 실수가 또 나오면 CLAUDE.md를 고칩니다. 채팅에서 한 번 고치고 끝내면 같은 일이 반복될 수 있기 때문입니다. 스킬로 일을 시킨 뒤 같은 부분을 자꾸 직접 고친다면, 스킬에 적힌 지시를 고칩니다.[^update]

<Quiz id="ch412-build" />

## 이제 안 해도 되는 습관

인터넷에서 아래와 같은 AI 사용 요령을 볼 수 있습니다. 예전 AI 모델에 필요했던 방법입니다. 하지만 지금은 오히려 방해가 되기도 합니다. 처음 쓴다면 **따라 하지 않아도 된다**는 것만 알아 두세요. 공식 문서의 설명 중 이 가이드 독자에게 필요한 것만 옮겼습니다.[^stop]

| 예전 요령 | 지금 쓸 방법 |
|---|---|
| "중요!"나 대문자로 강조하기 | 평범한 한 줄로 적기 |
| "멈추지 말고 끝까지 해"라고 다그치기 | 확인 기준 주기(5장) |
| CLAUDE.md에 폴더 구조 길게 적기 | 폴더에 없는 것만 적기 |

Claude는 평범하게 적은 한 줄도 따릅니다. 강조를 쌓으면 규칙을 지나치게 따를 수 있습니다. 예를 들어 "무조건 짧게"를 거듭 강조한다고 해 보세요. 그러면 숙제 설명에서 필요한 풀이까지 줄일 수 있습니다.

끝까지 하라고 다그칠 필요도 없습니다. 사용자와 Claude가 함께 하기로 정한 일은 Claude가 대개 끝까지 합니다. 그래서 다그치기보다 결과를 어떻게 확인할지 알려 주세요.

폴더 구조는 어떤 폴더 안에 어떤 파일과 폴더가 있는지를 뜻합니다. 폴더는 Claude가 직접 읽으니 구조를 길게 적을 필요가 없습니다. "폴더에 없는 것"은 폴더를 읽어도 알 수 없는 규칙 등을 말합니다.

출처: Claude Code 공식 문서[^stop]

**꼭 지켜야 하는 규칙**에는 강조 대신 다른 장치를 씁니다. 공식 문서는 이런 규칙을 훅이나 거부 규칙으로 바꾸라고 합니다.[^stop] 거부 규칙은 어떤 일을 하지 못하게 막는 규칙입니다. 이 가이드 독자라면 우선 4장의 권한 모드와 Git 기록으로 지키면 충분합니다. 권한 모드는 Claude가 어떤 일을 해도 되는지 정하는 방식입니다.

<Quiz id="ch412-stop" />

## 매주 정리 루틴

3단계에서 만든 도구를 매주 이렇게 써 보세요.

1. **모으기**: 회의·공부 메모나 하루를 돌아본 메모를 그때그때 `inbox` 폴더에 넣습니다. 개인 정보는 지웁니다.
2. **정리하기**: `/meeting-notes`나 `/study-notes`를 부릅니다. 금요일엔 `/weekly-review`를 부르거나 예약해 둡니다.
3. **확인하기**: Claude가 보여 준 **점검 결과와 "확인이 필요한 점"**을 읽습니다. 숫자·맡은 사람·마쳐야 할 날짜를 원본과 맞춰 보세요.
4. **기록하기**: 마음에 들면 파일을 바꾼 기록인 커밋으로 남깁니다(4장). 나중에 되돌릴 때 쓸 수 있습니다.
5. **고치기**: 같은 문제를 두 번 짚었다면 CLAUDE.md나 스킬을 고칩니다.

**처음부터 완벽할 필요는 없습니다.** 한 주에 한 번 써 보고 불편했던 점 하나만 고쳐 보세요. 이렇게 몇 주가 지나면 나에게 꼭 맞는 도구가 됩니다.

<Quiz id="ch412-routine" />

## 정리

- 일의 크기에 맞게 고릅니다. 질문은 채팅, 파일 일은 Code를 씁니다. 큰 일은 계획부터 세웁니다. 반복하는 일은 CLAUDE.md·스킬, 정해진 때 할 일은 예약을 씁니다.
- 처음부터 다 설정하지 않습니다. 같은 불편이 반복될 때 하나씩 더합니다. 이미 만든 것도 같은 기준으로 고칩니다.
- 강조하거나 다그치기보다 평범한 한 줄로 적습니다. 결과를 확인할 기준도 줍니다. 꼭 지킬 규칙은 권한 모드·Git 같은 장치로 지킵니다.
- 모으기 → 정리하기 → 확인하기 → 기록하기 → 고치기를 매주 되풀이합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Hook | 훅 | 정해진 순간마다 저절로 도는 명령 |
| Routine | 루틴 | 매주 같은 순서로 일하는 습관 |

8장에 나온 Routines는 예약 작업 기능의 예전 이름입니다. 이 장의 루틴은 기능 이름이 아니라 일하는 습관을 뜻합니다.

<ChapterDone :chapter="412" />

다음 장: 3단계 Claude Code 가이드를 마쳤습니다. 같은 정리 도구를 OpenAI의 Codex로 옮겨 보려면 [3단계 · Codex 가이드](../21-codex/)로 이어 가세요. [3단계 · Claude Code 목차](./)에서 다시 보고 싶은 장을 고르거나, [AI 지식 레벨 시험](../00-common/level-test.md)으로 지금까지 배운 것을 확인해 볼 수도 있습니다.

[^match]: Claude Code 공식 문서, 「Extend Claude Code」. "Features range from always-on context that Claude sees every session, to on-demand capabilities you or Claude can invoke, to background automation that runs on specific events." https://code.claude.com/docs/en/features-overview (확인일 2026-10-31)
[^build]: Claude Code 공식 문서, 「Extend Claude Code」. "You don't need to configure everything up front. Each feature has a recognizable trigger, and most teams add them in roughly this order" / "Claude gets a convention or command wrong twice" / "You keep typing the same prompt to start a task" / "You paste the same playbook or multi-step procedure into chat for the third time" / "You keep copying data from a browser tab Claude can't see" / "You want something to happen every time without asking" https://code.claude.com/docs/en/features-overview (확인일 2026-10-31)
[^update]: Claude Code 공식 문서, 「Extend Claude Code」. "A repeated mistake or a recurring review comment is a CLAUDE.md edit, not a one-off correction in chat. A workflow you keep tweaking by hand is a skill that needs another revision." https://code.claude.com/docs/en/features-overview (확인일 2026-10-31)
[^stop]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Current ones follow a plainly worded line, and piling on emphasis mostly makes Claude over-apply the rule. If it's a rule that can't bend, turn it into a hook or a deny rule." / "Current models usually carry on through an agreed task without being told" / "Giving Claude a check to pass is different, and still worth doing." / "Claude reads the repo itself. Only write down what isn't in there." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
