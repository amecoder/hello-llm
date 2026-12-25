# 6장. 검색과 리서치 — 최신 정보를 출처와 함께 받기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 오늘 일어난 일이나 자주 바뀌는 정보는 **웹 검색**으로 찾습니다. 여러 자료를 모아 비교할 큰 질문은 **리서치**로 맡깁니다. 어느 쪽이든 답에 붙은 출처를 직접 열어 보세요. 출처는 그 정보가 나온 곳입니다.

화면은 2026년 10월 웹 기준입니다. 지금은 새 Claude 화면이 차례로 나오고 있습니다. 그래서 쓰는 화면에 따라 메뉴 이름과 위치가 다를 수 있습니다.

## 웹 검색 — Claude가 인터넷을 찾아보게 하기

지난달 급식표로는 이번 주 급식을 알 수 없습니다. AI도 배운 시점까지의 내용만 알고 있습니다. 이렇게 배운 정보의 마지막 시점을 "지식 컷오프"라고 합니다([1단계 1장](../00-common/01-what-is-llm.md)).
그래서 "이번 주 날씨", "어제 발표된 정책"처럼 최근 일을 그냥 물으면 틀리기 쉽습니다.
Claude가 인터넷에서 최신 정보를 찾아 답하게 할 수 있습니다. 이 기능이 **웹 검색**(web search)입니다.[^search]
무료 요금제에서도 쓸 수 있습니다.[^pricing]

따로 켤 것은 없습니다. 새 화면에는 웹 검색 스위치가 없습니다. 검색이 도움이 될 때 Claude가 알아서 검색합니다.[^search][^new] 무료 계정의 「+」 메뉴에도 「웹 검색」은 없었습니다.[^screen]

::: details 옛 화면을 쓰고 있다면 (눌러서 펼치기)
입력창 왼쪽 아래 「+」를 누르세요. 이어서 「웹 검색」을 고릅니다. 켜지면 옆에 체크 표시가 생깁니다. 다시 누르면 꺼집니다.[^search]
:::

꼭 검색하게 하고 싶다면 AI에게 보내는 글에 "웹에서 검색해 줘"라고 적어 보세요. AI에게 보내는 이런 글을 프롬프트라고 합니다.[^search]

```
웹에서 검색해 줘. 이번 주말 서울 날씨를 토요일과 일요일로 나눠서 알려 주고,
참고한 사이트도 함께 보여 줘.
```

사진이 필요한 질문에는 검색으로 찾은 **이미지**, 즉 사진이나 그림을 답 옆에 보여 주기도 합니다. 따로 켤 설정은 없습니다.[^search]

