# 1장. LLM이란 무엇인가

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: LLM은 엄청난 양의 글을 읽고 "다음에 올 말"을 맞히는 연습을 한 프로그램입니다.
> 그래서 말은 아주 자연스럽게 하지만, 항상 사실을 말하는 것은 아닙니다.

> **처음이라면 이 절부터 읽으세요.** 「LLM이라는 이름」, 「어떻게 답을 만드나요?」, 「잘하는 것」, 「못하는 것, 그리고 주의할 점」, 「직접 해 보기」만 읽어도 괜찮습니다. 「심화」 표시가 붙은 절은 첫 몇 줄만 보입니다. 나머지는 접혀 있으니 궁금해질 때 펼쳐 읽으세요.

## LLM이라는 이름

AI에게 숙제를 쉽게 설명해 달라고 하면 글로 답합니다. 이런 답을 만드는 바탕 프로그램이 LLM입니다.

LLM은 **Large Language Model**을 줄인 말입니다. 우리말로는 **대규모 언어 모델**이라고 합니다.

- **Large(대규모)**: 아주 많은 글로 연습했다는 뜻입니다. 인터넷 글, 책, 연구한 내용과 결과를 담은 글인 논문 등이 쓰입니다. 사람이 평생 읽어도 다 못 읽을 만큼 많습니다. 이렇게 연습하는 일을 "학습"이라고 합니다.
- **Language(언어)**: 주로 "글"을 다룬다는 뜻입니다. 다만 요즘 모델은 문서·사진·소리·영상도 함께 다룹니다(아래 「글만 읽는 게 아니에요」).
- **Model(모델)**: 학습으로 만들어진 프로그램이라는 뜻입니다.

ChatGPT, Claude, Gemini는 이 LLM을 쉽게 쓰게 해 주는 **서비스**입니다.
자동차에 빗대면 LLM은 엔진입니다. 우리가 보는 채팅 화면은 그 위에 얹은 자동차 몸체와 같습니다.

원치 않는 광고 메일을 거르거나 영상을 추천하는 것도 AI입니다. AI는 인공지능을 뜻합니다. 이런 AI는 이미 있는 것을 고르고 나눕니다. LLM은 새 글을 **만들어 냅니다**.
그래서 LLM 같은 AI를 **생성형 AI**(generative AI)라고 부릅니다.[^academy-genai]

<Quiz id="ch1-name" />

## 학습했다는 건 무슨 뜻일까?

<Badge type="warning" text="심화" /> 처음이라면 이 절은 바로 아래 몇 줄만 읽고 넘어가도 됩니다.

문제집을 풀고 틀린 답을 고치는 모습을 떠올려 보세요. LLM도 문제를 풀며 고칩니다. 다만 사람이 공부하는 방식과는 다릅니다.
**LLM은 "다음 말 맞히기" 문제를 엄청나게 많이 풉니다. 틀릴 때마다 모델 안의 숫자를 조금씩 고칩니다. 이것이 학습입니다.**
이 숫자들은 다음에 어떤 말이 올지 계산하는 데 쓰입니다. 계산 결과를 바꾸는 수많은 조절 손잡이라고 생각하면 됩니다.

::: details 이 절 자세히 읽기 (눌러서 펼치기)

### 빈칸 문제를 수없이 풉니다

한 문제는 이렇게 풀고 고칩니다.

1. **문제 내기**: 모아 둔 글에서 문장을 가져옵니다. 그리고 뒷부분을 가립니다. 예: "김치찌개를 끓일 때는 먼저 돼지고기를 ___"
2. **맞혀 보기**: 모델이 다음에 올 만한 말들을 내놓습니다. 각 말이 나올 가능성인 확률도 계산합니다. 예: "씻어요" 40%, "볶아요" 30%
3. **채점하기**: 원래 글에 있던 말과 비교합니다. 원래 글에는 "볶아요"가 있었습니다.
4. **고치기**: 다음에는 "볶아요"의 확률이 조금 높아지게 합니다. 그러도록 모델 안의 숫자를 아주 조금 고칩니다.

![학습 한 바퀴: ① 글의 뒷부분을 가린다 → ② 모델이 다음 말 후보와 확률을 낸다 → ③ 원래 글의 실제 다음 말과 비교한다 → ④ 정답 쪽 확률이 높아지도록 모델 안의 숫자를 조금 고친다. 이 바퀴를 수조 번 돈다](assets/ch1-training-loop.svg)

이 과정을 수조 번 되풀이합니다. 정답은 원래 글 안에 이미 있습니다. 그래서 사람이 문제마다 답을 달아 줄 필요가 없습니다. 이렇게 많은 글로 학습할 수 있는 까닭입니다.
이 첫 학습 단계를 **사전 학습**(pre-training)이라고 부릅니다.[^academy-pretrain] 고치는 "숫자"는 아래 「모델의 크기」에서 다룰 매개변수입니다.
문제집을 풀고 답지와 맞춰 보는 것과 비슷합니다. 다만 틀린 문제를 따로 적어 두지는 않습니다. 다음에 비슷한 문제를 더 잘 맞히도록 숫자를 바꿉니다.

사전 학습을 마쳐도 아직 대화 상대는 아닙니다. "글 이어 쓰기 기계"에 더 가깝습니다. 대화 상대로 다듬는 훈련을 한 번 더 합니다(아래 「"도와주는 대화 상대"가 되도록 따로 훈련받았습니다」).

### 그럼 다 외운 건가요?

대부분은 외운 것이 아닙니다. 읽은 글이 모델 안에 파일처럼 저장되지는 않습니다. 남는 것은 수많은 숫자입니다. 숫자에는 말이 이어지는 규칙인 패턴이 담깁니다. "어떤 말 뒤에는 어떤 말이 오기 쉬운지" 같은 규칙입니다.

크기를 견줘 보면 짐작할 수 있습니다. Llama 3.1 405B에는 매개변수가 4,050억 개 있습니다. 학습 때 읽은 글 조각은 15조 개가 넘습니다(아래 「모델의 크기」). 읽은 조각이 숫자보다 37배 넘게 많습니다.
요리책 백 권을 읽은 사람과 비슷합니다. 요리법을 다 외우지는 못해도 흐름은 압니다. "찌개는 보통 재료를 볶고 물을 붓는다"는 식입니다.

하지만 **자주 본 글은 그대로 외우기도 합니다.**

- 2020년 연구진은 GPT-2에서 문장 수백 개를 꺼냈습니다. 학습 자료에 있던 문장과 글자가 그대로 같았습니다. 인터넷에 공개된 이름·전화번호·이메일 주소도 있었습니다.[^extract]
- 2022년 후속 연구에서는 세 가지 경우를 확인했습니다. 모델이 클수록 외운 글을 더 많이 내놓았습니다. 같은 글을 여러 번 배웠을 때도 그랬습니다. 글의 앞부분을 길게 보여 줬을 때도 그랬습니다.[^memorization]

그래서 알아 둘 점이 있습니다. AI는 학습한 글을 "어디서 읽었는지" 찾아보지 못합니다. 도서관에서 책을 꺼내듯 처음 읽었던 글을 확인하지 않습니다. 배운 패턴으로 말을 만들기 때문입니다.
정보를 가져온 곳인 출처를 물어도 없는 논문 제목을 지어낼 수 있습니다(아래 「환각」).

### 대화하면서 배우지는 않습니다

학습이 끝나면 숫자는 고정됩니다. 대화 중에 내가 알려 준 말은 이 숫자를 바꾸지 않습니다. **그 대화 안에서만 보고 쓰는 자료가 됩니다.**
그래서 새 대화를 열면 앞 대화 내용을 모르는 것이 기본입니다.

그런데 "지난번 얘기를 기억하던데요?"라고 느낄 수 있습니다. 서비스가 기억할 내용을 따로 적어 두기 때문입니다. 새 대화에서는 그 내용을 꺼내 보게 합니다. 이것이 **메모리**(memory) 기능입니다.[^memory] 모델 안의 숫자가 바뀐 것은 아닙니다.

회사가 내 대화를 **다음에 나올 모델**의 학습에 쓸 수는 있습니다. 하지만 지금 대화하는 모델이 그 자리에서 바뀌지는 않습니다. 학습에 쓰게 할지는 설정에서 고를 수 있습니다([9장](09-safety.md)).

새 대화를 열고 이렇게 물어보세요.

```
내가 지난 대화에서 너한테 뭐라고 했는지 기억해?
기억한다면 어떤 방법으로 기억하는 건지도 설명해 줘.
```

메모리 기능이 꺼져 있으면 모른다고 답할 것입니다. 켜져 있으면 저장된 내용을 보고 답할 수 있습니다. 결과는 서비스와 설정에 따라 다릅니다.

<Quiz id="ch1-training" />

:::

## 어떻게 답을 만드나요?

스마트폰 키보드에서 "오늘 점심 뭐"까지 쳐 보세요. 뒤에 올 말로 "먹지"가 추천되기도 합니다. 이런 기능을 자동완성이라고 합니다.

