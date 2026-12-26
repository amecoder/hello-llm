# 6장. 검색과 Deep Research — 근거 확인, 긴 조사 보고서, 노트북, 공부 도우미

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 여러 자료를 찾아 정리한 **긴 보고서**가 필요하면 **Deep Research**를 쓰세요. 조사 계획을 먼저 보여 주니, 고칠 점이 있으면 바로 고치세요.
> 한 주제의 자료와 대화를 오래 모아 두려면 **노트북**을, 공부할 때는 **가이드 학습·퀴즈·플래시카드**를 써 보세요. 어떤 답을 받든 근거는 직접 확인하세요.

화면은 2026년 10월 웹 기준이며, 그림은 유료 요금제(Google AI Pro)의 한국어 화면입니다.

독서 모임에서 다음 달에는 사람들이 책을 얼마나 읽는지 이야기해 보기로 했습니다. 통계도 찾고, 함께 읽을 자료도 모아야 해요. 준비하다 보니 궁금해집니다. 어디까지 Gemini에 맡기고, 무엇을 내가 확인하면 될까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 답의 근거 확인하기

독서 모임 안내문에 넣으려고 Gemini에게 독서율을 물었습니다. 답에 숫자가 나오면 그대로 옮겨도 될까요?

숫자가 구체적이어도 틀릴 수 있습니다. 「출처」가 보이면 열어서 같은 숫자인지 살펴보세요. 조사한 연도와 대상도 맞아야 합니다. 출처가 없다면 Google 검색으로 원래 자료를 찾아보세요.

처음부터 기간과 대상을 정해 물으면 확인하기도 편해요. "독서율"만 묻기보다 "최근 10년 동안 한국 성인의 독서율"을 묻는 식입니다.

