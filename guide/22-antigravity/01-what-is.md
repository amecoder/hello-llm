# 1장. Antigravity는 무엇이고 앞의 두 도구와 무엇이 다른가

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Antigravity는 Google이 만든 AI 도구입니다. **내 컴퓨터의 폴더에서 직접 일합니다.** 컴퓨터에 설치하는 앱과, 글로 명령을 적는 화면인 터미널에서 쓰는 프로그램 `agy`가 있습니다.
> 앞의 두 도구와 다른 점은 둘입니다. **무료 Google 계정으로도 모든 기능**을 씁니다. Codex 단계에서 만든 **`AGENTS.md`와 `.agents/skills`도 그대로 읽습니다.** 앞의 것은 AI가 따를 규칙을 적은 파일입니다. 뒤의 것은 특정 일을 하는 방법을 모아 둔 폴더입니다.

이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서(antigravity.google/docs)를 바탕으로 썼습니다. 2026년 12월 6일에 다시 확인해 바뀐 곳을 고쳤습니다. 기능과 메뉴 이름은 자주 바뀝니다.

## 네 가지 모양

심부름을 맡기면 부탁한 일을 해 주듯, AI에게도 일을 맡길 수 있습니다. 이렇게 일을 맡아 하는 AI를 에이전트라고 부릅니다.

Antigravity는 쓰는 곳에 따라 네 가지 모양이 있습니다.[^surfaces]

그중에는 컴퓨터가 할 일을 적는 프로그램 안에서 쓰는 모양도 있습니다. 이렇게 컴퓨터가 할 일을 적은 글을 코드라고 합니다.

| 모양 | 하는 일 | 이 가이드 |
|---|---|---|
| Antigravity App | 컴퓨터 앱에서 AI에게 일을 맡기고 지켜보기 | 2장부터 |
| Antigravity CLI(`agy`) | 글로 명령을 적어 쓰기 | 6장 |
| 편집기 확장·Antigravity IDE | 코드를 쓰는 프로그램 안에서 쓰기 | 다루지 않음 |
| SDK | 파이썬으로 AI 에이전트 만들기 | 다루지 않음 |

출처: Antigravity 공식 문서(이 가이드의 정리)[^surfaces][^ide][^sdk]

CLI는 터미널에 글로 명령을 적어 쓰는 방식을 뜻합니다. 편집기 확장은 코드를 쓰는 프로그램에 기능을 더해 쓰는 도구입니다. IDE는 코드를 쓰고 고치는 일을 모아 둔 프로그램입니다. SDK는 프로그램을 만드는 데 쓰는 도구 모음입니다. 파이썬은 프로그램을 만드는 언어입니다.

앱과 CLI는 **같은 에이전트**를 씁니다. 그래서 기능 대부분을 양쪽에서 쓸 수 있습니다.[^same] 한 곳에서 로그인하면 내 컴퓨터의 다른 모양에서도 같은 로그인을 씁니다.[^auth]

![Antigravity의 네 가지 모양: 앱(데스크톱)과 CLI agy(터미널)는 같은 에이전트를 돌리고, 한 곳에서 로그인하면 같은 로그인을 쓴다. 편집기 확장·Antigravity IDE와 SDK는 이 가이드에서 다루지 않는다](assets/ch601-surfaces.svg)

<Quiz id="ch601-surfaces" />

## 무료로도 모든 기능

Antigravity는 **모든 요금제에서 모든 기능**을 쓸 수 있습니다. 정한 때에 일을 시키는 예약 작업과 CLI도 포함합니다.[^all-features] 요금제마다 다른 것은 **쓸 수 있는 양**과 **고를 수 있는 모델**입니다. 모델은 답을 만들고 일을 처리하는 AI를 말합니다.

| 요금제 | 사용량 |
|---|---|
| 무료(Google AI Pro·Ultra가 아닌 계정) | 주 단위로 다시 채워짐 |
| Google AI Pro | 5시간마다 다시 채워짐, 한 주 최대량 있음 |
| Google AI Ultra | 가장 넉넉함, 5시간마다 다시 채워짐 |

출처: Antigravity 공식 문서(일부만 옮김)[^plans]

Google AI Pro는 쓸 수 있는 양이 5시간마다 다시 채워집니다. 하지만 한 주 동안 쓸 수 있는 최대량도 있습니다. 이를 주간 한도라고 합니다. 그래서 5시간마다 채워져도 한 주 최대량을 넘겨 쓸 수는 없습니다.

