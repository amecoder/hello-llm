# 6장. 프로젝트 기억 — CLAUDE.md로 내 규칙 적어 두기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 매번 다시 말하는 규칙은 폴더의 **CLAUDE.md** 파일에 적어 둡니다. Claude는 새 작업을 시작할 때마다 이 파일을 읽습니다.
> 다만 **꼭 따르게 막는 장치는 아닙니다.** 답할 때 보고 쓰는 정보인 **맥락**입니다. 짧고 구체적으로 쓸수록 잘 지킵니다.

이 장은 2026년 10월 31일에 확인한 자료로 썼습니다. Claude Code 공식 문서와 macOS 데스크톱 앱을 살펴봤습니다. macOS는 맥 컴퓨터를 움직이는 기본 프로그램입니다. 앱은 한국어 화면과 유료 계정으로 확인했습니다.

5장에서 만든 양식을 계속 쓰려면 Claude에게 알려 줘야 합니다. 그래서 이 장에서는 양식을 쓰는 방법을 "기본 규칙"으로 묶어 두겠습니다.

## 세션은 매번 처음부터 시작한다

새로 온 친구와 숙제하면 약속을 다시 알려 줘야 합니다. Claude Code도 새 작업을 열면 앞서 한 말을 모릅니다. 이렇게 한 번 열어 이어 가는 작업을 **세션**이라고 합니다.

세션은 매번 **빈 상태로 시작합니다.** 앞 세션에서 "날짜는 이렇게 써 줘"라고 했어도 새 세션은 모릅니다.[^fresh] 그래서 세션이 바뀌어도 기억을 이어 주는 장치가 두 가지 있습니다.[^two] 내가 직접 쓰는 **CLAUDE.md**와 Claude가 스스로 적는 **자동 메모리**입니다.

이 장은 내가 직접 쓰는 **CLAUDE.md**만 다룹니다. 자동 메모리는 내가 고쳐 달라고 한 내용을 Claude가 스스로 적는 메모입니다. 지금은 따로 할 일이 없습니다.[^two]

::: details 두 장치를 나란히 보면 (눌러서 펼치기)
| | CLAUDE.md | 자동 메모리 |
|---|---|---|
| 누가 쓰나 | 내가 | Claude가 |
| 무엇이 들어가나 | 지시와 규칙 | 내가 고쳐 준 것, 내 취향 |
| 언제 읽히나 | 모든 세션 시작 때 | 모든 세션 시작 때(앞부분만) |

출처: Claude Code 공식 문서[^two]
:::

<Quiz id="ch406-fresh" />

## 무엇을 적나

CLAUDE.md에는 **"안 적으면 매번 다시 설명할 것"**을 적습니다.[^when] 이럴 때 적어 보세요.

- Claude가 **같은 실수를 두 번째** 할 때
- 지난 세션에서 **고쳐 달라고 한 말을 또 하고** 있을 때
- 새로 온 사람에게도 **똑같이 알려 줘야 할** 내용일 때

출처: Claude Code 공식 문서[^when]

규칙은 **지켰는지 확인할 수 있게 자세히** 씁니다.[^concrete]

| 아쉬운 규칙 | 나은 규칙 |
|---|---|
| 날짜를 깔끔하게 써 줘 | 날짜는 10/27(월)처럼 쓴다 |
| 정리를 잘 해 줘 | 할 일은 표로 쓰고 담당·기한을 꼭 넣는다 |
| 원본을 조심해 | inbox 원본 메모는 절대 고치지 않는다 |

담당은 일을 맡은 사람, 기한은 끝낼 날짜입니다. 원본은 처음 받은 파일을 말합니다. inbox는 이 실습에서 원본 메모를 넣어 둔 폴더 이름입니다. 나은 규칙은 결과를 보고 "지켰나?"를 바로 확인할 수 있습니다.

**짧게 쓰세요.** 공식 문서는 파일 하나를 **200줄 아래로** 두라고 합니다. 길수록 Claude가 읽을 정보가 많아집니다. 그래서 규칙을 덜 지키게 됩니다.[^short] 여러 단계로 된 일은 7장의 스킬로 옮기는 편이 낫습니다. 스킬은 자주 시키는 일을 묶어 두고 불러 쓰는 방법입니다.[^when]

