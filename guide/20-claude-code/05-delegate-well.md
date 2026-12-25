# 5장. 잘 맡기는 법 — 구체적으로, 계획 먼저, 확인 기준 주기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 요청에 **무엇을 보고, 어떤 모양으로, 어디에 두고, 무엇이면 끝인지**를 적습니다. 일이 크면 **「계획」 모드로 방법부터** 받아 고친 뒤 맡깁니다.
> 끝났다는 말만 믿지 말고, **확인할 기준과 근거**를 함께 달라고 합니다.

이 장은 2026년 10월 31일에 확인한 자료로 썼습니다. Claude Code 공식 문서와 macOS 데스크톱 앱을 봤습니다. macOS는 Apple의 Mac 컴퓨터를 움직이는 기본 프로그램입니다. 공식 문서는 Claude Code를 만든 쪽에서 쓴 사용 안내입니다. 앱은 한국어 화면이며 유료 계정으로 확인했습니다.

이 장에서는 **양식 3종**을 만듭니다. 회의록·공부 노트·주간 회고를 채워 쓰는 틀입니다. 주간 회고는 한 주 동안 한 일을 돌아보는 글입니다. 이 양식들은 글과 메모를 정리하는 데 쓸 「정리 도구」의 기본 틀이 됩니다.

## 구체적으로 말하기

친구에게 숙제를 봐 달라고 해 보세요. 맞춤법을 볼지, 답이 맞는지 볼지 알려 줘야 합니다. Claude에게 일을 맡길 때도 같습니다.

공식 문서는 요청이 뜻대로 안 되는 가장 흔한 이유를 꼽습니다. **Claude가 폴더를 읽어도 알 수 없는 정보가 빠진 경우입니다.**[^cant-see] 회의에서 정한 것, 내가 좋아하는 모양이 그렇습니다. 무엇을 해야 "다 됐다"고 할지도 알려 줘야 합니다.

그래서 요청에는 이 넷을 적습니다.

| 적을 것 | 예 |
|---|---|
| 무엇을 보고 | inbox 폴더의 회의 메모 |
| 어떤 모양으로 | 결정한 것 / 할 일(담당·기한) / 다음 논의 |
| 어디에 두고 | notes 폴더에 새 파일로 |
| 무엇이면 끝인지 | 할 일마다 담당·기한이 있으면 |

담당은 일을 맡을 사람입니다. 기한은 언제까지 해야 하는지를 뜻합니다.

문제를 고쳐 달라고 맡길 때도 같습니다. 처음부터 "무엇을 보고, 어떤 문제가 있고, 어떻게 되면 고쳐진 것인지"를 말해 보세요. 그러면 고치는 수고를 한 번 덜 수 있습니다.[^specific]

```
회의 메모 정리해 줘.
```

```
inbox의 회의 메모를 읽고 회의록으로 정리해 줘. 결정한 것 / 할 일(담당·기한) / 다음에 논의할 것 세 부분으로 나누고, notes 폴더에 새 파일로 저장해 줘. 원본 메모는 고치지 마.
```

두 번째 요청은 2장에서 쓴 것입니다. 첫 번째보다 길지만, 결과를 두 번 세 번 고칠 일이 줄어듭니다.

::: tip 넉넉한 결과를 원할 때
원하는 범위를 직접 말해 주세요. Claude는 요청을 조심스럽게 읽습니다. 그래서 요청을 만족하는 **가장 작은 결과**를 만드는 경향이 있습니다.[^ambitious] "빈칸일 때 어떻게 할지까지", "예시도 하나씩"처럼 더 필요한 것을 적어 주세요.
:::

<Quiz id="ch405-specific" />

## 모를 땐 질문해 달라고 하기

무엇을 원하는지 아직 정하지 못했어도 괜찮습니다. **Claude에게 질문해 달라고** 하면 됩니다.[^interview]

```
매주 금요일에 쓰는 주간 회고 양식을 만들고 싶은데 아직 정한 게 없어. 내가 답할 수 있게 질문을 하나씩 해 주고, 다 정해지면 그 내용을 회고-양식-초안.md 로 정리해 줘.
```

