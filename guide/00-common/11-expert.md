# 11장. 전문가처럼 쓰기 — 판단하고, 시험하고, 쌓아 가기

<Badge type="warning" text="심화" /> 앞 장을 익힌 뒤 더 잘 쓰고 싶을 때 읽으세요.

> **한 줄 요약**: 버튼을 많이 안다고 AI를 잘 쓰는 것은 아닙니다. **무엇을 맡길지 정하고, 맡기기 전에 시험하고, 되풀이하는 것은 모아 두는** 힘이 필요합니다.
> 이 장에서는 어느 AI 서비스에서나 쓸 수 있는 방법을 배웁니다. 메뉴 위치와 서비스별 기능은 2단계 [ChatGPT 11장](../11-chatgpt/11-expert.md)과 [Claude 14장](../10-claude/14-expert.md)에서 다룹니다.

이 장에서는 1~10장에서 배운 것을 언제, 어떻게 쓸지 알아봅니다. 프로젝트·스킬 같은 기능은 이름과 짧은 뜻만 나옵니다. 자세한 사용법은 2단계의 각 서비스 장에서 배웁니다. 2단계 전에 읽어도 되고, 마친 뒤에 다시 읽어도 됩니다.

## 전문가는 무엇이 다른가

[3장 「같은 도구, 다른 결과」](03-why-learn.md#같은-도구-다른-결과)에서 같은 AI도 쓰는 법에 따라 결과가 달라진다고 배웠습니다. AI를 만드는 회사인 Anthropic의 강좌도 비슷하게 설명합니다. 어떤 버튼을 누를지 아는 데서 그치지 않습니다. 상황을 보고 **AI를 어떻게 쓸지 정하는 힘**도 길러야 합니다.[^academy-4d]

가족 여행을 준비한다고 생각해 보세요. AI에게 준비물 목록을 맡길 수 있습니다. 어디로 가는지 알려 주고, 받은 목록을 살펴봅니다. 마지막으로 무엇을 챙길지는 내가 정합니다.

강좌는 이런 판단을 네 가지 힘으로 나눕니다. 영어 이름이 모두 D로 시작해서 「4D」라고 부릅니다.[^academy-4d]

- **맡기기 — Delegation**: 내가 할 일과 AI에게 맡길 일을 나눕니다.
- **설명하기 — Description**: 원하는 결과와 방법을 분명하게 전합니다.
- **가려보기 — Discernment**: 받은 결과가 맞는지, 쓸 만한지 따져 봅니다.
- **책임지기 — Diligence**: AI를 책임 있게 씁니다. AI를 쓴 사실을 밝히고, 결과도 내가 책임집니다.

이미 연습한 것도 많습니다. AI에게 보내는 글을 프롬프트라고 합니다. [4장 「좋은 프롬프트의 5요소」](04-prompt-basics.md#좋은-프롬프트의-5요소)가 「설명하기」입니다. [9장 「확인하는 네 가지 습관」](09-safety.md#확인하는-네-가지-습관)은 「가려보기」와 「책임지기」입니다. [4장에서 배운 보내고, 확인하고, 고치는 과정](04-prompt-basics.md#한-번에-끝내지-않아도-됩니다-—-보내고-확인하고-고치기)도 같습니다. 보내기가 「설명하기」, 확인하기가 「가려보기」입니다.

OpenAI는 사람들이 일할 때 ChatGPT를 어떻게 쓰는지 살펴봤습니다. 사람들은 **자기에게 낯선 일**을 맡길 때 예시와 배경 설명을 더 많이 줬습니다. 결과를 확인해 달라는 부탁도 더 자주 했습니다.[^ways] 낯선 일일수록 자료를 함께 주고 확인을 부탁하세요.

이 장은 남은 하나, **무엇을 맡길지 정하는 힘**을 주로 다룹니다.

<Quiz id="ch11-difference" />

## 처음 연습할 일 고르기

가장 크고 중요한 일부터 시작할 필요는 없습니다. 처음에는 이런 일을 고르세요.[^guide-pick]

- 자주 한다
- 결과가 분명하다
- 내가 확인하기 쉽다
- 틀려도 피해가 작다

너무 넓거나 가끔만 하는 일은 나중으로 미룹니다. 틀리면 큰일 나는 일도 미뤄 두세요. 맞는지 확인하기 어려운 일도 마찬가지입니다.[^academy-openai]

| 아직 이른 일 | 먼저 해 보기 좋은 일 |
|---|---|
| 도서관 이용 잘하기 | 매주 월요일, 지난주 독서 기록을 표로 만들기 |
| 모임 운영 잘하기 | 모임 뒤, 정한 것과 할 일을 문자로 쓰기 |

왼쪽 일은 너무 넓어서 무엇을 시킬지부터 막힙니다. 오른쪽 일은 되풀이해서 할 수 있습니다. 받은 결과가 맞는지도 바로 확인할 수 있습니다.

<Quiz id="ch11-pick" />

## 맡기기 전에 시험해 보기

"이 일을 AI에게 맡겨도 될까?" 감으로 정하지 말고 시험해 보세요. **내가 이미 답을 아는 일**을 시키면 됩니다. Anthropic의 강좌는 이런 시험을 평가(Evals)라고 부릅니다.[^academy-eval] 강좌는 Claude를 예로 듭니다. 하지만 다른 AI에도 같은 방법을 쓸 수 있습니다.[^guide-judgment]

1. 자주 하는 일 하나를 고릅니다. 지난달 안내 메일이나 지난 분기 정리표도 좋습니다. 분기는 한 해를 나눈 석 달씩의 기간입니다.
2. 내가 전에 만든 결과물을 5~10개 모읍니다.
3. 그때 썼던 자료를 주고, 같은 일을 AI에게 시킵니다.
4. 내 결과와 AI의 결과를 나란히 놓고 비교합니다.

예를 들면 이렇게 보내 보세요. 내가 전에 쓴 메일은 아직 보여 주지 마세요.[^guide-judgment] 그래야 AI가 내 글을 따라 쓰지 않고 만든 결과를 볼 수 있습니다.

```
아래 메모로 동네 독서 모임 회원들에게 보낼 다음 달 안내 메일을 써 줘.
받는 사람은 40~60대 회원 20명이고, 말투는 정중하지만 딱딱하지 않게 해 줘.
[메모 붙여 넣기]
```

비교할 때 스스로 물어보세요. 중요한 내용을 다 담았나? 말투와 모양이 맞나? 빠진 것은 무엇인가?[^academy-eval]

빠진 것이 보이면 설명을 보태서 다시 시켜 보세요. 그랬더니 맞게 나왔다면, 다음부터 그 설명을 넣으면 됩니다. 몇 번 고쳐도 내 결과에 못 미칠 수 있습니다. 그렇다면 그 일은 맡기지 않는 편이 낫다고 배운 셈입니다.[^academy-eval]

시험을 통과해도 확인은 계속합니다. 시험을 하면 더 믿을 수는 있습니다. 하지만 결과를 책임질 사람은 여전히 나입니다.[^academy-eval]

<Quiz id="ch11-eval" />

## 일의 모양부터 보기

메뉴를 먼저 고르지 마세요. 지금 하려는 일이 무엇인지 먼저 살펴보세요. 그러면 어떤 기능을 쓸지 정하기 쉬워집니다.[^academy-tabs]

서비스마다 이름은 달라도 비슷한 일을 하는 기능이 있습니다. 2단계에서는 화면을 보며 사용법을 배웁니다. 지금은 이런 기능이 있다는 것만 알아 두세요.

- AI가 인터넷을 찾아보고 답하는 기능은 **웹 검색**입니다.
- 여러 자료를 읽고 보고서로 정리하는 기능은 **심층 리서치·리서치**입니다.
- 한 가지 일의 대화·파일·부탁 메모를 한 폴더에 모으는 기능은 **프로젝트**입니다. 이 부탁 메모를 지침이라고 합니다.
- AI가 여러 단계를 진행해 완성 파일을 주는 기능은 **Work·Cowork**입니다. 묻고 답하는 대화와는 다릅니다.
- 정해 둔 때에 AI가 알아서 일하는 기능은 **예약 작업**입니다.

| 이런 일이면 | ChatGPT | Claude |
|---|---|---|
| 묻고, 다듬고, 같이 생각한다 | 보통 대화 | 보통 대화 |
| 간단한 사실, 오늘 일어난 일 | [웹 검색](../11-chatgpt/06-search.md#웹-검색-—-chatgpt가-인터넷을-찾아보게-하기) | [웹 검색](../10-claude/06-search.md#언제-무엇을-쓸까) |
| 자료를 모아 보고서로 만든다 | [심층 리서치](../11-chatgpt/06-search.md#심층-리서치-—-보고서를-맡기기) | [리서치](../10-claude/06-search.md#언제-무엇을-쓸까)(유료) |
| 한 가지 일을 계속 이어 간다 | [프로젝트](../11-chatgpt/07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에) | [프로젝트](../10-claude/07-projects.md#프로젝트-—-자료와-지침을-한곳에) |
| 여러 단계를 거쳐 파일을 받는다 | [Work](../11-chatgpt/07-projects-plugins.md#chat과-work의-차이)(유료) | [Cowork](../10-claude/09-cowork.md#cowork란-—-대화가-아니라-일을-맡긴다)(유료) |
| 정해진 때마다 되풀이한다 | [예약 작업](../11-chatgpt/11-expert.md#정해진-때에-알아서-—-예약-작업) | [예약 작업](../10-claude/09-cowork.md#정해진-때에-알아서-—-예약-작업)(유료) |

표의 기능 이름과 요금제는 각 서비스 장에서 확인했습니다. 요금제는 돈을 내는 조건과 쓸 수 있는 기능을 묶은 것입니다. 바뀔 수 있으니 쓰기 전에 그 장을 보세요.

대부분은 맨 윗줄처럼, 분명하게 쓴 프롬프트 하나로 충분합니다.[^academy-openai] 보통 대화로 해 보다가 부족할 때 다른 기능을 꺼내세요.

<Quiz id="ch11-tools" />

## 반복하는 일은 쌓아 두기

쓰다 보면 같은 말을 되풀이하게 됩니다. 그 말을 한 번 적어 두면 다음부터는 AI가 보고 시작합니다.

예를 들어 대화마다 "존댓말로, 다섯 줄 이내로 써 줘"라고 부탁한다고 해 봅시다. 이 한 줄을 미리 적어 두면 됩니다.

담는 곳은 네 가지입니다. 처음부터 다 쓸 필요는 없습니다. 아래 순서로 필요할 때 하나씩 더하세요.[^academy-layers] 자세한 사용법은 2단계에서 배웁니다.

1. **모든 대화에 같은 부탁을 한다** → 모든 대화에 자동으로 붙는 부탁 메모에 적습니다. ChatGPT에서는 [「사용자 지정 지침」](../11-chatgpt/05-memory.md#사용자-지정-지침-—-늘-지켜-줬으면-하는-것), Claude에서는 [「지침」](../10-claude/05-memory.md#지침-—-모든-대화에-적용할-규칙)이라고 합니다.
2. **한 가지 일을 계속 이어 간다** → 그 일의 대화·파일·지침을 모아 둡니다. 이렇게 묶어 두는 폴더가 프로젝트입니다.
3. **같은 순서를 매번 설명한다** → 그 순서를 다시 쓸 틀로 남깁니다. [8장 「4. 다시 쓸 틀로 만들기」](08-meta-prompting.md#_4-다시-쓸-틀로-만들기)의 틀을 프로젝트 지침에 넣어 보세요. 작업 순서를 서비스에 저장하는 스킬로 만들 수도 있습니다. 다만 쓰는 서비스와 요금제에서 이 기능을 쓸 수 있어야 합니다.
4. **잘 다듬은 틀을 남과 나누고 싶다** → 틀을 문서로 나눠 주세요. 서비스에 여러 틀을 한데 모아 남에게 나눠 주는 기능이 있다면, 그 기능을 써도 됩니다. 이렇게 나눠 줄 틀을 모은 것을 여기서는 꾸러미라고 합니다. 플러그인은 이런 꾸러미의 한 예입니다. 다만 서비스와 요금제에 따라 이런 기능이 없을 수 있습니다.

이렇게 하면 매번 새로 설명할 일이 조금씩 줄어듭니다.

**아직 틀로 만들 때가 아닌 일도 있습니다.** 일이 매주 바뀌거나, 결과의 모양을 아직 정하지 못했다면 이릅니다. 사람이 판단해야 하는 일도 그렇습니다. 그럴 때는 대화에서 몇 번 더 해 보며 다듬으세요.[^academy-openai] 정해진 때에 자동으로 시키는 일도 같습니다. 먼저 직접 몇 번 해 보세요. 결과가 믿을 만해졌을 때 예약하세요.[^academy-openai]

### 만든 틀은 시험해 보고 고치기

내가 만든 틀은 내가 쓸 때 잘 됩니다. 무엇을 넣어야 하는지 내가 알기 때문입니다. 하지만 부탁이나 자료가 조금 달라지면 결과도 흔들릴 수 있습니다.[^academy-skilltest]

그래서 같은 부탁을 두 번 해 보세요. 한 번은 틀을 쓰고, 한 번은 틀 없이 보냅니다. 두 답을 나란히 놓고 물어보세요. 틀을 쓴 쪽이 정말 더 나은가? 아니라면 무엇이 빠졌나?[^academy-skilltest]

고칠 점은 정확히 짚어서 말하세요.[^academy-skilltest]

- 아쉬운 예: "좀 이상해."
- 나은 예: "말투가 너무 딱딱해." "맨 앞 요약이 빠졌어."

나은 예는 무엇을 고칠지 알려 줍니다. 그래서 AI가 바로 고칠 수 있습니다. 그리고 **한 번에 하나만** 고치세요. 그래야 어떤 변화가 도움이 됐는지 알 수 있습니다.[^academy-skilltest]

처음부터 완벽할 필요는 없습니다. 강좌는 대부분의 스킬이 한두 번 다듬으면 준비된다고 말합니다.[^academy-skilltest]

<Quiz id="ch11-layers" />

## 표와 숫자 맡기기

숫자를 살펴보고 뜻을 찾는 일을 숫자 분석이라고 합니다. 이 일을 맡기면 결과를 믿어도 될지 걱정됩니다. 이럴 때는 [앞 절 「맡기기 전에 시험해 보기」](#맡기기-전에-시험해-보기)의 방법을 써 보세요.

Anthropic 강좌에는 이런 예가 나옵니다.[^academy-data] 리오는 군 복무를 마친 사람들을 돕는 단체에서 일합니다. 분기마다 출석 기록과 취업 결과를 살펴봅니다.

1. 리오는 **이미 분석을 끝낸 지난 분기 자료**를 AI에게 다시 맡겼습니다.
2. 답이 올 때마다 자기 결과와 비교했습니다. 빠진 점도 적었습니다.
3. AI는 출석과 취업이 어떻게 이어지는지 맞게 찾았습니다. 하지만 프로그램별로 살펴봐야 알 수 있는 중요한 점은 놓쳤습니다. 살 집 문제를 돕고 일자리도 소개하는 프로그램에서 보이는 점이었습니다.
4. 그래서 리오는 "프로그램 종류도 따로 봐 줘"라고 보탰습니다. 그러자 AI는 그 프로그램에서 처음에 놓쳤던 점도 찾아냈습니다.
5. 리오는 다음 분기부터 그 한 줄을 꼭 넣기로 했습니다.

이렇게 해 보세요.

```
첨부한 표는 지난 분기 매출 원자료야. 내가 이미 분석해 둔 결과가 있어서, 네가 같은 결론에 닿는지 보려고 해.
월별 변화와 지점별 차이를 계산하고, 어떻게 계산했는지 단계마다 보여 줘.
```

숫자가 익숙하지 않아도 괜찮습니다. 엑셀에서 계산이나 찾기를 해 주는 함수부터 물어보세요. 어지러운 표를 정리해 달라고 해도 됩니다. 모르는 단계가 나오면 계속 설명을 부탁하세요. 과정을 따라갈 수 있어야 결과를 확인할 수 있습니다.[^academy-data]

비교하는 시험을 통과해도 책임은 그대로입니다. 결과가 상식에 맞는지 보세요. AI의 도움을 받았다는 것도 숨기지 마세요.[^academy-data] 중요한 계산은 계산기나 엑셀로 다시 확인하세요.

파일을 올리는 법과 차트, 즉 그래프를 받는 법은 서비스마다 다릅니다. [ChatGPT 11장 「표와 숫자 맡기기」](../11-chatgpt/11-expert.md#표와-숫자-맡기기-—-데이터-분석)와 [Claude 14장 「표와 숫자 맡기기」](../10-claude/14-expert.md#표와-숫자-맡기기)를 보세요.

<Quiz id="ch11-data" />

## 배우는 데 쓰기

무언가를 배울 때는 답을 바로 받지 마세요. 내가 생각하도록 이끌어 달라고 해 보세요. 스스로 답을 찾으면 푸는 방법도 함께 익힐 수 있습니다.

예를 들어 한 표의 번호를 보고, 다른 표에서 짝이 되는 가격을 찾는다고 해 봅시다. 엑셀에서는 이런 일을 해 주는 함수가 VLOOKUP입니다. 엑셀을 안 쓴다면 VLOOKUP 자리에 배우고 싶은 것을 넣어 읽으세요.

```
엑셀의 VLOOKUP을 배우고 싶어. 답을 바로 알려 주지 말고, 내가 스스로 생각해 보게 질문을 하나씩 던져 줘.
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드가 만든 예시입니다. 실제 답은 서비스와 그때그때에 따라 다릅니다.

> 같이 생각해 보세요. 첫 질문입니다. 한 표에는 상품 번호와 가격이 있습니다. 다른 표에는 상품 번호만 있습니다. 가격을 손으로 채운다면 어떻게 하시겠습니까?

내가 "번호를 보고 첫 번째 표에서 찾아 적겠다"고 답하면 이렇게 이어집니다.

> VLOOKUP이 바로 그 일을 대신합니다. 그럼 다음 질문입니다. 엑셀이 대신 찾아 주려면 무엇을 알려 줘야 할까요?

**잘 받았는지 확인해 보세요**: 함수 식을 처음부터 다 알려 주지 않았나? 질문이 한 번에 하나인가? 내 대답에 맞춰 다음 질문이 이어지나?

:::

AI가 나에게 질문하게 하는 방법은 [5장 「4. 되묻게 하기」](05-prompt-patterns.md#_4-되묻게-하기-—-flipped-interaction)와 같은 원리입니다. 내 눈높이에 맞는 설명을 받고 싶다면 [프롬프트 모음 「공부·설명 듣기」](prompt-library.md#공부·설명-듣기)를 보세요. ChatGPT에는 이런 가르침을 따로 켜는 공부 모드도 있습니다([ChatGPT 11장](../11-chatgpt/11-expert.md#배우는-데-쓰기-—-공부-모드)).

<Quiz id="ch11-learn" />

## 일의 무게만큼 확인하기

결과를 쓰기 전에 확인하는 습관은 [9장 「확인하는 네 가지 습관」](09-safety.md#확인하는-네-가지-습관)에서 배웠습니다. 여기서는 얼마나 꼼꼼히 볼지 알아봅니다. 어느 단계에서 볼지도 살펴봅니다.

**모든 답을 똑같이 꼼꼼하게 볼 필요는 없습니다.** 틀렸을 때 얼마나 큰 영향을 주는지에 맞춰 확인하세요.[^academy-openai][^guide-weight]

| 이런 일이라면 | 이만큼 확인한다 |
|---|---|
| 모임 아이디어 떠올리기 | 가볍게 읽고 고른다 |
| 공지·안내문을 처음 쓴 글 | 사실·말투·빠진 내용을 본다 |
| 기사·자료 요약 | 원문과 비교한다 |
| 건강·돈·일자리·법으로 보장된 권리에 영향을 주는 일 | 전문가가 꼼꼼히 살피거나 정해진 절차를 따른다 |

**마지막에 한 번이 아니라 단계마다 보세요.** 여러 단계로 하는 일이라면, 다음 단계 전에 잠깐 멈춥니다.[^academy-openai] 그리고 다음 세 가지를 스스로 물어보세요.[^guide-clear]

- **사실**: 숫자·이름·날짜·출처가 맞나? 출처는 정보를 가져온 곳입니다.
- **논리**: "~이므로 ~하다"는 연결이 말이 되나? 논리는 까닭과 결과가 맞게 이어지는 것입니다.
- **말투**: 읽을 사람에게 맞나?

단계마다 보면 AI가 잘못 알아들었을 때 일찍 알 수 있습니다. 그래서 다 만든 뒤 처음부터 고치는 일을 줄일 수 있습니다.[^academy-openai]

까닭과 결과가 잘 이어지지 않으면 그 부분을 짚어 주세요. 그리고 설명해 달라고 하세요.

```
두 번째 문단의 결론이 왜 나왔는지 이해가 안 돼. 어떤 근거와 가정으로 이어졌는지 설명해 주고, 약한 곳이 있으면 고쳐 줘.
```

결과물마다 따로 살펴볼 곳도 있습니다. 숫자 분석에서는 계산 방법을 봅니다. 자료를 모은 보고서에서는 출처를 봅니다. [ChatGPT 11장 「믿기 전에 확인하기」](../11-chatgpt/11-expert.md#믿기-전에-확인하기)에 표로 모아 두었습니다.

<Quiz id="ch11-verify" />

## 직접 해 보기

[10장](10-practice.md)처럼, 실제 회사 자료 대신 지어낸 자료로 해 보세요.

1. 요즘 하는 일 하나를 적어 보세요. 「처음 연습할 일 고르기」의 네 조건에 맞는 일이어야 합니다. 자주 하고, 결과가 분명하고, 확인하기 쉽고, 틀려도 피해가 작은 일입니다.
2. 지난달에 썼다고 생각하고 짧은 안내 메일을 지어내세요. 그때 썼을 메모도 적어 두세요. [이어지는 과제](practice-kit.md)의 memo-last-month.txt와 last-notice.txt를 써도 됩니다. AI에게는 메모만 주고 같은 메일을 쓰게 하세요. 내 메일과 비교해 "다 담았나? 말투가 맞나? 빠진 것은?"을 적어 보세요.
3. 2번에서 빠진 점 하나를 설명에 보태 다시 시켜 보세요. 맞게 나오면 그 한 줄을 지침이나 프로젝트 지침에 넣어 두세요.
4. 날짜·물건 종류·금액이 있는 표를 10줄쯤 지어내세요. 먼저 종류별 합계를 직접 계산하세요. 그다음 같은 표를 AI에게 주세요. 계산 단계를 보여 달라고 해서 두 결과를 비교하세요.
5. 이 장의 VLOOKUP 프롬프트를 써 보세요. 요즘 배우고 싶은 것을 넣고, 질문에 답하며 익혀 보세요.

**이어지는 과제** ([독서 모임 준비하기](practice-kit.md)): 동네 독서 모임의 살림을 맡는 총무가 되어 11월 모임을 준비합니다. 이 장부터 2단계(서비스별 가이드) 마지막 장까지 이어지는 과제입니다. 2번에서 예시 파일을 썼다면 이미 시작한 셈입니다. 다음 할 일은 2단계 각 장 끝에 나옵니다. 끝까지 따라가면 11월 모임 안내문과 딸린 자료가 모입니다. 이 자료 묶음을 안내문 패키지라고 합니다.

## 정리

- AI를 잘 쓰려면 판단하는 힘이 필요합니다. Anthropic 강좌는 이를 맡기기·설명하기·가려보기·책임지기(4D)로 나눕니다.
- 처음에는 자주 하고, 결과가 분명한 일을 고르세요. 확인하기 쉽고, 틀려도 피해가 작아야 합니다.
- 맡길지 감으로 정하지 마세요. 이미 답을 아는 일로 시험해 보세요. 통과해도 확인과 책임은 남습니다.
- 메뉴보다 하려는 일을 먼저 보세요. 대부분은 분명한 프롬프트 하나로 충분합니다.
- 되풀이하는 것은 지침 → 프로젝트 → 틀(스킬) → 꾸러미 순서로 모으세요. 필요할 때 하나씩 더하면 됩니다. 만든 틀은 쓸 때와 안 쓸 때의 답을 비교하세요. 고칠 때는 한 번에 하나만 바꾸세요.
- 숫자 분석은 지난 자료로 먼저 시험하세요. 계산 과정도 보여 달라고 하세요.
- 일의 영향이 클수록 꼼꼼히 확인하세요. 마지막에 한 번이 아니라 단계마다 보세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| AI Fluency | 에이아이 플루언시 | AI와 함께 일을 잘하는 힘 |
| Delegation | 델리게이션 (맡기기) | 내가 할 일과 AI에게 맡길 일 나누기 |
| Description | 디스크립션 (설명하기) | 원하는 결과와 방법을 분명히 알리기 |
| Discernment | 디서언먼트 (가려보기) | 받은 결과가 맞고 쓸 만한지 살피기 |
| Diligence | 딜리전스 (책임지기) | 책임 있게 쓰고, AI 사용을 밝히고, 결과 책임지기 |
| Evals | 이밸스 (평가) | 이미 답을 아는 일로 AI 시험하기 |

<ChapterDone :chapter="11" />

다음 장: 1단계를 마쳤습니다. [이해도 확인 시험](certificate.md)으로 내 AI 이해 레벨을 확인하거나, 2단계 [ChatGPT](../11-chatgpt/01-getting-started.md)·[Claude](../10-claude/01-getting-started.md) 가이드로 넘어가 보세요.

[^guide-pick]: OpenAI 강좌가 피하라고 한 일(너무 넓은 일, 가끔만 하는 일, 위험이 큰 일, 확인하기 어려운 일)을 이 가이드가 뒤집어 적은 것입니다. 출처는 아래 OpenAI Academy 각주.
[^guide-judgment]: 강좌는 Claude를 예로 듭니다. 같은 방법을 다른 AI에도 쓸 수 있다는 것은 이 가이드의 판단이고, 전에 쓴 메일을 아직 보여 주지 말라는 것은 이 가이드의 제안입니다.
[^guide-weight]: 표의 마지막 줄은 OpenAI Academy 강좌의 기준이고, 앞의 세 줄은 이 가이드가 고른 일상 예시입니다.
[^guide-clear]: OpenAI Academy 강좌의 점검 틀 CLEAR(Complete·Logical·Evidence·Audience·Relevant, 다 담았나·논리가 맞나·근거가 있나·읽는 사람에 맞나·관련 있나)에서 이 가이드가 셋을 골랐습니다. 출처는 아래 OpenAI Academy 각주.
[^academy-4d]: Claude Academy 「Claude 101」 강의 「Getting better results」. "AI Fluency is the ability to collaborate effectively with AI tools—not just knowing which buttons to click, but developing the judgment to use AI well across different situations." / "Deciding on what work should be done by humans, what work should be done by AI, and how to distribute tasks between them." / "Effectively communicating with AI systems." / "Thoughtfully and critically evaluating AI outputs, processes, behaviors and interactions." / "Using AI responsibly and ethically." / "maintaining transparency, and taking accountability for AI-assisted work." https://academy.claude.com/courses/claude-101/getting-better-results (확인일 2026-10-26)
[^ways]: OpenAI, 「How workers are unlocking new ways of working」. 자기 직업 밖의 일에서 예시·배경을 더 붙이고 확인을 더 부탁한다는 분석. https://openai.com/index/unlocking-new-ways-of-working (확인일 2026-10-24)
[^academy-eval]: Claude Academy 「Claude 101」 강의 「Getting better results」. "Evals (short for evaluations) are a way to develop intuition for assessing Claude's outputs on the tasks that matter to you." / "Collect 5-10 examples of a task you do regularly—emails you've written, reports you've created, analyses you've done." / "Include the context you'd naturally have when doing this work." / "Does Claude capture the key information?" / "Is the tone and style appropriate?" / "What's missing or could be improved?" / "But if you can't get there after several refinements, you've learned that this isn't a task you should delegate." / "Just remember, validation builds confidence, but it doesn't eliminate responsibility." https://academy.claude.com/courses/claude-101/getting-better-results (확인일 2026-10-26)
[^academy-tabs]: Claude Academy 「Claude 101」 강의 「How you'll work with Claude on your desktop」. "You won't pick a tab first — you'll notice what kind of work is in front of you, and the tab follows." https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code (확인일 2026-10-26)
[^academy-layers]: Claude Academy 「Introduction to Claude Cowork」 강의 「Get better results faster」. "You're not going to start with all four of these on Day 1." / "you'll realize what global instructions make sense to apply to every conversation." / "You'll start to see your recurring workstreams and what makes sense to have as a project." / "If you find you're explaining the same workflows to Claude multiple times, those will be the right opportunities for your first skills." / "plugins will come in as you have something worth sharing." https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale (확인일 2026-10-26)
[^academy-skilltest]: Claude Academy 「Introduction to Claude Cowork」 강의 「Validating skills for plugins」. "When you use a skill you built, you know how to work around any issues or failures." / "They might phrase the request a little differently, hand it slightly different inputs, or hit an edge case" / "Is the skill version the one I'd use?" / ""The tone is too formal" or "it skipped the executive summary" gives Claude something to act on; "this isn't quite right" doesn't." / "Change one thing at a time." / "Most skills are ready after one or two rounds." 강의는 스킬을 쓴 답과 쓰지 않은 답을 비교하는 방법을 설명한다. 이 장은 같은 방법을 프로젝트 지침 같은 틀에도 쓰도록 넓혀 적었다(이 가이드의 해석). https://academy.claude.com/courses/introduction-to-claude-cowork/validating-skills-for-plugins (확인일 2026-10-26)
[^academy-data]: Claude Academy 「Claude 101」 강의 「Getting better results」의 영상(원래 「AI Fluency for nonprofits」 강좌의 영상이라고 강의가 밝힘). "Meet Rio, the program director at Valley Veterans Services." / "AI correctly identified the correlation between program attendance and job placement, but it missed a critical insight around the combined housing assistance and job placement program." / "This time AI catches its mistake." / "they can help with things like writing Excel formulas, reformatting messy data, and more." / "just keep asking for clarifications and explanations so that you can follow the process and understand the final output." / "You're still accountable for checking that these results make sense and being transparent about AI's role in your analysis process." https://academy.claude.com/courses/claude-101/getting-better-results (확인일 2026-10-26)
[^academy-openai]: OpenAI Academy 강좌 본문(로그인·등록 필요). Applied AI Foundations: "It's the one that is useful, realistic for you, low-risk while you are learning, and easy to practice and iterate on as you go." / "Avoid workflows that are:" "Too broad" / "Too infrequent" / "Too high stakes" / "Difficult to review or verify" / "If ChatGPT misunderstands something, you can catch it early instead of fixing the whole output later." / "It should happen throughout the workflow, not only at the end." / "Do the “because” and “therefore” statements make sense? If the reasoning does not hold, ask ChatGPT to explain its logic". AI Foundations: "Reviewing outputs with the CLEAR structure (Complete, Logical, Evidence, Audience, Relevant)" / "Review intensity depends on the task" / "Drafting something that affects a person’s rights, job, health, finances, or access to services" → "Strong human review or approved process". Agents and Workflows: "Often, a clear prompt is enough." / "Start manually. Run the workflow yourself a few times, refine the prompt, confirm the sources, and only then schedule it." / "A skill probably isn't the right fit yet if: The workflow changes every week. ... The output format is still being negotiated. The task requires judgment that should stay with a person" (확인일 2026-10-26)
