# 11장. 전문가처럼 쓰기 — 판단하고, 시험하고, 쌓아 가기

<Badge type="warning" text="심화" /> 앞 장을 익힌 뒤 더 잘 쓰고 싶을 때 읽으세요.

> **한 줄 요약**: AI를 잘 쓰려면 버튼을 많이 아는 것만으로는 부족합니다. **무엇을 맡길지 판단하고, 맡기기 전에 시험해 보고, 반복해서 쓰는 것은 모아 두는** 힘이 필요합니다.
> 이 장에는 어느 AI 서비스에서나 쓸 수 있는 일하는 방법을 모았습니다. 메뉴 위치와 서비스별 기능은 2단계 [ChatGPT 11장](../11-chatgpt/11-expert.md)과 [Claude 14장](../10-claude/14-expert.md)에서 다룹니다.

이 장에서는 1~10장에서 배운 것을 언제, 어떻게 쓸지 살펴봅니다. 2단계에서 배울 기능(프로젝트·스킬 등)은 이름만 소개하고, 자세한 사용법은 각 서비스 장에서 설명합니다. 2단계를 읽기 전에 봐도 되고, 마친 뒤에 다시 봐도 됩니다.

독서 모임 총무를 맡아 AI로 안내문을 써 봤습니다. 생각보다 빨리 끝나니 회비 정리도, 다음 모임 준비도 맡겨 보고 싶어요. 어디까지 맡겨도 괜찮을까요? 일을 하나씩 골라 시험해 보면, 내게 맞는 쓰임새를 찾을 수 있습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 전문가는 무엇이 다른가

독서 모임 안내문을 AI로 더 잘 써 보려고 화면을 살펴보니, 처음 보는 메뉴가 많습니다. 이것부터 다 알아야 제대로 쓸 수 있을까요?

잠깐 메뉴에서 눈을 떼고 할 일을 보세요. 날짜와 장소는 내가 정했습니다. AI에게는 그 내용을 읽기 좋은 글로 다듬어 달라고 하면 됩니다.

받은 글에서는 날짜가 맞는지, 빠진 안내는 없는지 살펴봅니다. 회원들에게 보내기로 했다면 그 내용도 내가 책임져야 해요.

메뉴를 다 몰라도 이런 판단은 할 수 있습니다. **잘 쓰는 힘은 무엇을 맡기고, 무엇을 직접 확인할지 정하는 데서 나옵니다.**

::: details 자세히 읽기 (눌러서 펼치기)

