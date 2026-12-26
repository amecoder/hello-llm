# 11장. 전문가처럼 쓰기 — 초보를 넘어 일에 맞게 부리기

<Badge type="warning" text="심화" /> 앞 장을 익힌 뒤 더 잘 쓰고 싶을 때 읽으세요.

> **한 줄 요약**: 전문가는 새 기능을 많이 아는 사람이 아니라, **일을 맡기듯 말하고, 일에 맞는 도구를 고르고, 반복하는 일은 틀로 만들고, 결과를 확인한 뒤에 쓰는** 사람입니다.
> 이 장에서는 1~10장에서 배운 기능을 **함께 쓰는 법**과, 아직 다루지 않은 예약 작업·데이터 분석·공부 모드를 알아봅니다.

화면은 2026년 10월 웹(Plus 요금제) 기준입니다. 무료 요금제나 휴대폰 앱은 메뉴 위치가 조금 다를 수 있습니다.

독서 모임을 마치고 나면 총무에게는 일이 남습니다. 회비를 정리하고, 다음 모임을 알아보고, 안내문도 보내야 하지요. ChatGPT로 문장 몇 개는 쉽게 썼는데, 이런 일을 꾸준히 맡기려면 무엇을 더 챙겨야 할까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 전문가는 무엇이 다른가

독서 모임 안내문을 ChatGPT로 써 봤습니다. 제법 쓸 만했지만, 그 뒤로도 글을 다듬을 때만 켭니다. 그런데 총무가 하는 일은 글쓰기만이 아니지요.

행사 자료를 비교하거나, 지난 모임 자료를 모아 두는 일에도 쓸 수 있을까요?

OpenAI가 회사들이 ChatGPT를 어떻게 쓰는지 조사한 보고서를 보면, 도움이 클 만한 일에도 고급 기능은 덜 쓴다고 합니다. 더 오래 생각하게 하는 추론, 여러 자료를 깊이 조사하는 심층 리서치, 자료를 모으는 프로젝트 같은 기능입니다.

전부 익힐 필요는 없습니다. 지금 반복해서 하는 일 하나부터 떠올려 보세요.

**잘 쓰는 첫걸음은 내 일에 도움이 될 기능을 골라 보는 것입니다.**

::: details 자세히 읽기 (눌러서 펼치기)

