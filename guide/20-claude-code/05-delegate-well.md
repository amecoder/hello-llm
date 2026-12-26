# 5장. 잘 맡기는 법 — 구체적으로, 계획 먼저, 확인 기준 주기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 요청할 때는 **무엇을 보고, 어떤 모양으로 만들고, 어디에 저장하고, 무엇을 갖추면 끝인지**를 적어 주세요. 일이 크면 **「계획」 모드로 방법부터** 받아 보고, 필요한 부분을 고친 뒤 맡깁니다.
> 끝났다는 말만 믿지 말고, **확인 기준과 근거**도 함께 달라고 하세요.

이 장은 2026년 10월 31일에 확인한 Claude Code 공식 문서와 macOS 데스크톱 앱(한국어 화면, 유료 계정)을 바탕으로 썼습니다. 이번에는 「정리 도구」의 기본이 될 **양식 3종**(회의록·공부 노트·주간 회고)을 만듭니다.

회의가 끝난 뒤 메모를 정리하고, 금요일에는 한 주를 돌아봅니다. 매번 비슷한 일을 하는데도 문서 모양은 제각각이에요. 자주 쓸 양식을 AI에게 맡겨 만들고 싶다면, 어디서부터 함께 정하면 좋을까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 구체적으로 말하기

회의 메모를 맡겼는데, 내가 원한 할 일 목록은 없고 긴 요약만 돌아왔다고 해 볼게요. 다시 부탁하려니 처음부터 무슨 말을 더 했어야 하나 싶습니다.

Claude가 메모를 읽으면 내가 원하는 모양까지 알 수 있을까요? 메모에는 회의 내용이 있지만, 내가 어떤 회의록을 원하는지는 없을 수 있어요.

읽을 메모를 짚어 주고, 결정한 것과 할 일을 나눠 달라고 해 보세요. 저장할 곳도 적고, 할 일마다 담당·기한이 있어야 한다는 기준도 덧붙입니다.

**무엇을 보고, 어떤 모양으로 만들고, 어디에 두며, 무엇이면 끝인지 알려 주세요.**

::: details 자세히 읽기 (눌러서 펼치기)

요청한 대로 결과가 나오지 않는 가장 흔한 이유는 무엇일까요? 공식 문서는 **Claude가 폴더를 읽어도 알 수 없는 정보를 알려 주지 않았기 때문**이라고 설명합니다.[^cant-see] 회의에서 정한 내용이나 내가 좋아하는 형식, "다 됐다"고 판단할 기준 같은 정보입니다.

그래서 요청할 때는 다음 네 가지를 적어 주세요.

| 적을 것 | 예 |
|---|---|
| 무엇을 보고 | inbox의 회의 메모 |
| 어떤 모양으로 | 결정한 것 / 할 일(담당·기한) / 다음 논의 |
| 어디에 두고 | notes 폴더에 새 파일로 |
| 무엇이면 끝인지 | 할 일마다 담당·기한이 있으면 |

공식 문서도 처음부터 "무엇을 보고, 어떤 문제가 있고, 어떻게 되면 고쳐진 것인지"를 알려 주면 다시 고치는 수고를 덜 수 있다고 합니다.[^specific]

```
회의 메모 정리해 줘.
```

:::

```
inbox의 회의 메모를 읽고 회의록으로 정리해 줘. 결정한 것 / 할 일(담당·기한) / 다음에 논의할 것 세 부분으로 나누고, notes 폴더에 새 파일로 저장해 줘. 원본 메모는 고치지 마.
```

:::: details 자세히 읽기 (눌러서 펼치기)

두 번째는 2장에서 쓴 요청입니다. 첫 번째보다 길지만, 결과를 두 번 세 번 고칠 일이 줄어듭니다.

::: tip 넉넉한 결과를 원할 때
원하는 범위를 직접 말해 주세요. Claude는 요청을 조심스럽게 해석해서, 조건을 만족하는 **최소한의 결과**를 만드는 경향이 있습니다.[^ambitious] "빈칸일 때 어떻게 할지까지", "예시도 하나씩"처럼 어디까지 해 주면 좋을지 알려 주세요.
:::

::::

<Quiz id="ch405-specific" />

## 모를 땐 질문해 달라고 하기

금요일마다 한 주를 돌아볼 양식을 만들려는데, 막상 넣을 칸이 떠오르지 않습니다. 잘 맡기려면 구체적으로 말하라는데, 나도 아직 정한 게 없으면 어떻게 할까요?