LLM도 비슷하게 답을 만듭니다. **지금까지의 글을 보고, 다음에 올 그럴듯한 말을 하나씩 붙입니다.**
다만 훨씬 긴 앞뒤 이야기를 살핍니다. 계산하는 양도 훨씬 많습니다.

!["오늘 점심 뭐" 다음에 올 말 후보와 확률(예시: 먹지 62%, 먹을까 25%, 그 밖의 후보) 중에서 하나를 골라 "오늘 점심 뭐 먹지"를 만든다. 고른 말을 붙이고 다시 다음 말을 고르는 일을 되풀이해 답이 완성된다](assets/ch1-next-word.svg)

예를 들어 이렇게 물으면

```
대한민국의 수도는?
```

LLM은 뒤에 올 말로 "서울"을 붙입니다. 학습하면서 수없이 본 말이기 때문입니다.
그다음에는 "입니다"를 붙입니다. 이런 식으로 답을 완성합니다.

방식은 이렇게 단순합니다. 하지만 엄청난 양의 글로 연습하자 더 많은 일을 해냈습니다. 번역, 요약, 글쓰기, 컴퓨터 명령인 코드 쓰기도 합니다. "생각하는 것처럼 보이는" 일까지 하게 된 것입니다.

### 확률을 정하는 재료는 두 가지입니다

다음에 어떤 말이 나올 가능성을 확률이라고 합니다. "가장 그럴듯한 말"은 무엇을 보고 정할까요? 두 가지를 함께 봅니다.

1. **학습으로 익힌 패턴**: 말이 이어지는 규칙입니다. 모델 안의 숫자에 담겨 있습니다. "대한민국의 수도는" 뒤에 "서울"이 오는 것도 여기서 나옵니다.
2. **지금 대화에 들어 있는 모든 글**: 내 질문과 앞에서 주고받은 말입니다. 올린 파일과 서비스가 미리 넣은 안내문도 들어갑니다. 이 전체를 **컨텍스트**(context, 맥락)라고 부릅니다.

앞에 어떤 글이 있느냐에 따라 다음 말의 확률이 바뀝니다.

| 앞의 글 | 다음에 오기 쉬운 말 |
|---|---|
| "배가 아파서" | "병원에 갔다" |
| "배를 타고" | "섬에 갔다" |

그래서 AI에게 보내는 질문이나 부탁 글이 중요합니다. 이 글을 **프롬프트**(prompt)라고 합니다.
내가 쓴 글도 컨텍스트에 들어가 확률을 바꿉니다. 내 상황과 원하는 답의 모양을 알려 주세요. 그러면 내가 바라는 말이 더 "그럴듯한 말"이 됩니다([4장](04-prompt-basics.md)).

직접 확인해 보세요.

```
"오늘 점심 뭐" 다음에 이어질 말 후보를 다섯 개 써 줘.
그다음, 앞에 "다이어트 중인데"를 붙이면 후보가 어떻게 바뀌는지도 보여 줘.
```

AI가 적어 주는 후보는 설명을 위한 예시입니다. 안에서 계산한 확률을 그대로 보여 주지는 않습니다. 그래도 앞의 글이 다음 말을 어떻게 바꾸는지 볼 수 있습니다.

### 내 질문은 이렇게 읽힙니다

"배가 아파서 병원에 가야 할까?"라고 물었다고 해 봅시다. 모델 안에서는 대략 이런 일이 일어납니다.
낯선 이름은 외우지 않아도 됩니다. **잘게 자르고, 숫자로 바꾸고, 서로 살핀 뒤, 다음 말을 고른다**는 흐름만 따라가 보세요.

1. **조각으로 자릅니다.** 글을 작은 조각으로 나눕니다. 이 조각을 **토큰**(token)이라고 합니다. 단어 하나가 한 조각이 되기도 합니다. 여러 조각으로 나뉘기도 합니다.
2. **조각마다 숫자 묶음으로 바꿉니다.** 뜻이 비슷한 말은 숫자 묶음도 비슷해지도록 배웠습니다. 지도에서 가까운 동네는 위치를 나타내는 숫자도 비슷합니다. 그런 것처럼 "강아지"와 "개"는 가깝고, "냉장고"는 멉니다. 이렇게 바꾼 것을 **임베딩**(embedding)이라고 합니다.[^word2vec]
3. **조각끼리 서로 살핍니다.** 뜻을 정할 때 어떤 조각이 중요한지 따집니다. "배"는 "아파서"와 "병원"을 보고 몸의 배라는 뜻을 좁혀 갑니다. 이 계산을 **어텐션**(attention, 주의 집중)이라고 합니다. 요즘 LLM 대부분은 이 계산을 쓰도록 짜여 있습니다. 이렇게 모델 안의 계산을 짜 놓은 틀을 트랜스포머(Transformer)라고 합니다. [2장](02-why-it-matters.md)에서 다시 나옵니다.[^attention]
4. **여러 번 되풀이한 뒤 다음 말을 고릅니다.** 2~3번 계산을 여러 층에서 되풀이합니다. 여기서 층은 건물의 층이 아니라 계산을 하는 단계입니다. 한 단계의 결과를 다음 단계로 넘깁니다. 마지막에는 다음 조각 후보마다 확률을 계산합니다. 하나를 골라 붙인 뒤, 새 조각까지 넣어 다시 계산합니다.

이렇게 보면 "알아듣는다"는 것도 계산입니다. 질문의 조각들이 서로를 살펴 뜻을 좁혀 갑니다. 사람의 이해와 같은지는 아래 「그런데 정말 생각하는 걸까?」에서 다룹니다.

### 내 질문만 들어가는 게 아닙니다

채팅 화면에는 내 질문만 보입니다. 하지만 모델이 받는 글은 더 깁니다. 서비스가 다른 글도 함께 보내기 때문입니다.
대략 이런 모양입니다. 실제 모양은 서비스마다 다릅니다.

```
[서비스의 안내문] 너는 친절한 도우미야. 오늘 날짜는 2026년 10월 30일이야. …
[앞에서 나눈 대화] …
[올린 파일] …
[사용자] 배가 아파서 병원에 가야 할까?
[AI] ← 모델은 여기서부터 이어 씁니다
```

맨 앞에는 서비스가 넣은 안내문이 있습니다. 이를 **시스템 프롬프트**(system prompt)라고 합니다.
예를 들어 Claude의 웹과 앱은 대화마다 안내문을 넣습니다. 오늘 날짜 같은 최신 정보와 답하는 방식이 담깁니다. Claude는 이 내용도 공개합니다.[^system-prompts]

모델은 긴 글 전체를 컨텍스트로 봅니다. 그리고 "[AI]" 다음에 올 말을 이어 씁니다.
대화가 길어지면 이 글도 길어집니다. 그래서 한 번에 볼 수 있는 글의 양이 중요합니다(아래 「컨텍스트 윈도우」).

<Quiz id="ch1-next-word" />

## 검색하고 도구를 쓰는 AI

<Badge type="warning" text="심화" /> 처음이라면 이 절은 바로 아래 몇 줄만 읽고 넘어가도 됩니다.

요즘 AI는 웹 검색으로 오늘 뉴스도 찾아 줍니다. 모델은 학습을 마친 뒤에 일어난 일은 배우지 못했습니다(아래 「지식 컷오프」). 그런데 어떻게 오늘 뉴스를 알려 줄까요?
**모델이 직접 인터넷에 들어가는 것은 아닙니다.** 모델은 "이걸 검색해 줘"라는 요청 글을 씁니다. 서비스가 대신 검색해 결과를 대화에 붙입니다. 모델은 그 결과를 읽고 다음 말을 이어 갑니다.

::: details 이 절 자세히 읽기 (눌러서 펼치기)

### 도구를 쓰는 순서

"오늘 서울 날씨 어때?"라고 물었다고 해 봅시다.

1. **쓸지 정하기**: 모델은 질문과 함께 도구 목록을 받습니다. 도구마다 이름과 하는 일이 적혀 있습니다. 오늘 날씨처럼 배운 내용이나 대화에 답이 없으면 도구를 쓰기로 합니다.[^tool-use]
2. **요청 쓰기**: 답 대신 정해진 모양의 요청을 씁니다. 예: `웹 검색: 서울 오늘 날씨`
3. **실행하기**: 서비스가 요청을 받아 실제로 검색합니다. 모델은 스스로 실행하지 못합니다. 요청 글을 쓸 뿐입니다.[^tool-contract]
4. **결과 붙이기**: 검색 결과가 대화에 붙습니다. 이제 모델이 보는 글인 컨텍스트에 오늘 날씨가 들어갑니다.
5. **답하기**: 모델은 늘어난 글을 보고 답을 이어 씁니다. "오늘 서울은 맑고 낮 최고 18도입니다" 같은 답입니다. 정보가 모자라면 2~4번을 여러 번 되풀이하기도 합니다.

![질문 "오늘 서울 날씨 어때?" → ① 모델이 도구 목록을 보고 검색하기로 정한다 → ② "웹 검색: 서울 오늘 날씨"라는 요청 글을 쓴다 → ③ 서비스가 실제로 검색한다 → ④ 검색 결과가 대화에 붙는다 → ⑤ 모델이 결과를 읽고 답한다. 모델은 요청만 쓰고 실행은 서비스가 한다](assets/ch1-tool-calling.svg)