Claude는 아직 정하지 않은 것을 묻습니다. 고를 수 있는 보기도 함께 보여 줍니다. 답이 모여 무엇을 만들지 적은 문서가 될 때까지 묻습니다. 이 문서를 스펙이라고 합니다.[^interview] 이렇게 먼저 정리한 초안 파일은 다음에 만들 때 기준이 됩니다.

<Quiz id="ch405-interview" />

## 계획 먼저 — 「계획」 모드

가족 여행을 준비할 때는 갈 곳과 순서부터 정합니다. 큰 일을 맡길 때도 **방법부터 받아 보세요.**

「계획」 모드에서 Claude는 파일을 읽고 살펴봅니다. 그런 다음 계획을 쓰지만, **파일은 고치지 않습니다.**[^plan] 공식 문서도 복잡한 일은 「계획」으로 시작하라고 권합니다.[^plan-tip]

이제 실습해 보세요. 새 대화 작업 공간인 세션을 엽니다. 입력창 아래 줄에서 모드를 **「계획」**으로 바꿉니다. 4장에서 본 권한 모드 메뉴입니다. 권한은 Claude가 무엇을 해도 되는지를 뜻합니다. 그런 다음 아래 요청을 보냅니다.

![계획 요청. ① 입력창에 양식 3개 계획 요청, ② 권한 모드 「계획」에 빨간 번호가 붙어 있다](assets/shot-17-plan-prompt-marked.png)

```
회의록·공부 노트·주간 회고를 매번 같은 모양으로 만들고 싶어. notes 폴더의 회의록과 inbox 메모를 참고해서 templates 폴더에 양식 3개를 만들 계획을 세워 줘. 양식마다 어떤 칸을 넣고 각 칸에 무엇을 적는지, 그리고 결과가 맞는지 내가 확인할 점검표도 계획에 넣어 줘.
```

잠시 뒤 계획이 나옵니다. 먼저 읽어 보세요. **고칠 점이 있으면 「수정…」을 누릅니다. 마음에 들면 「수락」을 누릅니다.** 파일을 만들기 전에 원하는 방법인지 확인하는 순서입니다.

### 계획 화면 읽기

![계획 제안 화면. ① 「Claude가 계획을 제안했습니다」 카드(거부·수정…·수락·수락 및 자동 모드 사용), ② 오른쪽 「계획」 칸, ③ 계획 안의 「가정(묻지 않고 정한 기본값)」 절에 빨간 번호가 붙어 있다](assets/shot-18-plan-marked.png)

**① 카드**에서 계획을 어떻게 할지 고릅니다.

| 화면 이름 | 하는 일 |
|---|---|
| 거부 | 이 계획을 받지 않음 |
| 수정… | 바꿀 점을 적어 다시 계획하게 함 |
| 수락 | 허락한 뒤, 고칠 때마다 확인 |
| 수락 및 자동 모드 사용 | 허락한 뒤, 자동 모드로 진행 |

출처: 화면 이름은 이 가이드의 화면 확인(2026-10-31), 동작은 공식 문서[^approve]

**② 계획 칸**에서 계획 전체를 읽습니다. 칸 위에는 「텍스트를 선택하여 Claude에게 댓글을 남기세요」라는 안내가 있습니다. 마음에 걸리는 문장을 골라 바로 의견을 달 수 있습니다.

**③ 가정** 절을 꼭 읽으세요. 가정은 아직 묻지 않고 일단 정해 둔 내용입니다. 이 실습에서 Claude는 "묻지 않고 정한 기본값 — 바꾸고 싶으면 승인 전에 말해 주세요"라고 적었습니다. 파일 이름, 저장 위치, 빈칸 표시법 등을 따로 모아 뒀습니다. 여기서 승인은 계획대로 해도 된다고 허락하는 뜻입니다. **허락하기 전에 고치면 수고가 가장 적게 듭니다.**

### 계획 고치기