완성된 요청을 준비할 때까지 기다릴 필요는 없어요. 무엇을 원하는지 정하는 일부터 Claude와 함께할 수 있습니다.

질문을 하나씩 해 달라고 부탁해 보세요. 묻는 말에 답하다 보면 막연했던 생각이 조금씩 또렷해져요. 답이 모이면 초안 파일로 정리해 달라고 합니다. 나중에 양식을 만들 때 그 파일을 기준으로 삼으면 됩니다.

**원하는 것이 막연할 때는, 질문을 받으며 하나씩 정해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

무엇을 원하는지 아직 정하지 못했어도 괜찮습니다. 그럴 때는 **Claude에게 질문해 달라고** 해 보세요.[^interview]

:::

```
매주 금요일에 쓰는 주간 회고 양식을 만들고 싶은데 아직 정한 게 없어. 내가 답할 수 있게 질문을 하나씩 해 주고, 다 정해지면 그 내용을 회고-양식-초안.md 로 정리해 줘.
```

::: details 자세히 읽기 (눌러서 펼치기)

Claude는 아직 정하지 않은 부분을 묻고, 고를 수 있는 보기도 제시합니다. 여러분의 답을 바탕으로 무엇을 만들지 문서로 정리할 수 있을 때까지 질문을 이어 갑니다. 이 문서를 스펙이라고 부릅니다.[^interview] 이렇게 만든 초안 파일은 나중에 실제로 작업할 때 기준이 됩니다.

:::

<Quiz id="ch405-interview" />

## 계획 먼저 — 「계획」 모드

회의록 하나를 만들고 나니 공부 노트와 주간 회고도 같은 방식으로 정리하고 싶어졌습니다. 세 양식을 한꺼번에 맡겼다가 마음에 들지 않으면 고칠 곳도 많겠지요.

만들기 전에 어떤 칸을 넣을지 계획부터 받아 보면 어떨까요? 「계획」 모드에서는 파일을 읽고 살펴보며 계획을 세우지만, 파일을 고치지는 않습니다.

이때 내가 말하지 않아 Claude가 알아서 정한 부분도 살펴보세요. 회고에 넣을 칸이 마음에 들지 않으면 「수정…」을 눌러 바꿀 점을 적습니다. 고친 계획을 읽고 나서 「수락」하면 돼요.

**일이 크면 계획부터 읽고, 마음에 걸리는 부분은 승인 전에 고쳐 주세요.**

::: details 자세히 읽기 (눌러서 펼치기)

일이 크면 바로 맡기기보다 **어떻게 할지부터 물어보세요.** 「계획」 모드에서 Claude는 파일을 읽고 살펴본 뒤 계획을 세우지만, **파일을 고치지는 않습니다.**[^plan] 공식 문서도 복잡한 일은 「계획」으로 시작하라고 권합니다.[^plan-tip]

:::

직접 해 보겠습니다. 새 세션에서 입력창 아래 줄의 모드를 **「계획」**으로 바꾸고(4장의 권한 모드 메뉴), 다음 요청을 보내 보세요.

::: details 자세히 읽기 (눌러서 펼치기)

![계획 요청. ① 입력창에 양식 3개 계획 요청, ② 권한 모드 「계획」에 빨간 번호가 붙어 있다](assets/shot-17-plan-prompt-marked.png)

:::

```
회의록·공부 노트·주간 회고를 매번 같은 모양으로 만들고 싶어. notes 폴더의 회의록과 inbox 메모를 참고해서 templates 폴더에 양식 3개를 만들 계획을 세워 줘. 양식마다 어떤 칸을 넣고 각 칸에 무엇을 적는지, 그리고 결과가 맞는지 내가 확인할 점검표도 계획에 넣어 줘.
```

잠시 뒤 계획이 나오면 다음 순서로 살펴보세요. **계획 읽기 → 고칠 점이 있으면 「수정…」 → 마음에 들면 「수락」**.

### 계획 화면 읽기

![계획 제안 화면. ① 「Claude가 계획을 제안했습니다」 카드(거부·수정…·수락·수락 및 자동 모드 사용), ② 오른쪽 「계획」 칸, ③ 계획 안의 「가정(묻지 않고 정한 기본값)」 절에 빨간 번호가 붙어 있다](assets/shot-18-plan-marked.png)