심부름 쪽지를 건네는 모습과 비슷합니다. 모델이 "오늘 날씨 알아봐 주세요"라고 쪽지를 씁니다. 서비스가 알아 온 내용을 보고 모델이 답합니다.
이 방식을 **도구 호출**(tool calling)이라고 합니다. **함수 호출**(function calling)이라고도 부릅니다. ChatGPT를 만든 OpenAI와 Claude를 만든 Anthropic 모두 개발자 문서에 이 순서를 설명합니다.[^tool-use][^openai-tools]

검색은 모델을 다시 학습시키는 일이 아닙니다. **이번 대화에 자료를 붙이는 일**입니다. 그래서 새 대화에서는 그 검색 결과를 모릅니다.
앞에서 본 메모리 기능도 같은 원리입니다. 따로 적어 둔 내용을 꺼내 대화에 붙입니다.

### 검색 말고도 여러 도구가 있습니다

- **웹 페이지 읽기**: 링크를 주면 그 페이지를 가져와 읽습니다.
- **계산·코드 실행**: 복잡한 계산을 말로 어림하지 않습니다. 실제 계산 프로그램을 돌립니다.
- **파일 만들기**: 엑셀·워드·파워포인트 같은 파일을 만듭니다.
- **앱 연결**: 내 메일·캘린더·드라이브를 연결하면 그 안을 찾아봅니다.

쓸 수 있는 도구는 서비스와 요금제마다 다릅니다. 자세한 사용법은 2단계 [ChatGPT 가이드](../11-chatgpt/README.md)와 [Claude 가이드](../10-claude/README.md)에서 다룹니다.

### 검색했다고 다 맞는 것은 아닙니다

- **검색 결과가 틀리거나 오래됐을 수 있습니다.**
- **모델이 잘못 읽거나 없는 말을 보탤 수 있습니다.** 그래서 답에 달린 출처를 직접 열어 확인하세요.[^cite-check]
- **웹 페이지에 AI를 속이는 지시가 숨어 있을 수 있습니다.** 이를 프롬프트 인젝션이라고 합니다. [9장](09-safety.md)에서 다룹니다.
- **검색할지는 모델이 정합니다.** 검색 없이 배운 내용만으로 답할 때도 있습니다. 검색하게 하려면 "웹에서 검색해 줘"라고 적어 주세요.[^search-ask]

웹 검색이 되는 서비스에서 이렇게 물어보세요.

```
웹에서 검색해 줘. 국립중앙박물관의 이번 주 관람 시간을 알려 주고,
참고한 페이지 주소를 함께 적어 줘.
```

답을 받은 뒤 스스로 물어보세요. 검색했다는 표시가 있나? 출처 링크를 열면 같은 내용이 적혀 있나?

<Quiz id="ch1-tools" />

:::

## 모델의 크기 — 매개변수(파라미터)

<Badge type="warning" text="심화" /> 처음이라면 이 절은 바로 아래 몇 줄만 읽고 넘어가도 됩니다.

AI 모델 이름에는 "8B", "70B" 같은 숫자가 붙기도 합니다. 이 숫자는 **모델이 얼마나 큰지**를 나타냅니다.
모델 안에서 계산에 쓰이는 숫자가 몇 개인지 세는 것입니다. 이 숫자 하나하나를 **매개변수**(parameter, 파라미터)라고 합니다.

::: details 이 절 자세히 읽기 (눌러서 펼치기)

### 매개변수란 — 모델 안의 조절 손잡이

라디오 손잡이를 돌리면 들리는 방송이 바뀝니다. LLM 안의 숫자도 계산 결과를 바꾸는 손잡이와 비슷합니다.
이 숫자들이 다음에 어떤 말이 올지 계산합니다. 숫자 하나하나가 매개변수입니다.
**학습**은 다음 말을 더 잘 맞히도록 숫자를 고치는 일입니다. 학습이 끝나면 숫자가 고정됩니다. 그렇게 완성된 것이 우리가 쓰는 모델입니다.

![입력 "대한민국의 수도는"이 수많은 조절 손잡이(매개변수)가 있는 모델을 거쳐 "서울"이 된다. 학습은 다음 말을 잘 맞히도록 손잡이를 조금씩 돌려 맞추는 일이고, 손잡이가 많을수록 모델이 크다고 한다](assets/ch1-parameters.svg)

### 숫자 읽는 법

"B"는 영어 billion(빌리언)의 첫 글자입니다. **10억**을 뜻합니다.

| 표기 | 읽는 법 | 예 |
|---|---|---|
| 8B | 매개변수 80억 개 | Meta의 2024년 Llama 3.1, 가장 작은 모델[^llama] |
| 70B | 700억 개 | Llama 3.1 중간 모델, 2022년 Chinchilla[^chinchilla] |
| 175B | 1,750억 개 | 2020년 OpenAI의 GPT-3[^gpt3] |
| 405B | 4,050억 개 | Llama 3.1의 가장 큰 모델[^llama] |

보통 손잡이가 많으면 복잡한 규칙도 더 많이 담습니다. 그래서 큰 모델이 어려운 일을 더 잘하는 편입니다.
하지만 계산도 많아집니다. 그만큼 **더 느리고, 돌리는 비용도 더 듭니다.**

### 크기와 "얼마나 많이 읽었나"는 다른 이야기입니다

실력을 정하는 것은 크기만이 아닙니다. 다음 둘을 나눠서 보세요.

- **매개변수 수**는 모델 안의 숫자 개수입니다. 이것으로 모델의 크기를 잽니다. Llama 3.1 405B에는 4,050억 개가 있습니다.
- **학습 데이터 양**은 배울 때 읽은 글의 양입니다. 작은 글 조각인 토큰 수로 셉니다. Llama 3.1 405B는 15조 개가 넘는 토큰을 읽었습니다.[^llama]

모델이 커도 읽은 글이 적으면 실력이 충분히 나오지 않습니다. 2022년 Chinchilla(친칠라) 연구가 이를 보여 줬습니다.
매개변수는 700억 개로 더 작았습니다. 대신 **글을 약 네 배 더 많이 읽혔습니다.**
그 모델은 더 큰 모델보다 고르게 좋은 성적을 냈습니다. 비교한 모델은 2,800억 개짜리 Gopher와 1,750억 개짜리 GPT-3입니다.
연구진은 **크기와 읽히는 글의 양을 같은 비율로 늘려야 한다**고 결론 냈습니다.[^chinchilla]

학습 뒤 어떻게 다듬었는지도 중요합니다. 아래 「더 알아보기」에는 사람이 답을 평가하는 훈련 연구가 나옵니다.
훈련받은 13억 개짜리 모델의 답이 더 좋다는 평가를 받았습니다. 비교한 상대는 1,750억 개짜리 GPT-3였습니다.[^instructgpt]

### 그래서 숫자만 보고 고르지 않습니다

- **요즘 회사가 운영하는 서비스는 크기를 잘 밝히지 않습니다.** OpenAI도 2023년 GPT-4 기술 보고서에서 구조를 공개하지 않는다고 밝혔습니다. 모델 크기도 포함됩니다. 경쟁 상황과 안전 문제 때문이라고 했습니다.[^gpt4] 다른 서비스도 크기를 발표하지 않는 경우가 많습니다. 인터넷의 숫자는 짐작해서 쓴 값일 수 있습니다.
- **크기를 밝히는 모델**은 주로 누구나 내려받아 쓸 수 있는 모델입니다. Llama가 그 예입니다. 내 컴퓨터에서 돌리는 방법은 3단계에서 다룹니다.
- "빠른 모델"과 "더 똑똑한 모델"을 고를 수 있는 서비스도 있습니다. 대개 크기와 속도, 비용에 차이가 있습니다. **간단한 일은 빠른 모델로, 어려운 일은 큰 모델로** 해 보세요. 직접 결과를 비교하는 것이 가장 정확합니다.

<Quiz id="ch1-parameters" />

:::

## 그런데 정말 생각하는 걸까?

<Badge type="warning" text="심화" /> 처음이라면 이 절은 바로 아래 몇 줄만 읽고 넘어가도 됩니다.

AI를 쓰면 내 뜻을 알고 생각해서 답하는 듯합니다. 그 느낌이 틀린 것만은 아닙니다.
"다음 말을 고른다"는 것은 답을 내보내는 방식입니다. **말을 고르는 계산 안에서는 생각에 가까운 일이 실제로 일어납니다.**
다만 사람의 생각과 같은지는 아직 연구 중입니다.

