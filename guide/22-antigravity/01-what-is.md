# 1장. Antigravity는 무엇이고 앞의 두 도구와 무엇이 다른가

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Antigravity는 Google이 만든, **내 컴퓨터의 폴더에서 직접 일하는** AI 도구입니다. 데스크톱 앱과 터미널 프로그램 `agy`가 있습니다.
> 앞의 두 도구와 다른 점은 두 가지입니다. **무료 Google 계정으로도 모든 기능**을 쓸 수 있고, Codex 단계에서 만든 **`AGENTS.md`와 `.agents/skills`를 그대로 읽습니다.**

이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서(antigravity.google/docs)를 바탕으로 썼습니다. 2026년 12월 6일에 다시 확인해 달라진 내용을 고쳤지만, 기능과 메뉴 이름은 자주 바뀝니다.

## 네 가지 모양

Antigravity는 어디서 쓰느냐에 따라 네 가지로 나뉩니다.[^surfaces]

| 모양 | 하는 일 | 이 가이드 |
|---|---|---|
| Antigravity App | 데스크톱에서 에이전트에게 일을 맡기고 지켜보기 | 2장부터 |
| Antigravity CLI(`agy`) | 터미널에서 쓰기 | 6장 |
| 편집기 확장·Antigravity IDE | 코드 편집기 안에서 쓰기 | 다루지 않음 |
| SDK | 파이썬으로 에이전트 만들기 | 다루지 않음 |

출처: Antigravity 공식 문서(이 가이드의 정리)[^surfaces][^ide][^sdk]

앱과 CLI는 **같은 에이전트**를 사용하므로, 대부분의 기능을 양쪽에서 쓸 수 있습니다.[^same] 한 곳에서 로그인하면 내 컴퓨터에 있는 다른 형태의 Antigravity에서도 같은 계정으로 로그인됩니다.[^auth]

![Antigravity의 네 가지 모양: 앱(데스크톱)과 CLI agy(터미널)는 같은 에이전트를 돌리고, 한 곳에서 로그인하면 같은 로그인을 쓴다. 편집기 확장·Antigravity IDE와 SDK는 이 가이드에서 다루지 않는다](assets/ch601-surfaces.svg)

<Quiz id="ch601-surfaces" />

## 무료로도 모든 기능

Antigravity에서는 **어떤 요금제든 모든 기능**을 쓸 수 있습니다. 예약 작업과 CLI도 포함됩니다.[^all-features] 요금제에 따라 달라지는 것은 **사용량**과 **고를 수 있는 모델**입니다.

| 요금제 | 사용량 |
|---|---|
| 무료(Google AI Pro·Ultra가 아닌 계정) | 주 단위로 다시 채워짐 |
| Google AI Pro | 주간 한도까지 5시간마다 다시 채워짐 |
| Google AI Ultra | 가장 넉넉함, 5시간마다 다시 채워짐 |

출처: Antigravity 공식 문서(일부만 옮김)[^plans]

남은 사용량은 질문을 몇 번 했느냐가 아니라 **에이전트가 얼마나 많은 일을 했느냐**에 따라 줄어듭니다. 그래서 쉬운 일을 맡기면 더 많이 물을 수 있습니다.[^work]

예를 들어 보겠습니다.

- 「이 파일의 오타만 고쳐 줘」처럼 작은 일을 맡기면 사용량이 조금 줄어듭니다.
- 「폴더의 파일을 전부 읽고 정리해 줘」처럼 큰 일을 맡기면 한 번에 많이 줄어듭니다.

**세 도구 중 무료 계정으로 모든 기능을 쓸 수 있는 것은 Antigravity뿐입니다.** Claude Code는 유료 구독이 필요하고, Codex 장은 Plus 이상을 기준으로 썼습니다. 아직 유료 요금제를 쓰지 않는다면 이 단계부터 실습해도 됩니다.

개인 Google 계정(예: @gmail.com)이면 무료로 시작할 수 있습니다.[^personal] 단, **만 18세 이상**이어야 합니다.[^age]

::: details 자세히 (눌러서 펼치기)
- 이용 가능한 국가에서만 쓸 수 있습니다. 대한민국은 목록에 있습니다.[^country]
- 회사·학교에서 관리하는 계정은 개인 계정이 아니므로, 관리자가 허용해야 쓸 수 있습니다.[^workspace]
:::

<Quiz id="ch601-plans" />

## 모델 고르기

Antigravity에서는 Gemini뿐 아니라 다른 회사의 모델도 고를 수 있습니다.

AI가 답하기 전에 얼마나 깊이 따져 볼지도 정할 수 있습니다. 이 설정을 생각 수준(Low·Medium·High)이라고 하며, 기본은 Medium입니다. Low는 빨리 답해서 간단한 수정에 알맞고, High는 오래 생각해서 여러 단계가 얽힌 어려운 일에 알맞습니다.[^models]

