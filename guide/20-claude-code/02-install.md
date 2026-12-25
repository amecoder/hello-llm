# 2장. 데스크톱 앱 설치와 첫 세션 — 설치·로그인, Code 탭, 폴더 고르기, 첫 일 맡기기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Claude 데스크톱 앱을 설치하고 **Code** 탭을 엽니다. 입력창 아래 줄에서 **폴더를 고르고**, 할 일을 평소 말로 적어 보냅니다. 그러면 Claude가 그 폴더에서 일합니다.
> 이 장에서는 뒤죽박죽 회의 메모 하나를 정리합니다. **내가 정한 형식의 회의록**으로 바꾸는 일입니다. 3단계 내내 키워 갈 「내 방식대로 정리해 주는 도구」의 첫걸음입니다.

이 장은 2026년 10월 31일에 확인한 내용을 담았습니다. Claude Code 공식 문서와 macOS 데스크톱 앱을 보고 썼습니다. 앱은 한국어 화면과 유료 계정으로 확인했습니다. 화면의 이름은 자주 바뀝니다. 내 화면과 다르면 화면에 보이는 이름을 따르세요.

## 설치하고 로그인하기

Claude Code는 **컴퓨터에 설치하는 Claude 데스크톱 앱 안에 있습니다.** 앱만 설치하면 됩니다. 개발용 실행 도구인 Node.js는 따로 설치하지 않아도 됩니다. 글로 명령을 적는 화면인 터미널용 Claude Code도 필요 없습니다.[^quickstart]

1. 공식 문서의 설치 페이지에서 내 컴퓨터에 맞는 파일을 받습니다.[^quickstart]
   - **macOS**: 맥 안에서 계산을 맡는 부품에는 인텔과 애플 실리콘 종류가 있습니다. 하나의 파일로 두 종류의 맥 모두에 설치됩니다. 그래서 어느 종류인지 몰라도 같은 파일을 받으면 됩니다.
   - **Windows**: 컴퓨터 안에서 계산을 맡는 부품의 종류에 따라 파일이 다릅니다. 보통의 PC(x64)용과 ARM64 PC용이 따로 있습니다. x64와 ARM64는 이 부품이 일하는 방식을 나누는 이름입니다. 어느 쪽인지 모르겠다면 컴퓨터의 제품 설명에서 종류를 확인해 보세요.
   - **Linux**: Windows나 macOS처럼 컴퓨터를 움직이는 기본 프로그램입니다. Ubuntu·Debian은 Linux의 종류입니다. Linux용 앱은 베타(시험판)이며, Ubuntu·Debian용이 있습니다.[^linux]
2. 받은 파일을 실행해 설치합니다.
3. 앱을 열고 **Anthropic 계정**으로 로그인합니다.[^quickstart] Anthropic은 Claude를 만든 회사입니다. 개인 구독(Pro·Max·Ultra)을 쓴다면 claude.ai에서 쓰던 계정으로 로그인합니다.[^auth]

2단계에서 Claude 앱을 이미 설치했다면 건너뛰어도 됩니다. 앱이 오래됐다면 최신판을 받아 두세요. macOS는 메뉴 막대에서 **Claude → 업데이트 확인…**을 누릅니다. Windows는 **Help → Check for Updates…**를 누릅니다.[^update] 화살표는 메뉴를 누르는 순서를 뜻합니다.

<Quiz id="ch402-install" />

## Code 탭 열기

앱 옆 메뉴 맨 위에서 **Code** 탭을 누르세요.[^quickstart] 탭은 눌러서 화면을 바꾸는 메뉴입니다. 그림만 보이면 마우스를 올려 이름을 확인하세요.[^quickstart] macOS에서는 메뉴 막대의 **이동 → Code**로도 갈 수 있습니다.

Code를 눌렀을 때 안내가 뜨면 이렇게 합니다.[^quickstart]

