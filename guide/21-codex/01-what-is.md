# 1장. Codex는 무엇이고 Claude Code와 무엇이 다른가

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Codex는 OpenAI가 만든 AI 도구입니다. **내 컴퓨터의 폴더에서 직접 일합니다.** 지금은 **ChatGPT 데스크톱 앱 안에서 「Codex」를 골라** 씁니다.
> 하는 일은 Claude Code와 거의 같습니다. 이 단계에서는 Claude Code 장에서 만든 「정리 도구」를 Codex로 옮깁니다. 그 과정에서 **다른 점만** 배웁니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서(learn.chatgpt.com)를 바탕으로 썼습니다. 기능과 메뉴 이름은 자주 바뀝니다.

## ChatGPT 앱 안의 세 가지 방식

컴퓨터에서는 Codex를 따로 설치하지 않습니다. **컴퓨터에 설치하는 ChatGPT 데스크톱 앱 하나에** 세 가지 방식이 함께 들어 있습니다.[^modes]

| 방식 | 이럴 때 | 예 |
|---|---|---|
| Chat | 묻고 답하기 | 질문, 생각 떠올리기, 글 다듬기 |
| Work | 결과물까지 맡기기 | 보고서, 발표 자료, 파일 살펴보기 |
| **Codex** | 폴더에서 직접 일하기, 기술 정보 보기 | 파일 고치기, 바뀐 내용 확인 |

출처: Codex 공식 문서(일부만 옮김)[^modes]

Work와 Codex는 할 수 있는 일이 겹칩니다. 차이는 **보여 주는 방식**입니다. Work는 완성된 결과물을 보여 줍니다. 파일의 변경 기록을 남기는 Git 같은 기술 정보는 숨깁니다. 컴퓨터에 할 일을 시키는 글인 ‘명령’도 숨깁니다. 이런 정보는 컴퓨터가 일을 어떻게 했는지 보여 줍니다. Codex는 무엇이 바뀌었는지까지 보여 줍니다.[^compare]

예를 들어 숙제 파일을 고쳤다고 해 보세요. Codex는 어느 줄이 빠지고 새로 들어왔는지 보여 줍니다. 이렇게 바뀐 부분만 모아 보여 주는 것을 diff(디프, 차이)라고 합니다.

![ChatGPT 데스크톱 앱 하나에 든 세 방식: Chat은 묻고 답하기, Work는 Git·명령 같은 기술 정보를 숨기고 완성된 결과물을 보여 주기, Codex는 폴더에서 직접 일하고 무엇이 바뀌었는지(diff)까지 보여 주기](assets/ch501-three-modes.svg)

컴퓨터가 할 일을 코드로 쓰는 코딩을 하지 않는 사람도 Codex를 써도 됩니다. 공식 문서도 Codex가 편하면 조사·문서·발표 자료 같은 일에도 계속 써도 된다고 말합니다.[^prefer]

이 가이드가 Codex를 고른 이유는 **바뀐 내용을 직접 확인할 수 있어서**입니다. Claude Code 장에서 정리한 메모를 원본과 맞춰 보는 습관을 익혔다면, Codex에서도 그 습관을 이어 갈 수 있습니다.

<Quiz id="ch501-modes" />

## Claude Code와 무엇이 같고 다른가

Claude Code에서 배운 것은 Codex에도 거의 다 있습니다. **이름과 위치가 다를 뿐**입니다.

아래 표의 ‘권한’은 AI가 해도 되는 일의 범위입니다. ‘체크포인트’는 되돌아갈 수 있게 저장해 둔 지점입니다.

| Claude Code | Codex | 배우는 곳 |
|---|---|---|
| Claude 앱의 Code 탭 | ChatGPT 앱에서 「Codex」 선택 | 2장 |
| `CLAUDE.md` | `AGENTS.md` | 3장 |
| 권한 모드(수동 등) | 권한 메뉴(Ask for approval 등) | 4장 |
| 되감기(체크포인트) | Git으로 되돌리기 | 4장 |
| `.claude/skills` · `/이름` | `.agents/skills` · `$이름` | 5장 |
| 예약 작업 | Scheduled | 6장 |
| `claude -p` | `codex exec` | 7장 |