고를 수 있는 모델은 요금제마다 다릅니다.

| 모델 | 무료 | Pro | Ultra |
|---|---|---|---|
| Gemini 4 Hydrogen | ✅ | ✅ | ✅ |
| Gemini 4 Neon | ❌ | ✅ | ✅ |
| Claude Sonnet 5.5 | ❌ | ✅ | ✅ |

출처: Antigravity 공식 문서(일부만 옮김, Pro의 Gemini 4 Neon은 유료 구독이나 일부 기기 체험판만, Pro의 Claude는 체험판 제외, 무료 칸에는 Google AI Plus도 들어감)[^model-table]

무료 계정이라면 **Gemini 4 Hydrogen으로 실습한다**고 생각하면 됩니다. 무료 계정의 기본 모델이라 따로 고르지 않아도 되니,[^default-model] 처음부터 어떤 모델을 쓸지 고민할 필요는 없습니다.

::: details 자세히 (눌러서 펼치기)
2026년 11월 1일에 확인했을 때는 무료 계정의 기준 모델로 Gemini 3.8 Flash를 안내했습니다. 12월 6일에 다시 확인해 보니 Gemini 3.8 Flash와 Gemini 4 Argon은 **기업용(Enterprise) 요금제에만** 남아 있었습니다.[^enterprise-only] 모델 목록은 이렇게 자주 바뀌므로, 앱의 모델 선택 메뉴에 보이는 이름을 따르세요.
:::

<Quiz id="ch601-models" />

## Claude Code·Codex와 무엇이 같고 다른가

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 데스크톱 | Claude 앱의 Code 탭 | ChatGPT 앱의 Codex | 독립 앱 |
| 규칙 파일 | `CLAUDE.md` | `AGENTS.md` | `AGENTS.md`·`GEMINI.md` |
| 이 폴더 스킬 | `.claude/skills` | `.agents/skills` | `.agents/skills` |
| 스킬 부르기 | `/이름` | `$이름` | `/이름` |
| 터미널 | `claude -p` | `codex exec` | `agy -p` |
| 무료 실습 | 안 됨 | 제한적 | 됨 |

출처: 이 가이드의 정리(근거는 각 장의 각주)

**가장 큰 차이는 규칙과 스킬을 따로 옮길 필요가 없다는 점입니다.** Antigravity는 폴더 안의 `AGENTS.md`·`GEMINI.md`와 `.agents/` 폴더를 읽습니다.[^discovery] Codex 단계에서 만든 파일도 이름과 위치가 같으므로 그대로 두면 됩니다. 3장에서 실제로 시험해 보겠습니다.

<Quiz id="ch601-compare" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Google Antigravity, Redesigned](https://www.youtube.com/watch?v=jYWQtG8BBSY)** · Google Antigravity · Antigravity가 어떤 도구인지 공식 소개 영상으로 먼저 보고 싶은 분 (2026년 11월, 4분)

<YouTube id="jYWQtG8BBSY" title="Google Antigravity, Redesigned" />

## 이 단계에서 할 일

Codex 5장까지 마친 정리도구 폴더를 Antigravity에서 **그대로** 엽니다. Codex를 건너뛰었다면 [3단계 Antigravity 목차](./)의 「연습 자료」에서 같은 상태로 시작할 수 있는 파일을 받을 수 있습니다.

1. 2장: 앱을 설치하고 폴더를 프로젝트로 열어 첫 정리를 맡깁니다.
2. 3장: 규칙과 스킬을 옮기지 않아도 규칙을 따르고 스킬을 사용하는지 시험합니다.
3. 4~5장: 권한·되돌리기, 계획·예약을 Claude Code·Codex와 비교합니다.
4. 6장: 터미널 `agy -p`의 사용법과 주의할 점을 익힙니다.
5. 7장: 비용·데이터·안전을 정리하고, 세 도구를 어떻게 함께 쓸지 정합니다.

## 정리

- Antigravity는 앱·CLI·편집기·SDK 네 가지 형태로 쓸 수 있습니다. 앱과 CLI는 같은 에이전트를 사용합니다.
- 모든 요금제에서 모든 기능을 쓸 수 있고, 사용량과 모델만 다릅니다. 무료 계정의 사용량은 주 단위로 다시 채워집니다.
- 만 18세 이상이고 개인 Google 계정이 있으면 무료로 시작할 수 있습니다.
- `AGENTS.md`와 `.agents/skills`를 Codex와 같은 이름·위치에서 읽습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Antigravity | 안티그래비티 | Google의 코딩 에이전트 도구 |
| `agy` | 에이지와이 | Antigravity의 터미널 프로그램 |
| Quota | 쿼터 | 정해진 기간에 쓸 수 있는 사용량 |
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