[1단계 3장 「같은 도구, 다른 결과」](../00-common/03-why-learn.md#같은-도구-다른-결과)에서 같은 AI도 쓰는 법에 따라 결과가 달라진다고 배웠습니다. 무엇을 맡길지 고르고, 맡기기 전에 시험해 보고, 중요한 일일수록 꼼꼼히 확인하는 방법은 [1단계 11장 「전문가처럼 쓰기」](../00-common/11-expert.md)에 있습니다. **어느 AI에나 통하는 방법**입니다. 이 장에서는 그 방법을 ChatGPT에서 써 봅니다.

OpenAI가 회사에서 ChatGPT를 어떻게 쓰는지 조사한 보고서도 비슷한 점을 짚습니다. 도움이 많이 될 만한 일에서도 추론·심층 리서치·프로젝트·맞춤 지침 같은 **고급 기능은 덜 쓰입니다**.[^adopt] 먼저 이 장에서 다룰 내용을 한눈에 보세요.

| 요소 | 한 줄 설명 | 자세히 보기 |
|---|---|---|
| 맡기듯 말하기 | 할 일·대상·목적·형식을 밝히고, 첫 답을 보고 고쳐 간다 | [1단계 4장](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소) · [6장](../00-common/06-conversation.md#고쳐-달라고-잘-말하는-법) |
| 도구 고르기 | 검색·심층 리서치·Work·추론 수준 중 일에 맞는 것을 쓴다 | [6장](06-search.md#심층-리서치-—-보고서를-맡기기) · [7장](07-projects-plugins.md#chat과-work의-차이) |
| 자료 쌓아 두기 | 같은 일에 쓰는 파일·지침·잘 나온 답을 한곳에 모은다 | [7장](07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에) |
| 틀 만들기 | 반복하는 요청을 지침·템플릿·스킬로 남긴다 | [1단계 8장](../00-common/08-meta-prompting.md#_4-다시-쓸-틀로-만들기) |
| 예약 작업 | 정해진 때에 ChatGPT가 알아서 하게 한다 | [이 장](#정해진-때에-알아서-—-예약-작업) |
| 데이터 분석 | 표와 숫자를 계산하고 차트로 받는다 | [이 장](#표와-숫자-맡기기-—-데이터-분석) |
| 공부 모드 | 답 대신 질문으로 이해를 돕게 한다 | [이 장](#배우는-데-쓰기-—-공부-모드) |
| 답의 모양 | 말투와 표·그림의 양을 내 일에 맞춘다 | [5장](05-memory.md#말투-정하기-—-기본-스타일-및-톤-따뜻함-내-문체-참고) |
| 확인하기 | 결과물에 따라 확인할 곳을 정해 둔다 | [1단계 9장](../00-common/09-safety.md#확인하는-네-가지-습관) |

:::

<Quiz id="ch111-difference" />

## 일을 맡기는 다섯 줄 — 결과·자료·남길 것·검토 기준·모양

총무가 회비 장부를 올리고 정리해 달라고 부탁합니다. 보기 좋은 표를 받더라도 항목 순서가 달라지면 지난달 장부와 견주기 어렵겠지요.

원하는 결과만 말하면 충분할까요? 그대로 남겨야 할 것도 알려 주는 편이 좋습니다. 항목 이름과 순서는 유지해 달라고 적는 거예요.

다 만든 뒤 무엇을 확인할지도 미리 정해 보세요. 합계를 원본과 대조해 달라는 부탁이 여기에 해당합니다. 이렇게 잘됐는지 판단할 잣대를 "검토 기준"이라고 합니다.

**일을 맡길 때는 무엇을 만들지와 함께, 무엇을 지키고 확인할지도 말해 주세요.**

::: details 자세히 읽기 (눌러서 펼치기)

질문 하나가 아니라 문서나 표 작업을 통째로 맡길 때는 [1단계 4장 「좋은 프롬프트의 5요소」](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)에 두 가지를 더 챙기세요. 하나는 수식·순서·표 구조처럼 **바꾸면 안 되는 것**입니다.[^docs] 다른 하나는 결과가 잘됐는지 판단할 **검토 기준**(review criteria)입니다.[^work] 둘을 미리 말해 두면 멀쩡한 양식이 바뀌거나, 틀린 숫자를 놓치는 일을 줄일 수 있습니다.

:::

아래처럼 다섯 줄로 적어 보세요([1단계 7장 「1. 마크다운으로 정리하기」](../00-common/07-structured-prompts.md#_1-마크다운으로-정리하기)).

- **결과**: 무엇을, 누구를 위해, 왜 만드는지
- **자료**: 참고할 파일
- **남길 것**: 바꾸면 안 되는 것
- **검토 기준**: 마지막에 무엇과 대조할지
- **모양**: 형식과 길이

```
결과: 팀장님께 올릴 이번 달 지출 요약을 만들어 줘. 다음 주 예산 회의에서 쓸 거야.
자료: 첨부한 지출 내역 파일을 써 줘.
남길 것: 항목 이름과 순서는 바꾸지 마.
검토 기준: 마지막에 합계가 원본 파일과 같은지 대조해서 알려 줘.
모양: 항목별 표 한 개와 세 줄 요약.
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드에서 만든 예시입니다. 실제 답은 서비스와 상황에 따라 달라집니다.

> | 항목 | 이번 달 금액 |
> |---|---|
> | (파일의 첫 항목) | ○○원 |
> | (파일의 둘째 항목) | ○○원 |
> | … | … |
> | 합계 | ○○원 |
>
> **세 줄 요약**
> 1. 이번 달 총지출은 ○○원입니다.
> 2. 가장 많이 쓴 항목은 (항목 이름)으로, ○○원입니다.
> 3. 다음 주 예산 회의에서는 (항목 이름) 지출을 줄일 방법을 이야기해 볼 만합니다.
>
> **합계 대조**: 표의 합계 ○○원은 원본 파일의 합계와 같습니다.

**원하는 답을 받았는지 확인해 보세요**: 항목 이름과 순서가 원본 그대로인가? 표 한 개와 세 줄 요약으로 왔나? 마지막에 합계를 대조한 결과가 있나? "같다"는 말만 믿지 말고 원본의 합계를 한 번 직접 보세요.

:::

::: details 자세히 읽기 (눌러서 펼치기)

**나눠서 시킬까요, 한꺼번에 시킬까요?** 상황에 따라 고르면 됩니다.[^split][^prompt][^aprompt]

- 중간 결과를 보고 다음 방향을 정해야 한다면 나누세요([1단계 5장 「3. 단계 나누기」](../00-common/05-prompt-patterns.md#_3-단계-나누기-—-프롬프트-체이닝)).
- 목표가 하나로 분명하다면 다섯 줄을 한 요청에 모으세요.

어느 쪽이든 꼭 필요한 자료만 붙이면 됩니다. 정보가 너무 많으면 답이 흐려질 수 있습니다.

:::

**여러 단계를 거치는 일은 어디서 멈출지 정하세요.** 처음부터 완성본을 부탁하기보다, 어느 단계에서 내가 고르거나 확인할지 정해 보세요. 단계를 작게 나누면 ChatGPT가 잘못 알아들었을 때 일찍 알아챌 수 있어, 다 만든 뒤 처음부터 고치는 일을 줄일 수 있습니다.[^academy-content]
```
이번 주 가족 나들이 준비를 도와 줘.
1. 날짜·예산·출발 지역으로 후보 세 곳을 표로 정리해 줘.
2. 이동 시간과 비용을 비교해 줘. 여기서 멈추고 내가 장소를 고를게.
3. 고른 장소로 하루 일정표를 만들어 줘.
```

**파일이 여러 개라면 초안보다 요약을 먼저 받으세요.** 어떤 내용을 읽었는지부터 말하게 하면, 필요한 파일을 빠짐없이 읽었는지 초안을 쓰기 전에 확인할 수 있습니다. Academy 강좌도 Work에 문서를 맡기기 전에 이 순서를 밟도록 안내합니다.[^academy-content]
```
아직 초안은 쓰지 마. 먼저 첨부한 파일들을 읽고, 정해진 것·아직 정하지 않은 것·빠졌거나 분명하지 않은 내용을 짧게 정리해 줘.
```

<Quiz id="ch111-five-lines" />

## 일에 맞는 도구 고르기

모임에서 쓴 영수증 사진이 다섯 장 있습니다. 날짜와 금액을 표로 옮기려는데, ChatGPT가 할 수 있는지부터 묻고 싶어집니다.

그런데 가능하다는 답을 들으면 정말 되는 걸까요? ChatGPT는 자기 시스템이 지금 어떻게 돌아가는지 볼 수 없어, 가능 여부를 틀리게 답할 수 있습니다.

이럴 때는 원하는 일을 바로 부탁하고 결과를 살펴보세요. 영수증의 날짜와 금액을 뽑아 달라고 해 보는 겁니다. 실제 결과를 원본과 견주면 내 일에 쓸 만한지 판단할 수 있어요.

**할 수 있는지 묻는 데서 그치지 말고, 직접 맡겨 본 결과로 판단하세요.**

같은 질문도 어떤 기능으로 묻느냐에 따라 결과가 달라집니다. 간단한 사실을 빨리 확인하려면 검색을, 깊이 있고 꼼꼼한 조사가 필요하면 심층 리서치를 쓰세요.[^deep] 나머지 일은 아래 표에서 골라 보세요.

| 하려는 일 | 쓸 기능 | 자세히 보기 |
|---|---|---|
| 오늘 날씨·영업시간 같은 간단한 사실 확인 | 웹 검색 | [6장 「웹 검색」](06-search.md#웹-검색-—-chatgpt가-인터넷을-찾아보게-하기) |
| 여러 자료를 비교한 긴 보고서 | 심층 리서치 | [6장 「심층 리서치」](06-search.md#심층-리서치-—-보고서를-맡기기) |
| 문서·표·발표 자료 같은 완성 파일 | Work(유료 요금제) | [7장 「Chat과 Work의 차이」](07-projects-plugins.md#chat과-work의-차이) |
| 이미 있는 Word·PowerPoint 파일 고치기 | Microsoft 추가 기능 「ChatGPT」(무료 포함) | [이 장 아래](#word·powerpoint-안에서-쓰기) |
| 어려운 계산·여러 조건이 얽힌 계획 | 추론 수준 올리기 | [2장 「추론 수준과 생각하기」](02-screen-tour.md#추론-수준과-생각하기-—-얼마나-깊이-생각할까) |
| 표·숫자 분석과 차트 | 파일 올리고 데이터 분석 | [이 장 아래](#표와-숫자-맡기기-—-데이터-분석) |
| 새로운 것 배우기 | 공부 모드 | [이 장 아래](#배우는-데-쓰기-—-공부-모드) |

::: details 자세히 읽기 (눌러서 펼치기)

**어떤 기능을 쓸 수 있는지 궁금하면 바로 시켜 보세요.** "너 이거 할 수 있어?"라고 묻는 것보다 낫습니다. ChatGPT는 자기 시스템이 지금 어떻게 돌아가는지 볼 수 없어서, 가능 여부를 물으면 틀리게 답할 수 있습니다.[^ask]
```
첨부한 영수증 사진 다섯 장에서 날짜·가게 이름·금액을 뽑아 표로 만들어 줘.
```

:::

### Word·PowerPoint 안에서 쓰기

ChatGPT 화면이 아니라 **Word·PowerPoint 프로그램 안에서** 쓰는 도구입니다. 이 프로그램을 쓰지 않는다면 건너뛰어도 됩니다.

Word·Excel·PowerPoint에서는 같은 **ChatGPT 추가 기능**을 씁니다. 추가 기능(add-in)은 프로그램 안에 붙여 쓰는 작은 기능입니다. **Microsoft 마켓플레이스**에서 「ChatGPT」를 설치하면 문서 옆 창에서 바로 고칠 수 있습니다. 마켓플레이스는 Word·PowerPoint에 붙일 추가 기능을 찾아 설치하는 곳입니다.[^word][^ppt] 회사 컴퓨터에서 설치 메뉴가 안 보이면 전산 담당자에게 물어보세요.

- Word용은 **무료(Free)를 포함한 모든 요금제**에서 쓸 수 있고, PowerPoint용은 Free·Go에서 제한적으로 쓸 수 있습니다. 회사 계정에서는 관리자가 허용해야 추가 기능이 보입니다.[^word][^ppt]
- 추가 기능 안의 대화는 ChatGPT 대화 기록과 따로 보관됩니다. 메모리와 스킬도 넘어오지 않습니다.[^word]
- **크게 고치기 전에는 사본을 저장하고, 수정 계획부터 보여 달라고 하세요.** 사본이 있으면 필요할 때 원래대로 되돌릴 수 있습니다.[^word][^ppt]

```
이 발표 자료의 3~5번 슬라이드를 한 장으로 줄이고 싶어. 바로 고치지 말고, 어떻게 합칠지 계획부터 보여 줘.
숫자와 표는 그대로 두고, 제목은 15자 안으로 써 줘.
```

<Quiz id="ch111-tools" />

## 자료를 쌓아 두고 쓰기

지난주에 모임 사람들과 갈 만한 동네 행사를 조사했습니다. 이번 주에도 부탁하려니, 지난번에 무엇을 골랐는지부터 다시 알려 줘야 할 것 같습니다.

잘 나온 답을 다음 조사에도 쓸 수 없을까요?

지난 조사에는 이미 살펴본 행사와 골라 둔 후보가 들어 있습니다. 새로 찾은 행사만 볼 때보다, 지난 결과를 함께 보면 겹치는 것이 무엇인지 비교하기 좋겠지요.

대화와 파일을 모으는 프로젝트에 그 답을 남겨 보세요. 다음에는 지난 조사부터 보고 겹치는 행사를 빼 달라고 부탁할 수 있습니다.

**잘 나온 답을 자료로 남겨 두면, 다음 일을 시작할 때 다시 쓸 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

[7장 「프로젝트」](07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에)에서 대화·파일·지침을 한 폴더에 묶는 법을 배웠습니다. 주간 조사나 글 초안처럼 **반복하는 작업**에 프로젝트를 다시 써 보세요.[^projects] 잘 나온 답까지 모아 두면 다음 작업의 자료로 쓸 수 있습니다.

:::

- **잘 나온 답은 자료로 저장하세요.** 프로젝트 대화에서 답 아래 메시지 메뉴를 열고 「프로젝트에 저장」 또는 「프로젝트 소스에 추가」를 고르면 그 답이 프로젝트의 「소스」에 들어갑니다. 메뉴 이름은 화면에 따라 다를 수 있습니다.[^projects]
- **다른 서비스의 자료도 연결할 수 있습니다.** 개인 프로젝트의 소스 영역에서 「Add sources」를 누르고 Slack 채널이나 Google Drive 파일·폴더 링크를 넣으세요.[^projects] 전에 올린 파일은 [4장 「라이브러리」](04-files-images.md#라이브러리-—-올린-파일을-모아-두는-곳)에서 다시 불러오면 됩니다.

![프로젝트 안 대화에서 답 아래 「⋯」(추가 액션)을 누른 화면. ① 「⋯」 버튼, ② 펼친 메뉴의 「프로젝트 소스에 추가」에 빨간 번호가 붙어 있다](assets/shot-project-source-marked.png)

Plus 요금제 웹 화면에서 예시 프로젝트를 찍었습니다. **빨간 번호는 아래 목록의 번호와 같은 곳을 가리킵니다.**

- ① **「⋯」(추가 액션)**: 답 바로 아래 버튼 줄의 맨 끝에 있습니다.[^screen-source]
- ② **「프로젝트 소스에 추가」**: 누르면 그 답이 프로젝트의 소스에 들어갑니다.[^screen-source]

프로젝트 지침에는 "모아 둔 자료를 먼저 보라"고 적어 두면 좋습니다.
```
이 프로젝트는 매주 우리 동네 문화 행사를 조사하는 곳이야. 새 조사를 하기 전에 「소스」에 저장된 지난 조사 결과를 먼저 보고,
지난주와 겹치는 행사는 빼고 새로 생긴 것만 표로 정리해 줘.
```

<Quiz id="ch111-sources" />

## 반복하는 일은 틀로 — 지침·템플릿·스킬

모임이 끝날 때마다 같은 설명을 적습니다. 제목은 그대로 두고, 표의 칸도 유지하고, 날짜와 내용만 바꿔 달라는 부탁입니다.

이 설명을 매번 새로 써야 할까요? 자주 쓰는 부탁은 프로젝트 지침에 넣어 두는 것부터 시작해 보세요.

예시 파일의 모양까지 되풀이해 쓰고 싶다면 템플릿을 살펴볼 수 있습니다. 예시 파일과 다시 쓸 지침을 함께 둔 것으로, 유료 요금제의 웹 Work에서 만듭니다. 작업 방식을 담아 다시 쓰거나 나누는 스킬은 도움말 기준 회사·학교 요금제에서 쓸 수 있습니다.

**같은 부탁을 되풀이한다면, 매번 설명할 내용을 한 번 정리해 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

어떤 일부터 틀로 만들면 좋을지는 [1단계 11장 「처음 연습할 일 고르기」](../00-common/11-expert.md#처음-연습할-일-고르기)를 보세요.

같은 일을 자주 한다면 매번 쓸 틀을 만들어 두세요. 먼저 [1단계 8장 「4. 다시 쓸 틀로 만들기」](../00-common/08-meta-prompting.md#_4-다시-쓸-틀로-만들기)의 틀을 [7장처럼 프로젝트 지침에 넣어 보세요](07-projects-plugins.md#다시-쓸-틀을-프로젝트에-넣기). 그다음에는 템플릿과 스킬을 써 볼 수 있습니다.[^docs][^skills]

:::

| 이름 | 무엇인가 | 쓸 수 있는 곳 |
|---|---|---|
| 참조 파일 | 이번 한 번만 보여 주는 예시 파일 | 모든 대화 |
| 템플릿(template) | 예시 파일과 다시 쓸 지침. 만든 사람 혼자 사용 | 웹의 Work(유료 요금제) |
| 스킬(skill) | 지침·예시를 담아 다시 쓰거나 나눌 수 있는 작업 방식 | 도움말 기준 Business·Enterprise·Edu 등 회사·학교 요금제 |
| 플러그인(plugin) | 스킬과 앱 연결을 묶은 꾸러미 | [7장 「플러그인」](07-projects-plugins.md#플러그인-—-다른-서비스와-작업-방식을-더하기) |

> 템플릿은 유료 요금제의 Work에서, 스킬은 주로 회사·학교 요금제에서 씁니다. 해당하지 않는다면 아래는 읽어만 두고, 위처럼 프로젝트 지침에 틀을 넣는 것부터 해 보세요.

**템플릿은 웹의 Work에서 만듭니다.** 입력창에 `@Template-Creator` 를 입력하고, 참고할 파일 한 개(Word·Excel·PowerPoint 파일 또는 구글 문서 링크)를 붙이세요. 이어서 그대로 둘 것, 바꿀 것, 매번 넣을 정보를 설명하면 됩니다. 템플릿이 만들어지면 「설치」를 누르세요.[^docs]
```
@Template-Creator 첨부한 주간 보고 파일로 템플릿을 만들어 줘.
남길 것: 제목 줄, 표의 세 칸(완료 / 진행 중 / 다음 주 계획), 글꼴과 색.
바꿀 것: 표 안의 내용과 날짜.
매번 넣을 정보: 그 주의 업무 메모.
```

만든 템플릿을 쓸 때는 입력창에 `@Documents`(문서)·`@Spreadsheets`(표)·`@Presentations`(발표 자료) 중 하나를 입력하세요. 만든 템플릿을 모아 보여 주는 갤러리가 열리면 「Use template」(템플릿 사용)을 고릅니다. 고르기만 해서는 작업이 시작되지 않으니, 이어서 이번에 넣을 내용을 적어 보내세요.[^docs]

프로젝트 지침을 쓸 때는 아래 요령을 참고해 보세요. 원래는 OpenAI가 맞춤형 GPT 지침에 권하는 방법입니다.[^gpt-make] 프로젝트 지침에도 도움이 된다고 보는 것은 이 가이드의 해석입니다.

| 요령 | 예 |
|---|---|
| "하지 마"보다 "이렇게 해 줘"를 구체적으로 쓰기 | "길게 쓰지 마" 대신 "세 줄로 써 줘" |
| 참고 파일은 **자료**, 규칙·말투는 **지침**에 넣기 | 회사 양식은 파일로, "표는 세 칸"은 지침으로 |
| 답이 아쉬우면 기능을 더하기 전에 지침을 다듬고 좋은 예시 하나 넣기 | "이런 메모가 오면 → 이렇게 정리" 예시 한 쌍 |

**스킬**은 옆 메뉴 「플러그인」 → 「스킬」 탭 → 「만들기」에서 만듭니다. 여기서 「채팅으로 만들기」 등을 고르면 됩니다.[^skills] 다만 도움말에는 스킬을 **Business·Enterprise·Healthcare·Edu 요금제**에서 쓸 수 있다고 나옵니다. 개인 요금제 화면에도 「스킬」 탭이 보일 수 있으니, 실제로 쓸 수 있는지는 내 화면에서 확인하세요.

남이 만든 스킬 파일을 올릴 때는 믿을 만한 곳에서 만들었는지 먼저 살펴보세요. 자동 검사가 있어도 직접 확인할 필요가 있습니다.[^skills]

::: details 자세히 읽기 (눌러서 펼치기)

**스킬은 언제 만들까요?** 같은 부탁을 같은 기준으로 되풀이하고 있다면 만들어 볼 만합니다. 아직 만들기 이른 경우는 [1단계 11장 「반복하는 일은 쌓아 두기」](../00-common/11-expert.md#반복하는-일은-쌓아-두기)에 있습니다.[^academy-content]

:::

<Quiz id="ch111-templates" />

## 정해진 때에 알아서 — 예약 작업

금요일마다 구청 홈페이지에서 새 행사를 찾아봅니다. 모임 준비가 바쁜 주에는 확인할 때를 놓치기도 해요.

정해진 때에 요약을 받아 보면 어떨까요? 이런 일을 맡기는 기능이 예약 작업입니다. 다만 예약하기 전에 같은 부탁을 직접 몇 번 해 보세요.

찾은 행사에 날짜가 없으면 어떻게 적을지도 미리 정해 두면 좋습니다. 「확인 필요」라고 표시하게 해 두면, 요약을 받은 뒤 내가 더 알아볼 곳을 찾기 쉽겠지요.

**예약하기 전에는 직접 시험하고, 정보가 없을 때 어떻게 할지도 정해 주세요.**

ChatGPT가 정해 둔 때에 알아서 일을 하게 하는 기능을 **예약 작업**(scheduled tasks)이라고 합니다. 한 번만 실행하거나 반복해서 실행할 수 있고, 무언가가 바뀌는지 지켜보다가 알려 주게 할 수도 있습니다.[^tasks] 만들 때는 대화에서 평소처럼 부탁하면 됩니다.
```
매주 월요일 아침 8시에, 이번 주 서울 날씨 예보를 요일별 한 줄로 정리해서 알려 줘.
```

만든 작업은 옆 메뉴 「예약」에서 확인하거나 고칠 수 있습니다. 일시 중지하거나 지우는 것도 여기서 합니다.[^tasks][^scheduled-name] 설정 → 「알림」 → 「작업 관리」나 대화의 •••(더보기) → 「예약 작업 보기」로도 열 수 있습니다.[^tasks]

설정 → 「알림」에서 푸시(휴대폰 화면 위에 뜨는 알림)로 받을지 이메일로 받을지 고르세요. 휴대폰 푸시를 받으려면 휴대폰 앱에서 작업을 만들면 됩니다.[^tasks]

![옆 메뉴 「예약」 화면. 위에 「작업 예약하기」 입력창, 그 아래 만든 작업 한 줄(일시 중지·편집·••• 버튼), 그 아래 「추천」 작업 목록이 있다](assets/shot-29-scheduled.png)

*작업 이름을 예시로 바꾼 화면입니다. 작업 줄 왼쪽에 일시 중지, 오른쪽에 편집과 ••• 버튼이 있습니다.*[^screen-scheduled] 위쪽 「작업 예약하기」 칸에 부탁을 바로 적어 만들 수도 있습니다.

무료(Free) 요금제에서는 하루 한 번까지만 실행되며, 위 예시처럼 정확한 시각을 정할 수는 없습니다.[^tasks]

::: details 요금제별 작업 수와 실행 조건 (눌러서 펼치기)

- 동시에 켜 둘 수 있는 작업 수는 Free·Go 3개, Plus 5개, Business·Edu 10개, Pro·Enterprise 15개입니다. 이 숫자는 바뀔 수 있습니다(확인일 2026-10-24).[^tasks]
- Free에서는 시간을 아침·오후·밤처럼 넓게만 정할 수 있습니다. 정확한 시각을 정하거나 매시간 실행하려면 유료 요금제가 필요합니다.[^tasks]
- 새 메일이 오면 반응하는 식의 **앱 이벤트 작업**은 Work에서 만듭니다. Free·Go에서는 쓸 수 없습니다.[^tasks]

:::

몇 가지 주의할 점도 있습니다.[^tasks]

- **프로젝트 안에서 만든 작업은 그 프로젝트의 파일을 읽지 못합니다.** 파일 내용이 필요하면 지시문에 직접 적어 주세요.
- 음성 대화·맞춤형 GPT·[잠긴 대화](03-chats.md#남이-못-열게-—-잠긴-대화)에서는 예약 작업을 만들 수 없습니다.
- 작업을 공유 링크로 나누면 받는 사람에게 지시문이 그대로 보입니다. 건강·금융 정보나 비밀번호는 넣지 마세요. 공유하더라도 내가 연결해 둔 앱(예: Slack)의 연결이나 권한까지 넘어가지는 않습니다.[^slack]
- 연결한 앱으로 메일을 보내거나 파일을 바꾸는 작업은 **내가 승인할 때까지 멈춰** 있을 수 있습니다. 결과가 오지 않으면 옆 메뉴 「예약」에서 승인을 기다리는 중인지 확인해 보세요.[^apps-trouble]

**어떤 일을 예약하면 좋을까요?** 결과를 받아 보고 내가 판단할 수 있는 일에 써 보세요. 정기적으로 확인하거나 지켜볼 내용을 정해, 요약해서 알려 달라고 하면 됩니다. 보내기·게시·삭제·승인처럼 다른 곳에 영향을 주거나 되돌리기 어려운 일은 조심하세요.[^academy-content]

**예약하기 전에 직접 몇 번 시켜 보세요.** 같은 부탁을 직접 보내면서 프롬프트와 자료를 다듬고, 결과가 믿을 만해졌을 때 예약하세요. 지시문에는 다음 내용을 적어 둡니다.[^academy-content]

- 어떤 자료를 볼지
- 무엇을 만들지
- 정보가 없으면 어떻게 할지
- 무엇은 내가 확인할지

이 가이드에서 만든 예시입니다.
```
매주 금요일 오후 5시에, 우리 구청 홈페이지 공지사항에서 이번 주에 새로 올라온 행사와 접수 일정을 찾아 표로 정리해 줘.
날짜가 분명하지 않은 것은 지어내지 말고 「확인 필요」라고 적고, 출처 링크를 붙여 줘. 신청이나 글 올리기는 하지 마.
```

<Quiz id="ch111-scheduled" />

## 표와 숫자 맡기기 — 데이터 분석

회비 장부를 열어 보니 다과비가 두 줄에 적혀 있습니다. 두 번 산 것인지, 실수로 두 번 적은 것인지부터 알아봐야겠지요.

이대로 합계부터 구하면 어떨까요? 계산이 맞아도 장부가 잘못돼 있으면 결과를 그대로 쓰기 어렵습니다.

파일의 첫 줄에는 날짜·품목·금액처럼 열 이름을 적고, 한 줄에는 한 건씩 담아 보세요. 표 중간의 빈 줄도 없애 두면 좋습니다. 올린 뒤에는 빈 값이나 중복처럼 이상한 곳부터 찾아 달라고 부탁합니다.

**숫자를 계산하기 전에, 계산에 쓸 장부부터 확인하세요.**

**데이터 분석**(data analysis)은 따로 켜는 메뉴가 없습니다. [4장 「사진·파일 올리기」](04-files-images.md#사진·파일-올리기)처럼 엑셀이나 CSV 파일을 올리고 궁금한 것을 물어보세요. ChatGPT가 요약·표·차트를 만들고, 필요하면 Python(파이썬, 계산용 프로그래밍 언어)으로 직접 계산합니다.[^data]

::: details 자세히 읽기 (눌러서 펼치기)

정확한 결과를 받으려면 **올리기 전에 파일부터 정리하세요.**[^data]

- 첫 줄에는 「날짜 / 품목 / 수량 / 금액」처럼 알아보기 쉬운 열 이름을 적습니다.
- 한 줄에는 한 건만 적습니다.
- 한 시트에 표를 여러 개 두거나 중간에 빈 줄을 넣지 않습니다.

:::

파일을 올린 뒤에는 바로 합계를 묻기보다 **데이터에 문제가 없는지부터** 확인하게 하세요. OpenAI도 이 질문으로 분석을 시작하라고 권합니다. 그다음에는 **계산 방법을 직접 정해 주세요.** ChatGPT가 처음 고른 계산 방법이나 차트가 내 뜻과 다를 수 있기 때문입니다.[^data]
```
이 데이터에 흔한 문제(빈 값, 튀는 값, 중복, 날짜·숫자 형식 오류)가 있는지 먼저 확인해 줘.
문제가 없으면 「금액」 열을 품목별로 더해서 큰 순서로 표를 만들고, 막대 차트로 보여 줘.
계산에 쓴 방법과 가정도 한 줄씩 적어 줘.
```

- 도움말에는 막대·선·원·산점도 차트에서 「대화형 차트로 전환」을 눌러 직접 조작할 수 있다고 나옵니다. 다만 2026-10-28 화면에서는 이 버튼 대신 「차트 다운로드」「차트 펼치기」만 보였습니다.[^screen-data] 결과 표를 펼쳐 필요한 칸만 고른 뒤 다시 물을 수도 있습니다. 표는 CSV(엑셀에서 열리는 쉼표 구분 파일)로 내려받습니다([1단계 7장 「3. 엑셀로 옮길 때는 표로 받기」](../00-common/07-structured-prompts.md#_3-엑셀로-옮길-때는-표로-받기)도 참고).[^data]
- **한계**: 분석용 Python은 인터넷에 접속하지 못합니다. 스캔한 PDF나 사진 속 표의 숫자는 정확하지 않을 수 있습니다. 큰 파일은 일부만 볼 수 있으니 분석할 시트나 범위를 정해 주세요.[^data]

::: details 자세히 읽기 (눌러서 펼치기)

[이어지는 과제](../00-common/practice-kit.md)의 가짜 회비 장부(fees.csv)를 올려 위 프롬프트를 그대로 보내 봤습니다. ChatGPT는 금액이 빈 줄과 두 번 적힌 줄을 찾아냈습니다. 그리고 "문제가 없으면"이라는 조건에 따라 차트를 그리기 전에 멈추고 확인을 요청했습니다.

![데이터 점검 결과 표. 빈 값 1건(안내 문자 발송), 중복 1쌍(다과 32,500원), 튀는 값 확인 필요, 날짜 형식 정상, 숫자 형식 1건이 정리되어 있고, 아래에 계산 방법과 가정이 적혀 있다](assets/shot-30-data-check.png)

"다과는 실수로 두 번 적은 거야"라고 알려 주자 항목별 지출을 막대 차트로 그렸습니다. 그 아래 표에는 수입 210,000원, 지출 114,300원, 남은 돈 95,700원을 정리했습니다. 손으로 더한 값과 같았습니다.

:::

**차트의 한글이 네모(□)로 깨지면** 그 사실을 말하고 다시 그려 달라고 하세요. 처음 받은 차트에서도 항목 이름이 네모로 깨져 있었습니다. "한글이 제대로 보이게 다시 그려 줘"라고 하자 글자가 제대로 보이는 차트로 다시 그렸습니다.[^screen-data]

![처음 받은 항목별 지출 막대 차트. 숫자는 보이지만 항목 이름과 제목 같은 한글이 네모로 깨져 있다](assets/shot-30-data-chart-broken.png)

![다시 그린 항목별 지출 막대 차트. 현수막 제작 45,000원, 다과 32,500원, 세미나실 대관 20,000원, 11월 책 구입 16,800원이고 아래에 총 지출 114,300원이 있다](assets/shot-30-data-chart.png)

*화면을 찍은 뒤 대화와 올린 파일은 지웠습니다. 대화를 지워도 올린 파일은 라이브러리에 남아 있어 따로 지웠습니다([4장](04-files-images.md#라이브러리-—-올린-파일을-모아-두는-곳)).*

<Quiz id="ch111-data" />

## 배우는 데 쓰기 — 공부 모드

모임에서 읽을 책에 전기 회로 이야기가 나옵니다. 설명을 읽을 때는 알 것 같은데, 직렬과 병렬의 차이를 말하려니 막힙니다.

설명을 한 번 더 읽으면 될까요? 이번에는 질문을 하나씩 받고 직접 답해 보는 방법도 있습니다.

공부 모드는 질문과 단계별 설명으로 이해를 돕는 방식입니다. 내가 어디까지 알고 무엇이 헷갈리는지 먼저 알려 주세요. 답을 바로 알려 준다면 힌트만 달라고 다시 부탁할 수 있어요.

모임 프로젝트 안에서는 켤 수 없으니 일반 대화에서 시작하세요.

**설명을 읽을 때는 알 것 같아도, 직접 답해 보면 어디서 막히는지 알 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**공부 모드**(study mode)는 답을 바로 주기보다 이해하도록 도와주는 방식입니다. 질문을 던지고 단계별로 설명하면서, 이해했는지 확인해 가며 진행합니다. **모든 요금제**에서 웹·iOS·Android로 쓸 수 있습니다.[^study]

:::

웹에서는 입력창에 `@study` 를 입력하고 제안 목록의 「공부하기」를 고르세요. + 버튼을 누르고 `study` 로 검색해 골라도 되고, `chatgpt.com/studymode` 로 바로 가도 됩니다.[^study] 공부 모드는 일반 대화에서 켜세요. [임시 채팅](03-chats.md#기록-남기지-않기-—-임시-채팅), 맞춤형 GPT, 프로젝트에서는 켤 수 없습니다.[^study]

![입력창에 @study 를 입력하자 아래에 「공부하기 — 새로운 개념을 배워보세요」 제안이 뜬 화면](assets/shot-31-study-mention.png)

*제안 목록에는 「공부하기」로 보입니다. 아직 메시지를 보내기 전이라 아무것도 시작되지 않은 화면입니다.*[^screen-study]

첫 메시지에 아래 내용을 넣으면 공부 모드가 더 잘 도와줄 수 있습니다.[^study]

- 내 수준
- 과목과 정확한 주제
- 하려는 것
- 이미 아는 것
- 시험 날짜·형식
- 자료

```
20분 동안 이 주제를 복습하려고 해. 주제는 중학교 2학년 과학의 「전기 회로」야.
옴의 법칙은 들어 봤지만 직렬과 병렬이 헷갈려. 다음 주 화요일에 객관식 시험이 있어.
가장 중요한 개념부터 짧게 알려 주고, 한 번에 한 문제씩 내서 내 답을 확인해 줘.
```

공부 모드도 틀릴 수 있습니다. 또 가끔은 답을 바로 알려 주기도 하는데, 그럴 때는 "힌트만 줘", "한 문제씩 내 줘"라고 다시 부탁하세요. 숙제·시험·건강·법률·돈 문제처럼 중요한 내용은 꼭 따로 확인하세요.[^study]

복습 자료를 만들어 달라고 할 수도 있습니다. 퀴즈나 플래시카드(앞면에 질문, 뒷면에 답이 있는 암기 카드)로 부탁해 보세요.[^study] 플래시카드 기능으로 만든 카드는 라이브러리에 자동으로 저장됩니다. 카드 내용은 원래 노트와 대조해 보세요.[^study]

::: details 자세히 읽기 (눌러서 펼치기)

공부 모드를 켜지 않고 설명을 부탁할 때 쓸 프롬프트는 [프롬프트 모음 「공부·설명 듣기」](../00-common/prompt-library.md#공부·설명-듣기)에 있습니다.

:::

<Quiz id="ch111-study" />

## 답의 모양을 내 일에 맞추기

다음 모임을 알릴 짧은 글이 필요한데 답에 표와 그림이 많이 섞여 있습니다. 내용은 쓸 만해도 필요한 문장을 찾느라 눈이 바쁩니다.

답의 모양도 조금 단순하게 바꿀 수 있을까요?

모임 장소를 비교할 때는 표가 편하지만, 단체 대화방에 보낼 안내문은 짧은 문장이 더 편할 수 있습니다. 같은 내용이어도 어디에 쓸지에 따라 읽기 좋은 모양이 달라지는 거예요.

늘 비슷한 형식으로 쓴다면 매번 말하지 않아도 되게, 원하는 형식을 미리 알려 두는 방법도 있습니다. 아래에서 내게 필요한 설정을 골라 보세요.

**답의 모양은 내가 읽고 쓰기 편한 쪽으로 맞춰 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

[5장 「말투 정하기」](05-memory.md#말투-정하기-—-기본-스타일-및-톤-따뜻함-내-문체-참고)에서 기본 스타일과 「따뜻함」을 살펴봤습니다. 여기서는 답의 모양을 내 일에 맞게 다듬는 방법 네 가지를 알아봅니다. 만든 이미지를 고치는 법은 [4장 「이미지 만들기」](04-files-images.md#이미지-만들기)에 있습니다.

:::

![개인 맞춤 설정 화면. 맨 아래 ⑤ 「기본 스타일 및 톤」과 ⑥ 「따뜻함」 선택 버튼을 본다. 특성은 이 자리에서 조절한다](assets/shot-06-personalization-marked.png)

- **특성**(characteristics)은 따뜻함·열정·머리글과 목록·이모지를 "더(+)" 또는 "덜(–)" 쪽으로 조금씩 조절하는 설정입니다. 설정 → 「개인 맞춤 설정」에서 바꾸면 현재 채팅과 앞으로 시작할 새 채팅에 적용됩니다.[^char] 2026-10-23 화면에서는 「따뜻함」(위 그림 ⑥)만 확인했습니다. 다른 항목은 내 화면에서 찾아보세요.
- **표·그림이 너무 많으면 줄일 수 있습니다.** 최신 모델은 답에 표·버튼·차트를 섞어 보여 주기도 합니다. 웹 설정의 개인 맞춤 설정에서 「Layout and Visuals」를 「Simple」로 바꿔 보세요. 도움말에 나온 영어 이름이며, 한국어 화면 이름은 확인하지 못했습니다. 설정을 바꿔도 일부는 나올 수 있습니다.[^ui]
- **늘 원하는 형식은 지침에 적어 두세요.** "답은 짧게", "선택지를 비교할 때는 표로" 같은 요청을 [5장 「사용자 지정 지침」](05-memory.md#사용자-지정-지침-—-늘-지켜-줬으면-하는-것)에 넣으면 됩니다.[^ui]
- **답 안에서 바로 고칠 수도 있습니다.** 메일·문자 초안은 답 속에서 바로 고칠 수 있는 글 상자로 나올 때가 있습니다. 이것을 글쓰기 블록(writing block)이라고 합니다. 그 자리에서 직접 고치거나, 일부만 골라 고쳐 달라고 해 보세요. 수정한 내용은 대화에 저장되며, 다음 질문에 답할 때 참고합니다.[^blocks]
```
방금 쓴 메일 초안에서 두 번째 문단만 더 짧고 정중하게 고쳐 줘. 나머지는 그대로 둬.
```

<Quiz id="ch111-shape" />

## 믿기 전에 확인하기

회비 정리표가 깔끔하게 나왔습니다. 이제 모임 사람들에게 보내면 될까요?

잠깐, 남은 돈을 어떻게 구했는지부터 살펴보세요. 수입과 지출을 제대로 나눴는지, 비어 있는 금액을 어떻게 처리했는지에 따라 결과가 달라질 수 있습니다.

계산 방법과 가정을 보여 달라고 부탁하고, 계산에 쓴 코드도 함께 확인하세요. 코드는 컴퓨터에 계산을 시키는 명령입니다. 합계는 원본 장부와 직접 대조해 봅니다.

보기 좋은 표만으로는 숫자가 맞는지 알 수 없습니다.

**결과를 쓰기 전에는 답뿐 아니라, 그 답을 만든 방법도 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

얼마나 꼼꼼히 볼지, 어느 단계에서 볼지는 [1단계 11장 「일의 무게만큼 확인하기」](../00-common/11-expert.md#일의-무게만큼-확인하기)에서 배웁니다. 여기서는 ChatGPT가 만든 결과에 따라 무엇을 확인할지 살펴봅니다.

:::

결과물마다 확인할 부분이 다릅니다.

| 결과물 | 확인할 곳 |
|---|---|
| 데이터 분석 | 계산 방법·코드·가정. 방법이 중요하면 보여 달라고 하거나 바꿔 달라고 요청[^data] |
| 심층 리서치 보고서 | 인용과 출처 링크를 직접 확인([6장 「출처 확인하는 습관」](06-search.md#출처-확인하는-습관))[^deep] |
| Work가 만든 파일 | 공유하기 전에 내용·레이아웃·수식·차트 확인[^docs] |
| Work가 웹사이트에서 한 일 | 결과와 출처 확인. 중요한 행동은 승인 화면에서 직접 선택[^work] |
| 연결한 앱에서 찾은 파일 | 파일 **이름**을 찾아도 **내용**까지 읽었다고 볼 수 없음. 중요한 파일은 링크를 직접 붙여 읽도록 요청[^drive] |
| 연결한 앱으로 보낸 메일·메시지 | 작업이 멈추거나 결과가 애매하면 다시 시키기 전에 보낸편지함과 받는 곳을 직접 확인. 같은 메일이 두 번 나갈 수 있음[^apps-trouble] |

**링크도 조심해서 보세요.** ChatGPT가 만든 링크에는 제3자가 거짓 정보나 나쁜 지시를 끼워 넣었을 수 있습니다.[^links] 숨은 지시가 어떻게 작동하는지는 [1단계 9장 「4. 숨은 지시」](../00-common/09-safety.md#_4-숨은-지시-—-프롬프트-인젝션)에 있습니다. 잘 모르는 분야라면 마지막에 이렇게 덧붙여 보세요.
```
방금 답에서 내가 따로 확인해야 할 부분을 표시하고, 확인할 곳(공식 기관이나 원문)을 알려 줘.
```

<Quiz id="ch111-verify" />

## 더 배우려면 — OpenAI Academy

회비 정리를 한 번 해 보니 다음에는 더 수월하게 맡기고 싶어집니다. 설명을 조금씩 찾아 읽는 대신, 순서대로 연습할 곳은 없을까요?

OpenAI가 만든 무료 온라인 강좌인 OpenAI Academy가 있습니다. ChatGPT 계정이 있으면 자기 속도에 맞춰 들을 수 있어요. 진도가 저장되니 한 번에 끝내지 않아도 됩니다.

아래 세 강좌의 본문은 영어입니다. 모임 안내문이나 회비 정리처럼 연습할 실제 일 하나를 준비하고, 옆에 ChatGPT를 열어 따라 해 보세요.

**더 배우고 싶다면, 실제로 해야 할 일 하나를 가지고 강좌를 따라가 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**OpenAI Academy**는 OpenAI가 만든 **무료 온라인 강좌**입니다. ChatGPT 계정이 있으면 누구나 자기 속도에 맞춰 들을 수 있습니다.[^academy] 강좌 페이지에서 「Enroll now」(등록)를 누르면 본문이 열립니다. 진도는 자동으로 저장되니 한 번에 다 듣지 않아도 됩니다. 아래 세 강좌의 본문은 **영어**입니다(2026-10-26 확인).[^academy-courses]

:::

일에 쓰는 법을 다루는 강좌는 세 개입니다. 뒤의 두 강좌는 앞 강좌를 먼저 듣도록 권합니다. 아래 수강 시간은 강좌 페이지에 나온 안내를 따랐으며, 바뀔 수 있습니다.[^academy-courses]

| 강좌 | 시간·수준 | 다루는 것 | 준비물 |
|---|---|---|---|
| **AI Foundations** | 약 70분, 입문 | AI·LLM의 개념, 분명한 지시, 맥락 주기, 결과 검토, 책임 있게 쓰기 | ChatGPT 계정, 연습할 실제 일 하나. 기술 지식은 필요 없음 |
| **Applied AI Foundations** | 약 80분, 중급 | 한 번의 질문을 **반복해 쓰는 작업 순서**(워크플로)로 바꾸기, 추론 모델(답하기 전에 더 오래 생각하는 모델) 고르기, 검토 지점, 스킬 | ChatGPT 계정, 연습할 실제 일 하나. AI Foundations 먼저 수강 권장 |
| **Agents and Workflows** | 약 90분, 중급 | [Work](07-projects-plugins.md#chat과-work의-차이)에 일 맡기기, 결과 검토, 스킬·예약 작업으로 다시 쓰기 | ChatGPT 계정, 연습할 실제 일 하나, 일을 맡기는 기능(원문 "agent capabilities", 강좌에서는 Work)을 쓸 수 있는 계정. 앞 두 강좌 먼저 수강 권장 |

:::: details 자세히 읽기 (눌러서 펼치기)

각 강좌를 끝까지 듣고 **시험(Assessment)에서 80% 이상** 받으면 이메일로 **배지**를 받습니다.[^academy-courses] 도움말에는 이 배지가 자격증은 아니라고 나옵니다.[^academy] 이 가이드의 [인증 시험](../00-common/certificate.md)도 같은 성격의 학습 배지입니다.

### 강좌에서 배우는 틀 — 이 가이드와 비교

세 강좌에는 이 가이드에서 배운 내용이 다른 이름으로 나옵니다. 예를 들어 강좌의 **CLEAR**는 답을 받은 뒤 "다 답했나? 앞뒤가 맞나?"처럼 스스로 묻는 확인 질문입니다. 이 가이드의 확인 습관과 같은 생각입니다.[^academy-content]

강좌를 들을 생각이 없다면 아래 상자는 건너뛰어도 됩니다. 강좌를 들을 때 펼쳐 보면, 낯선 용어가 이 가이드의 어느 장과 연결되는지 알 수 있습니다.

::: details 강좌 용어와 이 가이드의 장 짝짓기 (눌러서 펼치기)

강좌에서 쓰는 이름은 영어 원문 그대로 적었습니다.

- **Task·Context·Expectation** (AI Foundations): 할 일, 배경(누구를 위한 일인지, 왜 필요한지), 답의 모양(형식·길이·말투)을 정해서 부탁합니다. [1단계 4장 「좋은 프롬프트의 5요소」](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)와 같은 생각입니다.
- **CLEAR** (AI Foundations): 답을 받으면 스스로 묻습니다. 다 답했나(Complete)? 앞뒤가 맞나(Logical)? 근거가 있나(Evidence)? 읽을 사람에게 맞나(Audience)? 주제에서 벗어나지 않았나(Relevant)? [1단계 9장 「확인하는 네 가지 습관」](../00-common/09-safety.md#확인하는-네-가지-습관)과 [1단계 11장 「일의 무게만큼 확인하기」](../00-common/11-expert.md#일의-무게만큼-확인하기)를 함께 보세요.
- **"Use ChatGPT as the workspace, not the source of truth."** (AI Foundations): ChatGPT를 작업하는 곳으로 쓰되, 그 답만 보고 사실이라고 판단하지 말라는 뜻입니다. 최신 사실·정책·가격·날짜가 필요하면 믿을 만한 자료를 찾아보거나 검색으로 먼저 확인하고, ChatGPT에는 그 자료를 정리하게 하세요. [6장 「웹 검색」](06-search.md#웹-검색-—-chatgpt가-인터넷을-찾아보게-하기)으로 이어집니다.
- **워크플로의 다섯 부분** (Applied AI Foundations): 목표·맥락·단계·검토 지점·결과물을 정합니다. 한 번에 전부 시키기보다 단계마다 확인하며 진행합니다. 이 장의 [「일을 맡기는 다섯 줄」](#일을-맡기는-다섯-줄-—-결과·자료·남길-것·검토-기준·모양)과 [1단계 5장 「3. 단계 나누기」](../00-common/05-prompt-patterns.md#_3-단계-나누기-—-프롬프트-체이닝)를 보세요.
- **워크플로 노트** (Applied AI Foundations): 작업이 길어지면 ChatGPT가 처음 목표나 조건을 놓칠 수 있습니다. 목표, 결정한 내용, 지킬 조건, 확인할 지점을 짧은 메모 하나에 적어 두세요. 다음 단계에서 이 메모를 다시 보여 주면 앞서 정한 내용을 이어 갈 수 있습니다. 메모를 [7장 「프로젝트」](07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에)의 파일로 두고 내용이 달라질 때마다 고쳐 두는 것은 이 가이드의 제안입니다.
- **에이전트에게 일 맡기기** (Agents and Workflows): 무엇을 만들지, 어떤 자료를 쓸지, 하지 말아야 할 것(보내지 않기, 날짜·담당자 지어내지 않기 등), 결과의 모양, 내가 확인할 것을 미리 적습니다. 이 장의 [「일을 맡기는 다섯 줄」](#일을-맡기는-다섯-줄-—-결과·자료·남길-것·검토-기준·모양)과 거의 같습니다.
- **기능 고르는 규칙** (Agents and Workflows): 많은 경우에는 분명한 프롬프트 하나면 충분합니다. 다른 서비스의 자료가 필요하면 플러그인, 같은 일이 반복되면 스킬, 같은 확인을 정해진 때마다 하려면 예약 작업을 씁니다. [「반복하는 일은 틀로」](#반복하는-일은-틀로-—-지침·템플릿·스킬)와 [「정해진 때에 알아서」](#정해진-때에-알아서-—-예약-작업)를 보세요.

:::

강좌에는 직접 해 보는 활동이 많으니, 옆 탭에 ChatGPT를 열어 두고 들으면서 따라 해 보세요. 강좌에서는 휴대폰보다 컴퓨터로 수강하기를 권합니다.[^academy-content]

::::

### 무료로 볼 수 있는 공개 자료

Academy 강좌는 ChatGPT 계정으로 로그인해야 들을 수 있습니다. 아래 자료는 **무료**이고 소개 페이지도 로그인 없이 열 수 있지만, 실제로 강의를 들으려면 가입해야 하는 곳도 있습니다(부스트코스는 수강 신청이 필요). 모두 2026-10-25에 공식 페이지를 직접 열어 확인했습니다.

| 자료 | 만든 곳 | 언어·분량 | 이런 분께 |
|---|---|---|---|
| [Introduction to Prompt Engineering](https://academy.openai.com/public/videos/introduction-to-prompt-engineering-2025-02-13) (영상) | OpenAI Academy | 영어 | 이 가이드 1단계의 프롬프트 작성법을 OpenAI 영상으로 복습하고 싶은 분. 다음 편은 [Advanced Prompt Engineering](https://academy.openai.com/public/videos/advanced-prompt-engineering-2025-02-13)[^academy-public] |
| [ChatGPT fundamentals](https://academy.openai.com/public/clubs/work-users-ynjqu/resources/chatgpt-basics) (글) | OpenAI Academy | 영어 | ChatGPT 기초를 OpenAI가 직접 정리한 글로 다시 보고 싶은 분[^academy-public] |
| [ChatGPT Prompt Engineering for Developers](https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/) | DeepLearning.AI. OpenAI 직원(Isa Fulford)과 앤드루 응(Andrew Ng)이 함께 강의 | 영어, 1시간 40분 | 개발자용 프롬프트 강좌가 궁금한 분. **파이썬**(프로그래밍 언어의 하나) 기초가 필요하며, 무료 수강은 "학습 플랫폼 베타(정식 출시 전 시험 운영) 기간 한정"이라고 안내하므로 지금도 무료인지 페이지에서 확인[^dlai] |
| [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (GitHub — 자료를 올려 두는 사이트) | Microsoft | 21강, **한국어 번역 있음**([한국어판](https://github.com/microsoft/generative-ai-for-beginners/tree/main/translations/ko)) | 생성형 AI 앱 만들기에 관심 있는 분. 개념을 설명하는 「Learn」부터 읽기 권장(「Build」에는 코드 예시 포함)[^msgenai] |
| [AI로 배우는 단계별 기획서 작성법](https://www.boostcourse.org/aix210) | 부스트코스 | **한국어**, 강의 3개와 실습 과제 | AI로 기획서 쓰는 법을 한국어로 배우고 싶은 분. 수강 신청(회원 가입) 필요[^boost] |

영어 자료는 크롬 같은 브라우저의 번역 기능으로 읽어 보세요. 페이지에서 마우스 오른쪽 버튼을 누르고 「한국어로 번역」을 고르면 됩니다.

ChatGPT가 어떻게 만들어지고 어떻게 쓰는지 설명하는 Andrej Karpathy의 유명한 영상들은 [1단계 1장 「영상으로 더 보기」](../00-common/01-what-is-llm.md#영상으로-더-보기)와 [1단계 3장 「영상으로 더 보기」](../00-common/03-why-learn.md#영상으로-더-보기)에 모아 두었습니다.

Coursera의 유명 강좌 두 개는 돈을 내야 강의 자료를 볼 수 있어 이 무료 목록에서 뺐습니다.[^coursera]

<Quiz id="ch111-academy" />

## 직접 해 보기

1. 날짜·품목·수량·금액을 예시로 만들어 메모장에 10줄쯤 적고 CSV로 저장하세요. ChatGPT에 올려 "흔한 문제가 있는지 먼저 확인해 줘"라고 보낸 뒤, 품목별 합계를 막대 차트로 받아 보세요. 계산 방법과 가정도 보여 달라고 하고, 합계가 직접 더한 값과 같은지 대조하세요.
2. 「다섯 줄」 틀로 이번 주 할 일 정리를 부탁해 보세요. 검토 기준 줄을 뺐을 때와 넣었을 때의 답을 비교하세요.
3. "내일 아침에 물 마시라고 알려 줘"라고 부탁해 예약 작업을 하나 만들어 보세요. 옆 메뉴 「예약」에서 보이는지 확인한 뒤 지우세요.
4. `@study` 로 공부 모드를 켜고, 요즘 궁금했던 주제 하나를 20분 복습 프롬프트로 배워 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 예시 파일 fees.csv를 올려 1번처럼 "흔한 문제가 있는지 먼저 확인해 줘"라고 보내세요. 두 번 적힌 다과와 금액이 빈 줄을 찾아내는지 보세요. 그다음 "수입·지출 합계와 남은 돈을 표로, 항목별 지출을 막대 차트로 보여 줘"라고 보내고, 표의 숫자를 직접 더한 값과 대조해 보세요. 마지막으로 [과제 점검표](../00-common/practice-kit.md#마지막에-남는-것)를 하나씩 체크하세요.

## 정리

- 전문가는 일을 맡기듯 말합니다. 결과·자료·남길 것·검토 기준·모양 다섯 줄을 적고, 결과물마다 확인할 곳을 살핀 뒤에 씁니다.
- 간단한 사실 확인에는 검색, 깊은 조사에는 심층 리서치, 완성 파일에는 Work를 쓰세요. 어려운 문제는 추론 수준을 높여 보세요. 기능을 쓸 수 있는지는 물어보기보다 직접 시켜 보세요.
- 잘 나온 답은 「프로젝트 소스에 추가」로 모아 두세요. 반복하는 일은 지침 → 템플릿(Work) → 스킬(도움말 기준 회사·학교 요금제)로 틀을 만들어 보세요.
- Word·PowerPoint의 ChatGPT 추가 기능은 무료로도 쓸 수 있습니다. 크게 고치기 전에는 사본을 저장하고 계획부터 받으세요.
- 예약 작업은 대화에서 부탁해 만들고 옆 메뉴 「예약」에서 관리합니다. 프로젝트 안에서 만든 작업은 프로젝트 파일을 읽지 못하며, 앱으로 무언가를 바꾸는 작업은 승인을 기다리며 멈출 수 있습니다.
- 데이터 분석을 할 때는 정리된 파일을 올려 문제가 없는지 먼저 확인하게 하고, 계산 방법을 정해 주세요. 공부 모드는 `@study` 로 켜며 모든 요금제에서 쓸 수 있습니다(프로젝트·임시 채팅 제외).
- 더 배우고 싶다면 OpenAI Academy(로그인 필요, 약 70~90분 강좌 세 개)나 무료 공개 자료(OpenAI Academy 공개 영상, DeepLearning.AI, Microsoft, 부스트코스)를 살펴보세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Review criteria | 리뷰 크라이티리어 (검토 기준) | 결과가 잘됐는지 판단하는 기준 |
| Scheduled tasks | 스케줄드 태스크 (예약 작업) | 정해 둔 때에 ChatGPT가 알아서 실행하는 작업 |
| Data analysis | 데이터 애널리시스 (데이터 분석) | 올린 파일의 표와 숫자를 계산해 요약·차트로 보여 주는 기능 |
| Template | 템플릿 | 예시 파일과 다시 쓸 지침을 묶은 틀 |
| Study mode | 스터디 모드 (공부 모드) | 답 대신 질문과 단계별 설명으로 이해를 돕는 방식 |
| Characteristics | 캐릭터리스틱스 (특성) | 따뜻함·이모지 등을 더하거나 줄여 답의 분위기를 조절하는 설정 |
| Writing block | 라이팅 블록 (글쓰기 블록) | 답 안에서 초안을 바로 고칠 수 있는 글 상자 |
| OpenAI Academy | 오픈에이아이 아카데미 | OpenAI가 만든 무료 온라인 AI 강좌 |
| Add-in | 애드인 (추가 기능) | Word·PowerPoint 같은 프로그램 안에 붙여 쓰는 작은 기능 |

<ChapterDone :chapter="111" />

다음 장: 2단계를 마쳤습니다. [AI 지식 레벨 시험](../00-common/level-test.md)으로 실력을 확인해 보세요.

[^adopt]: OpenAI, 「ChatGPT Usage and Adoption Patterns at Work」. "Advanced features remain underused, even where they could deliver broad impact." https://openai.com/business/guides-and-resources/chatgpt-usage-and-adoption-patterns-at-work (확인일 2026-10-24)
[^work]: OpenAI 도움말, 「ChatGPT Work and Codex」 "Describe the outcome you want. Add any files, constraints, and review criteria ChatGPT should use." https://help.openai.com/en/articles/20001275 · 「Using cloud browser in ChatGPT」 "Check the result and its sources before relying on it." https://help.openai.com/en/articles/20001280 (확인일 2026-10-24)
[^docs]: OpenAI 도움말, 「Creating and editing documents, spreadsheets, and presentations with ChatGPT Work」. 템플릿·`@Template-Creator`, "Say what must stay unchanged…" https://help.openai.com/en/articles/20001278 (확인일 2026-10-24)
[^split]: OpenAI 도움말(「How do I create a good prompt for an AI model?」)은 복잡한 일을 작은 요청으로 나누라고 권합니다. Academy 자료(「Prompting」)는 서로 관련된 맥락과 지시를 한 요청에 모아도 된다고 설명하고, 정보가 너무 많으면 답이 흐려질 수 있다고 덧붙입니다.
[^prompt]: OpenAI 도움말, 「How do I create a good prompt for an AI model?」. https://help.openai.com/en/articles/4936848 (확인일 2026-10-24)
[^aprompt]: OpenAI Academy, 「Prompting」. https://academy.openai.com/public/clubs/work-users-ynjqu/resources/prompting (확인일 2026-10-24)
[^deep]: OpenAI 도움말, 「Deep research in ChatGPT」. "Use search for quick facts, and use deep research for depth and thoroughness." https://help.openai.com/en/articles/10500283 (확인일 2026-10-24)
[^ask]: OpenAI 도움말, 「How to Ask ChatGPT About Its Features」. https://help.openai.com/en/articles/12548278 (확인일 2026-10-24)
[^projects]: OpenAI 도움말, 「Projects in ChatGPT」. https://help.openai.com/en/articles/10169521 (확인일 2026-10-24)
[^screen-source]: ChatGPT 웹 화면(Plus 요금제, 한국어)에서 직접 확인(2026-12-07). 프로젝트 안 대화의 답 아래 「추가 액션」 메뉴: "다시 시도" / "대화 브랜치" / "프로젝트 소스에 추가". 캡처에 쓴 예시 프로젝트는 찍은 뒤 지웠다.
[^skills]: OpenAI 도움말, 「Skills in ChatGPT」. "Skills are available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users" https://help.openai.com/en/articles/20001066 (확인일 2026-10-24)
[^tasks]: OpenAI 도움말, 「Scheduled tasks in ChatGPT」. 요금제별 작업 수, 프로젝트 안 작업의 파일 접근 제한, 공유 주의. https://help.openai.com/en/articles/10291617 (확인일 2026-10-24)
[^data]: OpenAI 도움말, 「Data analysis with ChatGPT」 https://help.openai.com/en/articles/8437071 · 「Extracting Insights with ChatGPT Data Analysis」 "Check this data for common issues." https://help.openai.com/en/articles/9213685 (확인일 2026-10-24)
[^study]: OpenAI 도움말, 「Using study mode in ChatGPT」 https://help.openai.com/en/articles/11780217 · 「Flashcards in ChatGPT」 "Flashcards are automatically saved in your library." https://help.openai.com/en/articles/20001533 (확인일 2026-10-24)
[^char]: OpenAI 도움말, 「Characteristics in ChatGPT」. https://help.openai.com/en/articles/20001038 (확인일 2026-10-24)
[^ui]: OpenAI 도움말, 「Intelligent UI in ChatGPT」. "Select Personalization → Layout and Visuals → Simple." https://help.openai.com/en/articles/20001598 (확인일 2026-10-24)
[^blocks]: OpenAI 도움말, 「Working with writing blocks and code blocks in ChatGPT」. https://help.openai.com/en/articles/20001246 (확인일 2026-10-24)
[^links]: OpenAI 도움말, 「ChatGPT generated links」. https://help.openai.com/en/articles/10984597 (확인일 2026-10-24)
[^academy-courses]: OpenAI Academy 강좌 페이지(로그인 후). AI Foundations "Duration: ~70 minutes", "Level: Introduction", "No technical background is required." · Applied AI Foundations "Duration: ~80 minutes", "Level: Intermediate", "We recommend completing AI Foundations first." · Agents and Workflows "Duration: ~90 minutes", "Level: Intermediate", "We recommend completing AI Foundations and Applied AI Foundations first.", "Access to agent capabilities". 세 페이지 공통 "The pathway includes two required steps: completing the course and passing the assessment with a score of at least 80%." / "Your progress is automatically saved." https://academy.openai.com/home/courses/ai-foundations-dnq5w · https://academy.openai.com/home/courses/applied-ai-foundations-szsmv · https://academy.openai.com/home/courses/agents-and-workflows-y0qoc (확인일 2026-10-26)
[^academy-content]: OpenAI Academy 강좌 본문(로그인·등록 필요). AI Foundations: "Reviewing outputs with the CLEAR structure (Complete, Logical, Evidence, Audience, Relevant)" / "Use ChatGPT as the workspace, not the source of truth." / "we recommend that you:" "Use a desktop computer or laptop". Applied AI Foundations: "A workflow has five parts" (Goal, Context, Steps, Checkpoints, Output) / "Do not ask ChatGPT to do the whole job at once." / "A workflow note keeps the goal, context, decisions, sources, capabilities, and review points in one place." Applied AI Foundations 추가: "It's the one that is useful, realistic for you, low-risk while you are learning, and easy to practice and iterate on as you go." / "Avoid workflows that are:" "Too broad" / "Too infrequent" / "Too high stakes" / "Difficult to review or verify" / "If ChatGPT misunderstands something, you can catch it early instead of fixing the whole output later." / "It should happen throughout the workflow, not only at the end." / "Do the “because” and “therefore” statements make sense? If the reasoning does not hold, ask ChatGPT to explain its logic". AI Foundations 추가: "Review intensity depends on the task" / "Drafting something that affects a person’s rights, job, health, finances, or access to services" → "Strong human review or approved process". Agents and Workflows: "Before you direct the agent to create the project brief document, have the agent review what's in the folder." / "Keep the update internal, do not send or publish it, do not invent owners or dates" / "If Work needs another approved source, start with a plugin. If the same workflow keeps repeating, consider a skill. If the same stable review should run later or recur, consider a scheduled task." / "Often, a clear prompt is enough." / "Use scheduled tasks for workflows that check, monitor, summarize, or report. Be cautious with anything that sends, posts, publishes, deletes, approves, changes records, or creates external commitments." / "Start manually. Run the workflow yourself a few times, refine the prompt, confirm the sources, and only then schedule it." / "A skill probably isn't the right fit yet if: The workflow changes every week. ... The output format is still being negotiated. The task requires judgment that should stay with a person" (확인일 2026-10-26)
[^academy]: OpenAI 도움말, 「OpenAI Academy courses」. "These badges and certificates of completion are not certifications" https://help.openai.com/en/articles/20001270 (확인일 2026-10-24)
[^word]: OpenAI 도움말, 「ChatGPT for Word」. "ChatGPT for Word is available on all ChatGPT plans, including Free." / "Word, Excel, and PowerPoint use the same ChatGPT Microsoft add-in." / "ChatGPT memory and skills do not carry over to the add-in." / "Save a copy of important work before making substantial changes." https://help.openai.com/en/articles/20001526 (확인일 2026-10-24)
[^ppt]: OpenAI 도움말, 「ChatGPT for PowerPoint」. "Free and Go include limited usage access." / "Ask for a plan first when you are making larger edits." / "For important work, duplicate the file first so you can revert if needed." https://help.openai.com/en/articles/20001242 (확인일 2026-10-24)
[^gpt-make]: OpenAI 도움말, 「Creating and editing GPTs」. "Prefer positive, concrete instructions (“Do X”) over long lists of prohibitions (“Don’t do Y”) when possible." / "Use knowledge for reference material, not rules or behavior." / "Before adding more tools, tighten instructions and add examples." https://help.openai.com/en/articles/8554397 (확인일 2026-10-24)
[^slack]: OpenAI 도움말, 「Using Slack in ChatGPT」. "A shared task link does not transfer your Slack connection, credentials, channel access, or message history." https://help.openai.com/en/articles/12525822 (확인일 2026-10-24)
[^apps-trouble]: OpenAI 도움말, 「Troubleshooting plugins and apps in ChatGPT」. "If approval is required, the task pauses until you review it." / "Before resending an email or message, check the intended account’s sent messages and the destination." https://help.openai.com/en/articles/20001497 (확인일 2026-10-24)
[^drive]: OpenAI 도움말, 「Google Drive app and setup in ChatGPT」. "Finding a filename or file details does not confirm that ChatGPT retrieved the file’s contents." https://help.openai.com/en/articles/10929079 (확인일 2026-10-24)
[^academy-public]: OpenAI Academy 공개 페이지. 「Introduction to Prompt Engineering」(Posted Mar 08, 2025), 「Advanced Prompt Engineering」, 「ChatGPT fundamentals」(Last updated on May 30, 2026). 셋 모두 로그인하지 않은 브라우저에서 열림을 확인. https://academy.openai.com/public/videos/introduction-to-prompt-engineering-2025-02-13 · https://academy.openai.com/public/videos/advanced-prompt-engineering-2025-02-13 · https://academy.openai.com/public/clubs/work-users-ynjqu/resources/chatgpt-basics (확인일 2026-10-25)
[^dlai]: DeepLearning.AI, 「ChatGPT Prompt Engineering for Developers」. 강사 Isa Fulford "Member of Technical Staff, OpenAI"·Andrew Ng, "1h40m", "Beginner", "Only a basic understanding of Python is needed.", "Course access is free for a limited time during the DeepLearning.AI learning platform beta!" https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/ (확인일 2026-10-25)
[^msgenai]: Microsoft, 「Generative AI for Beginners」 GitHub 저장소 README. "This course has 21 lessons." / "Lessons are labeled either 'Learn' lessons explaining a Generative AI concept or 'Build' lessons that explain a concept and code examples". 한국어 번역은 `translations/ko` 폴더. https://github.com/microsoft/generative-ai-for-beginners (확인일 2026-10-25)
[^boost]: 부스트코스, 「AI로 배우는 단계별 기획서 작성법」 강좌 소개. 「무료강의」, 난이도 「입문」, 「상시 수강」, 강의계획 #1~#3과 「[과제] 자율 실습 해보기」, 이승필 강사. https://www.boostcourse.org/aix210 (확인일 2026-10-25)
[^coursera]: 「Prompt Engineering for ChatGPT」와 「Generative AI for Everyone」. 강좌 페이지에 "강의 자료와 과제를 보려면 수료증 과정을 구매해야 한다"고 적혀 있습니다. Coursera 강좌 페이지 FAQ. "To access course materials, assignments, and earn a Certificate, you'll need to purchase the Certificate experience when you enroll in a course." https://www.coursera.org/learn/prompt-engineering · https://www.coursera.org/learn/generative-ai-for-everyone (확인일 2026-10-25)
[^scheduled-name]: 도움말은 이 메뉴를 「예약됨」이라고 부르지만 실제 화면 이름은 「예약」입니다.
[^screen-scheduled]: 옆 메뉴 「예약」 화면을 직접 확인. 안내 문구 "ChatGPT에게 작업 예약, 알림 설정 또는 업데이트 모니터링을 요청하세요", 입력창 「작업 예약하기」, 작업 줄의 「일시 중지」「편집」 버튼, 「추천」 목록(뉴스 업데이트·이메일 모니터링·주말 읽을거리 찾기 등). 작업을 눌러 여는 패널은 실제 작업 결과가 보여 싣지 않았다 (확인일 2026-10-28, Plus 계정 웹 화면)
[^screen-data]: 가짜 회비 장부 fees.csv를 올리고 이 절의 프롬프트를 보내 직접 확인. 첫 답은 빈 값·중복을 찾아 집계를 멈췄고, 두 번째 답의 그림 차트는 한글이 네모로 깨졌으며, 다시 그려 달라고 하자 화면 안에 그린 차트로 바꿨다. 차트 옆 버튼은 「차트 다운로드」「차트 펼치기」. 대화를 지운 뒤에도 fees.csv는 라이브러리에 남아 있었고, 라이브러리에서 지우자 "휴지통으로 이동되며 30일 후 영구 삭제됩니다"라고 안내했다 (확인일 2026-10-28, Plus 계정 웹 화면)
[^screen-study]: 입력창에 `@study` 를 입력해 제안 목록을 직접 확인(보내지는 않음). 제안 이름 「공부하기」, 설명 "새로운 개념을 배워보세요" (확인일 2026-10-28, Plus 계정 웹 화면)
