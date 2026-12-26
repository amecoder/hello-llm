# 2장. ChatGPT 앱에서 Codex 시작하기 — 폴더 열고 첫 정리 맡기기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: ChatGPT 데스크톱 앱을 설치하고, 왼쪽 위에서 **Codex**를 고른 뒤, 입력창 위 **Choose project**로 정리도구 폴더를 엽니다.
> 그다음 Claude Code 2장과 같은 요청으로 회의 메모를 정리하게 하고, 결과를 원본과 맞춰 봅니다.

이 장은 2026년 11월 1일에 확인한 Codex 공식 문서와 macOS용 ChatGPT 데스크톱 앱 화면을 바탕으로 썼습니다. 이 가이드의 화면은 **영어**입니다. 내 화면이 한국어라면 같은 자리에 있는 버튼을 찾으세요.

회의가 끝나고 급히 적은 메모가 남았습니다. 다른 사람에게 보내려니 결정한 일과 맡은 사람부터 정리해야 하네요. 이번에는 그 메모가 든 폴더를 열고 Codex에게 첫 일을 맡겨 봅니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 설치하고 로그인하기

회의 메모를 정리하려고 컴퓨터 앞에 앉았습니다. 평소 쓰던 ChatGPT 계정은 있는데, Codex는 어디서 시작하면 될까요?

이 장에서는 ChatGPT 데스크톱 앱에서 시작합니다. 컴퓨터에 앱을 설치하고 ChatGPT 계정으로 로그인해요. 앞 단계에서 ChatGPT를 써 봤다면 그때 쓰던 계정으로 들어가면 됩니다.

로그인까지 마치면 다음 절에서 Codex를 골라 볼 거예요. 지금은 메모를 맡길 화면에 들어갈 준비부터 해 보세요.

**첫걸음은 ChatGPT 앱을 설치하고, ChatGPT 계정으로 로그인하는 것입니다.**