여기서는 주간 회고 양식의 칸을 바꾸려 합니다. 한 주의 잘한 일과 아쉬운 일, 다음에 할 일을 담는 칸입니다. 이렇게 세 칸으로 나누는 방식을 **KPT**라고 부릅니다. Keep(잘한 것)·Problem(아쉬운 것)·Try(해 볼 것)의 앞 글자입니다.

이 세 칸으로 바꾸려면 먼저 「수정…」을 누릅니다. 그러면 「무엇을 변경해야 하나요? (선택사항)」 칸이 열립니다.

![계획 수정 칸. ① 「주간 회고는 잘한 것 / 아쉬운 것 / 다음 주에 할 것 세 칸(KPT)으로 해 줘.」를 적은 칸, ② 「수정」 버튼에 빨간 번호가 붙어 있다](assets/shot-19-plan-edit-marked.png)

바꿀 점을 적고 「수정」을 누릅니다. 그러면 Claude가 계획을 고쳐 다시 허락을 구합니다.

![고친 계획. ① 앞 계획에 「승인되지 않음」, ② 계획 파일이 「+12 −16」 편집됨, ③ 다시 나온 계획 카드, ④ 「수락」 버튼에 빨간 번호가 붙어 있다](assets/shot-20-plan-revised-marked.png)

### 승인하고 실행하기

이번에는 **「수락」**을 눌렀습니다. 허락하면 Claude는 계획 모드를 나옵니다. 고른 방식에 맞게 권한 모드를 바꾸고 파일을 고치기 시작합니다.[^approve] 화면 아래 줄의 모드도 「계획」에서 「수동」으로 바뀌었습니다.

![계획을 실행하는 화면. ① 실행 중인 할 일 목록, ② 세션 정보 칸의 결과물(README·주간회고·공부노트·회의록), ③ 변경 사항 「+155 −1」, ④ 권한 모드 「수동」에 빨간 번호가 붙어 있다](assets/shot-21-plan-run-marked.png)

①의 할 일 목록에는 "브랜치 만들기"와 "HANDOFF.md 작성"이 보입니다. 브랜치는 작업을 따로 나누는 공간입니다. HANDOFF.md는 이어서 작업할 때 볼 내용을 적는 파일입니다.

이 단계들은 화면을 찍은 컴퓨터의 개인 지시 때문에 생겼습니다. 미리 적어 둔 지시입니다. 여러분의 화면에는 나오지 않는 게 보통입니다. 그래서 신경 쓰지 않아도 됩니다. 이런 지시를 적어 두는 법은 [6장](06-claude-md.md)에서 배웁니다.

이 가이드의 실습에서는 아래 양식이 만들어졌습니다.

- [5장-양식-회의록.txt](/practice/notes/results/5장-양식-회의록.txt) · [5장-양식-공부노트.txt](/practice/notes/results/5장-양식-공부노트.txt) · [5장-양식-주간회고.txt](/practice/notes/results/5장-양식-주간회고.txt)
- [5장-양식-README.txt](/practice/notes/results/5장-양식-README.txt) — 양식 쓰는 법과 점검표

주간 회고 양식은 요청대로 세 칸이 되었습니다. 「잘한 것 (Keep) / 아쉬운 것 (Problem) / 다음 주에 할 것 (Try)」입니다. 칸마다 무엇을 적을지 안내와 예시가 붙어 있습니다.

<Quiz id="ch405-plan" />

## 확인 기준 주기 — "다 했다" 대신 근거

Claude는 일이 **끝나 보이면** 멈춥니다. 하지만 맞는지 스스로 확인할 방법이 없을 수 있습니다. 그러면 끝난 것처럼 보이는지만 보고 멈춥니다. 결국 내가 하나하나 검사해야 합니다.[^check]

그래서 **맞는지 틀린지 답이 나오는 기준**을 함께 줍니다.[^check] 컴퓨터가 할 일을 적은 글인 코드라면 제대로 작동하는지 살피는 테스트를 씁니다. 문서 정리라면 확인할 것을 적은 점검표를 씁니다.

```
양식으로 이번 주 회고를 써 줘. 다 쓴 뒤 아래 점검표를 하나씩 확인하고, 항목마다 "통과/실패"와 근거가 된 메모 줄을 보여 줘.
- 칸마다 1~3개씩 들어갔나?
- 숫자(판매 개수, 좋아요 수)가 메모와 같은가?
- 메모에 없는 내용을 지어내지 않았나?
```