출처: 이 가이드의 정리(공식 문서는 두 도구를 직접 비교하지 않음)

**가장 큰 차이는 규칙 파일 이름입니다.** 규칙 파일에는 AI가 지킬 약속을 적습니다. Codex는 일을 시작하기 전에 `AGENTS.md`를 읽습니다.[^agents] Claude Code의 `CLAUDE.md`를 그대로 두면 읽지 않습니다. 그래서 정리 도구를 옮길 때 이 파일부터 바꿉니다(3장).

이 가이드에서는 **손으로 하나씩** 옮깁니다. 그래야 무엇이 어떻게 바뀌는지 직접 볼 수 있습니다. 한 번에 옮겨 주는 **가져오기**(Import) 기능도 있습니다. 이 기능은 3장 끝에서 따로 소개합니다.[^import]

<Quiz id="ch501-compare" />

## 어디서 쓰나와 요금제

Codex는 여러 곳에서 씁니다.

- **ChatGPT 데스크톱 앱**: 컴퓨터를 움직이는 기본 프로그램인 macOS·Windows·Linux용이 있습니다.[^desktop] 이 가이드는 여기서 시작합니다.
- **터미널(Codex CLI)**: 글로 명령을 적는 화면에서 씁니다. CLI는 이런 사용 방식을 뜻하는 영어 약자입니다.[^cli] 7장에서 다룹니다.
- **클라우드**: 인터넷으로 연결된 다른 컴퓨터에서 일합니다. 작업마다 따로 작업 공간이 생깁니다. 내 컴퓨터가 잠든 동안에도 일합니다.[^cloud] 6장에서 소개합니다.

요금제마다 쓸 수 있는 범위가 다릅니다. 이 가이드의 실습은 **Plus 이상**을 기준으로 합니다. 미리 알아 둘 것은 두 가지입니다.

- **Free와 Go는 "점진적 제공"**입니다. 계정마다 순서대로 열어 준다는 뜻입니다(rollout). 내 화면에 Codex가 안 보이면 아직 열리지 않은 것일 수 있습니다.
- **쓸 수 있는 양은 ChatGPT Work와 함께 나눠 씁니다.** 그래서 Work로 큰일을 많이 맡기면 Codex에 쓸 몫도 줄어듭니다.[^shared] 사용량은 8장에서 더 다룹니다.

::: details 요금제별로 쓸 수 있는 것 (눌러서 펼치기)

표의 ‘모델’은 답을 만드는 AI를 뜻합니다. ‘편집기’는 코드를 쓰고 고치는 프로그램입니다. iOS는 iPhone을 움직이는 기본 프로그램입니다. 요금 앞의 $는 달러 표시입니다.

| 요금제 | 월 요금 | Codex에서 쓸 수 있는 것 |
|---|---|---|
| Free | $0 | 데스크톱 앱의 가벼운 모델, 순서대로 제공 |
| Go | $8 | Free와 같음 |
| Plus | $20 | 웹·터미널·편집기·iOS에서도, 더 강한 모델 |
| Pro | $100부터 | Plus의 모든 것과 더 많은 사용량 |

출처: Codex 공식 문서 요금 안내(일부만 옮김)[^pricing]

:::

<Quiz id="ch501-where" />

## 이 단계에서 할 일

Claude Code 장의 「정리 도구」 폴더를 그대로 가져옵니다. 이 도구가 Codex에서도 움직이게 만듭니다. Claude Code 장을 건너뛰었어도 괜찮습니다. [3단계 Codex 목차](./)의 「연습 자료」에서 같은 출발점 파일을 받을 수 있습니다.

1. 2장: 앱에서 Codex를 열고 회의 메모 하나를 정리합니다.
2. 3장: `CLAUDE.md`를 `AGENTS.md`로 옮깁니다. 규칙을 다시 말하지 않아도 지키는지 시험합니다.
3. 4장: AI가 해도 되는 일을 정하는 권한 메뉴를 익힙니다. 바뀐 내용을 보고 되돌리는 법도 배웁니다.
4. 5장: 일을 하는 방법을 묶어 둔 스킬 3개를 옮깁니다. `$weekly-review` 한 줄로 한 주를 돌아보는 글을 만듭니다. 여기서 `$`는 스킬 이름 앞에 붙이는 표시입니다.
5. 6~8장: 예약·터미널·안전을 Claude Code와 비교하며 정리합니다.