**① 카드**에서 계획을 받아들일지, 고칠지 고릅니다.

| 화면 이름 | 하는 일 |
|---|---|
| 거부 | 계획을 받아들이지 않음 |
| 수정… | 바꿀 점을 알려 주고 계획을 다시 세우게 함 |
| 수락 | 승인하되, 편집은 하나씩 확인 |
| 수락 및 자동 모드 사용 | 승인하고 자동 모드로 진행 |

출처: 화면 이름은 이 가이드에서 직접 확인(2026-10-31), 각 항목의 동작은 공식 문서 참고[^approve]

**② 계획 칸**에서는 계획 전체를 읽을 수 있습니다. 칸 위에 「텍스트를 선택하여 Claude에게 댓글을 남기세요」라는 안내가 있으니, 마음에 걸리는 문장에 바로 의견을 달아 보세요.

**③ 가정** 절은 꼭 읽어 보세요. 이 실습에서 Claude는 "묻지 않고 정한 기본값 — 바꾸고 싶으면 승인 전에 말해 주세요"라며 파일 이름, 저장 위치, 빈칸 표시법 등을 따로 모아 두었습니다. **승인하기 전에 고쳐야 나중에 다시 손볼 일이 줄어듭니다.**

### 계획 고치기

이번 실습에서는 주간 회고를 잘한 것·아쉬운 것·다음에 할 것, 세 칸으로 나누고 싶었습니다. 이런 회고 방식을 **KPT**라고 부릅니다. Keep(잘한 것)·Problem(아쉬운 것)·Try(해 볼 것)의 앞 글자를 딴 이름입니다.

「수정…」을 누르면 「무엇을 변경해야 하나요? (선택사항)」 칸이 열립니다.

![계획 수정 칸. ① 「주간 회고는 잘한 것 / 아쉬운 것 / 다음 주에 할 것 세 칸(KPT)으로 해 줘.」를 적은 칸, ② 「수정」 버튼에 빨간 번호가 붙어 있다](assets/shot-19-plan-edit-marked.png)

바꿀 점을 적고 「수정」을 누르면 Claude가 계획을 고친 뒤 다시 승인해 달라고 합니다.

![고친 계획. ① 앞 계획에 「승인되지 않음」, ② 계획 파일이 「+12 −16」 편집됨, ③ 다시 나온 계획 카드, ④ 「수락」 버튼에 빨간 번호가 붙어 있다](assets/shot-20-plan-revised-marked.png)

### 승인하고 실행하기

이번에는 **「수락」**을 눌렀습니다. 계획을 승인하면 Claude는 계획 모드를 끝내고, 여러분이 고른 방식에 맞춰 권한 모드를 바꾼 뒤 파일을 고치기 시작합니다.[^approve] 화면 아래 줄의 모드도 「계획」에서 「수동」으로 바뀌었습니다.

![계획을 실행하는 화면. ① 실행 중인 할 일 목록, ② 세션 정보 칸의 결과물(README·주간회고·공부노트·회의록), ③ 변경 사항 「+155 −1」, ④ 권한 모드 「수동」에 빨간 번호가 붙어 있다](assets/shot-21-plan-run-marked.png)

①의 할 일 목록에는 "브랜치 만들기", "HANDOFF.md 작성"이 보입니다. 이 화면을 캡처한 컴퓨터에 개인 지시를 미리 적어 두어서 생긴 단계입니다. 보통 여러분의 화면에는 나오지 않으니 신경 쓰지 않아도 됩니다. 이런 지시를 적어 두는 법은 [6장](06-claude-md.md)에서 배웁니다.

이 가이드의 실습에서 만든 양식은 아래에서 볼 수 있습니다.

- [5장-양식-회의록.txt](/practice/notes/results/5장-양식-회의록.txt) · [5장-양식-공부노트.txt](/practice/notes/results/5장-양식-공부노트.txt) · [5장-양식-주간회고.txt](/practice/notes/results/5장-양식-주간회고.txt)
- [5장-양식-README.txt](/practice/notes/results/5장-양식-README.txt) — 양식 쓰는 법과 점검표

주간 회고 양식은 수정 요청대로 「잘한 것 (Keep) / 아쉬운 것 (Problem) / 다음 주에 할 것 (Try)」 세 칸으로 나뉘었습니다. 각 칸에는 무엇을 적으면 되는지 알려 주는 설명과 예시가 붙어 있습니다.

