# 2장. ChatGPT 앱에서 Codex 시작하기 — 폴더 열고 첫 정리 맡기기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: ChatGPT 데스크톱 앱을 설치합니다. 왼쪽 위에서 **Codex**를 고릅니다. 그다음 입력창 위 **Choose project**로 정리도구 폴더를 엽니다.
> 파일을 읽고 고치는 AI 도구인 Claude Code의 가이드 2장과 같은 요청을 씁니다. 회의 메모를 정리시키는 요청입니다. 끝나면 결과를 원본과 맞춰 봅니다.

이 장은 2026년 11월 1일에 확인한 내용을 바탕으로 썼습니다. Codex 공식 문서와 macOS용 ChatGPT 데스크톱 앱 화면을 봤습니다. 데스크톱 앱은 컴퓨터에 설치해 쓰는 앱입니다. 이 가이드의 화면은 **영어**입니다. 내 화면이 한국어라면 같은 자리의 버튼을 찾으세요.

## 설치하고 로그인하기

1. [chatgpt.com/download](https://chatgpt.com/download/)에서 내 컴퓨터용 ChatGPT 앱을 받아 설치합니다. Linux는 컴퓨터의 기본 작동을 맡는 운영체제의 하나입니다. Linux를 쓴다면 공식 문서의 따로 마련된 안내를 따릅니다.[^install]
2. 앱을 열고 ChatGPT 계정으로 로그인합니다.[^signin]

이 가이드의 앞 과정인 2단계에서 ChatGPT를 써 봤다면 같은 계정으로 들어가면 됩니다. 계정과 요금제는 [2단계 ChatGPT 1장](../11-chatgpt/01-getting-started.md)에서 다뤘습니다.

<Quiz id="ch502-install" />

## Codex를 고르고 폴더 열기

앱 **왼쪽 위의 이름표**를 누르세요. ChatGPT와 Codex 중에서 고를 수 있습니다. ChatGPT 쪽에는 Chat과 Work라는 선택도 있습니다. 둘을 바꾸려면 먼저 ChatGPT를 고릅니다. 그다음 입력창 위의 전환 버튼을 누릅니다.[^toggle] 이번에는 폴더의 파일을 다룰 것이므로 **Codex**를 고릅니다.

공식 문서도 프로그램을 만들고 고치는 도구가 필요한 일에는 **Codex**를 고르라고 합니다.[^select] 이런 도구를 개발 도구라고 합니다. 이 장에서는 Codex가 파일을 읽고 고치는 기능으로 회의 메모를 정리합니다. Codex를 고르면 가운데에 "What should we build?"(무엇을 만들까요?)가 보입니다.

입력창 바로 위에는 두 가지를 고르는 버튼이 있습니다. 숙제할 때 필요한 자료를 한 폴더에 모으듯이, Codex가 일할 폴더는 내가 골라 줍니다. 이 폴더를 프로젝트라고 부릅니다. 일하는 곳도 고를 수 있습니다. Cloud는 내 컴퓨터가 아닌 인터넷 너머의 작업 공간입니다.

| 화면 이름 | 하는 일 |
|---|---|
| Choose project | 일할 폴더 고르기 |
| This computer | 내 컴퓨터 또는 Cloud 고르기 |

출처: 이 가이드의 화면 확인(2026-11-01)

![Codex 첫 화면: 가운데에 "What should we build in 정리도구?", 입력창 위에 프로젝트 「정리도구」와 「This computer」, 입력창 아래에 권한 「Ask for approval」과 모델 이름](assets/shot-01-home.png)

위 화면은 정리도구 폴더를 열어 둔 모습입니다. 입력창 위에는 고른 폴더(정리도구)가 보입니다. 일하는 곳(This computer)도 보입니다.

입력창 아래에는 권한(Ask for approval)이 보입니다. 권한은 AI가 어떤 일을 해도 되는지 정한 범위입니다. Ask for approval은 허락을 묻는다는 뜻입니다. 그 옆에는 답을 만드는 AI의 종류인 모델 이름이 보입니다. 왼쪽 대화 목록과 사용량 안내는 그림에서 잘라 냈습니다.

**Choose project**를 눌러 `정리도구` 폴더를 고르세요. Claude Code 가이드를 따라 했다면 `~/hello-ai-연습/정리도구`입니다. 여기서 `~`는 내 사용자 폴더를 뜻합니다. Codex는 고른 폴더의 파일을 읽고 고칠 수 있습니다.[^folder] 화면 맨 위에 메뉴 이름이 나란히 있는 줄을 메뉴 막대라고 합니다. 메뉴 막대의 「File → Open Folder…」로 열어도 됩니다. File을 누른 뒤 Open Folder…를 고르라는 뜻입니다.

일하는 곳은 **This computer**(내 컴퓨터) 그대로 두세요. 이번 연습에서는 내 컴퓨터에 있는 파일을 다룹니다. 이 파일은 Cloud의 작업 공간으로 넘어가지 않습니다.[^cloud-files] 그래서 이 가이드는 Cloud를 쓰지 않고 내 컴퓨터에서 일합니다. Cloud는 6장에서 짧게 소개합니다.

숙제를 고치기 전과 후의 모습을 남기면 비교하기 쉽습니다. 파일도 바뀐 기록을 남길 수 있습니다. 이때 쓰는 장치가 **Git**입니다. Git으로 기록을 남기는 폴더를 **Git 저장소**라고 합니다.

고른 폴더가 Git 저장소인지도 확인하세요. Codex에서 바뀐 내용을 보는 창은 Git 저장소에서만 열립니다. Git 저장소가 아니면 앱이 하나 만들자고 묻습니다.[^review-git]

- Claude Code 3장을 따라 했다면 이미 Git 저장소입니다.
- 연습 자료로 새로 시작했다면 **앱이 저장소를 만들자고 물을 때** 안내를 따르면 됩니다.[^review-git]

Codex에게 "Git 저장소로 만들어 줘"라고 부탁할 수도 있습니다. 다만 Git 기록이 담기는 `.git` 폴더는 보호되어 있습니다. Codex가 마음대로 고치지 못하게 막아 둔 것입니다. 그래서 허락을 묻거나 중간에 멈출 수 있습니다. 이런 폴더는 [4장](04-permissions-undo.md)에서 자세히 봅니다.

<Quiz id="ch502-open" />

## 첫 일 맡기기

Claude Code 2장과 비슷한 요청을 보냅니다. 이번에는 글을 어떤 모양으로 쓸지 따로 말하지 않았습니다. 폴더에 글의 틀인 양식(`templates/`)이 이미 있기 때문입니다.

```
inbox/회의-2026-10-27-주간회의.txt 메모를 회의록으로 정리해서 notes/ 폴더에 새 파일로 저장해 줘.
```

이 가이드에서 실행해 보니 Codex는 아래 순서로 일했습니다. 다만 앱에서 실행한 결과는 아닙니다. 명령을 글자로 적어 컴퓨터를 다루는 창인 **터미널**([7장](07-terminal.md))에서 같은 Codex를 실행했습니다.

공식 문서에 따르면 앱도 고른 폴더에서 규칙 파일을 찾습니다. 일하는 방법을 담은 스킬도 자동으로 찾습니다.[^discovery] 다만 이 가이드는 앱 화면에서 같은 결과를 확인하지 않았습니다.

1. 폴더에서 규칙 파일(`AGENTS.md`)과 양식을 찾았습니다. 규칙 파일은 아직 없어서 **양식만** 읽었습니다.
2. 양식의 칸 순서대로 내용을 채웠습니다. 결정한 것 2개, 할 일 5개, 다음에 이야기할 것, 다음 회의를 적었습니다.
3. 메모에 없는 기한은 `(메모에 없음)`으로 남겼습니다. 기한은 일을 언제까지 끝낼지 정한 날짜입니다. 이렇게 적으라는 규칙이 양식 안내문에 있었습니다.
4. 저장한 뒤 칸 순서와 날짜·요일을 스스로 검사했습니다.

결과: [2장 회의록](/practice/notes/results/codex/2장-회의록-2026-10-27-주간회의.txt)

**결과를 원본과 맞춰 보세요.** 다음 질문을 하나씩 확인합니다.

- 할 일 5개가 다 옮겨졌나? 맡은 사람이 메모와 같나?
- 메모에 없는 기한을 지어내지 않았나?
- 날짜가 맞나?

이번 결과에서는 날짜가 눈에 띕니다. 메모에는 `10/27(월)`로 적혀 있습니다. 그런데 회의록에는 `10/27(화)`로 바뀌었습니다.

연습 메모의 요일은 이야기를 위해 지어낸 것입니다. 그래서 2026년 달력과 다릅니다. Codex는 달력에 맞춰 요일을 고쳤습니다. 또 고쳤다는 사실을 답과 파일 안 메모에 **스스로 밝혔습니다.**

이런 판단이 마음에 들지 않을 수도 있습니다. 그럴 때는 "요일은 메모에 적힌 그대로 써 줘"라고 다시 부탁하면 됩니다.

같은 요청이라도 결과 모양은 실행할 때마다 조금씩 다릅니다. 그럴듯해 보여도 내용이 빠졌거나 틀릴 수 있습니다. 그래서 공식 문서도 중요한 부분은 쓰기 전에 확인하라고 합니다.[^review]

<Quiz id="ch502-first" />

## 직접 해 보기

1. ChatGPT 앱을 설치하고 로그인합니다.
2. 왼쪽 위에서 **Codex**를 고릅니다. 그다음 **Choose project**로 정리도구 폴더를 엽니다.
3. 위의 요청으로 회의 메모를 정리시킵니다.
4. 할 일 수·맡은 사람·기한·날짜를 원본 메모와 맞춰 봅니다.

**이어지는 과제**: 3장에서는 Claude Code의 규칙 파일 `CLAUDE.md`를 Codex가 읽는 `AGENTS.md`로 옮깁니다.

## 정리

- 앱 왼쪽 위에서 Codex를 고릅니다. 입력창 위 Choose project로 폴더를 엽니다.
- 일하는 곳은 This computer로 둡니다. 내 파일은 Cloud로 넘어가지 않습니다.
- 바뀐 내용은 Git 저장소에서만 볼 수 있습니다. 그래서 폴더를 먼저 Git 저장소로 만들어 둡니다.
- 결과는 원본과 맞춰 봅니다. Codex가 스스로 바꾼 부분은 특히 확인합니다. 이번에는 요일이 바뀌었습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Project | 프로젝트 | Codex가 일하는 폴더 |
| This computer | 디스 컴퓨터 | 내 컴퓨터에서 일하기 |
| Cloud | 클라우드 | 인터넷 너머 작업 공간에서 일하기 |
| Git | 깃 | 파일이 바뀐 기록을 남기는 장치 |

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