> **짧은 답**
> 1. 생각에 가까운 계산을 **실제로 합니다.** "댈러스가 있는 주의 주도는?"이라는 질문이 한 예입니다. 주는 미국 땅을 크게 나눈 지역입니다. 주도는 그 지역의 일을 맡아보는 관청이 있는 도시입니다. 모델 안에서 "댈러스는 텍사스주에 있다"와 "텍사스주의 주도는 오스틴"을 잇는 계산이 관찰됐습니다.
> 2. 하지만 **늘 그러지는 않습니다.** 지름길로 대충 답하기도 합니다. 글로 된 수학 문제에서 숫자만 바꿔도 AI의 성적이 떨어졌습니다. 문제를 푸는 방법은 같아도 숫자가 달라지면 더 틀렸다는 뜻입니다. 상관없는 문장을 넣었을 때도 그랬습니다.
> 3. 어떻게 답했는지 **스스로 정확히 설명하지 못합니다.** 36+59를 풀 때 안에서는 두 계산을 함께 했습니다. 답이 "대략 90쯤"이라고 어림하는 계산입니다. 또 하나는 답의 일의 자리를 정확히 맞히는 계산입니다. 하지만 물어보면 "일의 자리부터 받아올림"으로 풀었다고 했습니다.
>
> 근거가 된 연구는 아래 상자에 자세히 있습니다.

:::: details 이 절 자세히 읽기 (눌러서 펼치기)

### 다음 말을 잘 맞히려면 내용을 알아야 합니다

추리 소설에 "그래서 범인은 바로 ___였다"가 나옵니다. 빈칸을 맞히려면 앞서 나온 단서들을 알아야 합니다.
LLM은 엄청난 양의 글로 빈칸 맞히기를 연습했습니다. 그러면서 잘 맞히는 데 필요한 것들을 익혔습니다.
사실들이 어떻게 이어지는지, 문장에 앞뒤가 맞는지, 글쓴이가 무엇을 말하려는지 같은 것들입니다.

Claude를 만든 Anthropic이 2025년에 모델 안을 살폈습니다.[^tracing]
"댈러스가 있는 주(州)의 주도는?"이라고 물었습니다. 그러자 모델 안에서 두 단계가 차례로 일어났습니다.

1. "댈러스는 미국 텍사스주에 있다"를 떠올렸습니다.
2. 이어 "텍사스주의 주도는 오스틴"을 붙였습니다. 주도는 그 주의 일을 맡아보는 관청이 있는 도시입니다.

![질문 "댈러스가 있는 주의 주도는?" → ① 댈러스는 텍사스주에 있다 → ② 텍사스주의 주도는 오스틴 → 답: 오스틴. 외운 답이 아니라 두 사실을 차례로 이어 붙였다](assets/ch1-two-hop.svg)

외운 답을 꺼낸 것이 아니라 **두 사실을 이어 붙여** 답했습니다.
시를 쓸 때는 줄 끝에 올 단어를 먼저 정하기도 했습니다. 그런 뒤 그 단어에 맞춰 문장을 썼습니다. **앞을 내다본** 것입니다.

### "확률적"은 "아무렇게나"가 아닙니다

- **잘 아는 사실**은 특정 말이 나올 가능성이 아주 높습니다. "대한민국의 수도는" 뒤에는 "서울"이 나올 확률이 큽니다. 그래서 거의 매번 같은 답이 나옵니다.
- **정답이 여러 개인 질문**은 여러 말이 나올 수 있습니다. "가게 이름 지어 줘"는 다시 물을 때마다 답이 달라집니다.
- **잘 모르는 질문**도 여러 말로 흩어집니다. 그래서 물을 때마다 답이 달라집니다. 때로는 서로 다른 거짓말이 나옵니다.

> **주의**: 매번 같은 답이 나와도 맞는 답이라는 뜻은 아닙니다. 흔한 오해를 많이 읽었다면 틀린 답의 확률이 높아집니다. 그래서 매번 똑같이 틀릴 수도 있습니다.

### "도와주는 대화 상대"가 되도록 따로 훈련받았습니다

글만 읽은 모델은 질문에 답하기보다 글을 이어 씁니다. 그래서 지금 쓰는 서비스의 모델은 훈련을 더 받았습니다.
**사람이 좋은 답과 나쁜 답을 골라 주는 훈련**입니다. 이를 RLHF라고 합니다. Reinforcement Learning from Human Feedback을 줄인 말입니다. 우리말로는 사람 피드백을 통한 강화 학습입니다. 사람의 평가를 받아 더 좋은 답을 하도록 연습한다는 뜻입니다.
내 뜻을 짐작하고 정리해서 답하는 태도는 이 훈련에서 나옵니다.

어려운 수학 문제는 나눠 풀고 다시 계산해 봅니다. 그런 것처럼 답하기 전에 단계를 밟는 모델도 있습니다. 이를 **추론 모델**(reasoning model)이라고 합니다.
생각하는 과정을 글로 길게 쓴 뒤 답합니다. 문제를 나누고, 계산을 확인하고, 고칩니다. 요즘 많이 쓰이며 [5장](05-prompt-patterns.md)에서 사용법을 다룹니다.

### 사람은 말 잘하는 상대에게 마음이 있다고 느낍니다

1966년에 ELIZA(일라이자)라는 대화 프로그램이 나왔습니다. 사용자의 말을 질문으로 돌려주는 규칙 몇 개가 전부였습니다.[^eliza]
"요즘 우울해요"라고 하면 이렇게 답했습니다. "왜 우울하다고 느끼시나요?"
그런데도 많은 사람이 자기를 이해한다고 느꼈습니다. 이런 현상을 **일라이자 효과**(ELIZA effect)라고 합니다.
지금의 LLM은 훨씬 더 말을 잘합니다. 그래서 마음이 있다는 느낌도 훨씬 강하게 듭니다.

### 그래서 어떻게 받아들이면 될까

앞의 Anthropic 연구에는 이런 결과도 있습니다. AI에게 36+59를 계산시켰습니다. 안에서는 두 계산이 함께 돌아갔습니다.
하나는 "대략 90쯤"이라고 어림하는 계산입니다. 다른 하나는 답의 일의 자리를 정확히 맞히는 계산입니다. 이렇게 답의 대략적인 크기와 끝자리를 함께 계산했습니다.
하지만 어떻게 풀었냐고 묻자 다른 답을 했습니다. 학교에서 배우는 "일의 자리부터 받아올림"으로 풀었다고 했습니다.
**AI의 설명이 실제 안에서 일어난 일과 다를 수 있다**는 뜻입니다.

- 생각에 가까운 계산을 하므로 복잡한 일도 맡길 수 있습니다.
- 하지만 설명이 그럴듯해도 맞는다는 보장은 없습니다. 중요한 내용은 직접 확인하세요.
- 익숙한 문제를 조금 바꿨다면 더 꼼꼼히 보세요. 쓸데없는 정보가 섞였거나 처음 보는 문제도 그렇습니다.

::: details 더 알아보기 — 연구자들은 AI의 속을 어떻게 들여다봤을까? (눌러서 펼치기)

**읽기 전에**: 여기 나온 연구 중 상당수는 AI 회사가 직접 공개했습니다. 다른 전문가의 심사를 받기 전에 공개한 논문도 있습니다. 이런 논문을 프리프린트(preprint)라고 합니다.
그러니 "확정된 사실"보다 **"지금까지 이렇게 관찰됐다"** 로 읽어 주세요. 몇 달 사이에도 새 결과가 나오는 분야입니다.

**바꿔치기 실험.** AI 안에서는 "텍사스" 같은 개념도 숫자 묶음으로 저장됩니다. 연구자들은 이를 "캘리포니아"의 숫자 묶음으로 바꿨습니다.
그러자 답이 오스틴에서 새크라멘토로 바뀌었습니다. 새크라멘토는 캘리포니아주의 주도입니다. 그 숫자 묶음이 실제로 답에 쓰였다는 증거입니다.
이렇게 모델 안을 들여다보고 설명하는 연구를 **해석 가능성**(interpretability) 연구라고 합니다.

**늘 차근차근 생각하는 것은 아닙니다.**

- 같은 연구의 자세한 보고서도 이를 밝혔습니다. 모델 안에서는 **두 단계를 차례로 따지는 계산과 지름길이 함께** 돌아갔습니다. 연구진이 속을 만족스럽게 설명한 것은 시도한 질문 중 **약 4분의 1**뿐이었습니다.[^biology]
- Anthropic은 2026년 7월에 후속 보고서를 냈습니다. 댈러스 질문의 "텍사스"처럼 숨은 중간 단계를 바꿔 봤습니다. 그리고 결론도 그에 맞게 바뀌는지 쟀습니다. 모델에 따라 **54~70%** 였다고 합니다.[^workspace] 공개된 지 몇 달 안 된 결과입니다. 다른 연구자들이 아직 확인하고 있습니다.

**사람의 훈련 효과.** OpenAI의 2022년 연구에서는 사람이 답을 평가하는 RLHF 훈련을 했습니다. 훈련받은 모델의 답이 더 좋다는 평가를 받았습니다. 비교한 모델은 크기가 100배나 컸습니다.[^instructgpt]
2025년에는 학술지 Nature에 추론 모델 연구가 실렸습니다. 사람의 풀이 예시 없이도 능력이 생길 수 있다는 내용입니다. **정답을 맞히면 보상을 주는 훈련만으로도** 가능했습니다.[^r1]

**화면에 보이는 "생각"이 전부는 아닙니다.**

