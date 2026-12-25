# 14장. 전문가처럼 쓰기 — 판단하고, 시험하고, 쌓아 가기

<Badge type="warning" text="심화" /> 앞 장을 익힌 뒤 더 잘 쓰고 싶을 때 읽으세요.

> **한 줄 요약**: 버튼을 많이 안다고 AI를 잘 쓰는 것은 아닙니다. **무엇을 맡길지 고르고, 맡기기 전에 시험하고, 되풀이하는 부탁은 적어 두는** 힘도 필요합니다.
> 이 장은 1~13장에서 배운 기능을 **내 일에 맞게 함께 쓰는 법**을 다룹니다. 끝에는 Anthropic이 만든 강좌 모음 Claude Academy를 소개합니다.

이 장은 새 기능을 거의 다루지 않습니다. 앞에서 배운 Claude 기능을 언제, 어떻게 쓸지 알아봅니다.

**어느 AI에나 통하는 방법**은 [1단계 11장 「전문가처럼 쓰기」](../00-common/11-expert.md)에 있습니다. 먼저 읽고 오면 이 장이 쉬워집니다. 여기서는 그 방법을 Claude의 기능과 메뉴에 맞춰 봅니다. 앞서 배운 방법을 짧게 떠올려 보세요.

- **무엇을 맡길지 판단하기(4D)**: 친구와 숙제를 나눌 때도 맡길 일과 직접 할 일을 고릅니다. AI를 쓸 때도 맡기기·설명하기·가려보기·책임지기가 필요합니다. 이 네 가지 힘을 영어 이름의 첫 글자를 따서 4D라고 부릅니다.
- **맡기기 전에 시험하기**: 이미 답을 아는 일을 맡겨 봅니다. 그런 다음 내 답과 맞는지 봅니다. 예를 들어 이미 답장을 써 둔 메일을 맡깁니다. 그러면 내 답장과 비교할 수 있습니다.
- **배울 때 질문받기**: 답을 바로 받지 않습니다. Claude가 묻는 질문에 답하며 배웁니다.

## 일에 맞는 도구 고르기

메뉴를 고르기 전에 지금 할 일을 먼저 보세요. 어떤 일인지 알면 알맞은 기능을 고르기 쉽습니다.[^academy-tabs]