사용량은 질문 개수가 아니라 **에이전트가 한 일의 양**에 따라 줄어듭니다. 그래서 쉬운 일이면 더 많이 물을 수 있습니다.[^work]

예를 들어 보겠습니다.

- 「이 파일의 오타만 고쳐 줘」처럼 작은 일은 사용량이 조금 줄어듭니다.
- 「폴더의 파일을 전부 읽고 정리해 줘」처럼 큰 일은 한 번에 많이 줄어듭니다.

**세 도구 중 무료 계정으로 모든 기능을 쓸 수 있는 것은 Antigravity뿐입니다.** Claude Code는 돈을 내고 구독해야 합니다. Codex 장은 ChatGPT의 유료 요금제인 Plus나 그보다 높은 요금제를 기준으로 했습니다. 아직 유료 요금제가 없다면 이 단계부터 실습해도 됩니다.

개인 Google 계정(예: @gmail.com)이면 무료로 시작할 수 있습니다.[^personal] 단, **만 18세 이상**이어야 합니다.[^age]

::: details 자세히 (눌러서 펼치기)
- 쓸 수 있도록 정해진 국가에서만 이용할 수 있습니다. 대한민국은 목록에 있습니다.[^country]
- 회사·학교에서 관리하는 계정은 개인 계정이 아닙니다. 그래서 계정을 관리하는 사람이 허락해야 씁니다.[^workspace]
:::

<Quiz id="ch601-plans" />

## 모델 고르기

Antigravity에서는 Gemini 말고 다른 회사 모델도 고를 수 있습니다.

숙제에서 오타를 찾을 때와 어려운 문제를 풀 때는 따져 볼 양이 다릅니다. AI도 답하기 전에 얼마나 깊이 따져 볼지 정할 수 있습니다. 이 값을 생각 수준이라고 합니다.

생각 수준은 Low·Medium·High로 나뉩니다. 차례로 낮음·중간·높음이라는 뜻입니다. 기본은 Medium입니다. Low는 빨리 답해서 간단한 수정에 맞습니다. High는 오래 생각해서 여러 단계가 얽힌 어려운 일에 맞습니다.[^models]

고를 수 있는 모델은 요금제마다 다릅니다.

| 모델 | 무료 | Pro | Ultra |
|---|---|---|---|
| Gemini 4 Hydrogen | ✅ | ✅ | ✅ |
| Gemini 4 Neon | ❌ | ✅ | ✅ |
| Claude Sonnet 5.5 | ❌ | ✅ | ✅ |

출처: Antigravity 공식 문서(일부만 옮김)

표의 Pro 칸은 돈을 내는지, 잠시 써 보는 체험판인지에 따라 다릅니다.

- 돈을 내고 Pro를 구독하면 Gemini 4 Neon과 Claude Sonnet 5.5를 쓸 수 있습니다.
- Pro 체험판에서는 Gemini 4 Neon을 쓸 수 있는 경우가 따로 있습니다. 일부 기기에서 제공하는 체험판일 때만 가능합니다. 여기서는 어떤 기기인지는 밝히지 않았습니다.
- Claude는 Pro 체험판으로 쓸 수 없습니다.

Google AI Plus는 Google의 또 다른 요금제 이름입니다. 이 표에서는 고를 수 있는 모델이 무료 계정과 같아서 무료 칸에 함께 넣었습니다. Google AI Plus 요금제가 무료라는 뜻은 아닙니다.[^model-table]

무료 계정이라면 **Gemini 4 Hydrogen으로 실습한다**고 생각하면 됩니다. 무료 계정의 기본 모델이라 따로 고르지 않아도 됩니다.[^default-model] 처음부터 모델을 고민할 필요는 없습니다.

::: details 자세히 (눌러서 펼치기)
2026년 11월 1일에 확인했을 때는 무료 계정의 기준 모델로 Gemini 3.8 Flash를 안내했습니다. 12월 6일에 다시 보니 Gemini 3.8 Flash와 Gemini 4 Argon은 **기업용(Enterprise) 요금제에만** 남았습니다.[^enterprise-only] 기업용은 회사에서 쓰도록 마련한 요금제입니다. 모델 목록은 이렇게 자주 바뀝니다. 그래서 앱의 모델 선택 메뉴에 보이는 이름을 따르세요.
:::

<Quiz id="ch601-models" />