<Quiz id="ch406-what" />

## 실습 — 내 규칙으로 CLAUDE.md 만들기

4장에서 적어 둔 "공통 규칙"을 CLAUDE.md로 만들어 보세요. 입력창에 아래 요청을 적어 보냅니다. 규칙을 파일에 두면 매번 다시 말할 필요가 줄어듭니다.

![CLAUDE.md 요청. ① 입력창에 규칙 5가지를 적은 요청에 빨간 번호가 붙어 있다](assets/shot-22-claudemd-prompt-marked.png)

```
이 폴더용 CLAUDE.md를 만들어 줘. 넣을 규칙: 1) inbox 원본 메모는 절대 고치지 않는다 2) 정리할 때는 templates 폴더의 양식을 쓴다 3) 날짜는 10/27(월)처럼 쓴다 4) 메모에 없는 내용은 지어내지 말고 (메모에 없음)이라고 쓴다 5) 할 일은 표로 쓰고 담당·기한을 꼭 넣는다. 짧게, 20줄 안으로.
```

Claude가 폴더 맨 위에 `CLAUDE.md`를 만들었습니다. 결과는 [6장-CLAUDE.md.txt](/practice/notes/results/6장-CLAUDE.md.txt)에서 볼 수 있습니다. 규칙 5개가 굵은 글씨로 한 줄씩 들어갔습니다. 할 일 표 예시도 붙었습니다.

폴더 맨 위의 `CLAUDE.md`는 그 폴더에서 일할 때 함께 쓰는 규칙입니다. `.claude/CLAUDE.md`에 두어도 됩니다. 이를 **프로젝트 지시**라고 부릅니다. 이 폴더에서 일하는 모든 세션에 적용됩니다.[^where]

<Quiz id="ch406-make" />

## 지키는지 시험하기 — 새 세션에서

CLAUDE.md는 **세션을 시작할 때** 읽힙니다.[^fresh] 그래서 **새 세션**을 열어 시험합니다. 이번에는 글의 틀이나 날짜 쓰는 법을 말하지 않습니다. 아래처럼 짧게만 부탁해 보세요.

![새 세션의 짧은 요청. ① 「inbox의 회고 메모 3개로 이번 주 주간 회고를 써 줘.」에 빨간 번호가 붙어 있다](assets/shot-23-claudemd-test-marked.png)

```
inbox의 회고 메모 3개로 이번 주 주간 회고를 써 줘.
```

회고는 지난 일을 돌아보는 글입니다. 나온 결과인 [6장-주간회고-2026-10-27.txt](/practice/notes/results/6장-주간회고-2026-10-27.txt)를 규칙과 맞춰 봤습니다.

| 규칙 | 결과 |
|---|---|
| templates 양식을 쓴다 | 5장의 KPT 양식 그대로 |
| 날짜는 10/27(월)처럼 | `10/30(목)`, `11/3(월)` 형식 |
| 메모에 없으면 (메모에 없음) | '왜'가 없는 칸 두 곳에 `(메모에 없음)` |
| 원본은 고치지 않는다 | inbox 메모는 그대로 |

KPT는 잘한 것·아쉬운 것·다음 주에 할 것을 나눠 쓰는 양식입니다.

출처: 이 가이드의 실습 결과(2026-10-31)

숫자도 모두 메모와 같았습니다. 인스타 3번, 좋아요 12개, 잘못 쓴 가격 6,000원이 그대로 들어갔습니다. 메모의 "세트 4개·주간 11개"라는 수량도 그대로 옮겼습니다. 세트는 묶음, 주간은 한 주 동안을 뜻합니다. 다만 무엇의 묶음인지, 무엇을 센 수인지는 이 글에 나와 있지 않습니다. 메모의 "뱅쇼 원가 1,800원"도 그대로 옮겼습니다. 원가는 만드는 데 드는 돈입니다. 뱅쇼가 무엇인지는 이 글에 설명되어 있지 않습니다. 여기서는 메모의 금액을 그대로 옮겼는지 확인합니다.