<Quiz id="ch405-plan" />

## 확인 기준 주기 — "다 했다" 대신 근거

양식에 맞춰 이번 주 회고를 맡겼습니다. 글이 칸마다 채워져 있으면 다 된 것처럼 보이겠지요. 그런데 판매 개수가 메모와 다르다면, 모양만 갖춘 셈입니다.

무엇을 확인해야 제대로 끝났다고 할 수 있을까요? 각 칸에 내용이 있는지, 숫자가 메모와 같은지처럼 맞고 틀림을 가릴 기준이 필요합니다.

그 기준을 점검표로 주고 항목마다 통과인지 실패인지 적어 달라고 해 보세요. 판단에 쓴 메모 줄도 함께 보여 달라고 합니다. 그래야 무엇을 확인했는지 내가 읽어 볼 수 있어요.

**끝났다는 말과 함께, 기준에 맞는지 확인한 근거도 받아 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude는 일이 **끝난 것처럼 보이면** 멈춥니다. 결과가 맞는지 스스로 확인할 방법이 없으면, 끝난 것처럼 보이는지만 판단할 수 있습니다. 그러면 결국 내가 하나하나 확인해야 합니다.[^check]

그래서 **맞는지 틀린지 판단할 수 있는 기준**도 함께 주세요.[^check] 코드를 짤 때는 테스트가, 문서를 정리할 때는 점검표가 그 역할을 합니다.

:::

```
양식으로 이번 주 회고를 써 줘. 다 쓴 뒤 아래 점검표를 하나씩 확인하고, 항목마다 "통과/실패"와 근거가 된 메모 줄을 보여 줘.
- 칸마다 1~3개씩 들어갔나?
- 숫자(판매 개수, 좋아요 수)가 메모와 같은가?
- 메모에 없는 내용을 지어내지 않았나?
```

::: details 자세히 읽기 (눌러서 펼치기)

공식 문서는 어떤 방법으로 확인하든 **근거를 달라고 하라**고 권합니다. "모두 통과"라는 한 줄만 보는 것보다 실제로 무엇을 확인했는지 읽어 보는 편이 빠르고 정확합니다.[^evidence] 이 실습에서 만든 양식 README에도 Claude가 점검표를 넣어 두었습니다.

:::

<Quiz id="ch405-check" />

## 중간에 방향 바꾸기

주간 회고를 세 칸으로 나눠 달라고 했는데, 작업이 다른 방향으로 흐르는 것 같습니다. 끝날 때까지 기다려야 할까요?

처음 1분은 지켜보다가 어긋나면 멈춰 주세요. 멈춰도 그때까지 한 일은 사라지지 않습니다.

같은 부분을 두 번 고쳐 달라고 했는데도 여전히 틀린다면, 새로 시작할 때예요. 앞서 실패한 내용도 대화에 남아 Claude가 계속 다시 읽기 때문입니다.

그사이 무엇이 자꾸 틀리는지는 알게 됐을 거예요. 그 점을 담아 새 세션에서 요청해 보세요.

**같은 부분을 두 번 고쳐도 틀리면, 알게 된 점을 담아 새로 시작하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

처음 1분 동안은 작업을 지켜보세요. 엉뚱한 방향으로 가면 바로 멈추고 바로잡습니다.[^steer]

- **멈추기**: 멈춤 버튼이나 **Esc**를 누릅니다. 그때까지 한 일은 남아 있습니다.[^steer]
- **되감기**: 4장에서 배운 `/rewind`를 씁니다. 과감한 방법도 먼저 시도해 보고 마음에 들지 않으면 되돌릴 수 있어 부담이 줄어듭니다.[^steer]
- **처음부터 다시**: **같은 것을 두 번 고쳤는데도 틀리면**, 세 번째로 고쳐 달라고 하기보다 새로 시작하세요. 앞서 두 번 실패한 내용이 대화에 남아 있어 Claude가 그 내용을 계속 다시 읽기 때문입니다. 그동안 알게 된 점을 담아 새로 요청하는 편이 거의 항상 낫습니다.[^steer] 데스크톱 앱에서는 새 세션을 열면 됩니다.

:::

<Quiz id="ch405-steer" />

## 직접 해 보기