> 여기서 말하는 검색은 **인터넷 검색**입니다. 내 지난 대화를 찾는 것은 다른 기능입니다. [3장](03-chats.md)과 [5장](05-memory.md#지난-대화-참고하기)을 보세요.

<Quiz id="ch206-web-search" />

## 링크를 주고 읽게 하기

도서관에서 읽고 싶은 책을 골라 건네듯, Claude에게 읽을 페이지를 알려 줄 수 있습니다.
읽어 줬으면 하는 웹 페이지의 **주소**를 붙여 넣으세요. 웹 페이지마다 붙은 인터넷 주소를 URL이라고도 합니다.
그러면 Claude가 그 페이지 내용을 직접 읽어 옵니다. 이것을 **웹 가져오기**(web fetch)라고 부릅니다.[^fetch]
웹 가져오기는 웹 검색을 쓸 수 있어야 동작합니다.[^fetch] 새 화면이라면 위에서 본 대로 따로 켤 것이 없습니다.

```
아래 기사를 읽고, 우리 가게 같은 작은 식당에 해당하는 내용만 세 줄로 정리해 줘.
https://www.example.com/news/12345
```

긴 글을 통째로 요약시키면 **사용량을 많이 씁니다.**[^fetch]
무료 요금제는 쓸 수 있는 양이 정해져 있습니다. 이 사용 한도는 5시간마다 다시 채워집니다. 검색과 가져오기도 같은 한도 안에서 씁니다.[^fetch]
그러니 글 전체를 자세히 살펴야 할지 먼저 생각해 보세요. 핵심만 알아도 될 수 있습니다. 사용 한도는 [1장](01-getting-started.md)에서 다룹니다.

<Quiz id="ch206-fetch" />

## 출처 확인하는 습관

숙제에 쓴 내용을 어느 책에서 찾았는지 적듯, 웹 검색 답에도 정보가 나온 곳을 붙여 줍니다.
이 표시를 **인용**(citation)이라고 합니다.
모든 검색 답에 인용이 있어서, 출처를 내가 직접 확인할 수 있습니다.[^search]

![시크릿 모드에서 「웹에서 검색해 줘. 국립중앙박물관 관람 시간 알려 줘.」라고 물은 화면. ① 답 위의 「웹 검색함」, ② 문장 끝의 출처 표시 「museum」, ③ 입력창 아래 「기록, 메모리, Claude 학습에 사용되지 않습니다.」 안내](assets/shot-13-web-search-marked.png)

대화를 기록 등에 쓰지 않는 시크릿 모드에서 찍은 화면입니다(무료 요금제). **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① **「웹 검색함」** — Claude가 인터넷을 찾아봤다는 표시입니다. 누르면 무엇을 찾았는지 펼쳐집니다.
- ② **출처 표시** — 문장 끝의 작은 이름표입니다. 「museum」, 「segye」 등은 그 문장을 가져온 사이트를 가리킵니다.
- ③ 시크릿 모드에서 찍어서 보이는 안내입니다. 검색과는 상관없으니 넘어가도 됩니다.[^screen]

①을 누르고 한 번 더 펼쳐 보세요. Claude가 검색할 때 쓴 말과 찾은 사이트 목록이 보입니다.

![「웹 검색함」을 펼친 화면. ① Claude가 쓴 검색어 「국립중앙박물관 관람시간」, ② 검색 결과로 본 사이트 9곳의 목록](assets/shot-13-web-search-sites-marked.png)

- ① Claude가 실제로 검색할 때 쓴 말입니다. 내 질문을 짧게 줄여 검색했습니다.
- ② 검색 결과로 나온 사이트 9곳의 목록입니다. 정부 사이트(mcst.go.kr, museum.go.kr)와 뉴스 기사, 개인 사이트가 섞여 있습니다.[^screen]

답을 읽기 전에 이 목록을 훑어보세요. 기관이나 회사가 직접 운영하는 공식 사이트가 있는지 먼저 살펴볼 수 있습니다.

이번에는 아래 사진을 보세요. ②는 답에 붙은 출처 표시입니다. 여기에 마우스 포인터를 올리면 화살표가 붙습니다. 그러면 같은 사진의 ①처럼 사이트 주소를 적은 작은 창이 뜹니다. 출처 표시를 누르면 원래 페이지가 새 탭으로 열립니다. 탭은 인터넷 창 안에서 페이지를 나눠 여는 칸입니다.[^screen]

![출처 표시 「museum」에 마우스를 올린 화면. ① 사이트 주소 www.museum.go.kr이 뜬 작은 창, ② 화살표가 붙은 출처 표시](assets/shot-13-citation-hover-marked.png)

하지만 링크가 붙어 있다고 모두 맞는 답은 아닙니다.
[1단계 9장](../00-common/09-safety.md#확인하는-네-가지-습관)에서 배운 대로, 숫자·날짜·이름은 직접 확인해 보세요. 링크를 열어 원래 글과 맞춰 보면 됩니다.
링크를 열었다면 스스로 물어보세요.

- **링크가 열리나?** 출처를 눌러 실제 페이지가 나오는지 보세요.
- **원문에 그 말이 있나?** 답의 숫자와 문장이 페이지에도 있는지 찾으세요.
- **언제 쓴 글인가?** 오래된 정보가 아닌지 글을 쓴 날짜를 보세요.
- **누가 쓴 글인가?** 공식 기관·회사 페이지인지, 개인 블로그인지 보세요.

출처가 마음에 들지 않으면 이렇게 다시 부탁해 보세요.

```
방금 답에서 개인 블로그 출처는 빼고, 정부나 공공기관 사이트만 참고해서 다시 알려 줘.
내용마다 어느 페이지에서 가져왔는지 붙여 줘.
```

"근처 맛집"처럼 지역이 중요한 질문에는 동네 이름을 직접 적어 주세요. 적지 않으면 Claude가 인터넷 연결 정보를 보고 위치를 짐작할 수 있습니다. 이때 쓰는 IP 주소는 인터넷에 연결된 기기마다 붙는 번호입니다. 짐작한 위치가 다르면 엉뚱한 지역 결과가 나올 수 있습니다.[^search]

<Quiz id="ch206-citations" />

## 리서치 — 보고서를 맡기기

가족 여행을 준비할 때는 갈 곳과 숙소 등 여러 자료를 비교합니다. Claude에게도 여러 자료를 찾아 하나의 보고서로 정리하게 할 수 있습니다.
이렇게 질문 하나를 깊이 살펴보는 기능이 **리서치**(Research)입니다.
검색을 여러 번 이어서 합니다. 찾은 내용을 보고 다음에 무엇을 볼지도 스스로 정합니다.[^research]
유료 요금제(Pro·Max·Team·Enterprise)에서 쓸 수 있습니다. 웹과 컴퓨터에 설치하는 데스크톱 앱, 휴대폰 앱에서 됩니다.[^research]

무료 요금제라면 이 절은 훑어보기만 해도 됩니다. 핵심은 두 가지입니다. **질문을 자세히 쓰고, 받은 보고서의 숫자는 출처에서 확인하세요.** 웹 검색을 할 때도 같은 요령을 쓰면 됩니다.

### 시작하는 법

입력창에 `/deep-research` 라고 입력하세요. 또는 입력창 아래 「+」를 누른 뒤 「Research」를 고르세요.[^new]

::: details 옛 화면을 쓰고 있다면 (눌러서 펼치기)
입력창 왼쪽 아래 「+」를 누른 뒤 「Research」를 누르세요. 입력창 아래에 파란 표시가 생기면 켜진 것입니다.[^research] 리서치는 **웹 검색이 켜져 있어야** 동작합니다.[^research]
:::

한국어 화면에서도 「Research」가 영어 그대로 보일 수 있습니다.

![입력창에 ① 「/deep」까지 치자 ② 「deep-research」가 목록에 뜨고, ③ 옆에 영어 설명이 나온 화면](assets/shot-12-deep-research-marked.png)

무료 요금제 화면입니다. ① 입력창에 `/deep` 까지만 입력해도 ② 「deep-research」가 목록에 뜹니다. ③ 옆에는 언제 쓰는 기능인지 영어 설명이 나옵니다.[^screen]

무료 계정의 「+」 메뉴에는 「Research」가 없었습니다. 위 사진에서 이름이 보인 곳은 글을 입력할 때 뜨는 목록입니다. 「+」를 눌러 여는 메뉴와는 다른 곳입니다. 하지만 목록에 이름이 보여도, 도움말에는 유료 요금제 기능이라고 나옵니다.[^research] 무료 계정에서는 질문을 보내 보지 않았습니다. 그래서 이 가이드에는 리서치 결과 화면이 없습니다.

질문은 자세할수록 좋습니다. [1단계 4장](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)에서 배운 다섯 가지를 그대로 넣어 보세요.

```
동네 반찬가게가 쓸 수 있는 배달 앱 수수료를 비교하는 보고서를 써 줘.
- 대상: 가게 1곳을 운영하는 사장
- 비교할 것: 중개 수수료, 결제 수수료, 광고비
- 형식: 맨 앞에 한 줄 결론, 그다음 비교 표, 마지막에 출처 목록
- 2026년 자료를 우선하고, 날짜를 모르는 자료는 따로 표시해 줘
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드가 만든 예시입니다. 실제 답은 서비스와 그때그때에 따라 다릅니다.

> **한 줄 결론**: 가게 1곳을 운영하는 사장이라면, 세 가지 비용을 더했을 때 가장 적은 앱 ○가 유리합니다.
>
> | 앱 | 중개 수수료 | 결제 수수료 | 광고비 | 자료 날짜 |
> |---|---|---|---|---|
> | 앱 A | ○% | ○% | 월 ○○원부터 | 2026년 ○월 |
> | 앱 B | ○% | ○% | ○○ | 날짜 모름 |
>
> **출처**
> 1. (출처 링크) — 2026년 ○월 ○일
> 2. (출처 링크) — 날짜를 알 수 없음

**잘 받았는지 확인해 보세요.**

- 한 줄 결론 → 비교 표 → 출처 목록 순서로 왔나?
- 가게와 손님을 연결해 주는 값인 중개 수수료가 있나?
- 돈을 내는 일을 처리해 주는 값인 결제 수수료가 있나?
- 광고비도 표에 들어갔나?
- 2026년 자료를 먼저 골랐나?
- 날짜를 모르는 자료는 따로 표시했나?

수수료처럼 중요한 숫자는 출처 링크를 눌러 직접 확인해 보세요.

:::

리서치는 몇 분씩 걸릴 수 있습니다.[^academy-research] 그래서 보내기 전에 질문을 다듬어 두면 좋습니다. 무엇을 물어야 할지 막막할 수도 있습니다. 그럴 때는 리서치를 켜기 전에 일반 대화에서 먼저 물어보세요.[^academy-research]

```
우리 동네에 작은 반찬가게를 열까 고민 중이야. 이걸 리서치로 조사하려는데, 어떤 질문으로 맡기면 좋을지 같이 다듬어 줘. 예산·지역·기간처럼 내가 정해 줘야 할 조건도 물어봐 줘.
```

쓸 돈인 예산, 지역, 기간 같은 조건을 넣어 보세요.[^academy-research] 조건이 있으면 내 상황에 맞는 자료를 찾기 쉬워집니다.

### 알아 둘 점

- **사용량이 빨리 닳을 수 있습니다.** 한도는 일반 대화와 같습니다. 하지만 여러 출처를 모아 긴 답을 만들어서 더 빨리 쓰게 됩니다.[^research]
- **리서치를 안 하는 것 같으면** "리서치 도구를 써서 ~해 줘"라고 직접 말해 보세요.[^research]
- **모델은 정해져 있습니다.** 모델은 답을 만드는 AI를 말합니다. 내가 고른 모델과 상관없이 리서치용으로 정해진 모델이 일합니다.[^research]

보고서가 길고 그럴듯하면 확인을 건너뛰기 쉽습니다. 결론에 쓰인 숫자부터 출처를 열어 맞춰 보세요.

::: details 메일·캘린더 같은 다른 앱을 연결해 두었다면 (눌러서 펼치기)
Claude에는 메일이나 일정을 적는 캘린더 같은 앱을 연결할 수 있습니다. 이렇게 연결한 앱을 **커넥터**라고 합니다([8장](08-connectors-skills.md)). 아직 연결한 적이 없다면 이 상자는 건너뛰어도 됩니다.

- **연결한 앱도 씁니다.** 커넥터를 켜 두었다면 리서치 중에 그 도구를 씁니다. 쓸 때마다 물어보지는 않습니다.[^research]
- **휴대폰에서 시작하면 웹만 찾습니다.** 커넥터를 건너뛰어도 따로 알려 주지 않습니다. 연결한 앱의 자료도 필요하면 웹이나 데스크톱에서 시작하세요.[^research]
:::

<Quiz id="ch206-research" />

## 언제 무엇을 쓸까

어느 기능을 쓸지 헷갈리면 질문을 보내기 전에 스스로 물어보세요. "한두 번 찾아보면 답이 나올까? 여러 자료를 모아야 할까? 최신 정보가 필요할까?"

어려운 수학 문제는 바로 답하기보다 더 생각할 시간이 필요합니다. Claude도 답하기 전에 더 오래 생각하게 할 수 있습니다. 이 기능이 **확장 사고**(extended thinking)입니다. 켜는 곳은 [2장](02-screen-tour.md)에서 다룹니다.

이렇게 나눠 고르면 됩니다.[^when]

| 이럴 때 | 고를 것 | 예 |
|---|---|---|
| 한두 번 검색하면 된다 | 웹 검색 | 날씨, 뉴스, 어젯밤 경기 결과 |
| 최신 정보 없이 깊이 따져야 한다 | 확장 사고 | 수학 문제, 여러 쪽에서 살펴보기 |
| 여러 자료로 보고서를 써야 한다 | 리서치 | 경쟁 가게 비교 |

여러 자료를 모으려면 웹 검색 같은 기능을 거듭 써야 합니다. Claude가 자료를 찾을 때 쓰는 이런 기능을 도구라고 합니다. 리서치는 1~3분 동안 이런 도구를 합쳐 다섯 번 이상 쓰며 넓게 조사할 때 알맞습니다.[^when]

확장 사고와 리서치를 **함께** 켤 수도 있습니다. 그러면 Claude가 계획을 세운 뒤 자료를 넓게 모아 더 긴 보고서를 냅니다.[^when]
확장 사고 스위치는 요금제·모델에 따라 모델 메뉴에 보입니다([2장](02-screen-tour.md)). 보이면 켜 둔 채 리서치를 시작하세요. 보이지 않으면 리서치만 써도 됩니다.

<Quiz id="ch206-when" />

## 직접 해 보기

1. 새 채팅에서 "웹에서 검색해 줘. 우리 동네 이번 달 문화 행사 알려 줘"라고 물어보세요. 동네 이름은 직접 적으세요.
2. 답에 붙은 출처 두 개를 직접 열어 보세요. 행사 날짜가 원래 글과 같은지 확인하세요.
3. 최근에 읽은 기사 주소를 붙여 넣으세요. 세 줄로 요약해 달라고 부탁해 보세요.
4. 유료 요금제라면 위의 배달 앱 수수료 예시를 내 일에 맞게 바꿔 보세요. 리서치로 보낸 뒤 보고서의 결론에서 숫자 하나를 고르세요. 그 숫자를 출처에서도 찾아보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): "웹에서 검색해 줘. 우리 동네 구립도서관 세미나실 대관 방법 알려 줘"라고 물어보세요. 세미나실 대관은 모임을 할 방을 빌리는 일입니다. 동네 이름은 직접 넣으세요. 운영 시간과 신청 방법은 출처를 열어 직접 확인하세요.

## 정리

- 최신 정보는 웹 검색으로 물어보세요. 무료 요금제도 됩니다.
- 새 화면에서는 Claude가 알아서 검색하므로 따로 켤 것이 없습니다. 입력창의 「+」를 눌렀을 때 「웹 검색」이 보인다면 옛 화면입니다. 이때는 체크 표시가 없을 때만 「웹 검색」을 누르세요. 꼭 검색하게 하려면 "웹에서 검색해 줘"라고 쓰세요.
- 주소를 붙여 넣으면 그 페이지를 읽어 옵니다. 긴 글은 사용량을 많이 씁니다.
- 인용이 붙어도 틀릴 수 있습니다. 링크를 열어 원래 글과 맞춰 보세요.
- 큰 질문은 유료 기능인 리서치로 맡기세요. `/deep-research` 나 「+」 → 「Research」로 시작합니다.
- 간단한 사실은 웹 검색을 고르세요. 깊이 따질 일은 확장 사고, 여러 자료를 모을 일은 리서치가 알맞습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Web Search | 웹 서치 (웹 검색) | Claude가 인터넷에서 최신 정보를 찾아 답하는 기능 |
| Web Fetch | 웹 페치 (웹 가져오기) | 붙여 넣은 주소의 페이지를 읽어 오는 기능 |
| Citation | 사이테이션 (인용) | 답의 내용이 어디서 왔는지 붙인 표시 |
| URL | 유알엘 (주소) | 웹 페이지마다 붙은 인터넷 주소 |
| IP Address | 아이피 주소 | 인터넷에 연결된 기기의 번호. 대략의 위치도 알 수 있다 |
| Research | 리서치 | 여러 번 검색해 보고서로 정리하는 기능 |
| Extended Thinking | 익스텐디드 싱킹 (확장 사고) | 답하기 전에 더 오래 생각하게 하는 기능 |

<ChapterDone :chapter="206" />

다음 장: [7장. 프로젝트 — 자료와 지침을 한곳에](07-projects.md)

[^search]: Anthropic 도움말, 「Enable and use web search」. "You can have Claude search the internet to provide you with up-to-date information and insights when using the following models:" / "A checkmark will appear next to “Web search” when it’s enabled." / "Note: If you have the new Claude experience, there's no web search toggle. Claude searches the web when it helps." / "If you want to ensure that Claude uses web search, include "Search the web" or "Use web search" in your prompt to Claude." / "Claude selects images from web search results, powered by Bing, and displays them alongside its text response." / "Every response includes citations, so you can easily verify sources yourself." / "Claude may use your location (inferred from your IP address) when responding to a request for localized results." https://support.claude.com/en/articles/10684626 (확인일 2026-10-26)
[^fetch]: Anthropic 도움말, 「Enable and use web search」. "When “Web search” is toggled on, Claude can also retrieve content directly from web pages when provided with specific URLs." / "This can consume a significant portion of your usage limit, especially for lengthy content." / "As a free user, you have usage limits that reset every five hours." https://support.claude.com/en/articles/10684626 (확인일 2026-10-26)
[^pricing]: Anthropic 요금 페이지, Free 요금제 설명. "Search the web, create files, and run code" https://claude.com/pricing (확인일 2026-10-26)
[^new]: Anthropic 도움말, 「Claude Cowork and chat are one Claude」. "Web search: There's no web search toggle. Claude searches the web when it helps." / "Research: Type /deep-research, or click the “+” button below the chat input, then choose “Research.”" https://support.claude.com/en/articles/16761823 (확인일 2026-10-26)
[^screen]: Claude 웹 화면(무료 요금제, 한국어)에서 직접 확인. 입력창 「+」 메뉴(「웹 검색」·「Research」 없음), 시크릿 모드에서 물은 답의 "웹 검색함" 표시와 출처 표시, 출처를 눌렀을 때 새 탭으로 열린 www.museum.go.kr, 입력창의 `/deep` 목록에 뜬 "deep-research". (확인일 2026-10-27)
[^research]: Anthropic 도움말, 「Use research on Claude」. "It runs multiple searches that build on each other and decides what to look into next based on what it finds." / "Research is available for users with paid Claude plans (Pro, Max, Team, or Enterprise) using Claude on the web, Claude Desktop, or Claude Mobile." / "Important: You must have web search turned on for research to function." / "Click the “+” button on the bottom left of your chat interface, then "Research." A blue indicator will appear on the bottom of the chat window." / "However, research sessions can use up your limits faster due to Claude retrieving multiple sources and providing comprehensive responses." / "In this case, you can steer and prompt Claude to use Research by saying “Claude, please use the research tool to…”" / "During research, Claude can use tools from your connectors automatically, without asking for approval each time." / "When you start research in Claude Mobile, Claude only searches the web and doesn’t use your connectors." / "Research runs on Claude Opus 5.5 and falls back to Claude Opus 4.8 when needed." https://support.claude.com/en/articles/11088861 (확인일 2026-10-26)
[^when]: Anthropic 도움말, 「When should I use web search, extended thinking, and research?」. "Web search is best for straightforward, factual queries that can be answered with one or two tool calls" / "Extended thinking shines when tackling complex reasoning tasks that don't require recent info from the web" / "Research is optimal for comprehensive information gathering requiring five or more tool calls over 1-3 minutes" / "Combining extended thinking with research allows Claude to both plan its approach thoughtfully and execute comprehensive information gathering" / "The research feature can synthesize information across multiple sources with proper citations and produces a longer final report." https://support.claude.com/en/articles/11095361 (확인일 2026-10-26)
[^academy-research]: Claude Academy 「Claude 101」 강의 「Research for deep dives」. "Include relevant constraints." / "a few minutes or more, depending on the question." / "If you're not sure how to frame your research question, you can even ask Claude to help you write a better Research prompt before enabling the feature." https://academy.claude.com/courses/claude-101/research-mode-for-deep-dives (확인일 2026-10-26)