![결과 화면. ① Claude가 양식의 점검표로 스스로 확인한 「점검 결과」, ② 「확인이 필요한 것 3가지」, ③ 세션 정보 칸의 결과물(주간회고 파일)에 빨간 번호가 붙어 있다](assets/shot-24-claudemd-result-marked.png)

①을 보면 Claude가 **점검표로 스스로 확인**했습니다. 점검표는 빠뜨린 것이 없는지 살피는 목록입니다. 5장에서 만든 양식 안내에 들어 있던 표입니다. 확인한 메모의 수(회고 메모 3/3)도 밝혔습니다.

②에서는 확인이 필요한 것 세 가지를 먼저 알려 왔습니다.

- 메모의 요일이 실제 달력과 다르다는 점. 이 가이드는 2장에서 메모의 날짜가 "지어낸 날짜"라고 밝혔습니다. Claude가 이번 답변에서 새로 지어낸 날짜를 뜻하지는 않습니다.
- 이유가 메모에 없는 칸
- 원본 메모에 기록되지 않은 수정이 있다는 점[^memo-edit]. 다만 누가 어디를 고쳤다는 뜻인지는 이 글에 나와 있지 않습니다. 그래서 이 말만으로 Claude가 원본 메모를 고쳤다고 볼 수는 없습니다.

**규칙과 점검표를 적어 두면, 결과와 함께 무엇을 보고 썼는지도 돌아옵니다.**

<Quiz id="ch406-test" />

## 강제 규칙은 아니다

공식 문서는 CLAUDE.md가 **답할 때 참고하는 정보**라고 밝힙니다. 반드시 따르게 만드는 설정은 아닙니다.[^context] 그래서 다음처럼 써 보세요.

- 꼭 지켜야 하는 것일수록 **구체적이고 짧게** 씁니다. 구체적일수록 지키는 정도가 덜 들쭉날쭉합니다.[^context]
- **서로 맞지 않는 규칙**이 있으면 Claude가 아무거나 하나를 고를 수 있습니다. 그래서 가끔 읽어 보고 낡은 규칙을 지웁니다.[^conflict]
- 원본 폴더 지우기처럼 꼭 막아야 할 일도 있습니다. 이런 일은 CLAUDE.md만 믿지 않습니다. 4장의 권한 모드와 Git 기록도 함께 씁니다. 권한 모드는 Claude가 어디까지 해도 되는지 정하는 설정입니다. 예를 들어 「수동」 모드에서는 파일을 고치거나 명령을 실행하기 전에 먼저 묻습니다. Git은 파일이 바뀐 기록을 남기는 도구입니다. 파일 상태를 저장한 기록인 커밋을 남겨 두면, 실수해도 그 기록으로 되돌릴 수 있습니다.

이 장의 그림 속 답변 끝에 "상태:" 줄이 보일 수 있습니다. 화면을 찍은 컴퓨터에는 개인 지시 파일(`~/.claude/CLAUDE.md`)이 있습니다. 모든 폴더에 적용되는 규칙 때문에 생긴 줄입니다. 내 화면에 없어도 정상입니다.[^where]

::: details 내 컴퓨터 전체에 적용되는 CLAUDE.md도 있다
`~/.claude/CLAUDE.md`는 내 사용자 폴더에 있는 파일입니다. 여기에 적은 지시는 **모든 폴더의 세션**에 적용됩니다.[^where] 주소 앞의 물결표는 내 사용자 폴더를 뜻합니다.

이 가이드의 화면을 찍은 컴퓨터에도 개인 지시가 있습니다. 그래서 답변 끝에 "상태:" 줄이 붙는 등 화면이 조금 다릅니다. 한 폴더에만 쓸 규칙은 그 폴더의 CLAUDE.md에 적으세요.
:::

<Quiz id="ch406-not-enforced" />

## 직접 해 보기

1. 4장에서 적은 공통 규칙을 3~5줄로 다듬어 보세요. "지켰나?"를 확인할 수 있게 구체적으로 씁니다.
2. 위 요청처럼 CLAUDE.md를 만들어 달라고 해 보세요. 파일 칸에서 내용을 확인합니다.
3. **새 세션**을 열어 짧은 요청을 보내 보세요. 규칙을 읽었는지 보려는 것이므로 글의 형식은 말하지 않습니다.
4. 결과를 규칙 표와 하나씩 맞춰 보세요. 안 지킨 규칙이 있으면 더 구체적으로 고쳐 씁니다.