1. [chatgpt.com/download](https://chatgpt.com/download/)에서 내 컴퓨터에 맞는 ChatGPT 앱을 받아 설치합니다. Linux를 쓴다면 공식 문서의 별도 안내를 따르세요.[^install]
2. 앱을 열고 ChatGPT 계정으로 로그인합니다.[^signin]

::: details 자세히 읽기 (눌러서 펼치기)

2단계에서 ChatGPT를 써 봤다면 같은 계정으로 들어가면 됩니다. 계정과 요금제는 [2단계 ChatGPT 1장](../11-chatgpt/01-getting-started.md)에서 다뤘습니다.

:::

<Quiz id="ch502-install" />

## Codex를 고르고 폴더 열기

회의 메모가 든 정리도구 폴더를 찾았습니다. Codex에서 이 폴더를 고르면 Codex가 안에 든 파일을 읽고 고칠 수 있어요.

그런데 일을 맡긴 뒤에는 어디가 바뀌었는지도 보고 싶겠지요. 폴더만 열면 바뀐 내용을 보는 창도 쓸 수 있을까요?

그 창을 쓰려면 파일이 바뀐 기록을 남기는 준비가 필요합니다. 이렇게 준비된 폴더를 Git 저장소라고 해요. 아직 준비되지 않았다면 앱이 저장소를 만들자고 물을 때 안내를 따르면 됩니다.

**작업할 폴더를 고르고, 바뀐 내용을 볼 수 있도록 Git 저장소인지도 확인해 보세요.**

앱 **왼쪽 위의 이름표**를 누르면 ChatGPT와 Codex 중에서 고를 수 있습니다. Chat과 Work는 ChatGPT를 고른 뒤 입력창 위의 스위치로 바꿉니다.[^toggle] 공식 문서에서도 개발 도구가 필요한 일을 할 때는 이 메뉴에서 **Codex**를 고르라고 안내합니다.[^select] Codex를 고르면 가운데에 "What should we build?"(무엇을 만들까요?)가 보입니다.

입력창 바로 위에는 다음 두 가지 메뉴가 있습니다.

| 화면 이름 | 하는 일 |
|---|---|
| Choose project | 작업할 폴더(프로젝트) 고르기 |
| This computer | 작업할 곳 고르기: 내 컴퓨터 또는 Cloud |

출처: 이 가이드의 화면 확인(2026-11-01)

![Codex 첫 화면: 가운데에 "What should we build in 정리도구?", 입력창 위에 프로젝트 「정리도구」와 「This computer」, 입력창 아래에 권한 「Ask for approval」과 모델 이름](assets/shot-01-home.png)

위 화면은 정리도구 폴더를 프로젝트로 연 모습입니다. 입력창 위에는 고른 폴더(정리도구)와 작업할 곳(This computer)이 보이고, 아래에는 권한(Ask for approval)과 모델 이름이 보입니다. 왼쪽 대화 목록과 사용량 안내는 그림에서 잘라 냈습니다.

**Choose project**를 눌러 `정리도구` 폴더를 고르세요. Claude Code 가이드를 따라 했다면 `~/hello-ai-연습/정리도구`에 있습니다. Codex는 이렇게 고른 폴더의 파일을 읽고 고칠 수 있습니다.[^folder] 메뉴 막대의 「File → Open Folder…」로 열어도 됩니다.

작업할 곳은 **This computer**(내 컴퓨터)로 그대로 두세요. 내 컴퓨터의 파일은 클라우드로 넘어가지 않으므로, 이 가이드에서는 Cloud를 쓰지 않습니다.[^cloud-files] Cloud는 6장에서 짧게 소개합니다.

::: details 자세히 읽기 (눌러서 펼치기)

폴더가 **Git 저장소**인지도 확인하세요. Git 저장소는 파일이 바뀐 기록을 남겨 두는 곳입니다. Codex에서 바뀐 내용을 보는 창은 Git 저장소에서만 열리며, Git 저장소가 아니면 앱이 하나 만들자고 묻습니다.[^review-git]

:::

- Claude Code 3장을 따라 했다면 이미 Git 저장소입니다.
- 연습 자료로 새로 시작했다면 **앱이 저장소를 만들자고 물을 때** 안내를 따르면 됩니다.[^review-git]

::: details 자세히 읽기 (눌러서 펼치기)

Codex에게 대화로 "Git 저장소로 만들어 줘"라고 부탁할 수도 있습니다. 다만 Git 기록이 담기는 `.git` 폴더는 Codex가 마음대로 고칠 수 없도록 막혀 있습니다. 그래서 이 폴더를 고치려 할 때는 허락을 구하거나 작업 중간에 멈출 수 있습니다. 이런 폴더는 [4장](04-permissions-undo.md)에서 자세히 살펴봅니다.

:::

<Quiz id="ch502-open" />

## 첫 일 맡기기

정리된 회의록을 받으면 곧바로 사람들에게 보내고 싶어집니다. 메모보다 읽기 좋으니 일이 끝난 것 같아요.

그런데 원본에는 월요일로 적힌 날짜가 회의록에서는 화요일로 바뀌었다면 어떨까요? 달력에 맞춘 것일 수도 있지만, 내가 원한 정리 방식인지 살펴봐야 합니다.

원본을 옆에 놓고 할 일과 담당자, 기한, 날짜를 맞춰 보세요. 원본의 요일을 남기고 싶다면 그대로 써 달라고 다시 부탁하면 됩니다. 보기 좋게 정리됐어도 빠지거나 틀린 내용이 있을 수 있어요.

**회의록은 원본과 맞춰 보고, 원하는 방식과 다르면 다시 부탁하세요.**

Claude Code 2장과 비슷한 요청을 보내 보세요. 이번에는 폴더에 양식(`templates/`)이 이미 있어서 형식을 따로 말하지 않았습니다.

```
inbox/회의-2026-10-27-주간회의.txt 메모를 회의록으로 정리해서 notes/ 폴더에 새 파일로 저장해 줘.
```

::: details 자세히 읽기 (눌러서 펼치기)

이 가이드에서 실행해 보니 Codex는 아래와 같이 일했습니다. 다만 앱이 아니라 **터미널**에서 같은 Codex를 실행한 결과입니다. 터미널은 명령어를 글자로 입력해 컴퓨터를 다루는 창으로, [7장](07-terminal.md)에서 배웁니다. 공식 문서에 따르면 앱도 고른 폴더에서 규칙 파일과 스킬을 자동으로 찾습니다.[^discovery] 하지만 이 가이드에서는 앱 화면에서도 같은 결과가 나오는지 확인하지 않았습니다.

1. 폴더에서 규칙 파일(`AGENTS.md`)과 양식을 찾았습니다. 규칙 파일은 아직 없어서 **양식만** 읽었습니다.
2. 양식의 칸 순서에 맞춰 결정한 것 2개, 할 일 5개, 다음에 논의할 것, 다음 회의 내용을 적었습니다.
3. 메모에 없는 기한은 양식 안내문에 적힌 규칙대로 `(메모에 없음)`으로 남겼습니다.
4. 저장한 뒤 칸 순서와 날짜·요일을 스스로 검사했습니다.

결과: [2장 회의록](/practice/notes/results/codex/2장-회의록-2026-10-27-주간회의.txt)

:::

**결과를 원본과 맞춰 보세요.** 다음 질문에 하나씩 답해 보면 됩니다.

- 할 일 5개가 다 옮겨졌나? 담당이 메모와 같나?
- 메모에 없는 기한을 지어내지 않았나?
- 날짜가 맞나?

이번 결과에서는 날짜가 눈에 띕니다. 메모에는 `10/27(월)`로 적혀 있는데, 회의록에서는 `10/27(화)`로 바뀌었습니다. 연습 메모의 요일은 이야기에 맞춰 지어낸 것이라 2026년 달력과 다릅니다. Codex는 이를 달력에 맞게 고치고, 고쳤다는 사실을 답과 파일 안 메모에 **스스로 밝혔습니다.** 이런 판단이 마음에 들지 않으면 "요일은 메모에 적힌 그대로 써 줘"라고 다시 부탁하면 됩니다.

::: details 자세히 읽기 (눌러서 펼치기)

같은 요청을 해도 실행할 때마다 결과는 조금씩 달라집니다. 공식 문서에서는 결과가 그럴듯해 보여도 빠지거나 틀린 내용이 있을 수 있으니, 중요한 부분은 쓰기 전에 확인하라고 안내합니다.[^review]

:::

<Quiz id="ch502-first" />

## 직접 해 보기

1. ChatGPT 앱을 설치하고 로그인하세요.
2. 왼쪽 위에서 **Codex**를 고르고, **Choose project**로 정리도구 폴더를 여세요.
3. 위의 요청을 보내 회의 메모를 정리하게 하세요.
4. 할 일의 개수와 담당자, 기한, 날짜를 원본 메모와 맞춰 보세요.

**이어지는 과제**: 3장에서는 Claude Code의 규칙 파일 `CLAUDE.md`를 Codex가 읽는 `AGENTS.md`로 옮깁니다.

## 정리

- 앱 왼쪽 위에서 Codex를 고르고, 입력창 위 Choose project로 폴더를 엽니다.
- 작업할 곳은 This computer로 둡니다. 내 파일은 Cloud로 넘어가지 않습니다.
- Codex에서 바뀐 내용을 보는 창은 Git 저장소에서만 열리니, 폴더를 먼저 Git 저장소로 만들어 두세요.
- 결과는 원본과 맞춰 보세요. Codex가 스스로 바꾼 부분(이번에는 요일)은 특히 확인하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Project | 프로젝트 | Codex가 작업하는 폴더 |
| This computer | 디스 컴퓨터 | 내 컴퓨터에서 작업하기 |
| Cloud | 클라우드 | 인터넷에 있는 작업 공간에서 일하기 |
| Git | 깃 | 파일이 바뀐 기록을 남기는 도구 |

<ChapterDone :chapter="502" />

다음 장: [3장. 규칙 파일 AGENTS.md](03-agents-md.md)

[^install]: Codex 공식 문서, 「ChatGPT desktop app」. "**Install the ChatGPT desktop app.** [Download ChatGPT](https://chatgpt.com/download/) for macOS or Windows, or follow the [Linux installation guide](https://learn.chatgpt.com/docs/linux/linux-app)." https://learn.chatgpt.com/docs/app (확인일 2026-11-01)
[^signin]: Codex 공식 문서, 「Quickstart」. "Open the app, then sign in with your ChatGPT account." https://learn.chatgpt.com/docs/quickstart (확인일 2026-11-01)
[^select]: Codex 공식 문서, 「Quickstart」. "For software development with codebase context and developer tools, select **Codex** from the ChatGPT dropdown." https://learn.chatgpt.com/docs/quickstart (확인일 2026-11-01)
[^folder]: Codex 공식 문서, 「Quickstart」. "Start a chat, create a project, or open a folder. ChatGPT can read and modify files in the folder you choose." https://learn.chatgpt.com/docs/quickstart (확인일 2026-11-01)
[^cloud-files]: Codex 공식 문서, 「Codex environments」. "Use **Work in** to choose **This computer** or **Cloud**." / "Your computer's local files, running processes, browser sign-ins, and VPN access aren't automatically transferred to it." https://learn.chatgpt.com/docs/environments/modes (확인일 2026-11-01)
[^review-git]: Codex 공식 문서, 「Code review」. "The review pane requires a project inside a Git repository. If your project isn't a Git repository yet, the app prompts you to create one." https://learn.chatgpt.com/docs/code-review (확인일 2026-11-01)
[^review]: Codex 공식 문서, 「Use ChatGPT」. "A polished response can still be incomplete or wrong, so review the details that matter before you use or share it." https://learn.chatgpt.com/docs/use-chatgpt (확인일 2026-11-01)
[^discovery]: 이 가이드가 앱 화면에서 같은 결과를 직접 확인하지는 않았습니다. Codex 공식 문서, 「Projects and chats」. "New chats start in the primary folder. Codex also uses that folder as the default for Git operations and automatic discovery of `AGENTS.md`, skills, and `config.toml`." https://learn.chatgpt.com/docs/projects (확인일 2026-11-01)
[^toggle]: Codex 공식 문서, 「ChatGPT desktop app」. "Choose ChatGPT or Codex. In ChatGPT, use the toggle above the composer to select Chat or Work. In Codex, start with New chat." https://learn.chatgpt.com/docs/app (확인일 2026-11-01)