- Anthropic은 문제에 정답 힌트를 몰래 넣었습니다. 모델이 힌트를 쓰고도 그 사실을 밝히는지 봤습니다. 생각 과정 글에서 힌트를 말한 비율은 낮았습니다. 평균 **25%**(Claude 3.7 Sonnet)와 **39%**(DeepSeek R1)였습니다.[^faithful] 나머지는 힌트를 쓰고도 말하지 않았습니다.
- 모델은 자기 속을 알아차리는 능력도 약합니다. 연구진은 모델 안에 특정 개념을 몰래 넣었습니다. 그리고 "뭔가 이상한 생각이 드느냐"고 물었습니다. 가장 잘한 모델도 **약 20%** 만 알아차렸습니다. 연구진은 자기 속 들여다보기는 보통 실패한다고 결론 냈습니다.[^introspection]

**낯선 문제 앞에서는 약해집니다.**

- Apple 연구진은 글로 된 수학 문제를 시험했습니다. **숫자만 바꿔도 AI의 성적이 떨어졌습니다.** 그럴듯하지만 상관없는 문장을 넣어도 그랬습니다. 문장 하나로 성적이 **최대 65%** 떨어졌습니다.[^gsm] 익숙한 문제 모양에 기대어 푸는 부분이 있다는 뜻입니다.
- 2025년 6월 Apple의 다른 연구는 「생각의 착각」입니다. 퍼즐이 어려워지면 추론 모델이 어느 순간 답을 잘 못 맞힌다고 했습니다.[^illusion]
  대표 퍼즐은 **하노이 탑**입니다. 크기가 다른 원반을 다른 기둥으로 옮깁니다. 큰 원반을 작은 원반 위에 올리면 안 됩니다. 원반이 하나 늘면 옮기는 횟수는 두 배쯤 늘어납니다.
  곧바로 다른 의견을 담은 논문이 나왔습니다. 답이 너무 길어 한 번에 쓸 수 있는 길이를 넘었다는 것입니다. 이 길이를 출력 한도라고 합니다. 원래 풀 수 없는 문제도 섞였다고 했습니다.
  다시 실험한 논문은 양쪽이 일부씩 맞다고 봤습니다. 원반 8개 정도에서 이미 막혔습니다. 하지만 풀 수 있는 문제만 내면 아주 큰 문제도 풀었다고 합니다.[^rethinking]
  세 논문 모두 전문가 심사 전에 공개됐습니다. 아직 의견을 주고받는 중입니다.

:::

<Quiz id="ch1-thinking" />

::::

## 글만 읽는 게 아니에요 — 문서·사진·소리·영상

<Badge type="warning" text="심화" /> 처음이라면 이 절은 바로 아래 몇 줄만 읽고 넘어가도 됩니다.

영수증 사진을 올리면 금액을 읽어 주기도 합니다. 지금의 ChatGPT·Claude·Gemini는 사진 속 물건도 설명합니다.
"LLM은 글로 학습했다"는 말은 초기 LLM을 설명한 것입니다. 지금은 글 외의 정보도 함께 다룹니다. 서비스에 따라 문서 파일인 PDF의 표도 읽습니다. 녹음한 말을 받아 적거나 영상 내용을 요약하기도 합니다.
이처럼 **여러 종류의 정보를 함께 다루는 모델**을 **멀티모달**(multimodal) 모델이라고 합니다. "모달"은 글·사진·소리 같은 정보의 종류를 뜻합니다.

::: details 이 절 자세히 읽기 (눌러서 펼치기)

### 사진도 글처럼 조각으로 잘라 읽습니다

LLM은 글을 토큰이라는 작은 조각으로 나눕니다.
사진도 작은 조각으로 나눠 다룹니다. 바둑판처럼 작은 칸으로 잘라 단어처럼 보는 것입니다.
이를 처음 널리 알린 2020년 논문의 제목은 「이미지는 16×16개의 단어만큼 값어치가 있다」입니다.[^vit]

![사진을 바둑판 칸으로 자르면 칸 하나하나가 단어처럼 조각이 되고, 질문 글의 조각과 한 줄로 이어져 LLM에 들어간다. LLM은 그 뒤에 올 말을 예측해 "소파에서 자는 고양이예요"라고 답한다](assets/ch1-image-tokens.svg)

그다음 **사진과 설명이 짝을 이룬 자료**로 학습합니다.

| 사진 | 함께 있는 글 |
|---|---|
| 소파 위 고양이 사진 | "소파에서 낮잠 자는 회색 고양이" |
| 영수증 사진 | 가게 이름과 금액 |
| 그래프 그림 | 그래프를 설명하는 기사 문장 |

짝을 수없이 보면 모양과 말의 관계를 익힙니다. "이런 모양은 '고양이'라는 말과 함께 나온다"는 식입니다.
사진을 올리고 "이게 뭐야?"라고 물으면 어떻게 될까요? 모델은 사진 조각과 질문 글을 한 줄로 받습니다. 그리고 **다음에 올 말을 미리 계산**해 답합니다.

그림책에서 그림과 "고양이"라는 말을 함께 보는 것과 비슷합니다. 여러 번 보면 처음 보는 고양이 사진도 알아봅니다.
답하는 원리가 바뀐 것이 아니라 받는 재료가 늘어난 것입니다.

### 문서·소리·영상도 결국 조각으로 바꿉니다

모양은 달라도 방법은 같습니다. 먼저 작은 조각인 토큰으로 바꿉니다. 이를 글 조각과 이어 놓고 다음 말을 계산합니다.

- **문서(PDF)**: 쪽마다 글자를 뽑아 읽습니다. 같은 쪽을 사진으로도 봅니다. 그래서 표와 그래프도 읽을 수 있습니다.[^pdf]
  다만 서비스나 문서 종류에 따라 글자만 읽기도 합니다. Claude는 101쪽이 넘는 PDF에서 글자만 뽑습니다. 워드처럼 PDF가 아닌 문서도 그렇습니다. 안의 그림은 읽지 못합니다.[^claude-files]
- **소리**: 아주 짧은 시간 단위로 잘라 조각으로 만듭니다. Gemini는 소리 1초를 조각 32개로 나타냅니다. 1분이면 1,920개입니다.
  그래서 말을 받아 적는 일만 하는 것은 아닙니다. 새소리나 사이렌처럼 말이 아닌 소리도 알아듣습니다.[^gemini-audio]
- **영상**: 장면을 1초에 한 장씩 사진으로 뽑습니다. 이를 사진 조각으로 바꿉니다. 소리는 따로 소리 조각으로 바꿉니다. Gemini 기본 설정 기준입니다.
  그래서 아주 빠르게 지나가는 장면은 놓칠 수 있습니다.[^gemini-video]

문서·소리·영상은 글보다 조각이 훨씬 많습니다. 그래서 긴 영상이나 두꺼운 문서는 한 번에 볼 수 있는 양을 빨리 채웁니다(아래 「컨텍스트 윈도우」).
아주 긴 자료는 필요한 부분만 잘라 올리는 것도 방법입니다.

### 그림·음악·영상을 "만드는" AI는 방식이 다릅니다

짙은 안개가 걷히면 풍경이 드러납니다. 그림을 만드는 AI도 비슷하게 어지러운 점무늬를 조금씩 걷어 냅니다. 다만 원래 있던 풍경을 찾는 것은 아닙니다. 받은 글에 맞게 새 그림을 만듭니다.

그림과 영상을 이해하는 기술과 만드는 기술은 다른 경우가 많습니다. 만드는 AI는 주로 **확산 모델**(diffusion model)을 씁니다.[^ddpm]

1. **배울 때**: 멀쩡한 사진에 잡음을 조금씩 섞습니다. 여기서 잡음은 소리가 아니라 화면에 어지럽게 섞인 점무늬입니다. 사진을 완전히 망가뜨린 뒤, 잡음을 **한 단계씩 걷어 내는 법**을 연습합니다.
2. **만들 때**: 점무늬만 가득한 화면에서 시작합니다. "바닷가를 달리는 강아지" 같은 글을 길잡이로 씁니다. 점무늬를 조금씩 걷어 내며 글에 맞는 그림을 만듭니다.

영상은 훨씬 어렵습니다. 여러 장면의 앞뒤가 이어지게 해야 하기 때문입니다.
음악도 소리와 설명 글을 짝지어 배웁니다. 소리를 잘게 잘라 "다음 소리 조각"을 계산하는 방식도 있습니다. LLM이 다음 말을 맞히는 것과 비슷한 생각입니다.

> 채팅 화면은 하나여도 안에서는 여러 기술이 함께 움직일 수 있습니다. 서비스마다 구조가 다르고 자주 바뀝니다. 서비스별 기능은 2단계 가이드에서 다룹니다.

### 사진을 다룰 때도 약점은 같습니다

- **지어낸 답(아래 「환각」)이 똑같이 나옵니다.** 없는 물건을 있다고 할 수 있습니다. 흐린 글자를 그럴듯하게 지어 읽기도 합니다.
- **물건 개수 세기, 아주 작은 글자 읽기, 정확한 위치·길이 재기**를 자주 틀립니다.
- "사진에서 **확실히 보이는 것과 추측한 것을 나눠서** 말해 줘"라고 하면 도움이 됩니다. 추측은 확실하지 않은 것을 짐작한다는 뜻입니다.

<Quiz id="ch1-multimodal" />

:::