**이어지는 과제**: 지금은 "회의록 정리해 줘", "공부 노트 만들어 줘"를 매번 말로 합니다. 7장에서는 이 요청들을 `/회의정리` 같은 **스킬**로 만들어 한 줄로 부릅니다.

## 정리

- 세션은 매번 처음부터 시작합니다. 다시 설명할 것은 CLAUDE.md에 적습니다.
- 같은 실수나 지적이 두 번째 나오면 적을 때입니다. 구체적으로 쓰고, 200줄 아래로 둡니다.
- 폴더 맨 위의 CLAUDE.md는 그 폴더의 모든 세션에 적용됩니다. `~/.claude/CLAUDE.md`는 모든 폴더에 적용됩니다.
- 지키는지는 새 세션에서 짧은 요청으로 시험합니다.
- 반드시 따르게 하는 장치는 아닙니다. 꼭 막아야 하는 일은 권한 모드·Git 기록도 함께 써서 막습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| CLAUDE.md | 클로드 엠디 | 내가 적고 Claude가 세션마다 읽는 규칙 파일 |
| Auto memory | 오토 메모리 (자동 메모리) | Claude가 내가 고쳐 준 것과 취향을 적는 메모 |
| Project instructions | 프로젝트 인스트럭션 (프로젝트 지시) | 그 폴더의 모든 세션이 함께 쓰는 CLAUDE.md |
| Context | 컨텍스트 (맥락) | 답할 때 보고 쓰는 정보. 꼭 따르게 하지는 못함 |

<ChapterDone :chapter="406" />

다음 장: [7장. 스킬·플러그인·외부 도구](07-skills-plugins.md)

[^fresh]: Claude Code 공식 문서, 「How Claude remembers your project」. "Each Claude Code session begins with a fresh context window." / "Claude reads them at the start of every session." https://code.claude.com/docs/en/memory (확인일 2026-10-31)
[^two]: Claude Code 공식 문서, 「How Claude remembers your project」. "Two mechanisms carry knowledge across sessions" / "Auto memory: notes Claude writes itself based on your corrections and preferences" / "Both are loaded at the start of every conversation." https://code.claude.com/docs/en/memory (확인일 2026-10-31)
[^when]: Claude Code 공식 문서, 「How Claude remembers your project」. "Treat CLAUDE.md as the place you write down what you'd otherwise re-explain." / "Claude makes the same mistake a second time" / "You type the same correction or clarification into chat that you typed last session" / "A new teammate would need the same context to be productive" / "If an entry is a multi-step procedure or only matters for one part of the codebase, move it to a skill" https://code.claude.com/docs/en/memory (확인일 2026-10-31)
[^concrete]: Claude Code 공식 문서, 「How Claude remembers your project」. "Write instructions that are concrete enough to verify" https://code.claude.com/docs/en/memory (확인일 2026-10-31)
[^short]: Claude Code 공식 문서, 「How Claude remembers your project」. "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence." https://code.claude.com/docs/en/memory (확인일 2026-10-31)
[^where]: Claude Code 공식 문서, 「How Claude remembers your project」. "Personal preferences for all projects" / "Team-shared instructions for the project" / "A project CLAUDE.md can be stored in either ./CLAUDE.md or ./.claude/CLAUDE.md." https://code.claude.com/docs/en/memory (확인일 2026-10-31)
[^context]: Claude Code 공식 문서, 「How Claude remembers your project」. "Claude treats them as context, not enforced configuration." / "The more specific and concise your instructions, the more consistently Claude follows them." https://code.claude.com/docs/en/memory (확인일 2026-10-31)
[^memo-edit]: 이 수정은 캡처 전에 이 가이드가 원본 메모 한 줄을 고쳐 둔 것입니다. Claude가 한 일이 아니므로, 내 실습에서는 이 항목이 나오지 않을 수 있습니다.
[^conflict]: Claude Code 공식 문서, 「How Claude remembers your project」. "if two instructions contradict each other, Claude may pick one arbitrarily." https://code.claude.com/docs/en/memory (확인일 2026-10-31)