| 이런 일이면 | 이걸 쓴다 | 자세히 |
|---|---|---|
| 묻고, 다듬고, 같이 생각한다 | 보통 대화 | [1단계](../00-common/) |
| 간단한 사실, 오늘 일어난 일 | 웹 검색 | [6장](06-search.md#언제-무엇을-쓸까) |
| 최신 정보 없이 깊이 따진다 | 확장 사고(오래 생각하고 답하기) | [6장](06-search.md#언제-무엇을-쓸까) |
| 자료를 많이 모아 보고서를 쓴다 | 리서치(자료 조사, 유료) | [6장](06-search.md#언제-무엇을-쓸까) |
| 한 가지 일을 계속 이어 간다 | 프로젝트(자료와 규칙을 모으는 곳) | [7장](07-projects.md#프로젝트-—-자료와-지침을-한곳에) |
| 문서·표·발표 파일이 필요하다 | 파일 만들기 | [4장](04-files-artifacts.md#파일-만들어-받기-—-excel·word·powerpoint·pdf) |
| 여러 단계를 맡겨 결과를 받는다 | Cowork(일을 맡기는 기능, 유료) | [9장](09-cowork.md#cowork란-—-대화가-아니라-일을-맡긴다) |
| 정해진 때마다 되풀이한다 | 예약 작업(유료) | [9장](09-cowork.md#정해진-때에-알아서-—-예약-작업) |

웹 검색·확장 사고·리서치를 고르는 기준은 도움말에 나옵니다.[^when] 나머지는 앞 장에서 배운 내용을 모았습니다.

대부분은 맨 윗줄, 보통 대화 하나로 충분합니다.

<Quiz id="ch214-tools" />

## 반복하는 일은 쌓아 두기

쓰다 보면 같은 말을 되풀이하게 됩니다. 같은 부탁을 한 번 적어 두면, 다음부터는 Claude가 그 내용을 보고 시작합니다.

적어 둘 곳은 네 가지입니다. 처음부터 다 쓸 필요는 없습니다. 아래 순서로 필요할 때 하나씩 더하세요.[^academy-layers] 지금 적어 둘지 더 써 본 뒤에 정할지 헷갈리나요? 그럴 때는 [1단계 11장 「반복하는 일은 쌓아 두기」](../00-common/11-expert.md#반복하는-일은-쌓아-두기)를 먼저 읽어 보세요. 아직 틀로 만들 때가 아닌지 판단하는 기준이 있습니다.

1. **모든 대화에 같은 부탁을 한다** → 늘 지킬 규칙인 [지침](05-memory.md#지침-—-모든-대화에-적용할-규칙)에 적습니다.
2. **한 가지 일을 계속 이어 간다** → 자료와 규칙을 모으는 [프로젝트](07-projects.md#프로젝트-—-자료와-지침을-한곳에)로 묶습니다.
3. **같은 순서를 매번 설명한다** → 일하는 순서를 담은 [스킬](08-connectors-skills.md#스킬-—-일하는-방식을-넣어-두기)로 만듭니다.
4. **잘 다듬은 스킬을 묶어서 나누고 싶다** → 여러 스킬을 한 꾸러미인 [플러그인](08-connectors-skills.md#플러그인-—-업무별-꾸러미)으로 묶습니다. 플러그인은 유료 요금제 기능입니다.[^plugins]

이렇게 하면 매번 새로 설명할 일이 조금씩 줄어듭니다.

프로젝트와 스킬이 헷갈리면 이렇게 기억하세요. **프로젝트는 자료를 담고, 스킬은 일하는 순서를 담습니다.**[^academy-skills-vs] 자세한 차이는 [8장 「지침·프로젝트·커넥터와 무엇이 다른가」](08-connectors-skills.md#지침·프로젝트·커넥터와-무엇이-다른가)에 있습니다.

### 만든 스킬은 켜고 끄며 비교하기

스킬을 만들었다면 같은 부탁을 두 번 보내 보세요. 한 번은 스킬을 켜고, 한 번은 끕니다. 두 답을 비교하면 스킬이 도움이 되는지 볼 수 있습니다. 고치는 요령은 [1단계 11장 「만든 틀은 시험해 보고 고치기」](../00-common/11-expert.md#만든-틀은-시험해-보고-고치기)에 있습니다.

「사용자 지정」을 누른 뒤 「Skills」로 가세요. 그곳에서 스킬을 켜고 끌 수 있습니다([8장 「기본 스킬과 내 스킬」](08-connectors-skills.md#기본-스킬과-내-스킬)).[^skills-use] 꺼 둔 스킬은 Claude가 쓰지 않습니다.

<Quiz id="ch214-layers" />

## 표와 숫자 맡기기

표를 파일로 올리는 방법은 [4장 「파일 올리기」](04-files-artifacts.md#파일-올리기)에 있습니다. 쉼표로 칸을 나눈 표 파일을 CSV라고 합니다. TSV는 비슷하지만 탭이라는 간격 표시로 칸을 나눕니다.

이런 파일을 올리면 Claude가 숫자와 내용을 살펴봅니다. 또 숫자를 그림으로 보여 주는 차트를 그려 줍니다. 차트는 그림 파일 형식인 PNG로도 받을 수 있습니다.[^create]

```
첨부한 CSV는 지난 석 달 동네 가게의 품목별 판매 기록이야. 품목별 합계를 큰 순서로 표로 만들고, 막대 차트를 PNG 그림으로 만들어 줘.
계산에 쓴 방법도 한 줄씩 적어 줘.
```

숫자를 맡기면 결과를 믿어도 될지 걱정됩니다. 먼저 **이미 계산해 둔 지난 자료**를 맡겨 보세요. 그러면 내가 구한 답과 맞는지 볼 수 있습니다. 방법과 예는 [1단계 11장 「표와 숫자 맡기기」](../00-common/11-expert.md#표와-숫자-맡기기)에 있습니다. 중요한 계산은 다른 계산 프로그램이나 손으로 다시 확인하세요([4장](04-files-artifacts.md#파일-만들어-받기-—-excel·word·powerpoint·pdf)).

<Quiz id="ch214-data" />

## 더 배우려면 — Claude Academy

**Claude Academy**는 Anthropic이 만든 온라인 강좌 모음입니다. 아래 강좌의 강의 본문은 로그인 없이 볼 수 있습니다. 본문은 모두 **영어**입니다.[^academy-courses][^academy-time]

| 강좌 | 강의 수 | 이런 분께 | 준비물 |
|---|---|---|---|
| [AI Fluency: Framework and foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations) | 14강 + 퀴즈 | AI 경험과 상관없이 누구나 | 아무 AI 서비스 계정(무료 가능) |
| [AI capabilities and limitations](https://academy.claude.com/courses/ai-capabilities-and-limitations) | 13강 + 퀴즈 | AI가 답하는 까닭이 궁금한 분 | 미리 배울 내용 없음 |
| [Claude 101](https://academy.claude.com/courses/claude-101) | 13강 + 퀴즈 | 일에 Claude를 처음 쓰는 분 | Claude 계정(무료 포함) |
| [Introduction to Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork) | 14강 + 퀴즈 | 파일·앱을 오가며 일하는 분 | 유료 요금제 |

- Claude 101의 Cowork·리서치 강의에는 유료 요금제가 필요합니다.
- Introduction to Claude Cowork에서 폴더를 쓰는 강의에는 컴퓨터 앱이 필요합니다. 프로그램을 만드는 코딩은 몰라도 됩니다.
- 앞의 두 강좌는 Claude가 아닌 다른 AI로 들어도 됩니다. 어느 강좌를 먼저 들어도 됩니다.[^academy-courses]
- 「AI Fluency」의 마지막 퀴즈에서 80% 이상 맞히면 **수료 배지**를 계정에 추가할 수 있습니다. 강좌를 마쳤다는 표시이며, 영어로 completion badge라고 합니다. 자격증은 아닙니다.[^academy-courses] 이 가이드의 [이해도 확인 시험](../00-common/certificate.md)도 같은 성격의 학습 배지입니다.

영어가 어렵다면 페이지를 번역해서 읽어 보세요. 크롬처럼 웹페이지를 여는 프로그램을 브라우저라고 합니다. 브라우저에서 페이지 위에 마우스를 놓고 오른쪽 버튼을 누르세요. 메뉴가 보이면 「한국어로 번역」을 누릅니다.

### 강좌에서 배우는 틀 — 이 가이드와 비교

강좌에는 이 가이드에서 배운 내용도 나옵니다. 하지만 다른 이름을 쓰기도 합니다. 아래 목록을 보면 새 용어의 뜻을 짐작하기 쉽습니다. 지금 다 읽을 필요는 없습니다. 강좌를 듣다가 낯선 이름이 나오면 펼쳐 보세요.

::: details 강좌 용어와 이 가이드의 절 (눌러서 펼치기)
강좌에서 쓰는 이름은 영어 원문 그대로 적었습니다.

- **Setting the stage · Defining the task · Specifying rules** (Claude 101): 내 역할과 목표를 알려 줍니다. 할 일과 말투·형식·예시도 정해 부탁합니다.[^academy-stage] AI에게 보내는 글인 프롬프트를 설명한 [1단계 4장 「좋은 프롬프트의 5요소」](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)와 같은 생각입니다.
- **4D — Delegation · Description · Discernment · Diligence** (Claude 101, AI Fluency): 맡기기·설명하기·가려보기·책임지기입니다. [1단계 11장 「전문가는 무엇이 다른가」](../00-common/11-expert.md#전문가는-무엇이-다른가)를 보세요.
- **Evals** (Claude 101, Cowork): 이미 답을 아는 일로 시험해 보기입니다. [1단계 11장 「맡기기 전에 시험해 보기」](../00-common/11-expert.md#맡기기-전에-시험해-보기)와 이 장의 [「만든 스킬은 켜고 끄며 비교하기」](#만든-스킬은-켜고-끄며-비교하기)를 보세요.
- **Chat · Cowork · Code** (Claude 101): 주고받으며 하는 일은 대화로 합니다. 일을 맡길 때는 Cowork를 씁니다. 프로그램을 만들 때는 Claude Code를 씁니다.[^academy-tabs] [9장 「Cowork란」](09-cowork.md#cowork란-—-대화가-아니라-일을-맡긴다)과 이 장의 [「일에 맞는 도구 고르기」](#일에-맞는-도구-고르기)를 보세요.
- **결과물·자료·나만 아는 사정** (Cowork): 받고 싶은 결과와 쓸 자료를 적습니다. 나만 아는 사정도 함께 알려 줍니다.[^academy-review] [9장 「맡기는 요령」](09-cowork.md#맡기는-요령)과 같습니다.
- **결과 검토 세 질문** (Cowork): 답을 받으면 세 가지를 스스로 따져 보세요. 원한 결과인가? 사실이 맞나? 지어낸 데는 없나?[^academy-review] [1단계 9장 「확인하는 네 가지 습관」](../00-common/09-safety.md#확인하는-네-가지-습관)을 함께 보세요.
- **"projects store knowledge, skills perform tasks"** (Claude 101): 프로젝트는 자료를 담습니다. 스킬은 일하는 순서를 담습니다.[^academy-skills-vs] 이 장의 [「반복하는 일은 쌓아 두기」](#반복하는-일은-쌓아-두기)를 보세요.
:::

::: details 3단계를 마친 뒤에 볼 강좌 (눌러서 펼치기)
[Introduction to agent skills](https://academy.claude.com/courses/introduction-to-agent-skills)는 6강짜리 강좌입니다. 스킬 파일을 직접 만들고 싶은 분께 맞습니다.[^academy-courses] 모든 내용은 Claude Code를 기준으로 설명합니다. Claude Code는 3단계에서 다룰 개발자용 도구입니다. 그래서 프로그램 만들기를 돕는 도구를 배우는 3단계(코딩 에이전트 도구)를 마친 뒤에 보세요.
:::

<Quiz id="ch214-academy" />

## 직접 해 보기

[13장 「실습할 때 지킬 세 가지」](13-practice.md#실습할-때-지킬-세-가지)처럼, 실제 회사 자료 대신 지어낸 자료로 해 보세요.

1. [1단계 11장 「직접 해 보기」](../00-common/11-expert.md#직접-해-보기)의 2~3번을 Claude에서 해 보세요. 답을 아는 메일로 시험하는 연습입니다. 내가 Claude에게 보낸 부탁을 다시 읽어 보세요. 그중 맞는 답을 얻는 데 도움이 된 한 줄을 고릅니다. 그 줄을 [5장 지침](05-memory.md#지침-—-모든-대화에-적용할-규칙)이나 프로젝트 지침에 넣어 둡니다.
2. 날짜·품목·금액 표를 10줄쯤 지어내 CSV로 저장하세요. 먼저 물건 종류별 합계를 손으로 구합니다. 그다음 이 장의 CSV 프롬프트를 보내세요. 프롬프트는 AI에게 보내는 글로, 위 상자에 있는 부탁입니다. 표와 PNG 차트를 받으면 두 합계가 맞는지 봅니다.
3. 스킬을 하나 만들었다면 같은 부탁을 두 번 보내세요. 스킬을 켜고 한 번, 끄고 한 번 보냅니다. 그런 다음 두 답을 비교해 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 예시 파일 fees.csv를 올리세요. 그다음 "중복이나 빈 값이 있으면 먼저 알려 줘. 그다음 수입·지출 합계와 남은 돈을 표로, 항목별 지출을 막대 차트 PNG로 만들어 줘"라고 보내세요.

여기서 중복은 같은 내용이 두 번 적혔다는 뜻입니다. 수입은 들어온 돈이고, 지출은 쓴 돈입니다. 다과는 차와 과자 같은 간단한 먹을거리입니다. Claude가 두 번 적힌 다과와 금액이 빈 줄을 찾는지 보세요. 마지막으로 [과제 점검표](../00-common/practice-kit.md#마지막에-남는-것)를 하나씩 확인하세요.

## 정리

- 어느 AI에나 통하는 판단·시험·확인 방법은 1단계 11장에 있습니다. 이 장은 그 방법을 Claude 기능에 맞춰 봅니다.
- 메뉴보다 지금 할 일을 먼저 보세요. 대부분은 보통 대화 하나로 충분합니다.
- 같은 부탁은 지침 → 프로젝트 → 스킬 → 플러그인(유료) 순서로 쌓습니다. 필요해질 때 하나씩 더하세요.
- 만든 스킬은 「사용자 지정」 → 「Skills」에서 켜고 끕니다. 같은 부탁을 두 번 보내 답을 비교하세요.
- 표 파일을 올리면 내용을 살펴본 결과와 차트를 받을 수 있습니다. 차트는 PNG 그림으로도 받을 수 있습니다. 믿기 전에 지난 자료로 답을 맞춰 보세요.
- 더 배우려면 Claude Academy 강좌를 보세요. 본문은 영어이며, 로그인 없이 읽을 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Claude Academy | 클로드 아카데미 | Anthropic이 만든 온라인 강좌 모음 |

4D·Evals 같은 강좌 용어는 [1단계 11장 「용어 정리」](../00-common/11-expert.md#용어-정리)에 있습니다. Evals는 이미 답을 아는 일로 AI를 시험해 보기라는 뜻입니다.

<ChapterDone :chapter="214" />

다음 장: 2단계 Claude 가이드를 마쳤습니다. [2단계 · Claude 목차](./)에서 다시 볼 장을 고르거나, [AI 지식 레벨 시험](../00-common/level-test.md)으로 실력을 확인해 보세요.

[^academy-tabs]: Claude Academy 「Claude 101」 강의 「How you'll work with Claude on your desktop」. "You won't pick a tab first — you'll notice what kind of work is in front of you, and the tab follows." / "Turn-by-turn work happens in Chat. Work you hand off runs in Cowork. Building software happens in the Code tab." https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code (확인일 2026-10-26)
[^academy-layers]: Claude Academy 「Introduction to Claude Cowork」 강의 「Get better results faster」. "You're not going to start with all four of these on Day 1." / "you'll realize what global instructions make sense to apply to every conversation." / "You'll start to see your recurring workstreams and what makes sense to have as a project." / "If you find you're explaining the same workflows to Claude multiple times, those will be the right opportunities for your first skills." / "plugins will come in as you have something worth sharing." https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale (확인일 2026-10-26)
[^academy-skills-vs]: Claude Academy 「Claude 101」 강의 「Working with skills」. "projects store knowledge, skills perform tasks" https://academy.claude.com/courses/claude-101/working-with-skills (확인일 2026-10-26)
[^academy-stage]: Claude Academy 「Claude 101」 강의 「Your first conversation with Claude」. "One, setting the stage. What is your role and what are your objectives?" / "Two, defining the task. What action do you want Claude to take?" / "Three, specifying rules. Is there a style or tone you want Claude to use? Are there examples that you can attach to show Claude?" https://academy.claude.com/courses/claude-101/your-first-conversation-with-claude (확인일 2026-10-26)
[^academy-review]: Claude Academy 「Introduction to Claude Cowork」 강의 「Hand Claude Cowork your first task」. "name the deliverable, the inputs, and any nuance" / "Does it meet the actual objective?" / "Are the facts accurate?" / "Does anything sound made up?" https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop (확인일 2026-10-26)
[^academy-courses]: Claude Academy 강좌 첫 페이지. AI Fluency: Framework and foundations "14 lessons · 1 quiz", "Our goal is to make AI Fluency accessible and useful to everyone, no matter what stage of AI expertise you find yourself at." 같은 강좌 강의 「Introduction to AI Fluency」 "you're welcome to work with any language model you prefer." / "No paid subscriptions required to complete course activities", 퀴즈 "A score of 80% or higher passes." https://academy.claude.com/courses/ai-fluency-framework-foundations · AI capabilities and limitations "13 lessons · 1 quiz", "None. This course assumes no technical background and no prior experience with AI tools.", "Anyone who uses, or is about to start using, generative AI in their work or studies and wants to understand why it behaves the way it does.", "The two are designed to be taken in either order" https://academy.claude.com/courses/ai-capabilities-and-limitations · Claude 101 "13 lessons · 1 quiz", "A Claude account on any plan (Free, Pro, Max, Team, or Enterprise)", "A few features covered here require a paid plan to try hands-on: Cowork and Research (Pro, Max, Team, and Enterprise plans)", "Anyone getting started with Claude at work." https://academy.claude.com/courses/claude-101 · Introduction to Claude Cowork "14 lessons · 1 quiz", "Knowledge workers whose day is spent moving information between files, apps, and tools", "A paid Claude plan (Pro, Max, Team, or Enterprise); the Claude desktop app for the lessons that work on folders on your computer", "no coding or command-line experience needed" https://academy.claude.com/courses/introduction-to-claude-cowork · Introduction to agent skills "6 lessons", "Explain what skills are, where they live, and how Claude Code matches them to requests" https://academy.claude.com/courses/introduction-to-agent-skills · 강의 본문은 로그인하지 않은 브라우저에서 열림을 확인 (확인일 2026-10-26)
[^academy-time]: 강좌 첫 페이지에 걸리는 시간은 적혀 있지 않습니다(확인일 2026-10-26).
[^when]: Anthropic 도움말, 「When should I use web search, extended thinking, and research?」. "Web search is best for straightforward, factual queries that can be answered with one or two tool calls" / "Extended thinking shines when tackling complex reasoning tasks that don't require recent info from the web" / "Research is optimal for comprehensive information gathering requiring five or more tool calls over 1-3 minutes" https://support.claude.com/en/articles/11095361 (확인일 2026-10-26)
[^plugins]: Anthropic 도움말, 「Use plugins in Claude」. "Plugins are available to all paid plans (Pro, Max, Team, Enterprise)." / "Each plugin bundles skills, connectors, and sub-agents into a single package" https://support.claude.com/en/articles/13837440 (확인일 2026-10-26)
[^skills-use]: Anthropic 도움말, 「Use skills in Claude」. "Toggle any skill on or off using the switch next to it. Disabled skills won't be available to Claude." https://support.claude.com/en/articles/12512180 (확인일 2026-10-26)
[^create]: Anthropic 도움말, 「Create and edit files with Claude」. "You can also upload CSV, TSV, and other files for data analysis and visualization." / "Claude can create data visualizations in image files like PNG." https://support.claude.com/en/articles/12111783 (확인일 2026-10-26)
