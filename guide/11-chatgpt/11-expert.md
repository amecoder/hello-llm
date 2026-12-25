# 11장. 전문가처럼 쓰기 — 초보를 넘어 일에 맞게 부리기

<Badge type="warning" text="심화" /> 앞 장을 익힌 뒤 더 잘 쓰고 싶을 때 읽으세요.

> **한 줄 요약**: 전문가는 새 기능을 더 많이 아는 사람이 아니라, **일을 맡기듯 말하고, 알맞은 도구를 고르는 사람입니다. 반복하는 일은 틀로 만들고, 결과를 확인한 뒤 씁니다.**
> 이 장에서는 1~10장에서 배운 기능을 **함께 쓰는 법**을 배웁니다. 아직 다루지 않은 예약 작업·데이터 분석·공부 모드도 살펴봅니다.

화면은 2026년 10월 웹(Plus 요금제) 기준입니다. 무료 요금제나 휴대폰 앱은 메뉴 위치가 조금 다를 수 있습니다.

## 전문가는 무엇이 다른가

[1단계 3장 「같은 도구, 다른 결과」](../00-common/03-why-learn.md#같은-도구-다른-결과)에서 배웠듯이, 같은 AI도 쓰는 법에 따라 결과가 달라집니다. 어떤 일을 맡길지 고르고, 먼저 시험해 봅니다. 중요한 일일수록 더 꼼꼼히 확인합니다. 이런 **어느 AI에나 통하는 방법**은 [1단계 11장 「전문가처럼 쓰기」](../00-common/11-expert.md)에 있습니다. 이 장에서는 그 방법을 ChatGPT에서 써 봅니다.

OpenAI는 회사에서 ChatGPT를 어떻게 쓰는지 조사했습니다. **고급 기능이 큰 도움이 될 만한 일에도 충분히 쓰이지 않았습니다**. 답을 더 깊이 생각하는 추론, 여러 자료를 조사하는 심층 리서치가 그 예입니다. 자료를 모으는 프로젝트, 지킬 규칙을 적는 맞춤 지침도 포함됩니다.[^adopt] 이 장에서 배울 내용을 먼저 보세요.

| 요소 | 한 줄 설명 | 자세히 보기 |
|---|---|---|
| 맡기듯 말하기 | 할 일·대상·목적·모양을 말하고 답을 고쳐 가기 | [1단계 4장](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소) · [6장](../00-common/06-conversation.md#고쳐-달라고-잘-말하는-법) |
| 도구 고르기 | 검색·심층 리서치·Work·추론 수준 고르기 | [6장](06-search.md#심층-리서치-—-보고서를-맡기기) · [7장](07-projects-plugins.md#chat과-work의-차이) |
| 자료 쌓아 두기 | 같은 일의 파일·규칙·좋은 답 모으기 | [7장](07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에) |
| 틀 만들기 | 반복할 부탁을 지침·템플릿·스킬로 남기기 | [1단계 8장](../00-common/08-meta-prompting.md#_4-다시-쓸-틀로-만들기) |
| 예약 작업 | 정해진 때에 알아서 하게 하기 | [이 장](#정해진-때에-알아서-—-예약-작업) |
| 데이터 분석 | 표와 숫자를 계산하고 차트로 받기 | [이 장](#표와-숫자-맡기기-—-데이터-분석) |
| 공부 모드 | 질문을 받으며 이해하기 | [이 장](#배우는-데-쓰기-—-공부-모드) |
| 답의 모양 | 말투·표·그림의 양 맞추기 | [5장](05-memory.md#말투-정하기-—-기본-스타일-및-톤-따뜻함-내-문체-참고) |
| 확인하기 | 결과마다 확인할 곳 정하기 | [1단계 9장](../00-common/09-safety.md#확인하는-네-가지-습관) |

<Quiz id="ch111-difference" />

## 일을 맡기는 다섯 줄 — 결과·자료·남길 것·검토 기준·모양

숙제를 마치면 문제를 다 풀었는지 살펴봅니다. AI에게 문서나 표를 맡길 때도 확인할 것을 정해 두세요. [1단계 4장 「좋은 프롬프트의 5요소」](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)에 두 가지를 더 챙기면 됩니다.

하나는 계산식·순서·표 모양처럼 **바꾸면 안 되는 것**입니다.[^docs] 다른 하나는 결과가 잘됐는지 확인할 기준입니다. 이를 **검토 기준**(review criteria)이라고 합니다.[^work] 미리 말해 두면 멀쩡한 양식이 바뀌는 일을 줄입니다. 틀린 숫자를 놓칠 위험도 줄일 수 있습니다.

아래 다섯 줄로 적어 보세요([1단계 7장 「1. 마크다운으로 정리하기」](../00-common/07-structured-prompts.md#_1-마크다운으로-정리하기)).

- **결과**: 무엇을, 누구를 위해, 왜 만드는지
- **자료**: 보고 쓸 파일
- **남길 것**: 바꾸면 안 되는 것
- **검토 기준**: 마지막에 무엇과 맞춰 볼지
- **모양**: 형식과 길이
```
결과: 팀장님께 올릴 이번 달 지출 요약을 만들어 줘. 다음 주 예산 회의에서 쓸 거야.
자료: 첨부한 지출 내역 파일을 써 줘.
남길 것: 항목 이름과 순서는 바꾸지 마.
검토 기준: 마지막에 합계가 원본 파일과 같은지 대조해서 알려 줘.
모양: 항목별 표 한 개와 세 줄 요약.
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드가 만든 예시입니다. 실제 답은 서비스와 그때그때에 따라 다릅니다.

> | 항목 | 이번 달 금액 |
> |---|---|
> | (파일의 첫 항목) | ○○원 |
> | (파일의 둘째 항목) | ○○원 |
> | … | … |
> | 합계 | ○○원 |
>
> **세 줄 요약**
> 1. 이번 달 쓴 돈은 모두 ○○원입니다.
> 2. 가장 많이 쓴 항목은 (항목 이름)으로, ○○원입니다.
> 3. 다음 주 예산 회의에서는 (항목 이름)에 쓸 돈을 줄일 방법을 이야기해 볼 만합니다.
>
> **합계 대조**: 표의 합계 ○○원은 원본 파일의 합계와 같습니다.

**잘 받았는지 확인해 보세요**: 항목 이름과 순서가 원본 그대로인가? 표 한 개와 세 줄 요약으로 왔나? 마지막에 합계를 맞춰 본 결과가 있나? "같다"는 말만 믿지 말고 원본의 합계를 직접 보세요.

:::

**쪼갤까, 모을까?** 상황에 따라 고르면 됩니다.[^split][^prompt][^aprompt]

- 중간 결과를 보고 다음 방향을 정해야 하면 나누세요([1단계 5장 「3. 단계 나누기」](../00-common/05-prompt-patterns.md#_3-단계-나누기-—-프롬프트-체이닝)).
- 목표가 하나로 분명하면 다섯 줄을 한 요청에 모으세요.

어느 쪽이든 꼭 필요한 자료만 붙이면 됩니다. 정보가 너무 많으면 답이 흐려질 수 있습니다.

**여러 단계가 필요한 일은 멈출 곳을 정하세요.** 처음부터 완성본을 부탁하지 않아도 됩니다. 어디서 내가 고르거나 확인할지 먼저 정하세요. 단계가 작으면 ChatGPT가 잘못 알아들어도 일찍 발견할 수 있습니다. 그래서 다 만든 뒤 처음부터 고치는 일을 줄입니다.[^academy-content]
```
이번 주 가족 나들이 준비를 도와 줘.
1. 날짜·예산·출발 지역으로 후보 세 곳을 표로 정리해 줘.
2. 이동 시간과 비용을 비교해 줘. 여기서 멈추고 내가 장소를 고를게.
3. 고른 장소로 하루 일정표를 만들어 줘.
```

**파일이 여러 개라면 초안보다 요약을 먼저 받으세요.** 초안은 처음 써 보는 글입니다. 그 글을 쓰기 전에 "지금 무엇이 보이는지" 말하게 하세요. 그래야 필요한 파일을 빠짐없이 읽었는지 알 수 있습니다. OpenAI가 만든 무료 온라인 강좌인 OpenAI Academy도 같은 순서를 가르칩니다. 파일 작업을 맡기는 기능인 Work로 문서를 만들기 전에, 먼저 파일 내용을 요약하게 합니다.[^academy-content]
```
아직 초안은 쓰지 마. 먼저 첨부한 파일들을 읽고, 정해진 것·아직 정하지 않은 것·빠졌거나 분명하지 않은 내용을 짧게 정리해 줘.
```

<Quiz id="ch111-five-lines" />

## 일에 맞는 도구 고르기

같은 질문도 어떤 기능을 쓰느냐에 따라 답이 달라집니다. 바로 확인할 사실은 검색으로 찾으세요. 여러 자료를 깊고 꼼꼼하게 살필 때는 심층 리서치를 쓰세요.[^deep] 나머지 일은 아래 표에서 골라 보세요.

| 하려는 일 | 쓸 기능 | 자세히 보기 |
|---|---|---|
| 오늘 날씨·영업시간 확인 | 웹 검색 | [6장 「웹 검색」](06-search.md#웹-검색-—-chatgpt가-인터넷을-찾아보게-하기) |
| 여러 자료를 비교한 긴 보고서 | 심층 리서치 | [6장 「심층 리서치」](06-search.md#심층-리서치-—-보고서를-맡기기) |
| 문서·표·발표 자료 파일 만들기 | Work(유료 요금제) | [7장 「Chat과 Work의 차이」](07-projects-plugins.md#chat과-work의-차이) |
| Word·PowerPoint 파일 고치기 | Microsoft 추가 기능 「ChatGPT」(무료 포함) | [이 장 아래](#word·powerpoint-안에서-쓰기) |
| 어려운 계산·조건이 많은 계획 | 더 깊이 생각하도록 추론 수준 올리기 | [2장 「추론 수준과 생각하기」](02-screen-tour.md#추론-수준과-생각하기-—-얼마나-깊이-생각할까) |
| 표·숫자 살피고 차트 만들기 | 파일 올리고 데이터 분석 | [이 장 아래](#표와-숫자-맡기기-—-데이터-분석) |
| 새로운 것 배우기 | 공부 모드 | [이 장 아래](#배우는-데-쓰기-—-공부-모드) |

**어떤 기능이 되는지 궁금하면 바로 시켜 보세요.** "너 이거 할 수 있어?"라고 묻는 것보다 낫습니다. ChatGPT는 자기 기능이 지금 어떻게 돌아가는지 볼 수 없습니다. 그래서 할 수 있는 일을 물어도 틀리게 답할 수 있습니다.[^ask]
```
첨부한 영수증 사진 다섯 장에서 날짜·가게 이름·금액을 뽑아 표로 만들어 줘.
```

### Word·PowerPoint 안에서 쓰기

ChatGPT 화면이 아니라 **Word·PowerPoint 프로그램 안에서** 쓰는 도구입니다. 이 프로그램을 쓰지 않는다면 건너뛰어도 됩니다.

Word·Excel·PowerPoint에는 작은 기능을 붙여 쓸 수 있습니다. 세 프로그램은 **ChatGPT 추가 기능**(add-in) 하나를 함께 씁니다. **Microsoft 마켓플레이스**는 이런 기능을 찾아 설치하는 곳입니다. 여기서 「ChatGPT」를 설치해 보세요. 그러면 문서 옆 창에서 바로 고칠 수 있습니다.[^word][^ppt] 회사 컴퓨터에서 설치할 곳이 안 보이면 컴퓨터 관리 담당자에게 물어보세요.

- Word용은 **무료(Free)를 포함한 모든 요금제**에서 쓸 수 있습니다. PowerPoint용은 Free·Go에서 쓸 수 있는 범위가 제한됩니다. 회사 계정은 관리자가 허락해야 보입니다.[^word][^ppt]
- 추가 기능 안의 대화는 ChatGPT 대화 기록과 따로입니다. 기억해 둔 정보인 메모리도 넘어오지 않습니다. 다시 쓸 작업 방식을 담은 스킬도 넘어오지 않습니다.[^word]
- **크게 고치기 전에 복사본을 저장하세요.** 많이 고칠 때는 계획부터 보여 달라고 하세요. 복사본이 있으면 필요할 때 원래대로 되돌릴 수 있습니다.[^word][^ppt]

```
이 발표 자료의 3~5번 슬라이드를 한 장으로 줄이고 싶어. 바로 고치지 말고, 어떻게 합칠지 계획부터 보여 줘.
숫자와 표는 그대로 두고, 제목은 15자 안으로 써 줘.
```

<Quiz id="ch111-tools" />

## 자료를 쌓아 두고 쓰기

[7장 「프로젝트」](07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에)에서 대화·파일·지침을 한 폴더에 모았습니다. 여기서 지침은 AI가 지킬 규칙입니다. 매주 하는 조사나 글쓰기처럼 **반복하는 일**에 프로젝트를 다시 써 보세요.[^projects] 잘 나온 답도 다음에 쓸 자료로 모아 둘 수 있습니다.

- **잘 된 답은 자료로 저장하세요.** 프로젝트 대화에서 답 아래 메시지 메뉴를 엽니다. 「프로젝트에 저장」 또는 「프로젝트 소스에 추가」를 고르세요. 그러면 자료를 모으는 「소스」에 답이 들어갑니다. 메뉴 이름은 화면에 따라 다를 수 있습니다.[^projects]
- **다른 서비스의 자료도 연결할 수 있습니다.** 개인 프로젝트의 자료 영역에서 「Add sources」를 누르세요. Slack 채널이나 Google Drive 파일·폴더 링크를 넣으면 됩니다. Slack 채널은 함께 일하는 사람들이 대화하는 공간입니다. Google Drive는 인터넷에 파일을 보관하는 서비스입니다.[^projects] 전에 올린 파일은 [4장 「라이브러리」](04-files-images.md#라이브러리-—-올린-파일을-모아-두는-곳)에서 다시 불러오세요.

![프로젝트 안 대화에서 답 아래 「⋯」(추가 액션)을 누른 화면. ① 「⋯」 버튼, ② 펼친 메뉴의 「프로젝트 소스에 추가」에 빨간 번호가 붙어 있다](assets/shot-project-source-marked.png)

Plus 요금제 웹 화면입니다. 예시 프로젝트에서 찍었습니다. **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① **「⋯」(추가 액션)**: 다른 기능을 여는 버튼입니다. 답 바로 아래 버튼 줄의 맨 끝에 있습니다.[^screen-source]
- ② **「프로젝트 소스에 추가」**: 누르면 그 답이 프로젝트 자료에 들어갑니다.[^screen-source]

프로젝트 지침에 "쌓인 자료를 먼저 보라"고 적어 두면 좋습니다.
```
이 프로젝트는 매주 우리 동네 문화 행사를 조사하는 곳이야. 새 조사를 하기 전에 「소스」에 저장된 지난 조사 결과를 먼저 보고,
지난주와 겹치는 행사는 빼고 새로 생긴 것만 표로 정리해 줘.
```

<Quiz id="ch111-sources" />

## 반복하는 일은 틀로 — 지침·템플릿·스킬

어떤 일부터 틀로 만들지는 [1단계 11장 「처음 연습할 일 고르기」](../00-common/11-expert.md#처음-연습할-일-고르기)를 보세요.

독서 기록장을 쓸 때마다 제목과 줄거리를 적는 칸이 있으면 편합니다. AI에게 같은 일을 자주 맡길 때도 틀을 만들어 두세요. 먼저 [1단계 8장 「4. 다시 쓸 틀로 만들기」](../00-common/08-meta-prompting.md#_4-다시-쓸-틀로-만들기)의 틀을 [7장처럼 프로젝트 지침에 넣어 보세요](07-projects-plugins.md#다시-쓸-틀을-프로젝트에-넣기). 그다음에는 예시 파일까지 묶는 템플릿이나, 작업 방식을 담는 스킬을 쓸 수 있습니다.[^docs][^skills]

| 이름 | 무엇인가 | 쓸 수 있는 곳 |
|---|---|---|
| 참조 파일 | 이번에만 보여 줄 예시 파일 | 모든 대화 |
| 템플릿(template) | 만든 사람 혼자 쓰는 예시 파일·지침 묶음 | 웹의 Work(유료 요금제) |
| 스킬(skill) | 다시 쓰고 나누는 작업 지침·예시 | 도움말 기준 Business·Enterprise·Edu 등 회사·학교 요금제 |
| 플러그인(plugin) | 스킬과 앱 연결을 묶은 꾸러미 | [7장 「플러그인」](07-projects-plugins.md#플러그인-—-다른-서비스와-작업-방식을-더하기) |

> 템플릿은 유료 요금제의 Work에서 씁니다. 스킬은 주로 회사·학교 요금제에서 씁니다. 해당하지 않는다면 아래는 읽어만 두세요. 먼저 프로젝트 지침에 틀을 넣어 보면 됩니다.

**템플릿은 웹의 Work에서 만듭니다.** 입력창에 `@Template-Creator` 를 입력하세요. 참고할 파일 한 개를 붙입니다. Word·Excel·PowerPoint 파일이나 구글 문서 링크를 쓸 수 있습니다. 남길 것, 바꿀 것, 매번 넣을 정보를 설명하세요. 만들어지면 「설치」를 누르세요.[^docs]
```
@Template-Creator 첨부한 주간 보고 파일로 템플릿을 만들어 줘.
남길 것: 제목 줄, 표의 세 칸(완료 / 진행 중 / 다음 주 계획), 글꼴과 색.
바꿀 것: 표 안의 내용과 날짜.
매번 넣을 정보: 그 주의 업무 메모.
```

만든 틀을 쓰려면 입력창에 기능 이름을 적으세요. 문서는 `@Documents`, 표는 `@Spreadsheets`, 발표 자료는 `@Presentations`입니다. 만든 틀을 모아 보여 주는 템플릿 갤러리가 열립니다. 거기서 「Use template」(템플릿 사용)을 고르세요. 고르기만 해서는 시작되지 않습니다. 이어서 이번에 넣을 내용을 적어 보내세요.[^docs]

아래 요령은 원래 맞춤형 GPT의 지침을 쓰는 방법입니다. 맞춤형 GPT는 정해 둔 용도에 맞춰 쓰는 ChatGPT입니다. OpenAI는 이때 아래 요령을 권합니다.[^gpt-make] 이 가이드에서는 프로젝트 지침에도 써 볼 만하다고 봅니다. 그래서 프로젝트 지침을 쓸 때도 참고해 보세요.

| 요령 | 예 |
|---|---|
| 원하는 행동을 분명히 말하기 | "길게 쓰지 마" 대신 "세 줄로 써 줘" |
| 파일은 **자료**, 규칙·말투는 **지침**에 넣기 | 양식은 파일로, "표는 세 칸"은 지침으로 |
| 결과가 아쉬우면 기능을 더하기 전에 지침을 다듬고 좋은 예 하나 넣기 | "이런 메모 → 이런 정리" 예시 한 쌍 |

**스킬**을 만들려면 옆 메뉴 「플러그인」을 누르세요. 「스킬」 탭을 열고 「만들기」를 누릅니다. 이어서 「채팅으로 만들기」 등을 고르면 됩니다.[^skills] 다만 도움말은 **Business·Enterprise·Healthcare·Edu 요금제**에서 쓸 수 있다고 적고 있습니다. 개인 요금제에도 「스킬」 탭이 보일 수 있습니다. 실제로 쓸 수 있는지는 내 화면에서 확인하세요.

남이 만든 스킬 파일을 올릴 때는 출처를 먼저 살펴보세요. 믿을 만한 곳에서 만들었는지 확인해야 합니다. 자동 검사가 있어도 내가 확인하는 일을 대신하지는 못합니다.[^skills]

**스킬은 언제 만들까요?** 같은 부탁을 같은 기준으로 되풀이할 때 만들어 볼 만합니다. 아직 이른 경우는 [1단계 11장 「반복하는 일은 쌓아 두기」](../00-common/11-expert.md#반복하는-일은-쌓아-두기)에 있습니다.[^academy-content]

<Quiz id="ch111-templates" />

## 정해진 때에 알아서 — 예약 작업

아침마다 알람이 울리듯, 정한 때에 ChatGPT가 일을 하게 할 수 있습니다. 이를 **예약 작업**(scheduled tasks)이라고 합니다. 한 번만 하거나 반복하게 할 수 있습니다. 무언가 바뀌는지 지켜보다가 알려 주게 할 수도 있습니다.[^tasks] 만들려면 대화에서 부탁하세요.
```
매주 월요일 아침 8시에, 이번 주 서울 날씨 예보를 요일별 한 줄로 정리해서 알려 줘.
```

만든 작업은 옆 메뉴 「예약」에서 확인합니다. 여기서 고치거나 잠시 멈추거나 지울 수 있습니다.[^tasks][^scheduled-name] 설정에서 「알림」을 누르고 「작업 관리」를 열어도 됩니다. 대화의 •••(더보기) 버튼을 누른 뒤 「예약 작업 보기」로 열 수도 있습니다.[^tasks]

알림을 받을 방법은 설정의 「알림」에서 고르세요. 푸시나 이메일 중 고를 수 있습니다. 푸시는 휴대폰 화면 위에 뜨는 알림입니다. 휴대폰 푸시를 받으려면 휴대폰 앱에서 작업을 만드세요.[^tasks]

![옆 메뉴 「예약」 화면. 위에 「작업 예약하기」 입력창, 그 아래 만든 작업 한 줄(일시 중지·편집·••• 버튼), 그 아래 「추천」 작업 목록이 있다](assets/shot-29-scheduled.png)

*작업 이름은 예시로 바꾼 화면입니다. 작업 줄 왼쪽에 일시 중지, 오른쪽에 편집과 ••• 버튼이 있습니다.*[^screen-scheduled] 위쪽 「작업 예약하기」 칸에 부탁을 적어도 만들 수 있습니다.

무료(Free) 요금제에서는 하루 한 번까지만 실행됩니다. 위 예시처럼 정확한 시각은 정할 수 없습니다.[^tasks]

::: details 요금제별 작업 수와 실행 조건 (눌러서 펼치기)

- 동시에 켜 둘 수 있는 작업 수는 Free·Go 3개, Plus 5개입니다. Business·Edu는 10개, Pro·Enterprise는 15개입니다. 이 숫자는 바뀔 수 있습니다(확인일 2026-10-24).[^tasks]
- Free에서는 아침·오후·밤처럼 넓게만 시간을 정합니다. 정확한 시각이나 매시간 실행은 유료 요금제에서 쓸 수 있습니다.[^tasks]
- 새 메일이 왔을 때처럼 앱에 변화가 생기면 하는 일을 **앱 이벤트 작업**이라고 합니다. Work에서 만들며, Free·Go에서는 쓸 수 없습니다.[^tasks]

:::

조심할 점도 있습니다.[^tasks]

- **프로젝트 안에서 만든 작업은 그 프로젝트의 파일을 읽지 못합니다.** 파일 내용이 필요하면 부탁하는 글에 직접 적으세요.
- 음성 대화·맞춤형 GPT·[잠긴 대화](03-chats.md#남이-못-열게-—-잠긴-대화)에서는 예약 작업을 만들 수 없습니다.
- 작업을 공유 링크로 나누면 상대에게 지시문이 그대로 보입니다. 그래서 건강·돈 정보나 비밀번호는 넣지 마세요. 내가 연결한 앱(예: Slack)의 연결은 넘어가지 않습니다. 앱에서 무엇을 할 수 있는지 정한 권한도 넘어가지 않습니다.[^slack]
- 연결한 앱으로 메일을 보내거나 파일을 바꾸는 일은 **내가 허락할 때까지 멈춰** 있을 수 있습니다. 결과가 안 오면 옆 메뉴 「예약」을 열어 보세요. 내 허락을 기다리는 중인지 확인하면 됩니다.[^apps-trouble]

**어떤 일을 예약할까요?** 결과를 보고 내가 판단하는 일에 써 보세요. 정기적으로 확인하고, 지켜보고, 요약해 달라고 부탁하면 됩니다. 보내기·글 올리기·지우기·허락하기는 조심하세요. 밖으로 나가거나 되돌리기 어려운 일이기 때문입니다.[^academy-content]

**예약하기 전에 직접 몇 번 해 보세요.** 같은 부탁을 직접 보내 보며 AI에게 보내는 글인 프롬프트와 자료를 다듬으세요. 결과가 믿을 만해졌을 때 예약합니다. 부탁하는 글에는 아래 내용을 적어 두세요.[^academy-content]

- 어떤 자료를 볼지
- 무엇을 만들지
- 정보가 없으면 어떻게 할지
- 무엇은 내가 확인할지

이 가이드가 만든 예시입니다.
```
매주 금요일 오후 5시에, 우리 구청 홈페이지 공지사항에서 이번 주에 새로 올라온 행사와 접수 일정을 찾아 표로 정리해 줘.
날짜가 분명하지 않은 것은 지어내지 말고 「확인 필요」라고 적고, 출처 링크를 붙여 줘. 신청이나 글 올리기는 하지 마.
```

<Quiz id="ch111-scheduled" />

## 표와 숫자 맡기기 — 데이터 분석

용돈 기록에서 어디에 돈을 많이 썼는지 알고 싶을 수 있습니다. 이처럼 표와 숫자를 살펴 답을 찾는 일을 **데이터 분석**(data analysis)이라고 합니다.

따로 켜는 메뉴는 없습니다. [4장 「사진·파일 올리기」](04-files-images.md#사진·파일-올리기)처럼 엑셀이나 CSV 파일을 올리고 물어보세요. CSV는 값을 쉼표로 나눈 파일입니다. ChatGPT는 요약·표·차트라는 그래프를 만듭니다. 필요하면 계산용 프로그래밍 언어인 Python(파이썬)으로 직접 계산합니다.[^data]

정확한 결과를 받으려면 **올리기 전에 파일부터 정리하세요.**[^data]

- 첫 줄에는 「날짜 / 품목 / 수량 / 금액」처럼 알아보기 쉬운 열 이름을 둡니다. 열은 표에서 세로로 이어지는 칸입니다.
- 한 줄에는 한 건만 적습니다.
- 한 시트, 곧 엑셀 파일 안의 탭 하나에 표를 여러 개 두지 않습니다. 중간에 빈 줄도 넣지 않습니다.

파일을 올리면 **자료에 문제가 없는지부터** 보게 하세요. OpenAI도 합계를 묻기 전에 이 질문부터 하라고 권합니다. 그다음에는 **계산 방법을 직접 정해 주세요.** 처음 고른 계산 방법이나 차트가 내 뜻과 다를 수 있기 때문입니다.[^data]
```
이 데이터에 흔한 문제(빈 값, 튀는 값, 중복, 날짜·숫자 형식 오류)가 있는지 먼저 확인해 줘.
문제가 없으면 「금액」 열을 품목별로 더해서 큰 순서로 표를 만들고, 막대 차트로 보여 줘.
계산에 쓴 방법과 가정도 한 줄씩 적어 줘.
```

- 도움말에는 막대·선·원·산점도 차트를 직접 만져 볼 수 있다고 나옵니다. 산점도는 값을 점으로 표시한 그래프입니다. 「대화형 차트로 전환」을 누르는 방식입니다. 하지만 2026-10-28 화면에서는 「차트 다운로드」「차트 펼치기」만 보였습니다.[^screen-data] 결과 표를 펼쳐 필요한 칸만 고른 뒤 다시 물을 수도 있습니다. 표는 엑셀에서 열 수 있는 CSV로 내려받습니다([1단계 7장 「3. 엑셀로 옮길 때는 표로 받기」](../00-common/07-structured-prompts.md#_3-엑셀로-옮길-때는-표로-받기)도 참고).[^data]
- **한계**: 분석용 Python은 인터넷에 접속하지 못합니다. 스캔한 PDF 문서나 사진 속 표는 숫자를 잘못 읽을 수 있습니다. 큰 파일은 일부만 볼 수 있습니다. 그래서 살펴볼 시트나 범위를 정해 주세요.[^data]

[이어지는 과제](../00-common/practice-kit.md)의 가짜 회비 장부(fees.csv)로 시험해 봤습니다. 파일을 올리고 위 프롬프트를 그대로 보냈습니다. ChatGPT는 금액이 빈 줄과 두 번 적힌 줄을 찾았습니다. "문제가 없으면"이라는 조건도 따랐습니다. 그래서 차트를 그리기 전에 멈추고 확인을 부탁했습니다.

![데이터 점검 결과 표. 빈 값 1건(안내 문자 발송), 중복 1쌍(다과 32,500원), 튀는 값 확인 필요, 날짜 형식 정상, 숫자 형식 1건이 정리되어 있고, 아래에 계산 방법과 가정이 적혀 있다](assets/shot-30-data-check.png)

"다과는 실수로 두 번 적은 거야"라고 알려 줬습니다. 그러자 항목별로 쓴 돈을 막대 차트로 그렸습니다. 아래 표에는 들어온 돈인 수입 210,000원을 적었습니다. 쓴 돈인 지출은 114,300원, 남은 돈은 95,700원이었습니다. 손으로 더한 값과 같았습니다.

**차트의 한글이 네모(□)로 깨지면** 다시 그려 달라고 하세요. 처음 받은 차트도 항목 이름이 네모로 나왔습니다. "한글이 제대로 보이게 다시 그려 줘"라고 부탁했습니다. 그러자 글자가 제대로 보이는 차트로 다시 그렸습니다.[^screen-data]

![처음 받은 항목별 지출 막대 차트. 숫자는 보이지만 항목 이름과 제목 같은 한글이 네모로 깨져 있다](assets/shot-30-data-chart-broken.png)

![다시 그린 항목별 지출 막대 차트. 현수막 제작 45,000원, 다과 32,500원, 세미나실 대관 20,000원, 11월 책 구입 16,800원이고 아래에 총 지출 114,300원이 있다](assets/shot-30-data-chart.png)

*대화와 올린 파일은 찍은 뒤 지웠습니다. 대화를 지워도 파일은 파일 보관함인 라이브러리에 남습니다. 그래서 따로 지웠습니다([4장](04-files-images.md#라이브러리-—-올린-파일을-모아-두는-곳)).*

<Quiz id="ch111-data" />

## 배우는 데 쓰기 — 공부 모드

숙제를 풀 때 답보다 힌트가 도움이 될 때가 있습니다. ChatGPT도 질문하고, 차례로 설명하며 이해했는지 확인할 수 있습니다. 답을 바로 주기보다 이렇게 가르치는 방식이 **공부 모드**(study mode)입니다. **모든 요금제**에서 웹·iOS·Android로 쓸 수 있습니다. iOS와 Android는 휴대폰을 움직이는 기본 프로그램입니다.[^study]

웹에서 켜려면 입력창에 `@study` 를 입력하세요. 제안 목록이 뜨면 「공부하기」를 고릅니다. + 모양의 버튼을 누르고 `study` 로 검색해도 됩니다. `chatgpt.com/studymode` 로 바로 가도 됩니다.[^study] 공부 모드는 일반 대화에서 켜세요. [임시 채팅](03-chats.md#기록-남기지-않기-—-임시-채팅), 맞춤형 GPT, 프로젝트에서는 켤 수 없습니다.[^study]

![입력창에 @study 를 입력하자 아래에 「공부하기 — 새로운 개념을 배워보세요」 제안이 뜬 화면](assets/shot-31-study-mention.png)

*제안 목록에는 「공부하기」로 보입니다. 보내기 전이라 아직 아무것도 시작되지 않은 화면입니다.*[^screen-study]

첫 메시지에 아래 내용을 넣어 보세요. 그러면 공부 모드가 더 잘 도와줄 수 있습니다.[^study]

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

공부 모드도 틀릴 수 있습니다. 가끔은 답을 바로 알려 주기도 합니다. 그럴 때는 "힌트만 줘", "한 문제씩 내 줘"라고 다시 부탁하세요. 숙제·시험·건강·법률·돈 문제처럼 중요한 내용은 꼭 따로 확인하세요.[^study]

복습 자료를 만들어 달라고 할 수도 있습니다. 퀴즈나 앞면에는 질문, 뒷면에는 답이 있는 암기 카드를 부탁해 보세요. 이런 카드를 플래시카드라고 합니다.[^study] 플래시카드 기능으로 만든 카드는 라이브러리에 자동으로 저장됩니다. 공부하며 적어 둔 노트와 카드 내용을 맞춰 보세요. 노트에 적힌 내용과 같은지 확인하는 것입니다.[^study]

공부 모드를 켜지 않고 설명을 부탁할 수도 있습니다. 쓸 만한 프롬프트는 [프롬프트 모음 「공부·설명 듣기」](../00-common/prompt-library.md#공부·설명-듣기)에 있습니다.

<Quiz id="ch111-study" />

## 답의 모양을 내 일에 맞추기

[5장 「말투 정하기」](05-memory.md#말투-정하기-—-기본-스타일-및-톤-따뜻함-내-문체-참고)에서 기본 말투와 「따뜻함」을 봤습니다. 여기서는 답의 모양을 다듬는 방법 네 가지를 살펴봅니다. 만든 이미지를 고치는 법은 [4장 「이미지 만들기」](04-files-images.md#이미지-만들기)에 있습니다.

![개인 맞춤 설정 화면. 맨 아래 ⑤ 「기본 스타일 및 톤」과 ⑥ 「따뜻함」 선택 버튼을 본다. 특성은 이 자리에서 조절한다](assets/shot-06-personalization-marked.png)

- **답의 분위기를 조절할 수 있습니다.** 따뜻함·열정·머리글과 목록·이모지를 더하거나 줄이는 설정입니다. 이를 **특성**(characteristics)이라고 합니다. 설정에서 「개인 맞춤 설정」을 여세요. "더(+)" 또는 "덜(–)" 쪽으로 조절하면 됩니다. 바꾼 설정은 이 채팅과 앞으로의 새 채팅에 쓰입니다.[^char] 2026-10-23 화면에서는 「따뜻함」(위 그림 ⑥)만 확인했습니다. 다른 항목은 내 화면에서 찾아보세요.
- **표·그림이 너무 많으면 줄일 수 있습니다.** ChatGPT 안에서 답을 만드는 AI를 모델이라고 합니다. 최신 모델은 답에 표·버튼·차트를 섞기도 합니다. 웹 설정에서 개인 맞춤 설정을 여세요. 「Layout and Visuals」를 「Simple」로 바꿔 보세요. 답의 모양을 간단하게 하는 선택입니다. 이름은 도움말의 영어 표기입니다. 한국어 화면 이름은 확인하지 못했습니다. 바꿔도 일부는 나올 수 있습니다.[^ui]
- **늘 원하는 모양은 지침에 적어 두세요.** "답은 짧게", "선택지를 비교할 때는 표로"라고 적으면 됩니다. [5장 「사용자 지정 지침」](05-memory.md#사용자-지정-지침-—-늘-지켜-줬으면-하는-것)을 참고하세요.[^ui]
- **답 안에서 바로 고칠 수도 있습니다.** 메일·문자 초안이 바로 고칠 수 있는 글 상자로 나올 때가 있습니다. 이를 글쓰기 블록(writing block)이라고 합니다. 직접 고치거나 일부를 골라 고쳐 달라고 해 보세요. 고친 내용은 대화에 저장되어 다음 질문에 쓰입니다.[^blocks]
```
방금 쓴 메일 초안에서 두 번째 문단만 더 짧고 정중하게 고쳐 줘. 나머지는 그대로 둬.
```

<Quiz id="ch111-shape" />

## 믿기 전에 확인하기

얼마나 꼼꼼히 볼지, 어느 단계에서 볼지는 [1단계 11장 「일의 무게만큼 확인하기」](../00-common/11-expert.md#일의-무게만큼-확인하기)에서 배웁니다. 여기서는 ChatGPT가 만든 결과마다 무엇을 볼지 살펴봅니다.

결과마다 확인할 곳이 다릅니다.

- **데이터 분석**: 계산 방법과 계산에 쓴 코드를 보세요. 코드란 컴퓨터가 할 일을 적은 글입니다. 계산할 때 맞다고 두고 시작한 조건인 가정도 확인하세요. 방법이 중요하면 보여 달라거나 바꿔 달라고 하세요.[^data]
- **심층 리서치 보고서**: 가져다 쓴 글과 출처 링크를 직접 여세요([6장 「출처 확인하는 습관」](06-search.md#출처-확인하는-습관)).[^deep]
- **Work가 만든 파일**: 공유하기 전에 내용과 배치를 보세요. 계산식과 차트도 확인하세요.[^docs]
- **Work가 웹사이트에서 한 일**: 결과와 출처를 확인하세요. 중요한 행동은 허락을 묻는 화면에서 직접 누르세요.[^work]
- **연결한 앱에서 찾은 파일**: 파일 **이름**을 찾았어도 **내용**까지 읽었다는 뜻은 아닙니다. 중요한 파일은 링크를 직접 붙여 읽게 하세요.[^drive]
- **연결한 앱으로 보낸 메일·메시지**: 작업이 멈추거나 결과가 분명하지 않을 수 있습니다. 다시 시키기 전에 보낸편지함과 받는 곳을 확인하세요. 같은 메일이 두 번 나갈 수 있기 때문입니다.[^apps-trouble]

**링크도 조심하세요.** ChatGPT가 만든 링크에는 다른 사람이 거짓 정보나 나쁜 지시를 끼워 넣었을 수 있습니다.[^links] 숨은 지시의 원리는 [1단계 9장 「4. 숨은 지시」](../00-common/09-safety.md#_4-숨은-지시-—-프롬프트-인젝션)에 있습니다. 내가 모르는 분야일수록 마지막에 이렇게 덧붙이세요.
```
방금 답에서 내가 따로 확인해야 할 부분을 표시하고, 확인할 곳(공식 기관이나 원문)을 알려 줘.
```

<Quiz id="ch111-verify" />

## 더 배우려면 — OpenAI Academy

**OpenAI Academy**는 OpenAI가 만든 **무료 온라인 강좌**입니다. ChatGPT 계정이 있으면 누구나 자기 속도로 들을 수 있습니다.[^academy] 강좌 페이지에서 「Enroll now」(등록)를 누르면 본문이 열립니다. 어디까지 들었는지 저절로 저장됩니다. 그래서 한 번에 다 듣지 않아도 됩니다. 아래 세 강좌의 본문은 **영어**입니다(2026-10-26 확인).[^academy-courses]

일에 쓰는 법을 다루는 강좌는 세 개입니다. 뒤의 두 강좌는 앞 강좌를 먼저 들으라고 권합니다. 시간은 강좌 페이지에 적힌 값이며 바뀔 수 있습니다.[^academy-courses]

| 강좌 | 시간·수준 | 다루는 것 | 준비물 |
|---|---|---|---|
| **AI Foundations** | 약 70분, 입문 | AI·LLM 기초, 지시·배경 알려 주기, 결과 확인, 책임 | 계정·연습할 일 |
| **Applied AI Foundations** | 약 80분, 중급 | 작업 순서, 추론 모델, 확인할 곳, 스킬 | 계정·연습할 일 |
| **Agents and Workflows** | 약 90분, 중급 | [Work](07-projects-plugins.md#chat과-work의-차이)로 맡기고 확인·재사용하기 | 계정·연습할 일·Work 기능 |

AI는 인공지능을 줄인 말입니다. LLM은 많은 글을 배워 글로 답하는 AI를 뜻합니다.

AI Foundations는 기술 지식이 없어도 들을 수 있습니다. ChatGPT 계정과 연습할 실제 일 하나를 준비하세요.

Applied AI Foundations는 한 번의 질문을 반복해서 쓸 작업 순서로 바꾸는 법을 다룹니다. 이런 순서를 워크플로라고 합니다. 답하기 전에 더 오래 생각하는 추론 모델을 고르는 법도 배웁니다. ChatGPT 계정과 연습할 실제 일 하나가 필요합니다. AI Foundations를 먼저 듣기를 권합니다.

Agents and Workflows에서는 일을 맡긴 뒤 결과를 확인합니다. 스킬·예약 작업으로 다시 쓰는 법도 배웁니다. ChatGPT 계정과 연습할 실제 일 하나를 준비하세요. 일을 맡기는 기능도 쓸 수 있어야 합니다. 원문은 이를 "agent capabilities"라고 부르며, 강좌에서는 Work를 씁니다. 앞 두 강좌를 먼저 듣기를 권합니다.

강좌 본문을 끝까지 듣고 **시험(Assessment)에서 80% 이상** 받으면 **배지**를 이메일로 받습니다.[^academy-courses] 도움말은 이 배지가 자격증은 아니라고 밝힙니다.[^academy] 이 가이드의 [인증 시험](../00-common/certificate.md)도 같은 성격의 학습 배지입니다.

### 강좌에서 배우는 틀 — 이 가이드와 비교

숙제를 마친 뒤 "빠뜨린 답이 있나?" 하고 살펴볼 수 있습니다. 강좌에서도 답을 받은 뒤 "다 답했나? 앞뒤가 맞나?"처럼 스스로 묻게 합니다. 이런 확인 질문을 **CLEAR**라고 부릅니다. 영어 확인 항목의 첫 글자를 모은 이름입니다. 이 가이드의 확인 습관과 같은 생각입니다.[^academy-content]

강좌를 들을 생각이 없다면 아래 상자는 건너뛰어도 됩니다. 강좌를 들을 때 펼쳐 보세요. 강좌 용어와 이 가이드의 장을 짝지어 볼 수 있습니다.

::: details 강좌 용어와 이 가이드의 장 짝짓기 (눌러서 펼치기)

강좌에서 쓰는 이름은 영어 원문 그대로 적었습니다.

- **Task·Context·Expectation** (AI Foundations): 할 일, 배경, 답의 모양을 정해 부탁합니다. 배경은 누구를 위한 일인지, 왜 필요한지입니다. 답의 모양은 형식·길이·말투입니다. [1단계 4장 「좋은 프롬프트의 5요소」](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)와 같은 생각입니다.
- **CLEAR** (AI Foundations): 답을 받으면 스스로 묻습니다. 다 답했나(Complete)? 앞뒤가 맞나(Logical)? 근거가 있나(Evidence)? 읽을 사람에게 맞나(Audience)? 주제에서 벗어나지 않았나(Relevant)? [1단계 9장 「확인하는 네 가지 습관」](../00-common/09-safety.md#확인하는-네-가지-습관)과 [1단계 11장 「일의 무게만큼 확인하기」](../00-common/11-expert.md#일의-무게만큼-확인하기)를 함께 보세요.
- **"Use ChatGPT as the workspace, not the source of truth."** (AI Foundations): ChatGPT를 작업하는 곳으로 쓰라는 뜻입니다. 답만 보고 사실이라고 믿지는 마세요. 최신 사실·정책·가격·날짜는 믿을 만한 자료나 검색으로 먼저 찾으세요. 그다음 ChatGPT에 정리를 맡기세요. [6장 「웹 검색」](06-search.md#웹-검색-—-chatgpt가-인터넷을-찾아보게-하기)으로 이어집니다.
- **워크플로의 다섯 부분** (Applied AI Foundations): 목표·배경·단계·확인할 곳·결과물을 정합니다. 한 번에 전부 시키지 않고 단계마다 확인합니다. 이 장의 [「일을 맡기는 다섯 줄」](#일을-맡기는-다섯-줄-—-결과·자료·남길-것·검토-기준·모양)과 [1단계 5장 「3. 단계 나누기」](../00-common/05-prompt-patterns.md#_3-단계-나누기-—-프롬프트-체이닝)를 보세요.
- **워크플로 노트** (Applied AI Foundations): 일이 길어지면 ChatGPT가 처음 목표나 조건을 놓칠 수 있습니다. 그래서 목표, 정한 내용, 지킬 조건, 확인할 곳을 짧은 메모 하나에 적습니다. 다음 단계에서 다시 보여 주면 앞서 정한 내용을 이어 갈 수 있습니다. 이 메모를 [7장 「프로젝트」](07-projects-plugins.md#프로젝트-—-대화·파일·지침을-한-폴더에)에 파일로 두고 고칠 때마다 바꿔 두는 것은 이 가이드의 제안입니다.
- **에이전트에게 일 맡기기** (Agents and Workflows): 에이전트는 여러 일을 이어서 하는 AI입니다. 무엇을 만들지, 어떤 자료를 쓸지 미리 적으세요. 보내지 않기, 날짜·담당자 지어내지 않기처럼 금지할 일도 적습니다. 결과의 모양과 내가 확인할 것도 알려 주세요. 이 장의 [「일을 맡기는 다섯 줄」](#일을-맡기는-다섯-줄-—-결과·자료·남길-것·검토-기준·모양)과 거의 같습니다.
- **기능 고르는 규칙** (Agents and Workflows): 많은 경우에는 분명한 프롬프트 하나면 충분합니다. 다른 서비스의 자료가 필요하면 플러그인을 씁니다. 같은 일이 반복되면 스킬을 씁니다. 정해진 때마다 같은 확인을 하려면 예약 작업을 씁니다. [「반복하는 일은 틀로」](#반복하는-일은-틀로-—-지침·템플릿·스킬)와 [「정해진 때에 알아서」](#정해진-때에-알아서-—-예약-작업)를 보세요.

:::

강좌에는 직접 해 보는 활동이 많습니다. 옆 탭에 ChatGPT를 열어 두면 바로 따라 할 수 있습니다. 강좌는 휴대폰보다 컴퓨터로 듣기를 권합니다.[^academy-content]

### 무료로 볼 수 있는 공개 자료

Academy 강좌는 ChatGPT 계정으로 로그인해야 듣습니다. 아래 자료는 **무료**이며 소개 페이지를 로그인 없이 열 수 있습니다. 다만 실제 강의는 가입해야 들을 수 있는 곳도 있습니다. 부스트코스는 수강 신청이 필요합니다. 모두 2026-10-25에 공식 페이지를 직접 열어 확인했습니다.

| 자료 | 만든 곳 | 언어·분량 | 이런 분께 |
|---|---|---|---|
| [Introduction to Prompt Engineering](https://academy.openai.com/public/videos/introduction-to-prompt-engineering-2025-02-13) (영상) | OpenAI Academy | 영어 | 1단계 프롬프트 쓰기 복습 |
| [ChatGPT fundamentals](https://academy.openai.com/public/clubs/work-users-ynjqu/resources/chatgpt-basics) (글) | OpenAI Academy | 영어 | ChatGPT 기초 복습 |
| [ChatGPT Prompt Engineering for Developers](https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/) | DeepLearning.AI | 영어, 1시간 40분 | 개발자용 프롬프트 학습 |
| [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (GitHub) | Microsoft | 21강, **한국어 번역 있음** | 생성형 AI 앱 만들기 |
| [AI로 배우는 단계별 기획서 작성법](https://www.boostcourse.org/aix210) | 부스트코스 | **한국어**, 강의 3개와 실습 과제 | AI로 기획서 쓰기 |

Introduction to Prompt Engineering은 OpenAI가 만든 영상으로 복습하고 싶은 분께 맞습니다. 다음 편은 [Advanced Prompt Engineering](https://academy.openai.com/public/videos/advanced-prompt-engineering-2025-02-13)입니다.[^academy-public]

ChatGPT fundamentals는 OpenAI가 직접 정리한 기초 설명 글입니다.[^academy-public]

DeepLearning.AI 강좌는 OpenAI 직원(Isa Fulford)과 앤드루 응(Andrew Ng)이 함께 가르칩니다. **파이썬** 기초가 필요합니다. 무료는 "학습 플랫폼 베타 기간 한정"이라고 적혀 있습니다. 베타는 정식 출시 전 시험 운영을 뜻합니다. 지금도 무료인지는 페이지에서 확인하세요.[^dlai]

Microsoft 자료는 글·그림 등을 만드는 생성형 AI로 앱을 만드는 법을 다룹니다. 자료를 올려 두는 사이트인 GitHub에 [한국어판](https://github.com/microsoft/generative-ai-for-beginners/tree/main/translations/ko)이 있습니다. 개념을 설명하는 「Learn」 강의부터 읽으세요. 「Build」 강의에는 코드 예시가 있습니다.[^msgenai]

부스트코스는 AI로 계획을 설명하는 문서인 기획서를 쓰는 강좌입니다. 한국어로 AI를 일에 쓰는 법을 배우고 싶다면 살펴보세요. 수강 신청과 회원 가입이 필요합니다.[^boost]

영어 자료는 크롬 같은 웹 브라우저로 번역해 읽을 수 있습니다. 페이지에서 마우스 오른쪽 버튼을 누르세요. 이어서 「한국어로 번역」을 고르면 됩니다.

Andrej Karpathy의 유명한 영상도 있습니다. ChatGPT를 어떻게 만들고 쓰는지 설명합니다. [1단계 1장 「영상으로 더 보기」](../00-common/01-what-is-llm.md#영상으로-더-보기)와 [1단계 3장 「영상으로 더 보기」](../00-common/03-why-learn.md#영상으로-더-보기)에 모아 두었습니다.

Coursera의 유명 강좌 두 개는 돈을 내야 강의 자료를 볼 수 있습니다. 그래서 이 무료 목록에서 뺐습니다.[^coursera]

<Quiz id="ch111-academy" />

## 직접 해 보기

1. 메모장 첫 줄에 "날짜,품목,수량,금액"을 적으세요. 다음 줄부터는 날짜, 물건 이름, 개수, 쓴 돈 순서로 적습니다. 값 사이에는 첫 줄처럼 쉼표를 넣으세요. 이렇게 10줄쯤 지어내 적습니다. 저장할 때 파일 이름 끝을 .csv로 붙이세요. .txt가 뒤에 붙지 않게 해야 CSV 파일로 저장됩니다. 저장한 파일을 ChatGPT에 올립니다. "흔한 문제가 있는지 먼저 확인해 줘"라고 보내세요. 그다음 품목별 합계를 막대 차트로 받습니다. 계산 방법과 가정도 보여 달라고 하세요. 합계가 직접 더한 값과 같은지 확인합니다.
2. 「다섯 줄」 틀로 이번 주 할 일 정리를 부탁하세요. 검토 기준 줄을 빼고 한 번, 넣고 한 번 보내세요. 두 답이 어떻게 다른지 비교합니다.
3. "내일 아침에 물 마시라고 알려 줘"라고 부탁해 예약 작업을 만드세요. 옆 메뉴 「예약」에 보이는지 확인합니다. 다 봤으면 지우세요.
4. `@study` 로 공부 모드를 켜세요. 요즘 궁금했던 주제 하나를 골라 20분 복습 프롬프트로 배워 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 예시 파일 fees.csv를 올리세요. 1번처럼 "흔한 문제가 있는지 먼저 확인해 줘"라고 보냅니다. 두 번 적힌 다과와 금액이 빈 줄을 찾는지 보세요. 그다음 "수입·지출 합계와 남은 돈을 표로, 항목별 지출을 막대 차트로 보여 줘"라고 보냅니다. 표의 숫자가 직접 더한 값과 같은지 확인하세요. 마지막으로 [과제 점검표](../00-common/practice-kit.md#마지막에-남는-것)를 하나씩 확인합니다.

## 정리

- 전문가는 일을 맡기듯 말합니다. 결과·자료·남길 것·검토 기준·모양을 다섯 줄로 적습니다. 결과마다 정해 둔 곳을 확인한 뒤 씁니다.
- 바로 확인할 사실은 검색, 깊은 조사는 심층 리서치를 씁니다. 완성 파일은 Work에 맡깁니다. 어려운 생각에는 추론 수준을 높입니다. 기능이 되는지는 직접 시켜 보세요.
- 잘 된 답은 「프로젝트 소스에 추가」로 모읍니다. 반복할 일은 지침, 템플릿(Work), 스킬 순서로 틀을 만듭니다. 스킬은 도움말 기준 회사·학교 요금제에서 씁니다.
- Word·PowerPoint의 ChatGPT 추가 기능은 무료로도 쓸 수 있습니다. 크게 고치기 전에 복사본을 저장하고 계획부터 받으세요.
- 예약 작업은 대화에서 부탁해 만듭니다. 옆 메뉴 「예약」에서 확인하고 고칩니다. 프로젝트 안에서 만든 예약 작업은 그 프로젝트의 파일을 읽지 못합니다. 연결한 앱으로 메일을 보내거나 파일을 고치는 일은 내 허락을 기다리며 멈출 수 있습니다.
- 데이터 분석은 정리한 파일을 올려 시작합니다. 자료의 문제를 먼저 확인하고 계산 방법을 정하세요. 공부 모드는 `@study` 로 켭니다. 모든 요금제에서 쓰지만 프로젝트·임시 채팅에서는 켤 수 없습니다.
- 더 배우려면 OpenAI Academy를 살펴보세요. 로그인이 필요하며 약 70~90분 강좌 세 개가 있습니다. 무료 공개 자료도 있습니다. OpenAI Academy 공개 영상, DeepLearning.AI, Microsoft, 부스트코스를 참고하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Review criteria | 리뷰 크라이티리어 (검토 기준) | 결과가 잘됐는지 확인하는 기준 |
| Scheduled tasks | 스케줄드 태스크 (예약 작업) | 정한 때에 ChatGPT가 알아서 하는 일 |
| Data analysis | 데이터 애널리시스 (데이터 분석) | 파일의 표·숫자를 계산해 요약·차트로 보여 주기 |
| Template | 템플릿 | 예시 파일과 다시 쓸 지침을 묶은 틀 |
| Study mode | 스터디 모드 (공부 모드) | 질문과 차례차례 설명으로 가르치는 방식 |
| Characteristics | 캐릭터리스틱스 (특성) | 따뜻함·이모지 등 답의 분위기를 조절하는 설정 |
| Writing block | 라이팅 블록 (글쓰기 블록) | 답 안에서 바로 고칠 수 있는 글 상자 |
| OpenAI Academy | 오픈에이아이 아카데미 | OpenAI가 만든 무료 온라인 AI 강좌 |
| Add-in | 애드인 (추가 기능) | Word·PowerPoint 같은 프로그램에 붙여 쓰는 기능 |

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
