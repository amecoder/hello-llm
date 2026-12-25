# 6장. 검색과 Deep Research — 근거 확인, 긴 조사 보고서, 노트북, 공부 도우미

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 여러 자료를 찾아 정리한 **긴 보고서**가 필요하면 **Deep Research**를 쓰세요. 조사 계획을 먼저 보여 줍니다. 고칠 점이 있으면 바로 고치세요.
> 한 주제의 자료와 대화를 오래 모아 두려면 **노트북**을 쓰세요. 공부할 때는 **가이드 학습·퀴즈·플래시카드**를 쓰세요. 어떤 답이든 근거는 직접 확인합니다.

화면은 2026년 10월 웹 기준입니다. 그림은 유료 요금제(Google AI Pro)의 한국어 화면입니다.

## 답의 근거 확인하기

Gemini의 답은 틀릴 수 있습니다. Google도 **늘 답을 따져 보라**고 안내합니다. **Gemini 안의 사실 확인을 돕는 기능이나 Google 검색으로 다시 확인하세요.**[^learn] Google 검색을 쓴다면 확인할 내용을 검색해 보세요. 찾은 글을 열어 Gemini의 답과 비교하면 됩니다.
답 아래나 문장 사이에 「출처」가 보이면 눌러 보세요. 답의 바탕이 된 원래 글을 열어 볼 수 있습니다. 출처가 없는 답도 있습니다([3장](03-chats.md#출처-확인하기)).

확인할 때는 이렇게 스스로 물어보세요.

- 출처 링크를 열면 정말 그 내용이 나오나?
- 숫자와 날짜가 원래 글과 같은가?
- 출처가 공식 기관이나 믿을 만한 곳인가?

**원하는 것을 자세히 물을수록 답이 쓸모 있어집니다.**[^learn] 예를 들어 이렇게 비교해 보세요.

| 아쉬운 질문 | 나은 질문 |
|---|---|
| "독서율 알려 줘" | "최근 10년 동안 한국 성인의 연간 독서율이 어떻게 바뀌었는지, 공식 통계 출처와 함께 알려 줘" |

독서율은 책을 읽은 사람이 차지하는 비율입니다. 나은 질문에는 언제, 누구를 조사할지 적혀 있습니다. 어떤 출처를 쓸지도 정했습니다. 그래서 답이 원하는 조건에 맞는지 확인하기 쉽습니다([1단계 9장](../00-common/09-safety.md)).

<Quiz id="ch306-check" />

## Deep Research — 긴 조사 보고서 받기

숙제를 하려고 도서관에서 여러 책을 찾아볼 때가 있습니다. 찾은 내용을 모으면 한 편의 글을 쓸 수 있습니다. Gemini에도 여러 번 검색하고 내용을 따져 보는 기능이 있습니다. 그렇게 모은 내용을 **보고서로 정리하는 기능이 Deep Research**(딥 리서치)입니다. 따로 바꾸지 않으면 Google 검색에서 자료를 찾습니다.[^deep]

쓰려면 **만 18세 이상이어야 하며, 로그인해야 합니다.** 유료 요금제가 꼭 필요하다는 말은 도움말에 없습니다. 다만 무료 계정은 사람이 몰리는 시간에 못 쓸 수 있습니다([1장](01-getting-started.md#사용-한도-—-5시간·주간·읽는-양)).[^deep][^limits] Google AI Pro·Ultra는 더 높은 품질의 모델로 보고서를 만들 수 있습니다. 모델은 답을 만드는 AI를 말합니다.[^deep]

### 시작하기

입력창의 「+」를 누르세요. 이어서 「도구 더보기」를 누르고 「Deep Research」를 고르세요([2장](02-screen-tour.md#입력창과-메뉴)).[^deep][^screen]

![입력창에 ① 「Deep Research」가 켜진 모습. 안내 문구 "무엇을 조사하고 싶으신가요?", ② 「소스」 버튼, ③ 소스 메뉴("하나 이상의 소스를 선택하세요" — 「Google 검색」(체크됨)·「Gmail」·「Drive」·「채팅」·「연결된 앱 사용 설정」), ④ 「파일」 버튼에 빨간 번호가 붙어 있다](assets/shot-16-deep-sources-marked.png)

**빨간 번호는 아래 목록의 번호와 같은 곳입니다.**[^screen]

- ① 「Deep Research」가 켜졌다는 표시입니다. 입력창 안내가 "무엇을 조사하고 싶으신가요?"로 바뀝니다.
- ② 「소스」를 누르면 ③ 어디서 자료를 찾을지 고를 수 있습니다. 소스는 조사에 쓸 자료나 출처입니다. 「Google 검색」이 처음부터 선택돼 있습니다.
- ③ 「Google 검색」의 선택 표시를 빼면 **고른 출처에서만** 찾습니다.[^deep] 처음에는 「Google 검색」만 둔 채로 써도 충분합니다.
- ③의 Gmail·Drive를 출처로 쓰려면 Google 앱을 Gemini에 연결해 두어야 합니다. 연결하는 법은 [7장](07-skills-apps.md#연결된-앱-—-gmail·drive·캘린더를-gemini에서)에서 배웁니다.[^deep]
- ③ 「채팅」은 내 지난 Gemini 대화를 출처로 넣는 항목으로 보입니다.[^chat-source]
- ④ 「파일」로 내 파일을 함께 넣을 수 있습니다.[^deep]

조사할 주제를 적어 보내세요. 그러면 Gemini가 무엇을 어떤 순서로 조사할지 **조사 계획**을 먼저 보여 줍니다.[^deep]

### 계획 확인하고 시작하기

![Deep Research 진행 화면. ① 계획 아래 「계획 수정」·「연구 시작」 버튼, ② "웹사이트 16개 조사 중..."이라고 적힌 진행 카드, ③ 오른쪽 조사 패널(「생각하는 과정 표시」, 조사 단계와 찾은 웹사이트 목록), ④ 멈춤 버튼에 빨간 번호가 붙어 있다](assets/shot-17-deep-run-marked.png)

**빨간 번호는 아래 목록의 번호와 같은 곳입니다.**[^screen]

- ① **「계획 수정」**을 눌러 계획을 고칠 수 있습니다. 원하는 조사인지 확인한 뒤 **「연구 시작」**을 누르세요. 그러면 조사가 시작됩니다.[^deep][^screen]
- ② 조사가 시작되면 "착수할게요. 연구가 완료되면 알려 드릴게요. 그러는 동안 이 대화에서 나가셔도 됩니다."라는 답이 나옵니다. 조사를 시작한다는 뜻입니다. 얼마나 진행됐는지 보여 주는 카드도 뜹니다.[^screen]
- ③ 오른쪽 영역에서 조사 단계를 볼 수 있습니다. 어떤 웹사이트를 보는지도 나옵니다.[^screen]
- ④ 멈추고 싶으면 이 버튼을 누르세요. 「조사를 취소하시겠어요?」가 뜨면 「예, 취소합니다」를 누르세요.[^screen]

**계획을 고치고 싶다면 가능하면 곧바로 「계획 수정」을 누르세요.** 「연구 시작」을 누르지 않았는데 조사가 시작된 적이 있기 때문입니다.[^auto-start] 이미 시작됐다면 ④로 멈출 수 있습니다.[^screen]

보고서가 나오기까지 **보통 5~10분** 걸립니다. 복잡하면 더 걸립니다. 기다리는 동안 대화를 떠나도 됩니다. 다 되면 알려 줍니다.[^deep]

### 알아 둘 점

- **쓸 수 있는 양을 많이 씁니다**([1장](01-getting-started.md#사용-한도-—-5시간·주간·읽는-양)).[^limits] 하루에 할 수 있는 조사 수는 정해져 있습니다. 한꺼번에 진행할 수 있는 조사 수도 정해져 있습니다. 정해진 수에 가까워지면 남은 횟수를 알려 줍니다.[^deep]
- **지난 보고서는 대화 목록에서 찾습니다.** 「활동 기록 보관」이 켜져 있어야 나중에 찾을 수 있습니다.[^deep]
- **보고서는 Docs로 내보낼 수 있습니다.** Docs는 Google의 문서 작성 도구입니다. 내보낸다는 것은 보고서를 그곳의 문서로 옮긴다는 뜻입니다.[^deep] 보고서를 대화 형식의 음성으로 바꿔 들을 수도 있습니다. 이를 오디오 오버뷰라고 합니다([4장](04-files-create.md#canvas-—-문서와-앱을-함께-고치기)).[^deep]

보고서도 Gemini가 만든 글입니다. 그래서 중요한 숫자는 출처 링크를 열어 직접 확인해야 합니다.

```
최근 10년 동안 한국 성인의 연간 독서율이 어떻게 바뀌었는지 조사해 줘.
공식 통계(문화체육관광부 국민 독서실태조사 등)를 우선으로 쓰고,
연도별 수치는 표로, 출처는 수치마다 붙여 줘.
```

### Deep Think는?

더 오래 생각하도록 하는 기능도 있었습니다. **Deep Think**(딥 싱크)라는 기능입니다. 지금은 이 기능 대신 **Gemini 4 Argon이라는 모델을 쓰도록 바뀌는 중**입니다.[^deepthink] 어려운 문제를 풀 때는 [2장](02-screen-tour.md#모델-버튼-—-모델과-사고-수준)의 모델 버튼에서 Argon을 고르세요. 얼마나 깊이 생각할지 정하는 사고 수준은 「높음」으로 고르면 됩니다(Pro·Ultra).

::: details 자세히 (눌러서 펼치기)
Deep Think는 Google AI Ultra 구독자만 썼습니다.[^deepthink]
:::

<Quiz id="ch306-deep" />

## 노트북 — 자료와 대화를 주제별로 모으기

독서 모임 자료를 한곳에 모아 둔다고 생각해 보세요. 모임 규칙과 지난 회의 기록, 일정표를 함께 넣습니다. Gemini에도 이렇게 자료를 모아 두는 **노트북**이 있습니다. 자료뿐 아니라 AI가 따를 규칙인 지침과 대화도 모읍니다. 그 안에서 대화하면 넣어 둔 자료와 지침을 기억합니다. 지난 이야기도 기억하며 대화를 이어 갑니다.[^notebook]
그래서 매번 자료를 다시 올리지 않아도 됩니다.

옆 메뉴의 「노트북」 아래에서 「새 노트북」을 누르세요. 이름을 지은 뒤 질문하면 됩니다. 자료를 넣으려면 「소스 추가」를 누르세요([2장](02-screen-tour.md#옆-메뉴-—-새-채팅과-지난-대화)).[^notebook][^screen] 노트북 하나에 넣을 수 있는 자료 수는 요금제마다 다릅니다. 최대 600개까지 넣을 수 있습니다.[^notebook]

| 넣을 수 있는 자료 | 예 |
|---|---|
| 내 기기의 파일 | PDF(문서 파일 형식), 문서, 표 파일, 그림, 소리, 글 |
| Google Drive 파일 | Drive에 올려 둔 문서·표 |
| 웹사이트 주소 | 기사나 안내 페이지 |
| 복사한 글 | 메모, 메일 내용 |

출처: Google 도움말[^notebook]

꼭 알아 둘 점은 두 가지입니다.[^notebook]

- **노트북을 지우면 그 안의 자료와 대화도 함께 지워집니다.** 그래서 계속 쓸 자료는 노트북 밖에도 따로 보관해 두세요.
- **사용자들에게 순서대로 열어 주는 기능이라 아직 안 보일 수 있습니다.** 옆 메뉴에 「노트북」이 없으면 나중에 다시 확인해 보세요.

모임에서 나눈 말을 적은 회의록 PDF 하나를 넣어 보세요. "이 회의에서 정한 일을 맡은 사람별로 정리해 줘"라고 물어보세요. 다음 날 같은 노트북에서 다시 물어도 됩니다. 자료를 또 올릴 필요가 없습니다.

::: details 그 밖에 알아 둘 점 (눌러서 펼치기)
- 노트북 안에서도 **웹 검색과 Gemini 도구**를 쓸 수 있습니다.[^notebook]
- 이름을 바꾸려면 「모든 노트북」을 여세요. 해당 노트북의 「더보기」를 누르면 됩니다. 여기에 노트북을 고정하는 기능도 있습니다. 지침을 넣으려면 같은 메뉴에서 「노트북 설정」을 여세요.[^notebook]
- 「활동 기록 보관」이 꺼져 있어도 대화는 됩니다. 하지만 대화 자동 저장과 지난 대화 기억은 쓸 수 없습니다. 지난 대화 넣기와 **Drive 파일을 자료로 넣기** 같은 일부 기능도 쓸 수 없습니다.[^notebook]
:::

지난 대화를 노트북에 넣을 수도 있습니다. 대화 메뉴에서 「노트북에 추가」를 누르세요([3장](03-chats.md#고정·이름-바꾸기·지우기)). 이것도 「활동 기록 보관」이 켜져 있어야 됩니다.[^notebook][^screen]

<Quiz id="ch306-notebook" />

## 공부 도우미 — 가이드 학습·퀴즈·플래시카드

공부할 때는 Gemini를 **과외 선생님**처럼 쓸 수 있습니다. 입력창의 「+」를 누르세요. 이어서 「도구 더보기」에서 **「가이드 학습」**을 고르세요.[^tutor][^screen] 이해하기 쉽도록 그림이나 도표로 설명해 달라고 할 수도 있습니다.[^tutor]

시험 준비에는 **퀴즈**를 만들어 달라고 해 보세요. 앞면에 질문, 뒷면에 답이 있는 카드도 만들 수 있습니다. 이런 카드를 **플래시카드**라고 합니다. 공부할 내용을 안내하는 **학습 가이드**도 만들 수 있습니다.[^study] 만들 것을 먼저 말하고, 그다음 자료나 주제를 적으세요.[^study]

```
퀴즈를 만들어 줘. 주제는 조선 후기 실학이고, 객관식 10문제로 해 줘.
```

```
플래시카드를 만들어 줘. 앞면은 영어 단어, 뒷면은 뜻과 예문으로. 단어는 아래 목록을 써 줘.
(단어 목록 붙여 넣기)
```

- 퀴즈를 풀다가 막히면 「힌트」를 볼 수 있습니다. 다 푼 뒤 「더 많은 질문 생성」을 누르면 문제를 더 받습니다. 다 풀면 **잘하는 부분과 더 공부할 부분**도 알려 줍니다.[^study]
- 플래시카드는 「셔플 모드」로 순서를 섞을 수 있습니다. 읽어 주기도 쓸 수 있습니다.[^study][^exams]

**학교 과제에 쓸 때는 학교의 AI 사용 규칙을 먼저 확인하세요.**[^learn] Gemini가 낸 생각에서 시작해도 됩니다. 다만 내 생각과 말을 더해 마무리하세요.[^learn]

<Quiz id="ch306-study" />

## 직접 해 보기

1. "최근 10년 동안 한국의 1인 가구 비율 변화"처럼 궁금한 주제로 Deep Research를 켜세요. 1인 가구는 혼자 사는 집을 말합니다. 계획이 나오면 「계획 수정」을 누르세요. "공식 통계만 써 줘"라고 고친 뒤 「연구 시작」을 누르세요.
2. 보고서의 숫자 하나를 골라 출처 링크를 여세요. 원래 글의 숫자와 같은지 확인하세요.
3. 「새 노트북」으로 "독서 모임" 노트북을 만드세요. 연습용 안내문을 「소스 추가」로 넣으세요. 이어서 "다음 모임 안내문을 이 형식으로 써 줘"라고 해 보세요.
4. 「가이드 학습」을 켜세요. 요즘 궁금한 개념 하나를 단계별로 배워 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 과제의 예시 파일들(회의록·메모·장부)을 "독서 모임" 노트북에 자료로 넣으세요. 장부는 들어오고 나간 돈을 적은 기록입니다. "다음 모임 준비물과 남은 회비를 정리해 줘"라고 물어보세요. 받은 숫자가 장부와 맞는지 직접 확인하세요.

## 정리

- Gemini의 답은 틀릴 수 있습니다. 「출처」를 열어 보세요. Gemini 안의 도구나 Google 검색으로도 다시 확인하세요. 원하는 조건을 자세히 물을수록 확인하기 쉽습니다.
- Deep Research는 만 18세 이상이 로그인하면 쓸 수 있습니다. 무료 계정은 붐비는 시간에 못 쓸 수 있습니다. 「소스」에서 Google 검색·Gmail·Drive 등을 고르세요. 계획이 나오면 「계획 수정」 또는 「연구 시작」을 누르세요.
- 보고서는 보통 5~10분 걸립니다. 쓸 수 있는 양을 많이 쓰며, 하루 조사 수도 정해져 있습니다. 보고서는 Docs로 내보낼 수 있습니다.
- Deep Think는 Gemini 4 Argon으로 바뀌는 중입니다.
- 노트북은 자료·지침·대화를 주제별로 모읍니다. 자료는 요금제에 따라 최대 600개까지 넣습니다. 노트북을 지우면 안의 자료와 대화도 지워집니다.
- 「가이드 학습」, 퀴즈, 플래시카드로 공부에 도움을 받으세요. 학교 과제는 학교 규칙을 먼저 확인하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Deep Research | 딥 리서치 | 여러 번 검색하고 따져 보고서로 모으는 기능 |
| Source | 소스 (출처·자료) | 답이나 조사의 바탕이 되는 웹페이지·파일 |
| Research plan | 리서치 플랜 (조사 계획) | Deep Research가 조사 전에 보여 주는 순서 |
| Deep Think | 딥 싱크 | 오래 생각하던 기능. Gemini 4 Argon으로 바뀌는 중 |
| Notebook | 노트북 | 한 주제의 자료·지침·대화를 모아 두는 공간 |
| Guided Learning | 가이디드 러닝 (가이드 학습) | Gemini를 과외 선생님처럼 쓰는 공부 도구 |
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