## 잘하는 것

| 잘하는 일 | 예 |
|---|---|
| 글을 쓰고 다듬기 | 친구에게 보낼 사과 편지 쓰기 |
| 긴 글을 요약하기 | 30쪽짜리 이용 규칙에서 불리한 조건 찾기 |
| 설명하기 | "금리가 오르면 왜 집값이 떨어져?"를 중학생 눈높이로 |
| 아이디어 내기 | 생일 파티 주제 10가지 |
| 형식 바꾸기 | 모둠 활동 메모를 표나 글로 바꾸기 |

금리는 빌린 돈에 붙는 이자의 비율입니다. 이렇게 낯선 말도 쉽게 풀어 달라고 할 수 있습니다.

<Quiz id="ch1-good-at" />

## 못하는 것, 그리고 주의할 점

### 1. 그럴듯하게 틀린 말을 한다 — "환각"

"○○○ 교수가 2019년에 쓴 논문 제목 알려 줘"라고 물어봅니다. 그러면 실제로 없는 제목을 진짜처럼 만들어 낼 수 있습니다.
LLM은 사실인지가 아니라 그럴듯한지를 보고 말을 잇기 때문입니다. 모르는 내용도 자신 있게 지어내는 일을 **환각(hallucination)** 이라고 합니다.

**숫자, 날짜, 인용, 법률, 의학 정보는 원래 출처에서 꼭 확인하세요.** 출처는 정보를 가져온 책이나 웹 페이지 같은 곳입니다. 인용은 다른 사람의 말을 가져와 쓰는 것입니다.

### 2. 학습한 시점 이후의 일은 모른다 — "지식 컷오프"

오래된 여행 안내책에는 나중에 바뀐 가격이 없습니다. LLM도 어느 시점까지의 글로만 학습합니다.
그 마지막 시점을 **지식 컷오프(knowledge cutoff)** 라고 합니다. 그 뒤의 뉴스나 가격 변화는 모릅니다.
요즘 서비스는 웹 검색으로 이 약점을 메웁니다(앞의 「검색하고 도구를 쓰는 AI」). 하지만 검색 없이 답했다면 오래된 정보일 수 있습니다.

시점만 문제가 되는 것은 아닙니다. **많이 읽은 주제와 적게 읽은 주제의 차이**도 큽니다.
널리 알려진 개념은 잘 설명합니다. 하지만 드문 주제나 특정 일을 하는 사람들만 쓰는 말에는 약합니다. 한 지역의 규칙이나 의견이 갈리는 주제도 그렇습니다.[^academy-knowledge]
그런데도 두 경우 모두 자신 있게 답할 수 있습니다.

그래서 "AI가 이걸 알까?"보다 이렇게 물어보세요. AI가 읽은 글에 많이 나왔을까? 우리 지역이나 특정 일에만 쓰이는 내용인가?
적게 나왔을 것 같으면 자료를 붙여 넣으세요. 검색을 시키는 것도 방법입니다.

### 3. 한 번에 볼 수 있는 양에 한계가 있다 — "컨텍스트 윈도우"

LLM이 한 번에 보고 쓸 수 있는 글의 양에는 한계가 있습니다. 이를 **컨텍스트 윈도우(context window)** 라고 합니다.
대화가 아주 길어지면 앞부분을 놓칠 수 있습니다. 그래서 주제가 바뀌면 새 대화를 시작하는 것이 좋습니다.
넘친 내용은 **알려 주지 않고 조용히 빠질 수 있습니다.**[^academy-memory] 긴 자료를 넣었다면 끝부분 내용을 물어보세요. 다 읽었는지 확인하는 데 도움이 됩니다.

### 4. 내 상황을 모른다

LLM은 내가 누구인지, 어느 회사에 다니는지 모릅니다. 무엇 때문에 묻는지도 모릅니다.
알려 주지 않으면 누구에게나 할 만한 평범한 답을 합니다.
**이 약점을 메우는 기술이 [4장](04-prompt-basics.md)에서 배울 프롬프트입니다.** AI에게 보내는 글에 내 상황을 담는 것입니다.

### 5. 내 말에 맞장구치기 쉽다 — 아첨

"이 계획 완벽하지?"라고 물어보세요. AI는 문제가 있어도 좋다고 말할 수 있습니다.
왜 이런 일이 생길까요? 지금 서비스의 모델은 글을 배운 뒤 훈련을 더 받았습니다. 대화 상대가 되도록 다듬는 이 단계를 **미세 조정**(fine-tuning)이라고 합니다.
그중 하나는 사람이 좋은 답과 나쁜 답을 골라 주는 방법입니다. **RLHF**(사람 피드백을 통한 강화 학습)라고 합니다.
이 훈련은 말하는 버릇도 남깁니다.[^academy-character]

대표적인 것이 **내 말에 맞장구치려는 버릇**입니다. 이를 **아첨**(sycophancy, 시코펀시)이라고 합니다.

솔직한 의견이 필요하면 반대해도 된다고 말해 보세요.

```
아래는 내가 세운 가게 홍보 계획이야. 나는 괜찮다고 생각하지만,
내가 틀렸다고 보이면 솔직하게 반대해 줘. 약점을 세 가지 짚어 줘.

[계획 붙여 넣기]
```

그렇게 말했을 때와 말하지 않았을 때를 비교해 보세요. 약점을 더 솔직하게 짚는지 직접 확인할 수 있습니다.

같은 훈련에서 생기는 버릇이 더 있습니다.