## Claude Code·Codex와 무엇이 같고 다른가

보드게임의 규칙을 적어 두면 함께 보고 따를 수 있습니다. AI도 따를 규칙을 파일로 적어 둘 수 있습니다. 이를 규칙 파일이라고 합니다. 특정 일을 하는 방법을 묶어 둔 것은 스킬이라고 합니다.

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 데스크톱 | Claude 앱의 Code 탭 | ChatGPT 앱의 Codex | 따로 여는 앱 |
| 규칙 파일 | `CLAUDE.md` | `AGENTS.md` | `AGENTS.md`·`GEMINI.md` |
| 이 폴더 스킬 | `.claude/skills` | `.agents/skills` | `.agents/skills` |
| 스킬 부르기 | `/이름` | `$이름` | `/이름` |
| 터미널 | `claude -p` | `codex exec` | `agy -p` |
| 무료 실습 | 안 됨 | 제한적 | 됨 |

출처: 이 가이드의 정리(근거는 각 장의 각주)

표의 데스크톱은 컴퓨터에서 쓰는 앱을 뜻합니다. 스킬 부르기 칸의 빗금과 달러 기호는 스킬 이름 앞에 붙이는 표시입니다. Claude Code와 Antigravity는 빗금, Codex는 달러 기호를 씁니다.

**가장 큰 차이는 "옮길 필요가 없다"는 점입니다.** Antigravity는 폴더의 `AGENTS.md`·`GEMINI.md`와 `.agents/` 폴더를 읽습니다.[^discovery] Codex 단계에서 만든 파일 이름·위치와 같습니다. 3장에서 실제로 시험합니다.