[3장 「같은 도구, 다른 결과」](03-why-learn.md#같은-도구-다른-결과)에서 같은 AI도 쓰는 법에 따라 결과가 달라진다고 배웠습니다. Anthropic의 강좌도 어떤 버튼을 누를지 아는 것만으로는 부족하다고 설명합니다. 상황에 맞게 AI를 어떻게 쓸지 **판단하는 힘**까지 길러야 한다는 뜻입니다.[^academy-4d]

강좌에서는 이 판단에 필요한 능력을 네 가지로 나눕니다. 영어 머리글자를 따서 「4D」라고 부릅니다.[^academy-4d]

- **맡기기 — Delegation**: 내가 할 일과 AI에게 맡길 일을 나눕니다.
- **설명하기 — Description**: 원하는 결과와 방법을 분명하게 전합니다.
- **가려보기 — Discernment**: 받은 결과가 맞는지, 쓸 만한지 따져 봅니다.
- **책임지기 — Diligence**: AI를 책임 있게 쓰고, 썼다는 사실을 밝히며, 결과도 내가 책임집니다.

이 가운데는 이미 연습한 것도 많습니다. [4장 「좋은 프롬프트의 5요소」](04-prompt-basics.md#좋은-프롬프트의-5요소)에서는 「설명하기」를, [9장 「확인하는 네 가지 습관」](09-safety.md#확인하는-네-가지-습관)에서는 「가려보기」와 「책임지기」를 배웠습니다. [4장에서 연습한 보내고, 확인하고, 고치기](04-prompt-basics.md#한-번에-끝내지-않아도-됩니다-—-보내고-확인하고-고치기)도 마찬가지입니다. 보내기는 「설명하기」, 확인하기는 「가려보기」입니다.

OpenAI가 사람들이 업무에 ChatGPT를 쓰는 모습을 분석한 글에서도 비슷한 점을 볼 수 있습니다. 사람들은 **자기 분야가 아닌 일**을 맡길 때 예시와 배경을 더 많이 주고, 결과를 확인해 달라는 부탁도 더 자주 했습니다.[^ways] 낯선 일을 맡길수록 자료를 함께 주고 확인도 부탁하세요.

이 장에서는 남은 하나, **무엇을 맡길지 정하는 힘**을 주로 다룹니다.

:::

<Quiz id="ch11-difference" />

## 처음 연습할 일 고르기

총무 일이 바빠져서 AI에게 모임 운영을 도와 달라고 하고 싶습니다. 그런데 무엇부터 부탁해야 할지 막막해요.

모임이 끝난 뒤 보내는 안내 문자부터 해 보면 어떨까요? 정한 내용과 다음에 할 일을 글로 옮기는 일입니다. 모임마다 반복하고, 무엇이 들어가야 하는지도 알고 있지요.

받은 글을 메모와 비교하면 빠진 내용을 찾기 쉽습니다. 보내기 전에 연습하는 초안이라면 잘못돼도 고칠 수 있고요.

이렇게 작은 일을 골라야 AI가 얼마나 도움이 되는지도 알아보기 쉽습니다. **자주 하고, 원하는 결과가 분명하고, 확인하기 쉽고, 틀려도 피해가 작은 일부터 시작하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

가장 크고 중요한 일부터 시작할 필요는 없습니다. 처음에는 이런 일을 고르세요.[^guide-pick]

- 자주 하는 일
- 어떤 결과가 나와야 하는지 분명한 일
- 내가 확인하기 쉬운 일
- 틀려도 피해가 작은 일

범위가 너무 넓거나 가끔 하는 일은 나중으로 미루세요. 틀리면 큰일이 나거나, 결과가 맞는지 확인하기 어려운 일도 마찬가지입니다.[^academy-openai]

:::

| 아직 이른 일 | 먼저 해 보기 좋은 일 |
|---|---|
| 가게 매출 올리기 | 매주 월요일, 지난주 판매 기록으로 요약표 만들기 |
| 모임 운영 잘하기 | 모임이 끝날 때마다 정한 것과 할 일을 안내 문자로 쓰기 |

::: details 자세히 읽기 (눌러서 펼치기)

왼쪽 일은 범위가 너무 넓어서 무엇을 시킬지부터 막힙니다. 오른쪽 일은 매주 반복되고, 결과가 맞는지 내가 바로 확인할 수 있습니다.

:::

<Quiz id="ch11-pick" />

## 맡기기 전에 시험해 보기

지난달 모임 안내 메일이 남아 있습니다. 그때 적어 둔 메모도 있어요. 이 둘로 AI에게 안내문을 맡겨도 될지 시험을 시작할 수 있습니다. 전에 쓴 메일을 5~10개 모아 해 보면 더 좋아요.

무엇을 먼저 보여 주면 될까요? 메모만 주고 메일을 써 달라고 해 보세요. 완성한 메일까지 주면 그것을 따라 쓸 수 있으니까요.

이제 두 메일을 나란히 읽습니다. 내가 넣었던 준비물 안내가 빠졌다면, 다음 부탁에는 준비물도 꼭 담으라고 보태면 됩니다.

시험에서 잘했다고 앞으로 확인을 생략해도 되는 것은 아닙니다. **내가 이미 해 본 일을 AI에게 시켜 보면, AI가 놓치는 점을 알아볼 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

"이 일을 AI에게 맡겨도 될까?" 감으로 정하지 말고, **내가 이미 답을 아는 일**을 시켜 보세요. Anthropic의 강좌에서는 이것을 평가(Evals)라고 부릅니다.[^academy-eval] 강좌는 Claude를 예로 들지만, 다른 AI에도 같은 방법을 쓸 수 있습니다.[^guide-judgment]

:::

1. 자주 하는 일 하나를 고릅니다. 지난달에 쓴 안내 메일이나 지난 분기에 만든 정리표 같은 것이 좋습니다.
2. 내가 만들었던 결과물을 5~10개 모읍니다.
3. 그때 내가 가지고 있던 자료를 주고, 같은 일을 AI에게 시킵니다.
4. 내가 만든 결과와 나란히 놓고 비교합니다.

예를 들면 이렇게 보내 보세요. 내가 전에 쓴 메일은 아직 보여 주지 마세요.[^guide-judgment] 그래야 AI가 내 메일을 따라 쓰지 않고 스스로 어떤 결과를 만드는지 볼 수 있습니다.

```
아래 메모로 동네 독서 모임 회원들에게 보낼 다음 달 안내 메일을 써 줘.
받는 사람은 40~60대 회원 20명이고, 말투는 정중하지만 딱딱하지 않게 해 줘.
[메모 붙여 넣기]
```

비교할 때는 스스로 물어보세요. 중요한 내용을 다 담았나? 말투와 형식이 맞나? 빠진 것은 무엇인가?[^academy-eval]

빠진 것이 보이면 설명을 보태서 다시 시켜 보세요. 설명을 보탰을 때 원하는 결과가 나온다면 다음부터 그 설명을 꼭 넣으면 됩니다. 몇 번 다듬어도 내가 만든 결과에 못 미친다면, 그 일은 맡기지 않는 편이 낫다는 것을 알게 된 셈입니다.[^academy-eval]

::: details 자세히 읽기 (눌러서 펼치기)

시험을 통과해도 확인은 계속해야 합니다. 시험으로 AI를 좀 더 믿고 쓸 수는 있지만, 내 책임까지 없어지지는 않습니다.[^academy-eval]

:::

<Quiz id="ch11-eval" />

## 일의 모양부터 보기

다음 모임을 준비하며 AI 화면을 엽니다. 안내문도 다듬어야 하고, 함께 이야기할 최근 소식도 찾아야 해요. 둘 다 같은 방식으로 부탁하면 될까요?

안내문 말투를 고치는 일은 보통 대화에서 시작해 보세요. 최근 소식이 필요하다면 인터넷에서 자료를 찾아 답하는 웹 검색을 써 보세요.

무슨 기능이 좋은지부터 고민하면 낯선 이름이 많아 고르기 어렵습니다. 내가 지금 글을 고치는지, 새 자료를 찾는지 먼저 생각하면 선택이 쉬워져요.

처음부터 여러 기능을 쓸 필요는 없습니다. **하려는 일을 먼저 정하고, 보통 대화로 해 보다가 부족할 때 다른 기능을 써 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

메뉴를 고르기 전에 지금 하려는 일이 어떤 일인지부터 살펴보세요. 그러면 어떤 기능을 쓸지도 정하기 쉽습니다.[^academy-tabs]

:::

서비스마다 기능 이름은 달라도, 비슷한 일을 할 때 쓰는 기능은 서로 비슷합니다. 아래 표에 나온 기능은 2단계 서비스별 가이드에서 화면과 함께 배웁니다. 지금은 이런 기능이 있다는 것만 알아 두세요.

- **웹 검색**: AI가 인터넷을 찾아보고 답합니다.
- **심층 리서치·리서치**: AI가 여러 자료를 찾아 읽고 보고서로 정리합니다.
- **프로젝트**: 한 가지 일에 쓰는 대화·파일·지침을 한 폴더에 모아 둡니다.
- **Work·Cowork**: 묻고 답하는 대화 대신, AI가 여러 단계를 거쳐 완성 파일을 만들어 줍니다.
- **예약 작업**: 정해 둔 때가 되면 AI가 알아서 일을 합니다.

| 이런 일이면 | ChatGPT | Claude |
|---|---|---|
| 묻고, 다듬고, 같이 생각한다 | 보통 대화 | 보통 대화 |
| 간단한 사실, 오늘 일어난 일 | [웹 검색](../11-chatgpt/06-search.md#웹-검색-—-chatgpt가-인터넷을-찾아보게-하기) | [웹 검색](../10-claude/06-search.md#언제-무엇을-쓸까) |
| 자료를 많이 모아 보고서로 정리한다 | [심층 리서치](../11-chatgpt/06-search.md#심층-리서치-—-보고서를-맡기기) | [리서치](../10-claude/06-search.md#언제-무엇을-쓸까)(유료) |
| 한 가지 일을 계속 이어 간다 | [프로젝트](../11-chatgpt/07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에) | [프로젝트](../10-claude/07-projects.md#프로젝트-—-자료와-지침을-한곳에) |
| 여러 단계 끝에 완성 파일을 받는다 | [Work](../11-chatgpt/07-projects-plugins.md#chat과-work의-차이)(유료) | [Cowork](../10-claude/09-cowork.md#cowork란-—-대화가-아니라-일을-맡긴다)(유료) |
| 정해진 때마다 되풀이한다 | [예약 작업](../11-chatgpt/11-expert.md#정해진-때에-알아서-—-예약-작업) | [예약 작업](../10-claude/09-cowork.md#정해진-때에-알아서-—-예약-작업)(유료) |

표의 기능 이름과 요금제는 각 서비스 장에서 확인한 내용입니다. 바뀔 수 있으니 쓰기 전에 해당 장을 확인하세요.

::: details 자세히 읽기 (눌러서 펼치기)

대부분은 표의 맨 윗줄에 있는 보통 대화에서 원하는 일을 분명하게 부탁하는 것으로 충분합니다.[^academy-openai] 그렇게 해 보다가 부족할 때 나머지 기능을 써 보세요.

:::

<Quiz id="ch11-tools" />

## 반복하는 일은 쌓아 두기

모임 공지를 쓸 때마다 정중하게, 너무 길지 않게 써 달라고 부탁합니다. 매번 같은 말을 쓰려니 번거롭지요. 이런 부탁은 저장해 두고 다시 쓸 수 있습니다.

그런데 공지에 넣을 항목도, 배치도 매주 바뀐다면 어떨까요? 아직은 대화하면서 몇 번 더 다듬어 보는 편이 좋습니다. 원하는 모양이 정해져야 다시 쓸 틀도 만들기 쉬워요.

틀을 만든 뒤에는 같은 부탁을 틀 없이도 보내 보세요. 두 답을 비교해야 틀이 정말 도움이 되는지 알 수 있습니다.

**반복할 방식이 정해진 뒤에 저장하고, 저장한 뒤에도 더 나아졌는지 비교해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

AI를 쓰다 보면 같은 부탁을 되풀이하게 됩니다. 이런 부탁을 저장해 두면 다음부터는 AI가 그 내용을 알고 시작합니다.

예를 들어 대화마다 "존댓말로, 다섯 줄 이내로 써 줘"라고 부탁한다면, 이 한 줄을 저장해 두면 됩니다.

저장하는 방법은 네 가지입니다. 처음부터 다 쓸 필요는 없으니, 아래 순서대로 필요할 때 하나씩 써 보세요.[^academy-layers] 자세한 사용법은 2단계에서 배웁니다. 지금은 반복하는 부탁이나 작업 순서를 저장해 쓸 수 있다는 정도만 알아 두세요.

:::

1. **모든 대화에 같은 부탁을 한다** → 모든 대화에 자동으로 적용되는 지침에 적습니다. ChatGPT에서는 [「사용자 지정 지침」](../11-chatgpt/05-memory.md#사용자-지정-지침-—-늘-지켜-줬으면-하는-것), Claude에서는 [「지침」](../10-claude/05-memory.md#지침-—-모든-대화에-적용할-규칙)이라고 부릅니다.
2. **한 가지 일을 계속 이어 간다** → 그 일에 쓰는 대화·파일·지침을 프로젝트에 모아 둡니다.
3. **같은 순서를 매번 설명한다** → 그 순서를 다시 쓸 수 있는 틀로 남깁니다. [8장 「4. 다시 쓸 틀로 만들기」](08-meta-prompting.md#_4-다시-쓸-틀로-만들기)의 틀을 프로젝트 지침에 넣는 데서 시작하세요. 서비스와 요금제가 지원하면 작업 순서를 저장해 두는 스킬로 만들 수도 있습니다.
4. **잘 다듬은 틀을 남과 나누고 싶다** → 틀을 문서로 나누거나, 서비스의 공유 기능을 씁니다. 플러그인처럼 여러 틀을 묶어서 나눌 수 있는 기능도 있습니다. 다만 서비스와 요금제에 따라 이런 기능이 없을 수 있습니다.

::: details 자세히 읽기 (눌러서 펼치기)

이렇게 하나씩 저장해 두면 매번 새로 설명할 일이 조금씩 줄어듭니다.

**아직 틀로 만들기 이른 일도 있습니다.** 일이 매주 바뀌거나, 결과를 어떤 형태로 만들지 정하지 못했거나, 사람이 판단해야 하는 일이라면 대화로 몇 번 더 해 보며 다듬으세요.[^academy-openai] 정해진 때에 자동으로 실행하는 일도 마찬가지입니다. 먼저 직접 몇 번 해 보고, 결과가 믿을 만해졌을 때 예약하세요.[^academy-openai]

:::

### 만든 틀은 시험해 보고 고치기

내가 만든 틀은 무엇을 넣어야 하는지 내가 알고 있어서 직접 쓸 때는 잘 맞습니다. 그런데 부탁을 조금 바꾸거나 다른 자료를 주면 원하는 결과가 나오지 않을 수 있습니다.[^academy-skilltest]

그래서 같은 부탁을 두 번 해 보세요. 한 번은 틀을 쓰고, 한 번은 틀 없이 보낸 뒤 두 답을 나란히 놓고 비교합니다. 틀을 쓴 쪽이 정말 더 나은가? 아니라면 무엇이 빠졌나?[^academy-skilltest]

고칠 점은 구체적으로 말하세요.[^academy-skilltest]

- 아쉬운 예: "좀 이상해."
- 나은 예: "말투가 너무 딱딱해." "맨 앞 요약이 빠졌어."

나은 예처럼 말하면 AI가 무엇을 고칠지 알 수 있습니다. 그리고 **한 번에 하나만** 고치세요. 그래야 어떤 수정이 효과가 있었는지 알 수 있습니다.[^academy-skilltest]

처음부터 완벽할 필요는 없습니다. 강좌에서는 대부분의 스킬을 한두 번 다듬으면 쓸 준비가 된다고 설명합니다.[^academy-skilltest]

<Quiz id="ch11-layers" />

## 표와 숫자 맡기기

독서 모임 회비를 정리한 표가 있습니다. 지난번에는 직접 계산했는데, 이번에는 AI에게 맡겨 보고 싶어요. 숫자가 나왔다고 바로 믿어도 될까요?

먼저 합계를 알고 있는 지난 표로 시험해 보세요. 계산한 답만 받지 말고, 어떤 항목을 어떻게 더했는지도 보여 달라고 합니다.

내 결과와 다르면 어느 단계에서 달라졌는지 따라가 봅니다. 이해가 안 되는 계산은 다시 설명해 달라고 해도 됩니다. 중요한 계산은 계산기나 엑셀로 확인하고요.

**숫자를 맡기기 전에는 답을 아는 자료로 시험하고, 계산 과정까지 살펴보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

숫자 분석을 맡길 때는 결과를 믿어도 될지가 가장 걱정됩니다. 이럴 때도 [앞 절 「맡기기 전에 시험해 보기」](#맡기기-전에-시험해-보기)의 방법을 써 보세요.

Anthropic 강좌에는 이런 예가 나옵니다.[^academy-data] 퇴역 군인을 돕는 단체의 담당자 리오는 분기마다 출석과 취업 결과를 분석합니다.

1. 리오는 **이미 분석을 끝낸 지난 분기 자료**를 AI에게 다시 맡겼습니다.
2. 답을 받을 때마다 자신이 분석한 결과와 비교하고, 빠진 점을 적었습니다.
3. AI는 출석과 취업의 관계는 맞게 찾았습니다. 하지만 주거 지원과 취업 알선을 함께 하는 프로그램에서 나타나는 중요한 점은 놓쳤습니다.
4. "프로그램 종류도 따로 봐 줘"라고 덧붙이자 그 점도 찾아냈습니다.
5. 리오는 다음 분기부터 그 한 줄을 꼭 넣기로 했습니다.

:::

이렇게 해 보세요.

```
첨부한 표는 지난 분기 매출 원자료야. 내가 이미 분석해 둔 결과가 있어서, 네가 같은 결론에 닿는지 보려고 해.
월별 변화와 지점별 차이를 계산하고, 어떻게 계산했는지 단계마다 보여 줘.
```

::: details 자세히 읽기 (눌러서 펼치기)

숫자가 익숙하지 않아도 괜찮습니다. 엑셀 함수를 물어보거나 복잡한 표를 정리해 달라고 부탁해 보세요. 이해가 안 되는 단계가 나오면 계속 설명을 요청하세요. 과정을 따라갈 수 있어야 결과도 확인할 수 있습니다.[^academy-data]

내가 분석한 결과와 맞았더라도 책임은 여전히 내게 있습니다. 결과가 상식에 맞는지 살펴보고, AI의 도움을 받았다는 사실도 숨기지 마세요.[^academy-data] 중요한 계산은 계산기나 엑셀로 다시 확인하세요.

:::

파일을 올리고 차트를 받는 방법은 서비스마다 다릅니다. [ChatGPT 11장 「표와 숫자 맡기기」](../11-chatgpt/11-expert.md#표와-숫자-맡기기-—-데이터-분석)와 [Claude 14장 「표와 숫자 맡기기」](../10-claude/14-expert.md#표와-숫자-맡기기)를 보세요.

<Quiz id="ch11-data" />

## 배우는 데 쓰기

회비 표를 정리하다 보니 엑셀을 조금 더 배우고 싶어졌습니다. AI가 알려 준 식을 넣으면 당장은 끝나겠지만, 다음에도 혼자 할 수 있을지는 모르겠어요.

이번에는 답을 바로 주지 말고 질문을 하나씩 해 달라고 부탁해 보세요. 내가 무엇을 해야 할지 생각하고 답한 뒤, 그 답에 맞춰 다음 질문을 받는 겁니다.

막히는 곳이 나오면 그 부분을 설명해 달라고 하면 됩니다. 완성된 식을 받아 적을 때보다 내가 어디를 모르는지 살펴보기 좋아요.

**배우고 싶을 때는 AI에게 답을 달라고 하기보다, 내가 생각할 질문을 하나씩 해 달라고 해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

무언가를 배울 때는 답을 바로 알려 주지 말고 내가 생각하도록 이끌어 달라고 부탁해 보세요. 스스로 답을 찾다 보면 문제를 푸는 방법도 함께 익힐 수 있습니다.

:::

예를 들어 엑셀의 VLOOKUP을 배우고 싶다고 해 봅시다. VLOOKUP은 한 표의 번호를 보고 다른 표에서 그 번호에 맞는 값(예: 가격)을 찾아 채워 주는 엑셀 함수입니다. 엑셀을 쓰지 않는다면 VLOOKUP 자리에 배우고 싶은 것을 넣어 읽으세요.

```
엑셀의 VLOOKUP을 배우고 싶어. 답을 바로 알려 주지 말고, 내가 스스로 생각해 보게 질문을 하나씩 던져 줘.
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드에서 만든 예시입니다. 실제 답은 서비스와 상황에 따라 다릅니다.

> 좋아요, 같이 생각해 봐요. 첫 질문입니다. 한 표에는 상품 번호와 가격이 있고, 다른 표에는 상품 번호만 있어요. 가격을 손으로 채운다면 어떻게 하시겠어요?

내가 "번호를 보고 첫 번째 표에서 찾아 적겠다"고 답하면 이렇게 이어집니다.

> 맞아요. VLOOKUP이 바로 그 일을 대신해요. 그럼 다음 질문입니다. 엑셀이 대신 찾아 주려면 무엇을 알려 줘야 할까요?

**원하는 방식으로 답했는지 확인해 보세요**: 함수 식을 처음부터 다 알려 주지 않았나? 한 번에 하나씩 질문하나? 내 대답에 맞춰 다음 질문이 이어지나?

:::

::: details 자세히 읽기 (눌러서 펼치기)

AI가 나에게 질문하게 하는 방법은 [5장 「4. 되묻게 하기」](05-prompt-patterns.md#_4-되묻게-하기-—-flipped-interaction)와 같은 원리입니다. 내 눈높이에 맞는 설명을 부탁하는 프롬프트는 [프롬프트 모음 「공부·설명 듣기」](prompt-library.md#공부·설명-듣기)에 있습니다. ChatGPT에는 이런 방식으로 배우도록 따로 켤 수 있는 공부 모드도 있습니다([ChatGPT 11장](../11-chatgpt/11-expert.md#배우는-데-쓰기-—-공부-모드)).

:::

<Quiz id="ch11-learn" />

## 일의 무게만큼 확인하기

모임에서 나눌 이야기 주제를 AI에게 몇 개 받아 봤습니다. 하나하나 꼼꼼히 검토해야 할까요? 이런 아이디어는 가볍게 읽고 마음에 드는 것을 고르면 됩니다.

하지만 회원들에게 보낼 안내문이라면 날짜와 장소, 빠진 준비물을 살펴야 해요. 건강이나 돈에 영향을 주는 일이라면 전문가의 검토나 정해진 절차가 필요합니다.

여러 단계를 거치는 일은 끝날 때까지 기다리지 마세요. AI가 잘못 알아들은 부분을 중간에 찾으면, 나중에 다시 하는 수고를 덜 수 있습니다.

**확인은 일의 중요도에 맞추고, 여러 단계로 하는 일은 중간에도 살펴보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

결과를 쓰기 전에 확인하는 습관은 [9장 「확인하는 네 가지 습관」](09-safety.md#확인하는-네-가지-습관)에서 배웠습니다. 여기서는 얼마나 꼼꼼히, 어느 단계에서 확인할지 살펴봅니다.

**모든 답을 똑같이 꼼꼼하게 볼 필요는 없습니다.** 얼마나 중요한 일인지에 맞춰 확인하세요.[^academy-openai][^guide-weight]

| 이런 일이라면 | 이만큼 확인한다 |
|---|---|
| 모임 아이디어 떠올리기 | 가볍게 읽고 고른다 |
| 공지·안내문 초안 | 사실·말투·빠진 내용을 살핀다 |
| 기사·자료 요약 | 원문과 맞는지 대조한다 |
| 건강·돈·일자리·법적 권리에 영향을 주는 일 | 전문가가 꼼꼼히 검토하거나 정해진 절차를 거친다 |

:::

**마지막에 한 번만 보지 말고 단계마다 확인하세요.** 여러 단계로 진행하는 일이라면 다음 단계로 넘어가기 전에 잠깐 멈추세요.[^academy-openai] 그리고 다음 세 가지를 스스로 물어보세요.[^guide-clear]

- **사실**: 숫자·이름·날짜·출처가 맞나?
- **논리**: "~이므로 ~하다"는 연결이 말이 되나?
- **말투**: 읽을 사람에게 맞나?

::: details 자세히 읽기 (눌러서 펼치기)

단계마다 확인하면 AI가 잘못 알아들었을 때 일찍 알아챌 수 있습니다. 다 만든 뒤에 처음부터 고치는 일을 줄일 수 있습니다.[^academy-openai]

:::

논리가 이상하면 그 부분을 짚어서 설명해 달라고 하세요.

```
두 번째 문단의 결론이 왜 나왔는지 이해가 안 돼. 어떤 근거와 가정으로 이어졌는지 설명해 주고, 약한 곳이 있으면 고쳐 줘.
```

데이터 분석에서는 계산 방법을, 리서치 보고서에서는 출처를 살펴야 합니다. 이렇게 결과물에 따라 따로 확인할 내용은 [ChatGPT 11장 「믿기 전에 확인하기」](../11-chatgpt/11-expert.md#믿기-전에-확인하기)에 표로 모았습니다.

<Quiz id="ch11-verify" />

## 직접 해 보기

[10장](10-practice.md)처럼 실제 회사 자료 대신 지어낸 자료로 해 보세요.

1. 요즘 하는 일 가운데 「처음 연습할 일 고르기」의 네 조건(자주 한다, 결과가 분명하다, 확인하기 쉽다, 틀려도 피해가 작다)에 맞는 일을 하나 적어 보세요.
2. 지난달에 안내 메일을 보냈다고 가정하고, 짧은 메일 하나와 그때 썼을 메모를 만들어 보세요. [이어지는 과제](practice-kit.md)의 예시 파일 memo-last-month.txt와 last-notice.txt를 써도 됩니다. 메모만 AI에게 주고 같은 메일을 쓰게 한 뒤, 내 메일과 비교해 "다 담았나? 말투가 맞나? 빠진 것은?"에 답을 적어 보세요.
3. 2번에서 빠진 점 하나를 설명에 보태 다시 시켜 보세요. 원하는 결과가 나오면 그 한 줄을 지침이나 프로젝트 지침에 넣어 두세요.
4. 날짜·품목·금액이 들어간 표를 10줄쯤 만들고, 먼저 직접 품목별 합계를 내 보세요. 그다음 같은 표를 AI에게 주면서 계산 단계를 보여 달라고 부탁하고, 두 결과를 비교하세요.
5. 이 장의 VLOOKUP 프롬프트를 바꿔서, 요즘 배우고 싶은 것 하나를 질문에 답하며 익혀 보세요.

**이어지는 과제** ([독서 모임 준비하기](practice-kit.md)): 동네 독서 모임의 총무가 되어 11월 모임을 준비해 보세요. 이 장부터 2단계(서비스별 가이드)의 마지막 장까지 조금씩 이어서 하는 과제입니다. 2번에서 예시 파일을 썼다면 이미 과제를 시작한 셈입니다. 다음 할 일은 2단계 각 장 끝에 나옵니다. 끝까지 따라가면 11월 모임 안내문과 관련 자료를 모은 안내문 패키지가 완성됩니다.

## 정리

- AI를 잘 쓰려면 판단하는 힘이 필요합니다. Anthropic 강좌는 이를 맡기기·설명하기·가려보기·책임지기(4D)로 나눕니다.
- 처음에는 자주 하고, 결과가 분명하고, 확인하기 쉽고, 틀려도 피해가 작은 일로 연습하세요.
- 맡길지는 감으로 정하지 말고, 이미 답을 아는 일로 시험해 보세요. 시험을 통과해도 확인과 책임은 남습니다.
- 메뉴보다 하려는 일을 먼저 살펴보세요. 대부분은 분명한 프롬프트 하나로 충분합니다.
- 반복하는 부탁은 지침 → 프로젝트 → 틀(스킬) 순서로 필요할 때 하나씩 저장하고, 함께 쓸 틀은 묶어서 공유하세요. 만든 틀은 썼을 때와 쓰지 않았을 때의 답을 비교하고, 한 번에 하나씩 고치세요.
- 숫자 분석은 지난 자료로 먼저 시험하고, 계산 과정을 보여 달라고 하세요.
- 일의 중요도에 맞춰 꼼꼼히 확인하되, 마지막에 한 번만 보지 말고 단계마다 살펴보세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| AI Fluency | 에이아이 플루언시 | AI와 함께 일을 잘하는 능력 |
| Delegation | 델리게이션 (맡기기) | 내가 할 일과 AI에게 맡길 일을 나누기 |
| Description | 디스크립션 (설명하기) | 원하는 결과와 방법을 분명하게 전하기 |
| Discernment | 디서언먼트 (가려보기) | 받은 결과가 맞고 쓸 만한지 따져 보기 |
| Diligence | 딜리전스 (책임지기) | AI를 책임 있게 쓰고, 쓴 사실을 밝히고, 결과에 책임지기 |
| Evals | 이밸스 (평가) | 이미 답을 아는 일로 AI를 시험해 보는 방법 |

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