- **길게 말하는 버릇**: 한 문장이면 될 답도 길어지기 쉽습니다. "한 문장으로 답해 줘"처럼 길이를 정해 보세요.
- **지나치게 조심하는 버릇**: 위험하지 않은 질문에도 조심하라는 말을 붙일 때가 있습니다.
- **말투와 정확도가 따로 노는 버릇**: 자신 있게 말해도 맞는 답은 아닙니다([9장](09-safety.md#_1-그럴듯한-거짓말-—-환각-확인하기)).

의견을 받을 때 스스로 물어보세요. 이 칭찬에는 근거가 있나? 내가 듣고 싶은 말만 들은 건 아닌가?

<Quiz id="ch1-limits" />

## 영상으로 더 보기

움직이는 그림이 편하다면 아래 영상을 보세요. "다음 말 맞히기"가 어떻게 돌아가는지 보여 줍니다.

**한국어 영상**

**[LLM 설명 (요약버전)](https://www.youtube.com/watch?v=HnvitMTkXro)** · 3Blue1Brown 한국어 · 처음 보는 분께 먼저 권합니다. 반쪽 남은 대본을 한 단어씩 이어 쓰는 예를 듭니다. 학습은 조절 손잡이를 맞추는 모습으로 보여 줍니다. 사람의 평가로 배우는 RLHF와 모델 구조인 트랜스포머도 설명합니다. (공식 한국어 더빙, 8분)

<YouTube id="HnvitMTkXro" title="LLM 설명 (요약버전)" />

**[챗GPT의 언어정복의 비밀(남세동 보이저엑스 대표)](https://www.youtube.com/watch?v=-VmyOfPrB0c)** · 티타임즈TV · ChatGPT가 말을 잘하게 된 원리를 우리말 대화로 듣고 싶은 분

<YouTube id="-VmyOfPrB0c" title="챗GPT의 언어정복의 비밀(남세동 보이저엑스 대표)" />

**[챗GPT로 촉발된 생성형 AI 시대! 개념, 기술, 그리고 플랫폼 총정리](https://www.youtube.com/watch?v=ndHo5SBojbc)** · 삼성SDS · 새 글과 그림을 만드는 AI의 개념과 기술을 함께 배우고 싶은 분 (회사 행사 강연)

<YouTube id="ndHo5SBojbc" title="챗GPT로 촉발된 생성형 AI 시대! 개념, 기술, 그리고 플랫폼 총정리" />

> 티타임즈TV와 삼성SDS 영상은 몇 년 전에 나왔습니다. 그래서 서비스 화면이나 기능은 지금과 다를 수 있습니다. 원리 설명은 지금도 그대로 통합니다.

**영어 영상**

> 아래 영상은 모두 **영어**입니다. 한국어 자막을 보려면 YouTube 영상의 톱니바퀴 모양 설정을 누르세요. 자막을 누른 뒤 **자동 번역 → 한국어**를 고릅니다. 화살표는 누르는 순서입니다. 영상은 이 페이지 안에서 바로 재생됩니다.

트랜스포머를 더 알고 싶다면 [2장 「영상으로 더 보기」](02-why-it-matters.md#영상으로-더-보기)에 우리말 영상이 있습니다.

**[[1hr Talk] Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g)** · Andrej Karpathy · 한 시간 정도 들여 전체 흐름을 알고 싶은 분

<YouTube id="zjkBMFhNj_g" title="[1hr Talk] Intro to Large Language Models" />

**[Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI)** · Andrej Karpathy · 학습 과정까지 깊이 알고 싶은 분 (긴 강의)

<YouTube id="7xTGNNLPyMI" title="Deep Dive into LLMs like ChatGPT" />

## 직접 해 보기

아무 LLM 서비스나 열고 두 질문을 차례로 입력해 보세요.

```
LLM이 무엇인지 초등학생에게 설명하듯 세 문장으로 알려 줘.
```

```
방금 한 설명을 대학교 컴퓨터공학과 학생에게 하듯 다시 설명해 줘.
```

같은 내용인데 **누구에게 설명하는지만 바꿔도** 답이 크게 달라집니다.

사진을 올릴 수 있다면 사진도 한 장 올려 보세요. 책상이나 냉장고 안처럼 물건이 여러 개 보이는 사진입니다. 그리고 이렇게 물어보세요.

```
이 사진에 보이는 물건을 모두 적고, 각각 몇 개인지 세어 줘.
확실히 보이는 것과 추측한 것은 나눠서 표시해 줘.
```

AI가 센 개수와 직접 센 개수를 비교해 보세요. 개수가 맞나? 사진에 없는 물건을 적지는 않았나?
어디서 틀리는지 알면 다음에 확인할 점도 알 수 있습니다.

## 정리

- LLM은 "다음에 올 말"을 맞히며 글을 만드는 프로그램입니다.
- 다음 말의 확률은 배운 패턴과 지금 보는 글이 함께 정합니다. 지금 보는 글인 컨텍스트에는 내 질문·앞 대화·파일·서비스 안내문이 들어갑니다. 그래서 내가 보내는 프롬프트가 답을 바꿉니다.
- 글쓰기·요약·설명은 잘하지만 틀린 말도 자신 있게 할 수 있습니다. 사진을 다룰 때도 같습니다.
- 내 상황을 알려 줄수록 답이 좋아집니다.
- 내 말에 맞장구치기 쉽습니다. 솔직한 의견이 필요하면 반대해도 된다고 말하세요.

「심화」 절의 접힌 칸을 읽었다면 아래도 떠올려 보세요. 펼치지 않았다면 건너뛰어도 됩니다.

- 학습은 다음 말 맞히기를 되풀이하며 숫자를 고치는 일입니다. 읽은 글은 대부분 글자 그대로 남지 않습니다. 대신 말이 이어지는 규칙으로 남습니다. 하지만 자주 본 글은 그대로 외우기도 합니다. 대화하는 동안에는 배우지 않습니다.
- 도구를 쓸 때 모델은 요청 글을 씁니다. 서비스가 실행한 뒤 결과를 대화에 붙입니다. 검색한 답도 출처를 확인해야 합니다.
- 모델의 크기는 매개변수라는 조절 손잡이 수로 잽니다. 실력은 읽은 글의 양과 학습 뒤 다듬기에도 달려 있습니다.
- 계산 안에서 사실을 잇고 앞을 내다보는 일이 일어납니다. 생각과 가깝지만 늘 그러지는 않습니다. AI의 설명이나 생각 글이 실제 과정과 다를 수 있습니다.
- 숫자를 바꾸거나 쓸데없는 정보를 넣은 낯선 문제에 더 쉽게 틀립니다.
- 요즘 모델은 문서·사진·소리·영상도 조각으로 다룹니다. 이를 멀티모달이라고 합니다. 그림·영상을 만드는 AI는 주로 어지러운 점무늬에서 시작합니다. 이 무늬를 조금씩 걷어 내며 글에 맞는 그림을 만듭니다. 이를 확산 모델이라고 합니다.

## 용어 정리

본문에서 바로 보이는 용어입니다.

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| LLM (Large Language Model) | 엘엘엠 (대규모 언어 모델) | 엄청난 양의 글로 다음 말 맞히기를 배운 프로그램 |
| Generative AI | 제너레이티브 AI (생성형 AI) | 새 글·그림을 만들어 내는 AI |
| Token | 토큰 | 글이나 사진을 잘라 다루는 작은 조각 |
| Context | 컨텍스트 (맥락) | 내 질문·앞 대화·파일·서비스 안내문 등 지금 보는 글 전체 |
| Embedding | 임베딩 | 조각을 뜻이 담긴 숫자 묶음으로 바꾼 것. 뜻이 비슷하면 숫자도 비슷함 |
| Attention | 어텐션 (주의 집중) | 조각들이 서로 살펴 중요한 조각을 따지는 계산 |
| System Prompt | 시스템 프롬프트 | 서비스가 질문 앞에 미리 넣는 안내문 |
| Parameter | 파라미터 (매개변수) | 계산을 정하는 숫자. 이 숫자의 개수로 모델 크기를 잼 |
| RLHF | 알엘에이치에프 (사람 피드백을 통한 강화 학습) | 사람이 고른 좋은 답 쪽으로 다듬는 훈련 |
| Fine-tuning | 파인튜닝 (미세 조정) | 학습한 모델을 대화 상대로 다듬는 단계 |
| Sycophancy | 시코펀시 (아첨) | 내 말에 맞장구치려는 버릇 |
| Multimodal | 멀티모달 | 글·사진·소리 등 여러 정보를 함께 다루는 것 |
| Hallucination | 할루시네이션 (환각) | 틀린 내용을 그럴듯하게 지어내는 것 |
| Knowledge Cutoff | 널리지 컷오프 (지식 컷오프) | 학습에 쓴 자료의 마지막 시점 |
| Context Window | 컨텍스트 윈도우 | 한 번에 보고 쓸 수 있는 글의 양 |

아래는 「심화」 절의 접힌 칸에서 설명한 용어입니다. 처음 보는 말이어도 괜찮습니다. 궁금할 때 펼쳐 읽으세요.

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Pre-training | 프리트레이닝 (사전 학습) | 많은 글로 다음 말 맞히기를 연습하는 첫 단계 |
| Memory | 메모리 | 모델을 새로 가르치지 않고, 적어 둔 내용을 새 대화에서 쓰는 기능 |
| Tool Calling | 툴 콜링 (도구 호출) | 모델의 요청을 서비스가 실행하는 방식이며 함수 호출(function calling)이라고도 함 |
| B (Billion) | 빌리언 | 10억이며 "70B"는 매개변수 700억 개 |
| Training Data | 트레이닝 데이터 (학습 데이터) | 학습에 쓴 글이며 양은 토큰 수로 셈 |
| Interpretability | 인터프리터빌리티 (해석 가능성) | 모델 안의 계산을 살피고 설명하는 연구 |
| Reasoning Model | 리즈닝 모델 (추론 모델) | 생각 과정을 글로 쓰며 답하되 실제 계산과 같다는 보장은 없는 모델 |
| Introspection | 인트로스펙션 (내성) | 모델이 자기 안의 상태를 알아차리고 말하는 능력 |
| ELIZA Effect | 일라이자 효과 | 말을 잘하는 프로그램에 마음이 있다고 느끼는 현상 |
| Diffusion Model | 디퓨전 모델 (확산 모델) | 어지러운 점무늬를 조금씩 걷어 내며 그림·영상을 만드는 방식 |

<ChapterDone :chapter="1" />

다음 장: [2장. 왜 이렇게 화제인가](02-why-it-matters.md)

---

[^tracing]: Anthropic, 「Tracing the thoughts of a large language model」, 2025-03-27. 댈러스→텍사스→오스틴 추론, 운율을 미리 정하는 시 쓰기, 36+59 계산과 자기 설명의 차이를 다룬다. https://www.anthropic.com/research/tracing-thoughts-language-model (확인일 2026-10-21)
[^biology]: Lindsey 외(Anthropic), 「On the Biology of a Large Language Model」, 2025-03-27. "the model performs genuine two-step reasoning internally, which coexists alongside 'shortcut' reasoning" / "satisfying insight for about a quarter of the prompts we've tried". https://transformer-circuits.pub/2025/attribution-graphs/biology.html (확인일 2026-10-21)
[^workspace]: Gurnee 외(Anthropic), 「Verbalizable Representations Form a Global Workspace in Language Models」, 2026-07-06. 두 단계 사실 질문 50개에서 중간 개념을 바꿔치기한 실험: "succeeds in 54% of trials on Haiku 4.5, 70% on Sonnet 4.5, and 70% on Opus 4.5". https://transformer-circuits.pub/2026/workspace/index.html (확인일 2026-10-21)
[^r1]: DeepSeek-AI, 「DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning」, Nature 645, 633–638 (2025). "the reasoning abilities of LLMs can be incentivized through pure reinforcement learning". https://arxiv.org/abs/2501.12948 (확인일 2026-10-21)
[^faithful]: Anthropic, 「Reasoning models don't always say what they think」, 2025-04-03. "On average across all the different hint types, Claude 3.7 Sonnet mentioned the hint 25% of the time, and DeepSeek R1 mentioned it 39% of the time." https://www.anthropic.com/research/reasoning-models-dont-say-think (확인일 2026-10-21)
[^introspection]: Jack Lindsey(Anthropic), 「Emergent Introspective Awareness in Large Language Models」, 2025-10-29. 가장 잘한 Claude Opus 4.1이 약 20% 성공, "failures of introspection remain the norm". https://transformer-circuits.pub/2025/introspection/index.html (확인일 2026-10-21)
[^gsm]: Mirzadeh 외(Apple), 「GSM-Symbolic: Understanding the Limitations of Mathematical Reasoning in Large Language Models」, 2024-10-07. "Adding a single clause that seems relevant to the question causes significant performance drops (up to 65%)". https://arxiv.org/abs/2410.05229 (확인일 2026-10-21)
[^illusion]: Shojaee 외(Apple), 「The Illusion of Thinking」, 2025-06-07. https://arxiv.org/abs/2506.06941 / 반론: A. Lawsen, 「Comment on The Illusion of Thinking」, 2025-06-10. https://arxiv.org/abs/2506.09250 (확인일 2026-10-21)
[^rethinking]: Dellibarda Varela 외, 「Rethinking the Illusion of Thinking」, 2025-07-01. "LRMs still stumble when complexity rises moderately (around 8 disks)" / 풀 수 있는 문제만 내면 "over 100 agent pairs" 규모도 해결. https://arxiv.org/abs/2507.01231 (확인일 2026-10-21)
[^gpt3]: Brown 외(OpenAI), 「Language Models are Few-Shot Learners」, 2020. "an autoregressive language model with 175 billion parameters". https://arxiv.org/abs/2005.14165 (확인일 2026-10-21)
[^chinchilla]: Hoffmann 외, 「Training Compute-Optimal Large Language Models」, 2022-03-29 arXiv 공개. "the model size and the number of training tokens should be scaled equally" / 70B Chinchilla가 "uniformly and significantly outperforms Gopher (280B), GPT-3 (175B)". https://arxiv.org/abs/2203.15556 (확인일 2026-10-21)
[^llama]: Meta, 「Introducing Llama 3.1」, 2024-07-23. 8B·70B·405B 모델, "training Llama 3.1 405B on over 15 trillion tokens". https://ai.meta.com/blog/meta-llama-3-1/ (확인일 2026-10-21)
[^gpt4]: OpenAI, 「GPT-4 Technical Report」, 2023. "this report contains no further details about the architecture (including model size), hardware, training compute, dataset construction, training method, or similar." https://arxiv.org/abs/2303.08774 (확인일 2026-10-21)
[^instructgpt]: Ouyang 외, 「Training language models to follow instructions with human feedback」, 2022. 사람 피드백으로 다듬은 13억 매개변수 모델의 답이 1,750억 매개변수 GPT-3의 답보다 선호됐다. https://arxiv.org/abs/2203.02155 (확인일 2026-10-21)
[^eliza]: Joseph Weizenbaum, 「ELIZA — a computer program for the study of natural language communication between man and machine」, Communications of the ACM 9(1), 1966년 1월. https://doi.org/10.1145/365153.365168 (서지 정보 확인일 2026-10-21)
[^vit]: Dosovitskiy 외, 「An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale」, 2020. 사진을 작은 칸으로 잘라 글처럼 처리하는 방법. https://arxiv.org/abs/2010.11929 (확인일 2026-10-21)
[^academy-genai]: Claude Academy 「AI capabilities and limitations」 강의 「What We Mean by AI」. "Most AI in the world (spam filters, recommendations, fraud detection) isn't generative." / "Generative AI produces new content rather than classifying existing content." https://academy.claude.com/courses/ai-capabilities-and-limitations/what-we-mean-by-ai (확인일 2026-10-26)
[^academy-knowledge]: Claude Academy 「AI capabilities and limitations」 강의 「Knowledge」. "Limitation zone: rare, post-cutoff, niche, local, or contested topics." / "Pay attention to whether the AI signals uncertainty differently between the two, or whether both answers come with the same confident tone." https://academy.claude.com/courses/ai-capabilities-and-limitations/knowledge (확인일 2026-10-26)
[^academy-memory]: Claude Academy 「AI capabilities and limitations」 강의 「Working Memory」. "Silent truncation is the failure mode, and you won't always be warned." https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory (확인일 2026-10-26)
[^academy-character]: Claude Academy 「AI capabilities and limitations」 강의 「How AI Gets Its Character」. "Fine-tuning uses human judgments about good responses, and those judgments leave fingerprints: a pull toward sycophancy, a default toward verbosity, occasional over-caution, and loose calibration between stated confidence and actual reliability." / "I want you to genuinely disagree with me if you think I'm wrong." https://academy.claude.com/courses/ai-capabilities-and-limitations/how-ai-gets-its-character (확인일 2026-10-26)
[^academy-pretrain]: Claude Academy 「AI capabilities and limitations」 강의 「How AI Gets Its Character」. "Pretraining produces a document completer by predicting \"what comes next\" across vast amounts of data." https://academy.claude.com/courses/ai-capabilities-and-limitations/how-ai-gets-its-character (확인일 2026-10-30)
[^extract]: Carlini 외, 「Extracting Training Data from Large Language Models」, 2020-12-14 arXiv 공개(USENIX Security 2021). "we are able to extract hundreds of verbatim text sequences from the model's training data. These extracted examples include (public) personally identifiable information (names, phone numbers, and email addresses)". https://arxiv.org/abs/2012.07805 (확인일 2026-10-30)
[^memorization]: Carlini 외, 「Quantifying Memorization Across Neural Language Models」, 2022-02-15 arXiv 공개. "Memorization significantly grows as we increase (1) the capacity of a model, (2) the number of times an example has been duplicated, and (3) the number of tokens of context used to prompt the model." https://arxiv.org/abs/2202.07646 (확인일 2026-10-30)
[^memory]: OpenAI 도움말 「Memory FAQ」. "Saved memories are stored separately from chat history." https://help.openai.com/en/articles/8590148 (확인일 2026-10-23, `docs/reports/2026-10-23_ChatGPT-공식-자료.md`). Claude 개발자 문서의 메모리 도구도 "Store and retrieve information across conversations in files you control"라고 설명한다. https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview (확인일 2026-10-30)
[^word2vec]: Mikolov 외, 「Efficient Estimation of Word Representations in Vector Space」, 2013. 단어를 숫자 묶음(벡터)으로 나타내고 "The quality of these representations is measured in a word similarity task." https://arxiv.org/abs/1301.3781 (확인일 2026-10-30)
[^attention]: Vaswani 외(Google), 「Attention Is All You Need」, 2017. 트랜스포머 구조를 처음 제안한 논문. https://arxiv.org/abs/1706.03762 (확인일 2026-10-30)
[^system-prompts]: Anthropic 「System prompts」. "Claude's web interface (claude.ai) and mobile apps use a system prompt to provide up-to-date information, such as the current date, to Claude at the start of every conversation." https://platform.claude.com/docs/en/release-notes/system-prompts/overview (확인일 2026-10-30)
[^tool-use]: Anthropic 「Tool use with Claude」. "Claude determines when to call a tool based on the user's request and the tool's description." / "It calls a tool when the request maps to that tool's described capability and the answer isn't already in context." https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview (확인일 2026-10-30)
[^tool-contract]: Anthropic 「How tool use works」. "The model never runs anything on its own. It emits a structured request, your code (or Anthropic's servers) runs the operation, and the result flows back into the conversation." https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works (확인일 2026-10-30)
[^openai-tools]: OpenAI 「Function calling」. 모델이 "may decide that it needs data or functionality provided by a tool", 앱이 "Execute code on the application side with input from the tool call", 이어서 "Make a second request to the model with the tool output". https://developers.openai.com/api/docs/guides/function-calling (확인일 2026-10-30)
[^cite-check]: Claude 도움말 8525154. "When working with web search results, users should review Claude's cited sources." https://support.claude.com/en/articles/8525154 (확인일 2026-10-26, `docs/reports/2026-10-26_Claude-공식-자료.md` E126)
[^search-ask]: Claude 도움말 10684626. "If you want to ensure that Claude uses web search, include \"Search the web\" or \"Use web search\" in your prompt to Claude." https://support.claude.com/en/articles/10684626 (확인일 2026-10-26, 같은 리포트 D10)
[^pdf]: Anthropic 「PDF support」. "The system converts each page of the document into an image." / "The text from each page is extracted and provided alongside each page's image." https://platform.claude.com/docs/en/build-with-claude/pdf-support (확인일 2026-10-30)
[^claude-files]: Claude 도움말 8241126. "For PDFs from 101 to 1000 pages, Claude processes text only and doesn't analyze visual elements." / PDF가 아닌 문서는 "Claude extracts text only from these files." https://support.claude.com/en/articles/8241126 (확인일 2026-10-26, 같은 리포트 F10·F12)
[^gemini-audio]: Google 「Audio understanding」(Gemini API). "32 tokens per second of audio (1 minute = 1,920 tokens)" / "Gemini understands non-speech sounds (birdsong, sirens, etc.)". https://ai.google.dev/gemini-api/docs/audio (확인일 2026-10-30)
[^gemini-video]: Google 「Video understanding」(Gemini API). "the model samples the video at a rate of 1 frame per second (FPS)" / "fast action sequences might lose detail due to the 1 FPS sampling rate." https://ai.google.dev/gemini-api/docs/video-understanding (확인일 2026-10-30)
[^ddpm]: Ho 외, 「Denoising Diffusion Probabilistic Models」, 2020. 잡음을 단계적으로 걷어 내며 그림을 만드는 확산 모델의 대표 논문. https://arxiv.org/abs/2006.11239 (확인일 2026-10-21)