1. 새 세션에서 모드를 「계획」으로 바꾸고, 위의 양식 3개 계획 요청을 보내 보세요.
2. 계획의 「가정」 절을 읽고, 하나 이상을 「수정…」으로 바꿔 보세요(예: 주간 회고를 KPT 세 칸으로).
3. 「수락」으로 승인한 뒤, 세션 정보 칸의 결과물에 양식 파일이 생겼는지 확인하세요.
4. 양식으로 이번 주 회고를 써 달라고 하면서 점검표와 근거도 함께 요청하세요.

**이어지는 과제**: 4장에서 적어 둔 "두 문서에 공통으로 쓰고 싶은 규칙" 세 줄을 다시 읽어 보세요. 6장에서는 이 규칙을 CLAUDE.md에 저장해, 매번 말하지 않아도 지키게 합니다.

## 정리

- 요청할 때는 무엇을 보고, 어떤 모양으로 만들고, 어디에 저장하고, 무엇을 갖추면 끝인지 적어 주세요.
- 아직 정하지 못한 부분은 Claude에게 질문해 달라고 하세요.
- 일이 크면 「계획」 모드로 방법부터 받아 보세요. 「가정」 절을 읽고, 「수정…」으로 고친 뒤 「수락」합니다.
- 결과가 맞는지 판단할 기준(점검표)을 주고, 결과와 함께 근거도 달라고 하세요.
- 처음 1분을 지켜보고, 두 번 고쳐도 틀리면 새로 시작하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Plan mode | 플랜 모드 (계획) | 파일을 고치지 않고 살펴본 뒤 계획만 세우는 모드 |
| Spec | 스펙 | 무엇을 만들지 적어 둔 문서 |
| Template | 템플릿 (양식) | 매번 같은 모양으로 채워 쓰는 틀 |
| KPT | 케이피티 | 잘한 것(Keep)·아쉬운 것(Problem)·해 볼 것(Try)으로 나누는 회고 방식 |
| Evidence | 에비던스 (근거) | "다 했다"는 말 대신 보여 주는, 실제로 확인한 내용 |

<ChapterDone :chapter="405" />

다음 장: [6장. 프로젝트 기억](06-claude-md.md)

[^cant-see]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Claude built something different from what you had in mind, or it has to rediscover the same fact at the start of every session. It's missing information it can't get from reading the repo." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
[^specific]: Claude Code 공식 문서, 「Best practices for Claude Code」. "If you name the file, describe the symptom, and say what "fixed" looks like up front, you usually save yourself a round of corrections later." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
[^ambitious]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Claude tends to read a request conservatively and build the smallest thing that satisfies it, since it can't see how much you were hoping for." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
[^interview]: Claude Code 공식 문서, 「Best practices for Claude Code」. "When you don't know exactly what you want yet, you don't have to work it all out before you prompt. Ask Claude to interview you instead" / "Claude comes back with multiple-choice questions about the parts you haven't pinned down" / "It keeps asking until the answers add up to a spec." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
[^plan]: Claude Code 공식 문서, 「Choose a permission mode」. "Plan mode tells Claude to research and propose changes without making them. Claude reads files, runs shell commands to explore, and writes a plan, but does not edit your source." https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
[^plan-tip]: Claude Code 공식 문서, 「Desktop application」. "Start complex tasks in Plan so Claude maps out an approach before making changes." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^approve]: Claude Code 공식 문서, 「Choose a permission mode」. "When the plan is ready, Claude presents it and asks how to proceed." / "Approving a plan exits plan mode and switches the session to the permission mode each approve option describes, so Claude starts editing." https://code.claude.com/docs/en/permission-modes (확인일 2026-10-31)
[^check]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Claude stops when the work looks done." / "Give Claude something it can run that comes back pass or fail." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
[^evidence]: Claude Code 공식 문서, 「Best practices for Claude Code」. "\"All tests pass\" on its own tells you very little" / "reading the output is faster than rerunning the check yourself" https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
[^steer]: Claude Code 공식 문서, 「Best practices for Claude Code」. "Watch the first minute, press Esc the moment Claude drifts, and after two failed corrections run /clear and write a better prompt instead of a third." / "Esc stops Claude mid-action and keeps everything up to that point" / "That makes it low-risk to try the bolder approach first and rewind if it doesn't work out." / "a third correction mostly adds to a conversation that already contains two failed attempts for Claude to keep re-reading. /clear plus one new prompt that folds in what you learned works better almost every time." https://code.claude.com/docs/en/best-practices (확인일 2026-10-31)