**답에 나온 숫자는 원래 자료에서 날짜와 함께 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Gemini의 답은 틀릴 수 있습니다. Google도 **답을 늘 따져 보고, 내장 도구나 Google 검색으로 사실을 다시 확인하라**고 안내합니다.[^learn]
답 아래나 문장 사이에 「출처」가 보이면 눌러서 원문을 열어 보세요. 출처가 없는 답도 있습니다([3장](03-chats.md#출처-확인하기)).

확인할 때는 스스로 이렇게 물어보세요.

- 출처 링크를 열어 보면 정말 그 내용이 있나?
- 숫자와 날짜가 원문과 같은가?
- 출처가 공식 기관이나 믿을 만한 곳인가?

**구체적으로 물을수록 답이 쓸모 있어집니다.**[^learn] 아래 두 질문을 비교해 보세요.

| 아쉬운 질문 | 나은 질문 |
|---|---|
| "독서율 알려 줘" | "최근 10년 동안 한국 성인의 연간 독서율이 어떻게 바뀌었는지, 공식 통계 출처와 함께 알려 줘" |

나은 질문에는 기간과 대상, 원하는 출처가 모두 들어 있습니다. 이렇게 물으면 답을 확인하기도 쉽습니다([1단계 9장](../00-common/09-safety.md)).

:::

<Quiz id="ch306-check" />

## Deep Research — 긴 조사 보고서 받기

독서율 숫자 하나를 찾고 나니 궁금한 것이 늘었습니다. 해마다 어떻게 달라졌는지 여러 자료를 모아 보고 싶어요. 이렇게 긴 조사를 맡기는 기능이 Deep Research입니다. 만 18세 이상이 로그인해야 쓸 수 있고, 사용 한도를 많이 소모합니다.

그런데 내가 원하는 자료를 Gemini가 알아서 골라 줄까요? 조사를 부탁하면 먼저 계획을 보여 줍니다. 그때 조사할 범위와 쓸 자료를 확인해 보세요.

공식 통계만 쓰고 싶다면 곧바로 「계획 수정」을 눌러 조건을 더하세요. 「연구 시작」을 누르기 전에 조사가 시작된 적도 있으니, 수정을 미루지 않는 편이 좋습니다.

**조사 계획이 나오면 내가 원하는 방향인지 보고, 고칠 조건을 바로 더하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**Deep Research**(딥 리서치)는 여러 번 검색하고 내용을 따져 본 뒤 **종합 보고서**를 만들어 주는 기능입니다. 기본적으로 Google 검색에서 자료를 찾습니다.[^deep]
쓰려면 **만 18세 이상이어야 하고 로그인도 해야 합니다.** 도움말에는 유료 요금제가 꼭 필요하다는 말은 없습니다. 다만 무료 계정은 사람이 몰리는 시간에 쓰지 못할 수 있습니다([1장](01-getting-started.md#사용-한도-—-5시간·주간·읽는-양)).[^deep][^limits] Google AI Pro·Ultra에서는 더 높은 품질의 모델로 보고서를 만들 수 있습니다.[^deep]

:::

### 시작하기

입력창 「+」 → 「도구 더보기」 → 「Deep Research」를 누르세요([2장](02-screen-tour.md#입력창과-메뉴)).[^deep][^screen]

![입력창에 ① 「Deep Research」가 켜진 모습. 안내 문구 "무엇을 조사하고 싶으신가요?", ② 「소스」 버튼, ③ 소스 메뉴("하나 이상의 소스를 선택하세요" — 「Google 검색」(체크됨)·「Gmail」·「Drive」·「채팅」·「연결된 앱 사용 설정」), ④ 「파일」 버튼에 빨간 번호가 붙어 있다](assets/shot-16-deep-sources-marked.png)

**그림의 빨간 번호를 아래 설명과 맞춰 보세요.**[^screen]

- ① 「Deep Research」가 켜졌다는 표시입니다. 입력창 안내가 "무엇을 조사하고 싶으신가요?"로 바뀝니다.
- ② 「소스」를 누르면 ③ 메뉴에서 자료를 찾을 곳을 고를 수 있습니다. 처음에는 「Google 검색」이 체크돼 있습니다.
- ③ 「Google 검색」 체크를 빼면 **고른 출처에서만** 찾습니다.[^deep] 처음에는 「Google 검색」만 선택한 채로 써도 충분합니다.
- ③의 Gmail·Drive를 출처로 쓰려면 Google 앱을 Gemini에 연결해 두어야 합니다. 연결하는 법은 [7장](07-skills-apps.md#연결된-앱-—-gmail·drive·캘린더를-gemini에서)에서 배웁니다.[^deep]
- ③ 「채팅」은 지난 Gemini 대화를 출처로 넣는 항목으로 보입니다.[^chat-source]
- ④ 「파일」을 누르면 내 파일도 함께 넣을 수 있습니다.[^deep]

조사할 주제를 적어 보내면 Gemini가 먼저 **조사 계획**을 보여 줍니다.[^deep]

### 계획 확인하고 시작하기

![Deep Research 진행 화면. ① 계획 아래 「계획 수정」·「연구 시작」 버튼, ② "웹사이트 16개 조사 중..."이라고 적힌 진행 카드, ③ 오른쪽 조사 패널(「생각하는 과정 표시」, 조사 단계와 찾은 웹사이트 목록), ④ 멈춤 버튼에 빨간 번호가 붙어 있다](assets/shot-17-deep-run-marked.png)

**그림의 빨간 번호를 아래 설명과 맞춰 보세요.**[^screen]

- ① **「계획 수정」**으로 계획을 고칠 수 있습니다. **「연구 시작」**을 누르면 조사가 시작됩니다.[^deep][^screen]
- ② 조사가 시작되면 "착수할게요. 연구가 완료되면 알려 드릴게요. 그러는 동안 이 대화에서 나가셔도 됩니다."라는 답과 함께 진행 카드가 뜹니다.[^screen]
- ③ 오른쪽 패널에서 조사 단계와 살펴보는 웹사이트를 확인할 수 있습니다.[^screen]
- ④ 조사를 멈추고 싶으면 이 버튼을 누르세요. 「조사를 취소하시겠어요?」가 뜨면 「예, 취소합니다」를 누르면 됩니다.[^screen]

**계획을 고치고 싶다면 가능하면 곧바로 「계획 수정」을 누르세요.** 「연구 시작」을 누르지 않았는데 조사가 시작된 적이 있습니다.[^auto-start] 이미 시작됐다면 ④로 멈출 수 있습니다.[^screen]

::: details 자세히 읽기 (눌러서 펼치기)

보고서가 나오기까지는 **보통 5~10분** 걸리고, 복잡한 조사라면 더 걸립니다. 기다리는 동안 대화에서 나가도 됩니다. 보고서가 완성되면 알려 줍니다.[^deep]

:::

### 알아 둘 점

- **사용 한도를 많이 소모합니다**([1장](01-getting-started.md#사용-한도-—-5시간·주간·읽는-양)).[^limits] 하루에 할 수 있는 조사 수와 동시에 진행할 수 있는 조사 수에도 한도가 있습니다. 한도에 가까워지면 남은 횟수를 알려 줍니다.[^deep]
- **지난 보고서는 대화 목록에서 찾으세요.** 나중에 찾으려면 「활동 기록 보관」이 켜져 있어야 합니다.[^deep]
- **보고서는 Docs로 내보낼 수 있습니다.**[^deep] 보고서 내용을 음성 대화로 들려주는 ‘오디오 오버뷰’로 바꿀 수도 있습니다([4장](04-files-create.md#canvas-—-문서와-앱을-함께-고치기)).[^deep]

보고서도 Gemini가 만든 글인 만큼, 중요한 숫자는 출처 링크를 열어 직접 확인하세요.

```
최근 10년 동안 한국 성인의 연간 독서율이 어떻게 바뀌었는지 조사해 줘.
공식 통계(문화체육관광부 국민 독서실태조사 등)를 우선으로 쓰고,
연도별 수치는 표로, 출처는 수치마다 붙여 줘.
```

### Deep Think는?

**Deep Think**(딥 싱크)는 더 오래 생각하는 기능이었습니다. 지금은 **Gemini 4 Argon으로 바뀌는 중**입니다.[^deepthink] 어려운 문제를 풀 때는 [2장](02-screen-tour.md#모델-버튼-—-모델과-사고-수준)의 모델 버튼에서 Argon을 고르고 사고 수준을 「높음」으로 설정하면 됩니다(Pro·Ultra).

::: details 자세히 (눌러서 펼치기)
Deep Think는 Google AI Ultra 구독자만 쓸 수 있었습니다.[^deepthink]
:::

<Quiz id="ch306-deep" />

## 노트북 — 자료와 대화를 주제별로 모으기

다음 독서 모임을 준비하려는데 지난 회의에서 정한 일이 가물가물합니다. 회의록을 다시 찾아 올려야 할까요?

한 주제의 자료와 대화를 모아 두는 "노트북"을 써 보세요. "독서 모임"이라는 이름으로 만들고 회의록과 일정표를 넣어 두면, 다음에도 같은 자료를 다시 올리지 않고 물어볼 수 있습니다.

다만 모임이 끝났다고 노트북까지 지우지는 마세요. 그 안에 넣은 자료와 대화도 함께 지워집니다. 계속 쓸 자료는 밖에도 따로 보관해 두세요.

**노트북에 모아 둔 자료는 다시 쓸 수 있지만, 노트북을 지우면 안의 자료와 대화도 사라집니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**노트북**은 한 주제의 자료(소스), 지침, 대화를 한곳에 모아 두는 공간입니다. 노트북 안에서는 Gemini가 넣어 둔 자료와 지침, 지난 이야기를 기억하며 대화를 이어 갑니다.[^notebook]
예를 들어 "독서 모임" 노트북에 회칙과 지난 회의록, 모임 일정표를 넣어 두면 매번 자료를 다시 올리지 않아도 됩니다.

:::

옆 메뉴 「노트북」 아래에서 「새 노트북」을 누르고 이름을 지은 뒤 질문해 보세요. 자료는 「소스 추가」로 넣습니다([2장](02-screen-tour.md#옆-메뉴-—-새-채팅과-지난-대화)).[^notebook][^screen] 넣을 수 있는 자료 수는 요금제에 따라 다르며, 노트북 하나에 최대 600개까지 넣을 수 있습니다.[^notebook]

| 넣을 수 있는 자료 | 예 |
|---|---|
| 내 기기의 파일 | PDF, 문서, 표 파일, 이미지, 오디오, 텍스트 |
| Google Drive 파일 | Drive에 올려 둔 문서·표 |
| 웹사이트 주소 | 기사나 안내 페이지 |
| 복사한 글 | 메모, 메일 본문 |

출처: Google 도움말[^notebook]

꼭 알아 둘 점은 두 가지입니다.[^notebook]

- **노트북을 지우면 그 안의 자료와 대화도 함께 지워집니다.** 계속 쓸 자료는 노트북 밖에도 따로 보관해 두세요.
- **순차적으로 제공하는 기능이라 아직 안 보일 수 있습니다.** 옆 메뉴에 「노트북」이 없으면 나중에 다시 확인해 보세요.

회의록 PDF 하나를 넣고 "이 회의에서 정한 일을 담당자별로 정리해 줘"라고 물어보세요. 다음 날 같은 노트북에서 다시 물어도 자료를 또 올릴 필요가 없습니다.

::: details 그 밖에 알아 둘 점 (눌러서 펼치기)
- 노트북 안에서도 **웹 검색과 Gemini 도구**를 쓸 수 있습니다.[^notebook]
- 이름을 바꾸거나 지침을 넣거나(「노트북 설정」) 노트북을 고정하려면 「모든 노트북」에서 해당 노트북의 「더보기」를 누르세요.[^notebook]
- 「활동 기록 보관」이 꺼져 있어도 대화는 할 수 있습니다. 다만 대화 자동 저장, 지난 대화 기억, 지난 대화 넣기, **Drive 파일을 자료로 넣기** 같은 일부 기능은 쓸 수 없습니다.[^notebook]
:::

대화 메뉴의 「노트북에 추가」를 누르면 지난 대화도 노트북에 넣을 수 있습니다([3장](03-chats.md#고정·이름-바꾸기·지우기)). 이 기능도 「활동 기록 보관」이 켜져 있어야 쓸 수 있습니다.[^notebook][^screen]

<Quiz id="ch306-notebook" />

## 공부 도우미 — 가이드 학습·퀴즈·플래시카드

이번 독서 모임에서는 조선 후기 실학을 다룬 책을 읽습니다. 읽을 때는 알 것 같았는데, 책을 덮으니 머릿속에 무엇이 남았는지 모르겠어요.

이럴 때는 읽은 내용을 문제로 풀어 볼 수 있습니다. Gemini에게 무엇부터 말하면 좋을까요?

먼저 "퀴즈를 만들어 줘"라고 부탁하세요. 그다음 공부할 주제나 자료를 적으면 됩니다. 앞에 질문, 뒤에 답이 있는 플래시카드가 필요할 때도 같은 순서로 부탁해 보세요.

**만들어 줄 것을 먼저 말하고, 그다음 공부할 주제나 자료를 알려 주세요.**

공부할 때는 Gemini를 **과외 선생님**처럼 써 보세요. 입력창 「+」 → 「도구 더보기」 → **「가이드 학습」**을 누르면 됩니다.[^tutor][^screen] 그림이나 도표로 설명해 달라고 할 수도 있습니다.[^tutor]

::: details 자세히 읽기 (눌러서 펼치기)

시험을 준비한다면 **퀴즈, 플래시카드(앞에 질문·뒤에 답이 있는 낱말 카드), 학습 가이드**를 만들어 달라고 해 보세요.[^study] 만들어 줄 것을 먼저 말하고, 그다음에 자료나 주제를 적으면 됩니다.[^study]

```
퀴즈를 만들어 줘. 주제는 조선 후기 실학이고, 객관식 10문제로 해 줘.
```

```
플래시카드를 만들어 줘. 앞면은 영어 단어, 뒷면은 뜻과 예문으로. 단어는 아래 목록을 써 줘.
(단어 목록 붙여 넣기)
```

- 퀴즈를 풀 때는 「힌트」를 볼 수 있습니다. 다 풀면 **잘하는 부분과 더 공부할 부분**을 알려 주며, 「더 많은 질문 생성」을 눌러 문제를 더 받을 수도 있습니다.[^study]
- 플래시카드는 섞기(「셔플 모드」)와 읽어 주기 기능을 쓸 수 있습니다.[^study][^exams]

:::

**학교 과제에 쓸 때는 학교의 AI 사용 규칙을 먼저 확인하세요.**[^learn] Gemini의 제안을 바탕으로 시작하되, 내 생각과 말을 더해 마무리하세요.[^learn]

<Quiz id="ch306-study" />

## 직접 해 보기

1. "최근 10년 동안 한국의 1인 가구 비율 변화"처럼 궁금한 주제로 Deep Research를 켜 보세요. 계획이 나오면 「계획 수정」으로 "공식 통계만 써 줘"라고 고친 뒤 「연구 시작」을 누르세요.
2. 보고서의 숫자 하나를 골라 출처 링크를 열고, 원문과 같은지 확인해 보세요.
3. 「새 노트북」으로 "독서 모임" 노트북을 만들고 연습용 안내문을 「소스 추가」로 넣어 보세요. 그런 다음 "다음 모임 안내문을 이 형식으로 써 줘"라고 해 보세요.
4. 「가이드 학습」을 켜고 요즘 궁금한 개념 하나를 단계별로 배워 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 과제의 예시 파일들(회의록·메모·장부)을 "독서 모임" 노트북에 소스로 넣고, "다음 모임 준비물과 남은 회비를 정리해 줘"라고 물어보세요. 답에 나온 숫자가 장부와 맞는지도 직접 확인하세요.

## 정리

- Gemini의 답은 틀릴 수 있습니다. 「출처」를 열고, 내장 도구나 Google 검색으로 다시 확인하세요. 구체적으로 물을수록 답을 확인하기도 쉽습니다.
- Deep Research는 만 18세 이상이 로그인하면 쓸 수 있습니다. 다만 무료 계정은 붐비는 시간에 쓰지 못할 수 있습니다. 「소스」에서 Google 검색·Gmail·Drive 등을 고르고, 계획이 나오면 「계획 수정」 또는 「연구 시작」을 누르세요.
- 보고서가 나오기까지는 보통 5~10분 걸리고, 사용 한도를 많이 소모합니다. 하루에 할 수 있는 조사 횟수에도 한도가 있습니다. 완성된 보고서는 Docs로 내보낼 수 있습니다.
- Deep Think는 Gemini 4 Argon으로 바뀌는 중입니다.
- 노트북에는 자료(요금제에 따라 최대 600개)와 지침, 대화를 주제별로 모아 둘 수 있습니다. 노트북을 지우면 안의 자료와 대화도 지워집니다.
- 공부할 때는 「가이드 학습」, 퀴즈, 플래시카드를 써 보세요. 학교 과제에 쓰려면 학교 규칙을 먼저 확인하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Deep Research | 딥 리서치 | 여러 번 검색하고 내용을 따져 종합 보고서를 만드는 기능 |
| Source | 소스 (출처·자료) | 답이나 조사의 근거가 되는 웹페이지·파일 |
| Research plan | 리서치 플랜 (조사 계획) | Deep Research가 조사 전에 보여 주는 단계 목록 |
| Deep Think | 딥 싱크 | 오래 생각하던 기능. Gemini 4 Argon으로 바뀌는 중 |
| Notebook | 노트북 | 한 주제의 자료·지침·대화를 모아 두는 공간 |
| Guided Learning | 가이디드 러닝 (가이드 학습) | Gemini를 과외 선생님처럼 쓰는 학습 도구 |
| Flashcard | 플래시카드 | 앞에 질문, 뒤에 답이 있는 낱말 카드 |

<ChapterDone :chapter="306" />

다음 장: [7장. 스킬과 연결된 앱](07-skills-apps.md)

[^screen]: Gemini 웹 화면(Google AI Pro, 한국어)에서 연습용 대화로 직접 확인(대화는 찍은 뒤 삭제). 「Deep Research」를 켜면 입력창 안내 "무엇을 조사하고 싶으신가요?", 「소스」(Google 검색 선택됨)와 「파일」 버튼. 「소스」 메뉴 "하나 이상의 소스를 선택하세요" — 「Google 검색」「Gmail」「Drive」「채팅」「연결된 앱 사용 설정」. 계획 아래 버튼 「계획 수정」「연구 시작」(도움말 한국어판은 「계획서 수정」「조사 시작」). 조사 시작 후 답 "착수할게요. 연구가 완료되면 알려 드릴게요. 그러는 동안 이 대화에서 나가셔도 됩니다.", 진행 카드 "웹사이트 16개 조사 중...", 오른쪽 패널 「생각하는 과정 표시」. 멈춤 버튼을 누르면 「조사를 취소하시겠어요?」 — 「아니요」「예, 취소합니다」. 이 가이드는 「연구 시작」을 누르는 동작 없이 계획을 기다리던 중 조사가 시작되어, 진행 화면을 찍은 뒤 취소했다. 「도구 더보기」의 「가이드 학습」, 옆 메뉴 「노트북」의 「새 노트북」「모든 노트북」, 대화 메뉴의 「노트북에 추가」. (확인일 2026-10-31)
[^chat-source]: 도움말에는 「채팅」 항목에 대한 설명이 없습니다. 이 가이드가 화면 이름을 보고 짐작한 것입니다.
[^auto-start]: 이 가이드가 한 번 해 봤을 때, 「연구 시작」을 누르지 않았는데 조사가 시작됐습니다. 그림의 「연구 시작」 말풍선도 그때 저절로 생긴 것입니다. 도움말에는 「연구 시작」을 눌러야 시작된다고만 적혀 있어, 왜 그랬는지는 확인하지 못했습니다(아래 화면 확인 각주).
[^exams]: 연습 시험(모의고사)으로 도움말에 적힌 시험은 SAT·JEE Main·NEET UG 등이고, 한국 시험은 적혀 있지 않습니다. 근거는 아래 「Create quizzes, flashcards, practice tests & more in Gemini Apps」 도움말입니다.
[^learn]: Google 도움말, 「Learn in creative ways with generative AI」(한국어판 「생성형 AI를 활용해 창의적으로 학습하기」). "Important: Make sure to check and follow your school’s policy on using Generative AI." / "Use its suggestions as a starting point, then add your own unique voice and ideas to create something truly original." / "Always evaluate responses: While generative AI is a powerful tool, it can make mistakes." / "It’s important to always fact-check information using built-in tools or by double-checking with Google Search." / "Be specific: The more specific your questions, the more helpful the AI's answers will be." https://support.google.com/gemini/answer/15216790 (확인일 2026-10-31)
[^deep]: Google 도움말, 「Use Deep Research in Gemini Apps」(한국어판 「Gemini 앱에서 Deep Research 사용하기」). "By default, Gemini includes Google Search as a source for your research." / "You can also upload files and add NotebookLM notebooks." / "Be 18 or over." / "Google AI Pro and Google AI Ultra users can generate reports using Pro for even higher quality. All users can use Thinking for their reports." / "In Gemini Apps, there are limits for:" / "Number of research requests you can run at the same time" / "If you’re close to your limit, Gemini Apps notifies you how many research requests are left for the day." / "To update the research plan before you create a report, click Edit plan." / "Click Start research." / "Google Search is included as a source by default. To limit your research to other selected sources, deselect Google Search." / "It usually takes about 5-10 minutes to generate the report since Gemini analyzes many sources. For more complex reports, it may take longer." / "Important: You can only find past research reports if your Keep Activity setting is on." / "To export the report, click Export to Docs ." / "Other Google services, like Gmail and Drive, are only available if the Google Workspace app is connected to Gemini Apps." / "On the right in the Canvas panel, click Create  Audio Overview ." 한국어판에 "Gemini가 주제에 맞는 조사 계획서를 작성합니다." https://support.google.com/gemini/answer/15719111 (확인일 2026-10-31)
[^limits]: Google 도움말, 「Gemini Apps limits & feature availability」. "This requires Gemini to use multiple, multi-step search queries and several rounds of reasoning sweeps to create a comprehensive report." / "For users without a Google AI plan, some features that require more compute resources, like Deep Research, may be unavailable during periods of high demand." https://support.google.com/gemini/answer/16275805 (확인일 2026-10-31)
[^deepthink]: Google 도움말, 「Use Deep Think in Gemini Apps」(한국어판 「Gemini 앱에서 Deep Think 사용하기」). "Important: Deep Think is being replaced by Gemini 4 Argon." / "Be a Google AI Ultra subscriber or have a Google AI Ultra for Business license." https://support.google.com/gemini/answer/16345172 (확인일 2026-10-31)
[^notebook]: Google 도움말, 「Organize your projects with notebooks in Gemini Apps」(한국어판 「Gemini 앱의 노트북으로 프로젝트 정리하기」). "Notebooks provide a continuous chat experience that remembers your sources, instructions, and ongoing discussions." / "We’re gradually making this feature available, so it might not be available to you just yet." / "Some features in notebooks require Keep Activity turned on. When Keep Activity is off, you can still chat with your notebook, but the following features aren’t available" / "Give your new notebook a name. This name helps you organize your notebooks and also helps you find them" / "Based on your Google AI Plan, you can add up to 600 sources." / "Files from your device: PDFs, documents, spreadsheets, images, audio, text files, files, and .md files." / "Files from Google Drive." / "Websites/URLs" / "Copied text" / "Auto-saving chats. Gemini cannot save new chats in your notebook." / "Adding existing chats. You cannot add existing chats to a notebook directly from the sidebar." / "Google Drive. You cannot add files from Google Drive as sources." (둘 다 활동 기록 보관이 꺼졌을 때 안 되는 목록) / "Pin or unpin a notebook" / "Your chats in Gemini apps notebooks can include web searches and use of any Gemini tools." / "Important: If you delete a notebook, any sources or chats that you added to that notebook will also be deleted." / "You can create detailed instructions for Gemini Apps, like how to format responses or the tone you want it to use." 한국어 화면 이름 「새 노트북」「소스 추가」「모든 노트북」「이름 바꾸기」「노트북 설정」「고정」. https://support.google.com/gemini/answer/16972047 (확인일 2026-10-31)
[^tutor]: Google 도움말, 「Use learning tools in Gemini Apps」(한국어판 「Gemini 앱에서 학습 도구 사용하기」). "You can use Gemini Apps as a tutor with guided learning, visual aids, and educational resources." / "Gemini Apps may include images in responses to help explain a topic or concept. You can also ask Gemini to provide a diagram or image in your prompt." https://support.google.com/gemini/answer/16448384 (확인일 2026-10-31)
[^study]: Google 도움말, 「Create quizzes, flashcards, practice tests & more in Gemini Apps」(한국어판 「Gemini 앱에서 퀴즈, 플래시카드, 연습 시험 등 만들기」). "You can use Gemini Apps to create, use, and share study materials like flashcards, quizzes, and study guides to help prepare for exams." / "Tip: Start your prompt telling Gemini what to create followed by the materials or topic you want to study." / "Supported tests include SAT, JEE Main, and NEET UG." / "Once you finish a quiz, wait a moment for Gemini to share strengths and focus areas." / "To get a hint, click Hint." / "To generate more questions, when you complete the quiz, click More questions." / "To have Gemini play audio of the text, click Text to speech ." / "To shuffle the flashcards, click Shuffle mode . This will shuffle all of the flashcards in the deck." 한국어 화면 이름 「힌트」「더 많은 질문 생성」「셔플 모드」「텍스트 음성 변환」. https://support.google.com/gemini/answer/16275879 (확인일 2026-10-31)