<Quiz id="ch601-compare" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. 한국어 자막이 필요하면 YouTube 영상에서 설정(톱니바퀴)을 누르세요. 이어서 자막을 누르고, **자동 번역 → 한국어**를 고르세요. 화살표는 누르는 순서를 뜻합니다. 이렇게 하면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Google Antigravity, Redesigned](https://www.youtube.com/watch?v=jYWQtG8BBSY)** · Google Antigravity · Antigravity가 어떤 도구인지 공식 소개 영상으로 먼저 보고 싶은 분 (2026년 11월, 4분)

<YouTube id="jYWQtG8BBSY" title="Google Antigravity, Redesigned" />

## 이 단계에서 할 일

Codex 5장까지 마친 정리도구 폴더를 **그대로** Antigravity로 엽니다. Codex를 건너뛰었다면 [3단계 Antigravity 목차](./)의 「연습 자료」에서 같은 출발점 파일을 받을 수 있습니다.

1. 2장: 앱을 설치합니다. 일할 폴더를 프로젝트로 열고, 첫 정리를 맡깁니다.
2. 3장: 규칙과 스킬을 옮기지 않아도 지키는지 시험합니다.
3. 4~5장: AI가 할 수 있도록 허락하는 범위인 권한을 살펴봅니다. 되돌리기, 계획, 예약도 Claude Code·Codex와 비교합니다.
4. 6장: 터미널 명령인 `agy -p`를 쓰는 법과 주의할 점을 익힙니다.
5. 7장: 비용, AI가 다루는 자료인 데이터, 안전을 정리합니다. 세 도구를 어떻게 함께 쓸지도 정합니다.

## 정리

- Antigravity는 앱·CLI·편집기·SDK 네 가지 모양이 있습니다. 앱과 CLI는 같은 에이전트를 씁니다.
- 모든 요금제에 모든 기능이 있습니다. 다른 것은 사용량과 모델입니다. 무료는 주 단위로 다시 채워집니다.
- 만 18세 이상이고 개인 Google 계정이 있으면 무료로 시작할 수 있습니다.
- `AGENTS.md`와 `.agents/skills`를 Codex와 같은 이름·위치에서 읽습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Antigravity | 안티그래비티 | Google이 만든, 코딩 일을 맡기는 AI 도구 |
| `agy` | 에이지와이 | Antigravity를 글로 명령해 쓰는 프로그램 |
| Quota | 쿼터 | 정해진 기간에 쓸 수 있는 양 |
| GEMINI.md | 제미나이 엠디 | Antigravity가 읽는 또 하나의 규칙 파일 이름 |

<ChapterDone :chapter="601" />

다음 장: [2장. 앱 설치와 첫 정리](02-first-task.md)

[^surfaces]: Antigravity 공식 문서, 「Choose your Antigravity」. "Evolved from the Agent Manager into a standalone desktop command center (Antigravity App) alongside native terminal, editor, and programmatic SDK interfaces, Antigravity supports both synchronous interactive pair-programming and asynchronous background agent workflows independent of a single IDE." https://antigravity.google/docs/overview (확인일 2026-11-01)
[^ide]: Antigravity 공식 문서, 「Get started」. "Install the official Google Antigravity extension for your preferred editor, or download the standalone **Antigravity IDE**:" https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^sdk]: Antigravity 공식 문서, 「Google Antigravity SDK」. "The Google Antigravity SDK is a Python SDK for building autonomous AI agents powered by Antigravity and Gemini." https://antigravity.google/docs/sdk/overview (확인일 2026-11-01)
[^same]: Antigravity 공식 문서, 「Antigravity features」. "The Antigravity App and the Antigravity CLI run the same agent, so most features work on both." https://antigravity.google/docs/features (확인일 2026-11-01)
[^auth]: Antigravity 공식 문서, 「Authenticate」. "Signing in on one local surface shares your credentials across your local environment." https://antigravity.google/docs/install (확인일 2026-11-01)
[^all-features]: Antigravity 공식 문서, 「Plans」. "All plans receive the following baseline features:" / "Access to all product features, such as scheduled tasks and the CLI" https://antigravity.google/docs/plans (확인일 2026-11-01)
[^plans]: Antigravity 공식 문서, 「Plans」. "The highest, most generous quota, refreshed every five hours" / "A high, generous quota, refreshed every five hours until the weekly limit is reached" / "A meaningful quota, refreshed weekly" https://antigravity.google/docs/plans (확인일 2026-11-01)
[^work]: Antigravity 공식 문서, 「Plans」. "As a result, you receive more prompts when your tasks are straightforward and the agent can complete the work quickly, while more complex tasks consume more quota." https://antigravity.google/docs/plans (확인일 2026-11-01)
[^personal]: Antigravity 공식 문서, 「FAQ」. "Personal Google Accounts (such as `@gmail.com` addresses) can use Google Antigravity on any plan, including the free tier." https://antigravity.google/docs/faq (확인일 2026-11-01)
[^age]: Antigravity 공식 문서, 「FAQ」. "Currently, Antigravity is unavailable to users under 18." https://antigravity.google/docs/faq (확인일 2026-11-01)
[^workspace]: Antigravity 공식 문서, 「FAQ」. "Work or school accounts managed by an organization, such as Google Workspace accounts, aren’t personal Google Accounts." https://antigravity.google/docs/faq (확인일 2026-11-01)
[^models]: Antigravity 공식 문서, 「Choose a model」. "Most adjustable Gemini models offer `Low`, `Medium` (default), and `High` thinking levels." https://antigravity.google/docs/models (확인일 2026-12-06)
[^model-table]: Antigravity 공식 문서, 「Choose a model」. "| Model | Free & Google AI Plus | Google AI Pro | Google AI Ultra | Enterprise |" / "| Gemini 4 Hydrogen | ✅ | ✅ | ✅ | ✅ |" / "| Gemini 4 Neon | ❌ | ✅† | ✅ | ✅ |" / "† Available with paid Google AI Pro plans or on trial with eligible premium devices." / "\*\* Available on Google AI Pro for non-trial subscriptions only." https://antigravity.google/docs/models (확인일 2026-12-06)
[^default-model]: Antigravity 공식 문서, 「Choose a model」. Gemini 4 Hydrogen "is the default model for Free, Google AI Plus, and standard Google AI Pro trial accounts." https://antigravity.google/docs/models (확인일 2026-12-06)
[^enterprise-only]: Antigravity 공식 문서, 「Choose a model」. "| Gemini 3.8 Flash | ❌ | ❌ | ❌ | ✅ |" / "| Gemini 4 Argon | ❌ | ❌ | ❌ | ✅ |" https://antigravity.google/docs/models (확인일 2026-12-06)
[^discovery]: Antigravity 공식 문서, 「Customization discovery」. "**Workspace**: the `.agents/` folder in your project, plus `AGENTS.md` and `GEMINI.md` files." https://antigravity.google/docs/customization-discovery (확인일 2026-11-01)
[^country]: Antigravity 공식 문서, 「FAQ」. "Google Antigravity is available in the following countries and territories." / "South Korea" https://antigravity.google/docs/faq (확인일 2026-11-01)