**처음부터 다 외울 필요는 없습니다.** Claude Code에서 해 본 일을 Codex에서 한 번씩 다시 해 보세요. 그러면 차이가 저절로 보입니다.

## 정리

- Codex는 ChatGPT 데스크톱 앱 안에서 「Codex」를 골라 씁니다. Chat·Work·Codex가 한 앱에 있습니다.
- Codex는 바뀐 내용 같은 기술 정보를 보여 줍니다. 코딩을 안 해도 쓸 수 있습니다.
- Claude Code와 기본 개념은 거의 같습니다. 규칙 파일은 `AGENTS.md`, 스킬은 `$이름`처럼 이름이 다릅니다.
- Free·Go는 계정마다 순서대로 열어 줍니다. 실습은 Plus 이상을 기준으로 합니다. 사용량은 Work와 함께 나눠 씁니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Codex | 코덱스 | ChatGPT 앱에서 고르는 OpenAI의 코딩 AI 도구 |
| ChatGPT Work | 챗지피티 워크 | 기술 정보는 숨기고 결과물까지 만드는 ChatGPT 방식 |
| AGENTS.md | 에이전츠 엠디 | Codex가 일하기 전에 읽는 규칙 파일 |
| Rollout | 롤아웃 | 계정마다 순서대로 기능을 열어 주는 방식 |

<ChapterDone :chapter="501" />

다음 장: [2장. ChatGPT 앱에서 Codex 시작하기](02-first-task.md)

[^modes]: Codex 공식 문서, 「Use ChatGPT」. "Use Chat for a question or back-and-forth. Turn on Work in the switcher when you want ChatGPT to carry a larger task through to a reviewable result." / "Select Codex when you want developer views or more technical detail, especially for software development." https://learn.chatgpt.com/docs/use-chatgpt (확인일 2026-11-01)
[^compare]: Codex 공식 문서, 「Use ChatGPT」. "ChatGPT Work and Codex have overlapping capabilities." / "Hide technical details like Git or shell commands" / "See developer details, including diff and review views" https://learn.chatgpt.com/docs/use-chatgpt (확인일 2026-11-01)
[^prefer]: Codex 공식 문서, 「Use ChatGPT」. "If you prefer Codex, you can keep using it for research, documents, presentations, and other knowledge work." https://learn.chatgpt.com/docs/use-chatgpt (확인일 2026-11-01)
[^agents]: Codex 공식 문서, 「Custom instructions with AGENTS.md」. "Codex reads `AGENTS.md` files before doing any work." https://learn.chatgpt.com/docs/agent-configuration/agents-md (확인일 2026-11-01)
[^import]: Codex 공식 문서, 「Import from another agent」. "The desktop app can import from **Claude Code**, **Claude Cowork**, or **Cursor**." https://learn.chatgpt.com/docs/import (확인일 2026-11-01)
[^desktop]: Codex 공식 문서, 「Quickstart」. "The ChatGPT desktop app is available for macOS, Windows, and Linux." https://learn.chatgpt.com/docs/quickstart (확인일 2026-11-01)
[^cli]: Codex 공식 문서, 「Codex CLI」. "Inspect code, make changes, run commands, and automate repeatable work without leaving your terminal." https://learn.chatgpt.com/docs/codex/cli (확인일 2026-11-01)
[^cloud]: Codex 공식 문서, 「Codex Cloud」. "Each task has its own workspace and can keep working while your computer is asleep." https://learn.chatgpt.com/docs/cloud (확인일 2026-11-01)
[^pricing]: Codex 공식 문서, 「Pricing」. "GPT-6 Luna at Standard speed in the desktop app, subject to rollout" / "Codex on the web, in the CLI, in the IDE extension, and on iOS" / "Plans at $100, $200, or $500 USD per month" https://learn.chatgpt.com/docs/pricing (확인일 2026-11-01)
[^shared]: Codex 공식 문서, 「Pricing」. "ChatGPT Work usage inside ChatGPT uses the same pricing, credits, and usage limits as Codex." https://learn.chatgpt.com/docs/pricing (확인일 2026-11-01)