- **유료 요금제로 바꾸라는 안내**: Claude Code는 유료 구독이 있어야 씁니다([1장](01-what-is.md#무엇이-필요한가-—-요금제)). 구독한 뒤 다시 엽니다.
- **온라인으로 로그인하라는 안내**: 로그인을 마치고 앱을 껐다가 다시 엽니다.

::: details 「403」이라는 오류가 뜬다면
403 오류는 들어갈 수 없도록 막혔다는 뜻입니다. 공식 문서에서 계정 확인 문제를 다루는 인증 문제 해결 안내를 보세요.
:::

숙제 하나를 두고 대화를 이어 간다고 생각해 보세요. Claude와 일을 하나씩 주고받는 대화도 이와 비슷합니다. 이런 작업 대화 하나를 세션이라고 합니다. Code 탭에서 새 세션을 열면 이런 화면이 나옵니다.

![Code 탭의 새 세션 화면. ① 가운데 시작 안내 카드(「환경 선택」, 「Claude Code CLI 세션 가져오기」, 「자동 모드 켜기」, 「작업할 폴더 선택」), ② 입력창(「작업을 설명하거나 질문하세요」), ③ 환경 「이 컴퓨터」, ④ 폴더 「선택…」, ⑤ 모델 「Opus 5.5」와 노력 수준 「중간」, ⑥ 권한 모드 「수동」에 빨간 번호가 붙어 있다](assets/shot-01-new-session-marked.png)

일할 때 가장 많이 보는 곳은 **입력창 아래 줄**입니다. 첫 메시지를 보내기 전에 이 줄을 확인하세요. 일할 곳인 환경과 폴더를 고릅니다. 허락 없이 해도 되는 일을 정하는 권한 모드도 고릅니다. 답을 만드는 AI인 모델도 여기서 고릅니다.[^desktop-start]

| 번호 | 화면 이름 | 하는 일 |
|---|---|---|
| ① | 시작 안내 카드 | 새 세션에만 보임. 지금은 안 써도 됨 |
| ② | 입력창 | 할 일을 적어 보내는 곳 |
| ③ | 이 컴퓨터 | Claude가 일할 곳 |
| ④ | 선택… | 일할 폴더 고르기 |
| ⑤ | Opus 5.5 · 중간 | 쓸 AI와 생각할 깊이 고르기 |
| ⑥ | 수동 | 묻지 않고 해도 되는 일 정하기 |

출처: 화면 이름은 이 가이드의 화면 확인(2026-10-31), 역할은 공식 문서[^desktop-start]

내 컴퓨터에서 일하려면 ③은 처음에 **이 컴퓨터** 그대로 두면 됩니다.[^local] 인터넷으로 연결된 컴퓨터인 클라우드에서 일하는 방법은 8장에서 다룹니다.

모델(⑤)은 나중에도 바꿀 수 있습니다.[^quickstart] 처음에는 화면에 골라져 있는 것을 그대로 써도 됩니다.

내 화면에는 입력창 **위**에 「환경 선택」이 있나요? 그렇다면 예전 화면 배치입니다. 자리만 다르고 하는 일은 같습니다. 그래서 같은 이름의 항목을 찾아 고르면 됩니다.[^quickstart]

::: details 입력창 위에 「환경 선택」이 있고 아래 줄에 환경이 없다면
예전 화면 배치입니다. 공식 문서도 새 세션의 입력창 아래에 환경이 없으면 예전 배치(earlier layout)라고 안내합니다.[^quickstart] 이때는 환경과 폴더를 **입력창 위**에서 고릅니다. 권한 모드와 모델은 **아래 줄**에서 고릅니다.[^desktop-layout] 하는 일은 같습니다.
:::

<Quiz id="ch402-screen" />

## 연습 폴더 준비하고 고르기

Claude Code는 **내가 고른 폴더 안에서** 일합니다. 그래서 잘못 바뀌어도 괜찮은 **연습용 폴더**를 따로 만드세요. 처음에는 내용을 잘 아는 작은 일부터 시작하는 것이 좋습니다.[^quickstart]

**연습 재료**: 작은 카페 「모퉁이 카페」 직원 서연의 한 주 메모입니다. 모두 지어낸 내용입니다. 이 장에서는 회의 메모 하나만 씁니다. 나머지는 뒤 장에서 씁니다.

| 파일 | 내용 |
|---|---|
| [회의-2026-10-27-주간회의.txt](/practice/notes/inbox/회의-2026-10-27-주간회의.txt) | 뒤죽박죽 주간회의 메모 |
| [공부-2026-10-28-프롬프트-강의.txt](/practice/notes/inbox/공부-2026-10-28-프롬프트-강의.txt) | 강의 들으며 적은 필기 |
| [회고-2026-10-29.txt](/practice/notes/inbox/회고-2026-10-29.txt) · [10-30](/practice/notes/inbox/회고-2026-10-30.txt) · [10-31](/practice/notes/inbox/회고-2026-10-31.txt) | 하루를 돌아본 기록 3일치 |

메모의 날짜와 요일은 이야기를 위해 지어냈습니다. 그래서 **실제 2026년 달력과 맞지 않습니다.** 결과를 확인할 때는 **메모에 적힌** 날짜·요일과 맞는지 보세요.

1. 내 컴퓨터에 새 폴더 **정리도구**를 만듭니다. 그 안에 **inbox** 폴더를 만듭니다. 결과를 넣을 **notes** 폴더는 미리 만들지 않아도 됩니다. 이 가이드의 실습에서는 Claude가 저장하면서 만들었습니다.
2. 위 파일 5개를 내려받아 **inbox**에 넣습니다.
3. Code 탭 입력창 아래 줄의 **선택…**(④)을 누릅니다.

![폴더 메뉴. ① 폴더 「선택…」, ② 「폴더 검색…」 칸(그림은 아직 연 적 없는 다른 연습 폴더 이름을 넣어 「일치하는 항목 없음」이 나온 모습), ③ 「폴더 열기…」에 빨간 번호가 붙어 있다](assets/shot-02-folder-menu-marked.png)

4. 메뉴가 열리면 맨 아래 **폴더 열기…**(③)를 누릅니다.[^quickstart]
5. 파일 고르는 창에서 **정리도구** 폴더를 고릅니다. 그런 다음 **열기**를 누릅니다.

메뉴 위쪽에는 **최근에 연 폴더**가 나옵니다. 한 번 연 폴더는 다음부터 쉽게 고를 수 있습니다. ②의 검색칸에 이름을 넣으면 됩니다. 처음 여는 폴더는 「일치하는 항목 없음」이 나옵니다. 이때는 **폴더 열기…**로 엽니다.

폴더를 고르면 ④ 자리에 폴더 이름이 보입니다.

![폴더를 고른 뒤의 입력창 아래 줄. ① 폴더 자리에 「정리도구」가 보인다](assets/shot-03-folder-picked-marked.png)

**작업 폴더는 Claude가 손댈 수 있는 범위**라고 생각하세요. 그래서 내 문서 전체가 든 큰 폴더는 피하는 편이 좋습니다. 이번 일에 필요한 파일만 든 작은 폴더가 안심됩니다.

<Quiz id="ch402-folder" />

## 첫 일 맡기기

이제 할 일을 적어 보냅니다. 원하는 일을 입력하고 키보드의 **Enter** 키를 누르세요. 그러면 Claude가 폴더의 파일을 읽고 고칩니다. 컴퓨터에 일을 시키는 명령도 실행합니다.[^desktop-start]

아쉬운 요청과 나은 요청을 나란히 보겠습니다.

```
회의 메모 정리해 줘.
```

```
inbox 폴더의 회의 메모를 읽고 회의록으로 정리해 줘. 결정한 것 / 할 일(담당·기한) / 다음에 논의할 것 세 부분으로 나누고, notes 폴더에 새 파일로 저장해 줘. 원본 메모는 고치지 마.
```

두 번째 요청에는 네 가지가 들어 있습니다.

- **무엇을 읽을지**
- **어떤 형식으로 정리할지**
- **어디에 저장할지**
- **무엇은 건드리지 말지**

형식을 정하면 결과가 매번 비슷하게 나옵니다. 그래서 맞게 했는지도 확인하기 쉽습니다. 1단계에서 배운 "형식 정해 주기"를 폴더 일에도 쓰는 것입니다([1단계 4장](../00-common/04-prompt-basics.md)).

![요청을 입력한 화면. ① 입력창에 회의록 정리 요청이 들어 있고, ② 권한 모드는 「수동」이다](assets/shot-04-prompt-marked.png)

보내고 나면 Claude가 하는 일이 한 줄씩 나옵니다. 할 일 목록을 만들어 하나씩 표시하기도 합니다. "메모를 읽는다 → 회의록을 쓴다 → 원본이 그대로인지 본다" 같은 순서입니다. 원본은 처음에 넣은 메모를 말합니다.

**일하는 중에도 끼어들 수 있습니다.** 멈춤 버튼을 누르면 바로 멈춥니다. 고칠 점을 적어 **Enter**를 누를 수도 있습니다. 그러면 하던 일을 멈추지 않고 요청이 전달됩니다.[^desktop-start] 예를 들어 "할 일은 표로 만들어 줘"라고 덧붙여 보세요. Claude가 하던 일의 다음 순서부터 그 요청에 맞춰 일합니다.

### 허락을 묻는 경우

권한 모드가 **수동**이면 Claude가 **먼저 묻습니다.** 공식 문서에서는 수동을 Manual이라고 부릅니다. 파일을 고치거나 명령을 실행하기 전에 묻습니다. 무엇이 바뀔지 보고, 바꿀 때마다 허락하거나 거절할 수 있습니다.[^desktop-modes] 처음에는 수동으로 두고 하나씩 살펴보세요. Claude가 하려는 일을 알 수 있어 안심됩니다. 권한 모드는 [4장](04-permissions-undo.md)에서 자세히 다룹니다.

다만, 미리 허락해 둔 일은 수동이어도 다시 묻지 않을 수 있습니다. 터미널에서 Claude Code를 쓴 적이 있나요? 그때 정한 설정이 앱에도 쓰였을 수 있습니다. 그래서 파일 쓰기를 미리 허락했다면 바로 파일을 만들 수 있습니다. 고장이 아닙니다. 이 가이드의 화면도 그런 컴퓨터에서 찍었습니다. 그래서 허락을 묻는 창이 없습니다. 두 곳에서 같은 설정이 쓰이는 까닭은 아래 상자에 있습니다.

::: details 수동인데 허락을 묻지 않고 바로 파일을 만들었다면
터미널에서 Claude Code를 써 본 적이 있다면, 그때 정한 설정이 앱에도 쓰였을 수 있습니다. **데스크톱 앱은 터미널용 Claude Code와 같은 설정 파일을 읽습니다.**[^desktop-modes] 예를 들어 "파일 쓰기는 묻지 말 것"이라는 규칙을 넣어 두었을 수 있습니다. 그러면 수동이어도 그 일은 묻지 않고 합니다. 이 가이드의 화면도 그런 설정이 있는 컴퓨터에서 찍었습니다. 그래서 허락을 묻는 창이 나오지 않았습니다.
:::

<Quiz id="ch402-first" />

## 결과 확인하기

일이 끝나면 Claude가 무엇을 했는지 정리해 보여 줍니다.

![작업이 끝난 화면. ① 담당과 기한이 들어간 할 일 표, ② 원본 메모를 건드리지 않았다는 확인에 빨간 번호가 붙어 있다](assets/shot-05-result-marked.png)

**Claude가 "다 했다"고 해도 직접 확인합니다.** 원본 메모를 옆에 펴 놓고 이렇게 물어보세요.

- 할 일마다 **맡을 사람인 담당과 끝낼 때인 기한**이 있나? 메모와 맞나?
- 숫자(가격·날짜)가 메모와 같나?
- 메모에 **없는 내용**을 지어내지 않았나?
- 원본 메모는 그대로인가?

이 가이드에서 나온 회의록을 메모와 맞춰 보았습니다.

| 메모에 적힌 것 | 회의록 |
|---|---|
| 커피+쿠키 세트 5,500원, 2주 해 보기 / 할인은 나중에 결정 | 그대로 옮김 |
| 준호 금요일까지 원가 / 서연 수요일까지 문구 / 서연 오늘 전구 | 10/31(금) · 10/29(수) · 10/27(월) 당일 |
| 신메뉴는 원가 보고 결정 | 결정할 때가 메모에 없다고 밝힘 |
| 다음 회의 11/3 월 오전 10시 | 그대로 옮김 |

원가는 메뉴를 만드는 데 드는 돈입니다. 회의록은 금요일·수요일·오늘에 날짜도 붙였습니다. 신메뉴는 언제 결정할지 적혀 있지 않다고 따로 밝혔습니다.

출처: 이 가이드의 실습 결과(2026-10-31). 결과 파일: [2장-회의록-2026-10-27-주간회의.txt](/practice/notes/results/2장-회의록-2026-10-27-주간회의.txt) (글에 기호로 제목과 표를 표시하는 마크다운 형식 그대로)

**같은 요청이어도 결과는 매번 조금씩 다릅니다.** 표 모양이나 말투가 이 가이드와 달라도 괜찮습니다. 위의 질문으로 내용을 확인하세요. 담당·기한과 숫자가 맞아야 합니다. 지어낸 내용은 없어야 하고, 원본은 그대로여야 합니다.

만들어진 파일은 **정리도구/notes** 폴더에 있습니다. 내 컴퓨터에서 파일을 찾는 Finder나 파일 탐색기로 열어 보세요. 앱 안에서 파일과 바뀐 내용을 보는 방법은 [3장](03-screen-tour.md)에서 다룹니다.

<Quiz id="ch402-check" />

## 직접 해 보기

1. **정리도구** 폴더를 만드세요. 연습 재료 5개를 **inbox**에 넣으세요.
2. Code 탭에서 새 세션을 여세요. 폴더는 **정리도구**로 고르세요.
3. 위의 "나은 요청"을 그대로 보내세요. 만들어진 회의록을 확인 질문 4개로 살펴보세요.
4. 마음에 안 드는 점은 한 줄로 고쳐 달라고 해 보세요. 예를 들어 "할 일 표에 '상태' 칸을 넣어 줘"라고 합니다.

**이어지는 과제**: 직접 쓴 회의 메모나 수업 필기도 써 보세요. 개인 정보를 지운 뒤 **inbox**에 하나 넣습니다. 그런 다음 같은 요청을 보내 보세요. 형식(결정·할 일·다음 논의)은 내 일에 맞게 바꿔도 됩니다. 다음 논의는 다음에 함께 이야기할 것을 뜻합니다. [3장](03-screen-tour.md)부터는 이 폴더를 계속 씁니다.

## 정리

- Claude Code는 Claude 데스크톱 앱의 **Code** 탭에 있습니다. 앱만 설치하고 Anthropic 계정으로 로그인하면 됩니다.
- 입력창 아래 줄에서 일할 환경(이 컴퓨터)과 폴더를 고릅니다. 모델과 권한 모드도 여기서 고릅니다.
- 처음에는 연습용 작은 폴더를 고르세요. 작업 폴더가 Claude가 손댈 수 있는 범위입니다.
- 요청에는 읽을 것·형식·저장할 곳·건드리지 말 것을 적으세요.
- "다 했다"고 해도 원본과 맞춰 확인하세요. 결과는 매번 조금씩 다릅니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Session | 세션 | 폴더 하나를 열고 Claude와 나누는 작업 대화 하나 |
| Environment | 인바이런먼트 (환경) | Claude가 일할 곳. 내 컴퓨터나 클라우드 등 |
| Local | 로컬 | 내 컴퓨터. 화면에서는 「이 컴퓨터」 |
| Permission mode | 퍼미션 모드 (권한 모드) | Claude가 묻지 않고 해도 되는 일의 범위 |
| Manual | 매뉴얼 (수동) | 파일을 고치거나 명령을 실행하기 전에 매번 묻는 방식 |

<ChapterDone :chapter="402" />

다음 장: [3장. 화면 둘러보기](03-screen-tour.md)

[^quickstart]: Claude Code 공식 문서, 「Get started with the desktop app」. "Universal build for Intel and Apple Silicon" / "apt or .deb for Ubuntu and Debian" / "For Windows ARM64, download the ARM64 installer. On Linux, install with apt" / "sign in with your Anthropic account." / "Click the Code tab at the top of the sidebar. If the tabs show only icons, hover over one to see its name." / "Prompt to upgrade: you need to subscribe to a paid plan first" / "Prompt to sign in online: complete the sign-in and restart the app" / "The desktop app includes Claude Code, so you don't need to install Node.js or the CLI to use the Code tab." / "click the first control, the environment selector, and select the top entry in the Local group. Then click the project folder control beside the environment selector, select Open folder…, and choose your project's directory." / "If a new session shows no environment under your prompt box, you have the earlier layout." / "Start with a small project you know well." / "You can change the model later from the model picker." https://code.claude.com/docs/en/desktop-quickstart (확인일 2026-10-31)
[^desktop-start]: Claude Code 공식 문서, 「Desktop application」. "Before you send your first message, choose the environment, project folder, permission mode, and model in the row under the prompt box" / "Type what you want Claude to do and press Enter to send. Claude reads your project files, makes changes, and runs commands based on your permission mode." / "click the stop button to interrupt immediately, or type a correction and press Enter to send it without stopping the running action." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^desktop-layout]: Claude Code 공식 문서, 「Desktop application」. "In the earlier layout, choose the environment and any project folder or repository above the prompt box, and the permission mode and model in the row under it." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^desktop-modes]: Claude Code 공식 문서, 「Desktop application」. "Claude asks before editing files or running commands. You see a diff and can accept or reject each change." / "The desktop app reads the same settings files as the CLI." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
[^linux]: Linux에서는 apt(리눅스에서 프로그램을 설치하는 도구)로 설치합니다. 공식 문서 「Get started with the desktop app」 참고. https://code.claude.com/docs/en/desktop-quickstart (확인일 2026-10-31)
[^local]: 공식 문서에서는 이 항목을 「Local」(내 컴퓨터)이라고 부릅니다. 폴더 메뉴의 「폴더 열기…」는 공식 문서의 「Open folder…」입니다. https://code.claude.com/docs/en/desktop-quickstart (확인일 2026-10-31)
[^auth]: Claude Code 공식 문서, 「Authentication」. "Claude Pro, Max, or Ultra subscription: log in with your claude.ai account." https://code.claude.com/docs/en/authentication (확인일 2026-10-31)
[^update]: Claude Code 공식 문서, 「Desktop application」. "Open Claude > Check for Updates… on macOS or Help > Check for Updates… on Windows to update." https://code.claude.com/docs/en/desktop (확인일 2026-10-31)