공식 문서는 어떤 방법을 쓰든 **실제로 확인한 내용(근거)을 보여 달라**고 하라고 합니다. 이렇게 판단을 뒷받침하는 내용을 근거라고 합니다. "모두 통과"라는 말만 받는 것보다 낫습니다. 실제로 확인한 내용을 읽으면 더 빠르고 정확하게 살필 수 있습니다.[^evidence] 이 실습에서는 양식 사용법 파일인 README에도 Claude가 점검표를 넣어 두었습니다.

<Quiz id="ch405-check" />

## 중간에 방향 바꾸기

처음 1분을 지켜보세요. 엉뚱한 쪽으로 가면 바로 멈추고 바로잡습니다.[^steer]

- **멈추기**: 멈춤 버튼을 누르거나 키보드의 **Esc** 키를 누릅니다. 그때까지 한 일은 남아 있습니다.[^steer]
- **되감기**: 4장에서 배운 되돌리기 명령인 `/rewind`를 씁니다. 과감한 방법을 먼저 해 봐도 됩니다. 맞지 않으면 되돌릴 수 있어 부담이 줄어듭니다.[^steer]
- **처음부터 다시**: **같은 것을 두 번 고쳤는데도 틀리면**, 세 번째로 고치지 말고 새로 시작합니다. 실패한 시도 두 번이 대화에 남아 있기 때문입니다. Claude는 그 내용을 계속 다시 읽습니다. 그래서 배운 점을 담아 새 요청 하나로 시작하는 편이 거의 항상 낫습니다.[^steer] 데스크톱 앱에서는 새 세션을 열면 됩니다.

<Quiz id="ch405-steer" />

## 직접 해 보기

1. 새 세션을 열고 모드를 「계획」으로 바꿔 보세요. 위의 양식 3개 계획 요청을 보냅니다.
2. 계획이 나오면 「가정」 절을 읽어 보세요. 「수정…」을 눌러 하나 이상 바꿔 봅니다. 예를 들어 주간 회고를 KPT 세 칸으로 바꿉니다.
3. 「수락」을 눌러 허락해 보세요. 세션 정보 칸의 결과물에 양식 파일이 생겼는지 봅니다.
4. 양식으로 이번 주 회고를 써 달라고 해 보세요. 점검표와 근거도 함께 요청합니다. 그래야 결과가 맞는지 살펴볼 수 있습니다.

**이어지는 과제**: 4장에서 적어 둔 "두 문서에 공통으로 쓰고 싶은 규칙" 세 줄을 다시 보세요. 6장에서는 이 규칙을 CLAUDE.md에 저장합니다. 그러면 매번 말하지 않아도 규칙을 지키게 할 수 있습니다.

## 정리

- 요청에는 무엇을 보고·어떤 모양으로·어디에 두고·무엇이면 끝인지를 적습니다.
- 아직 정하지 못했다면 Claude에게 질문해 달라고 합니다.
- 일이 크면 「계획」 모드로 방법부터 받습니다. 「가정」 절을 읽고, 「수정…」으로 고친 뒤 「수락」을 누릅니다.
- 맞는지 확인할 기준을 점검표로 줍니다. 결과와 함께 근거도 달라고 합니다.
- 처음 1분을 지켜봅니다. 두 번 고쳐도 틀리면 새로 시작합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Plan mode | 플랜 모드 (계획) | 파일을 고치지 않고 살펴본 뒤 계획만 쓰는 모드 |
| Spec | 스펙 | 무엇을 만들지 적어 둔 문서 |
| Template | 템플릿 (양식) | 매번 같은 모양으로 채워 쓰는 틀 |
| KPT | 케이피티 | 잘한 것(Keep)·아쉬운 것(Problem)·해 볼 것(Try)으로 나눠 돌아보기 |
| Evidence | 에비던스 (근거) | "다 했다"는 말 대신 받는, 실제로 확인한 내용 |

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
