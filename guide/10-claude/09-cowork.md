# 9장. Cowork — 일을 통째로 맡기기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: **Cowork**는 원하는 결과를 말하면, Claude가 여러 단계를 거쳐 완성품을 돌려주는 기능입니다.
> 언제 허락을 물을지 고르고, 정해진 때에 일하도록 **예약**할 수 있습니다. 내 파일까지 맡기기 전에 [10장](10-cowork-browser-safety.md)의 **안전 수칙**도 함께 읽으세요.

화면은 2026년 10월 웹 기준입니다. 채팅과 Cowork를 합친 새 화면이 차례로 나오고 있습니다. 그래서 화면에 따라 메뉴 위치와 이름이 다를 수 있습니다.

## Cowork란 — 대화가 아니라 일을 맡긴다

가족 여행 준비를 도울 때를 떠올려 보세요. 질문에 답만 할 수도 있고, 준비물 목록을 맡아 만들 수도 있습니다. 평소 대화는 한 번 묻고 한 번 답을 받습니다. **Cowork**는 원하는 결과를 말하고 일을 맡깁니다. 자리를 비웠다가 돌아오면 정리된 문서나 파일을 받습니다.[^cowork]
Claude가 계획을 세우고 일을 작은 단계로 나눕니다. 필요하면 여러 일을 동시에 진행합니다.[^cowork]

예를 들면 이런 일입니다.

```
다운로드 폴더를 종류와 날짜별로 정리해 줘.
```

글로 명령을 적는 화면인 터미널은 필요 없습니다. 글로 부탁하면 됩니다.[^cowork][^cowork-code]

- **유료 요금제(Pro·Max·Team·Enterprise)에서만** 씁니다.[^cowork] 이 장의 다른 기능도 대부분 유료 전용입니다. 요금제별 차이는 절마다 적어 두었습니다.[^scheduled][^chrome]
- 작업은 Anthropic의 컴퓨터인 서버에서 이루어집니다. 서버 안에서도 따로 나뉜 공간을 씁니다. 그래서 **노트북을 닫아도 계속됩니다.**[^cowork]
- 작업과 파일은 계정에 저장됩니다. 다른 기기에서도 같은 작업을 열어 이어 볼 수 있습니다.[^devices]
- 작업 자체를 다른 사람과 함께 볼 수는 없습니다. 하지만 작업 중 만든 문서 같은 결과물인 아티팩트는 공유할 수 있습니다([4장](04-files-artifacts.md)).[^cowork]

### 대화로 할 일, 맡길 일

Claude와 일하는 방식은 세 가지입니다. 이 장에서는 그중 두 가지를 봅니다.[^academy-desktop]
하나는 **주고받으며 생각하는 일**입니다. 답을 보고 다음 질문을 하거나, 문장을 함께 다듬는 일입니다.
다른 하나는 **통째로 맡기는 일**입니다. 결과를 말하면 Claude가 계획을 세우고 일을 합니다. 그런 다음 결과를 가지고 돌아옵니다.

맡길 일인지 헷갈리면 스스로 물어보세요.[^academy-desktop]

- 평소에 여러 단계를 차례로 밟는 일인가?
- 결과가 내 폴더에 저장될 파일이어야 하나?
- 여러 앱의 자료를 모아야 하나?
- 정해진 때마다 되풀이되는 일인가?

하나라도 "그렇다"면 맡길 일입니다. 이때는 첫 질문 대신 **받고 싶은 결과**를 적어 보세요.[^academy-desktop] 질문을 하나씩 하면 다음 단계도 내가 시켜야 합니다. 하지만 결과를 말하면 Claude가 그 단계를 밟습니다.

- 아쉬운 예: "지난 분기 매출 숫자 좀 알려 줘." 분기는 한 해를 넷으로 나눈 기간이고, 매출은 물건을 팔아 번 돈입니다. 그다음 비교, 요약, 문서 모양을 또 물어야 합니다.
- 나은 예: "「3분기 매출」 폴더의 표를 비교해서, 한 쪽짜리 요약 문서로 같은 폴더에 저장해 줘."

차이는 하나입니다. 나은 예는 끝에 무엇을 받을지 말합니다.

새 화면에는 「Chat」·「Cowork」 선택이 없습니다(아래 「Cowork 시작하기」). 그러니 "맡긴다"는 버튼이 아니라 **부탁하는 방식**이라고 생각하세요. 세 번째는 개발자가 프로그램의 명령인 코드를 만드는 일입니다. Claude Code라는 도구를 쓰며, 이 가이드의 3단계에서 다룹니다.[^academy-shapes]

<Quiz id="ch209-what" />

## Cowork 시작하기

1. 웹(claude.ai), 컴퓨터에 설치하는 데스크톱 앱, 휴대폰 앱 중 하나를 엽니다.
2. 새 화면에서는 따로 고를 것이 없습니다. 모든 대화에서 Cowork 일을 맡길 수 있습니다.[^cowork] 입력창에 「Chat」·「Cowork」 선택이 보이면 옛 화면입니다. 그때는 「Cowork」를 고르세요. 일반 대화로 돌아가려면 「Chat」을 고릅니다.[^cowork]
3. 할 일을 설명합니다.
4. Claude가 내놓은 계획을 읽습니다. 원하는 일을 하려는지 보고, 괜찮으면 진행시킵니다.[^cowork]

이 가이드에서 확인한 무료 요금제 화면에도 「Chat」·「Cowork」 선택은 없었습니다.[^screen]

::: details 옛 화면을 쓰고 있다면 (눌러서 펼치기)
새 화면으로 한 번 바뀌면 옛 화면으로 되돌릴 수 없습니다.[^one]
:::

### 맡기는 요령

함께 일할 사람에게 설명하듯 부탁해 보세요. 원하는 결과와 모양을 말합니다. 필요한 파일·링크·앱도 함께 알려 줍니다.[^one] [1단계 4장](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)에서 배운 5요소를 그대로 쓰면 됩니다.

아쉬운 예와 나은 예를 비교해 보세요.

```
영수증 정리해 줘.
```

```
「10월 영수증」 폴더의 영수증으로 경비 보고서를 만들어 줘.
날짜·가게·금액·용도 네 칸짜리 엑셀 표로, 맨 아래에 합계를 넣어 줘.
금액이 흐릿해서 읽기 어려운 영수증은 따로 목록으로 알려 줘.
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드가 만든 예시입니다. 실제 답은 서비스와 그때그때에 따라 다릅니다. 경비 보고서는 쓴 돈을 정리한 문서입니다.

> 「10월 영수증」 폴더의 영수증 ○장으로 경비 보고서를 만들었습니다.
>
> | 날짜 | 가게 | 금액 | 용도 |
> |---|---|---|---|
> | 10월 ○일 | (영수증의 가게 이름) | ○○원 | 식비 |
> | 10월 ○일 | (영수증의 가게 이름) | ○○원 | 교통비 |
> | 합계 | | ○○원 | |
>
> **읽기 어려웠던 영수증**
> - (파일 이름): 금액이 흐려서 표에 넣지 않았습니다.

**잘 받았는지 확인해 보세요**:
- 날짜·가게·금액·용도 네 칸 표인가?
- 맨 아래에 합계가 있나?
- 흐린 영수증이 따로 나왔나?
- 표의 영수증 줄 수와 따로 뺀 영수증 수를 더해 보았나? 합계 줄은 빼고 셉니다. 이 수가 폴더의 영수증 수와 같나?

:::

두 번째 부탁에는 자료와 모양, 확인할 것이 모두 있습니다. 그래서 끝난 뒤 다시 묻지 않아도 됩니다.

맡길 때는 세 가지를 말해 보세요.[^academy-loop]

1. **받을 결과물** — "한 쪽짜리 요약", "네 칸짜리 엑셀 표"처럼 모양과 길이까지 말합니다.
2. **쓸 자료** — 어느 폴더, 어느 앱, 어느 기간인지 알려 줍니다.
3. **나만 아는 사정** — 자료만 봐서는 Claude가 모를 내용을 덧붙입니다.

세 번째는 이런 한 줄입니다. "작년 3분기에 새로 연 매장 세 곳도 따로 계산해 줘." 이렇게 미리 말해 두면 다 끝난 뒤에 다시 시키지 않아도 됩니다.

처음에는 대화보다 손이 더 가는 것처럼 느껴집니다. 실제로 그렇습니다. 대신 나중에 주고받을 말을 맨 앞에서 끝내는 셈입니다.[^academy-loop]

Claude가 시작하기 전에 몇 가지를 되물을 수 있습니다. 대부분은 보기 두어 개 중에 고르면 됩니다. 맞는 보기가 없으면 내 말로 답하세요.[^academy-loop] 되묻는 질문은 일을 막으려는 것이 아닙니다. 시작하기 전에 빠진 내용을 채우는 과정입니다.

### 알아 둘 것

- **진행 중에도 끼어들 수 있습니다.** 방향이 틀렸으면 중간에 바로잡아 주세요.[^cowork]
- **파일을 영구히 지우기 전에는 반드시 묻습니다.** 영구히 지우면 되살릴 수 없습니다. 「허용」을 눌러야 지웁니다.[^cowork]
- **사용량을 많이 씁니다.** 코드를 실행하고 파일을 만들고 앱을 쓰면 여러 단계를 거칩니다. 그래서 짧은 질문보다 쓸 수 있는 양을 더 많이 씁니다. 관련된 일은 한 작업으로 묶으세요. 남은 양은 설정을 열고 「사용량」을 눌러 봅니다.[^cowork]
- **메모리**는 앞서 나눈 내용 등을 기억해 쓰는 기능입니다. 내 컴퓨터 대신 Anthropic 서버에서 일하는 방식을 **클라우드**라고 합니다. 클라우드의 Cowork 작업은 채팅과 메모리를 함께 씁니다. 내 컴퓨터에서 하는 작업은 메모리를 쓰지 않습니다.[^memory] 내 작업이 어디서 이루어지는지는 아래 「어디서 돌고, 기기마다 무엇이 다른가」에서 봅니다. 이번 작업만 메모리 없이 하려면 첫 메시지를 보내기 **전에** 설정하세요. 더하기 모양의 「+」를 누르고 「메모리」(Memory)를 끕니다. 시작한 뒤에는 바꿀 수 없습니다.[^cowork]
- **늘 지킬 지침**, 곧 항상 따를 규칙은 [5장](05-memory.md)의 지침에 적습니다. 새 화면에서는 이 지침이 Cowork에도 쓰입니다.[^cowork][^cowork-instr-old]
- **작업 지우기**: 작업 옆의 세로 점 세 개 「⋮」를 누릅니다. 이어서 지우기 메뉴인 「Delete」를 누릅니다. 목록에서는 바로 사라지고, 30일 안에 서버에서도 지워집니다.[^cowork]

### 받은 결과 검토하기

다 되면 결과를 열어 읽어 보세요. 믿지만 아직 잘 모르는 사람이 처음 쓴 글이라고 생각하면 됩니다. 처음 몇 번은 특히 꼼꼼히 봅니다.[^academy-loop]

스스로 물어보세요.[^academy-loop]

- 내가 원한 바로 그 결과인가? 비슷하지만 조금 다른 것을 만들지 않았나?
- 숫자와 사실이 맞나?
- 지어낸 것 같은 곳은 없나? 내가 준 자료에 없는 날짜나 이름이 있나? 자료에 없는 말을 따옴표로 옮겨 적지는 않았나?

숫자를 확인할 때는 먼저 이렇게 물어보세요.

```
이 보고서를 만들 때 어느 파일을 참고했는지 목록으로 알려 줘. 숫자마다 어느 파일에서 가져왔는지도 붙여 줘.
```

그다음 그 파일을 직접 열어 맞춰 보세요.

고칠 때는 두 경우로 나눠 보세요.[^academy-loop]

- **대체로 맞으면** 바꿀 곳만 말하세요. Claude는 앞의 대화를 기억하고 있습니다. 그래서 처음부터 다시 만들기보다 고치는 쪽이 빠릅니다.
- **뼈대부터 틀렸으면** 처음 부탁에 중요한 자료나 사정이 빠졌던 것입니다. 빠진 것을 알려 주고 고쳐 달라고 하세요.

<Quiz id="ch209-start" />

## 확인 방식 고르기 — 권한 모드

심부름을 맡길 때 "다른 가게에 가려면 먼저 물어봐"라고 정할 수 있습니다. Claude에게도 언제 허락을 물을지 정할 수 있습니다. 이 설정을 **권한 모드**라고 합니다. 권한은 어떤 일을 해도 된다는 허락입니다. 입력창 아래 오른쪽 버튼을 누르면 고르는 메뉴가 나옵니다. 처음에는 「수동」으로 보이며, 언제든 바꿀 수 있습니다.[^screen][^cowork]

![입력창 아래 「수동」 버튼을 누르면 열리는 「권한 모드」 메뉴. ① 「수동」(체크 표시), ② 「자동」에 빨간 번호가 붙어 있다](assets/shot-04-permission-marked.png)

무료 요금제 화면입니다. **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① **「수동」**: 새 도구를 쓰거나 새 사이트를 열기 전에 먼저 묻습니다.[^screen]
- ② **「자동」**: 스스로 진행합니다. 하지만 안전하지 않아 보이는 것이 있으면 멈추고 묻습니다.[^screen]

이 무료 요금제 화면은 처음에 「수동」으로 되어 있었습니다.[^screen] 도움말에 따르면 Pro·Max·Team은 처음에 「자동」입니다. Enterprise는 「수동」입니다.[^cowork] 화면이 다르면 내 화면을 기준으로 하세요.

- **「자동」**은 행동할 때마다 위험을 검사합니다. 자료를 빼돌리려는지, 숨은 지시에 속았는지 살핍니다. 숨은 지시는 읽을 자료 속에 끼워 넣은 명령입니다. Claude가 이를 내가 시킨 일로 잘못 받아들이는 것이 속는다는 뜻입니다. 위험하다고 판단한 행동은 막습니다.[^cowork]
- 요금제와 화면에 따라 선택지가 더 있을 수 있습니다. 예를 들어 「모든 승인 건너뛰기」도 있다고 합니다. 이는 허락을 묻지도, 위험을 검사하지도 않습니다. 커넥터는 다른 앱을 연결하는 기능입니다. 작업에 쓰는 모든 행동·커넥터·파일·앱을 완전히 믿을 때만 쓰세요.[^cowork]
- 어느 모드든 **파일을 영구히 지우기 전에는 꼭 묻습니다.**[^safe]

**언제 「수동」으로 바꿀까요?** 스스로 물어보세요.[^safe][^cowork]

- 처음 쓰는 도구나 사이트인가? 기능을 더하는 플러그인을 처음 쓰는가?
- 돈이 오가거나, 내 이름으로 메시지가 나가는가? 중요한 파일이 걸린 일인가?
- 되돌리기 어려운 일인가?

하나라도 "그렇다"면 「수동」으로 두고 가까이서 지켜보세요. 어떤 모드도 내 판단을 대신하지는 못합니다.

<Quiz id="ch209-modes" />

## 어디서 돌고, 기기마다 무엇이 다른가

### 2026년 10월 6일부터 — 클라우드에서

Pro·Max의 **새** Cowork 작업은 모두 클라우드에서 이루어집니다. 내 컴퓨터가 아니라 Anthropic 서버에서 일한다는 뜻입니다.[^devices]

그래도 내 폴더는 내 컴퓨터에 그대로 있습니다. Claude는 내가 **연결한 폴더**만 열어 볼 수 있습니다. 내가 열어 봐도 된다고 허락한 폴더입니다. 그것도 데스크톱 앱이 켜져 있을 때만 가능합니다.[^devices]

- 작업에 필요한 파일만 복사해 갑니다.[^devices]
- 작업을 지우면 그 복사본도 지워집니다.[^devices]

폴더를 연결하는 버튼 위치는 이 가이드에서 화면으로 확인하지 못했습니다. 데스크톱 앱에서 찾기 어려우면 Claude에게 물어보세요. "이 작업에 내 폴더를 쓰려면 어떻게 연결해?"라고 하면 됩니다.

::: details 자세히 (눌러서 펼치기)
- 이렇게 바뀐 것은 2026년 10월 6일부터입니다. 설정에 있던 "내 컴퓨터에서만" 선택은 없어졌습니다. 다시 바꿀 수 없습니다.[^devices]
- 그 전에 내 컴퓨터에서 시작한 작업은 그대로 남습니다. 그 작업은 끝낼 수 있습니다.[^devices]
- 꼭 내 컴퓨터 안에서만 해야 하는 일도 있습니다. 이때는 데스크톱 앱의 Claude Code를 쓰세요. 개발자용 도구이며, 3단계에서 다룹니다.[^devices]
:::

### 기기별 차이

표에서 스킬은 특정 일을 하는 방법을 담은 기능입니다. 프로젝트는 관련 대화와 자료를 모아 두는 공간입니다. 브라우저는 웹사이트를 여는 앱입니다. 컴퓨터 사용은 Claude가 화면의 버튼을 누르거나 글을 입력하는 일입니다. 베타는 아직 시험 중이라는 뜻입니다.

| 할 수 있는 일 | 웹·휴대폰 | 데스크톱 앱 |
|---|---|---|
| 작업 시작·커넥터·스킬 | 된다 | 된다 |
| 예약 작업·프로젝트 | 된다 | 된다 |
| 내 컴퓨터 파일·브라우저·컴퓨터 사용 | 데스크톱 앱을 거쳐서 | 된다 |

표의 "데스크톱 앱을 거쳐서"에는 조건이 있습니다. 내 컴퓨터 파일을 쓰는 작업은 데스크톱에서 시작한 작업이거나 예약 작업이어야 합니다. 웹·휴대폰에서 그 작업을 열어 이어 볼 때도 이 조건은 같습니다. 또 파일이 있는 컴퓨터의 데스크톱 앱이 켜져 있어야 합니다. 앱을 닫아도 서버의 작업 자체는 계속됩니다. 하지만 그 상태에서는 내 컴퓨터의 파일을 열어 볼 수 없습니다.[^devices]
작업이 끝나거나 내 답이 필요하면 휴대폰으로 알림이 옵니다.[^devices]

- 데스크톱 앱(맥·윈도우·리눅스 베타)은 모든 유료 요금제에서 씁니다. 웹·휴대폰은 Pro·Max·Team에서 씁니다. Team은 베타입니다. Enterprise는 관리자가 켜면 씁니다.[^cowork]
- 웹에서는 claude.ai의 「Home」 탭에서 찾습니다. 휴대폰·데스크톱 앱은 최신 버전으로 바꿔야 보입니다.[^devices]
- 회사 일과 집에서 하는 일을 나누고 싶으면 계정을 따로 만드세요. 한 계정으로 함께 로그인해 쓰는 방식은 지원하지 않습니다.[^devices]

<Quiz id="ch209-devices" />

## 정해진 때에 알아서 — 예약 작업

매주 도서관에서 빌릴 책을 고르듯, 같은 때마다 되풀이할 일이 있습니다. Claude에게도 한 번 설명하고 정해진 때마다 일을 시킬 수 있습니다. 이를 **예약 작업**(scheduled task)이라고 합니다. 모든 유료 요금제에서 씁니다.[^scheduled]
예를 들어 지난 24시간의 메일을 요약할 수 있습니다. 매주 보고서를 만들거나 관심 분야 뉴스를 조사할 때도 씁니다.[^scheduled]
예약 작업은 내 컴퓨터 밖에서 이루어집니다. 그래서 컴퓨터가 잠들거나 데스크톱 앱이 꺼져도 정해진 때에 실행됩니다.[^scheduled] 다만 10월 6일 전에 내 컴퓨터에서 하던 예약 작업은 그렇지 않을 수 있습니다. 내 파일·앱이 필요한 예약 작업도 마찬가지입니다. 특히 내 컴퓨터의 파일은 데스크톱 앱이 꺼져 있으면 열 수 없습니다. 그래서 예약 시간이 되어도 필요한 파일을 쓰지 못할 수 있습니다.[^scheduled]

### 만드는 법

처음부터 예약으로 만들지 않아도 됩니다. 먼저 한 번 맡겨서 결과가 마음에 드는지 보세요. 마음에 들면 같은 일을 예약 작업으로 만드세요.[^academy-schedule] 그러면 한 번 확인한 방식 그대로 되풀이합니다.

**새 화면**에서는 대화에서 그냥 부탁하면 됩니다.[^scheduled]

1. 무엇을 얼마나 자주 할지 말합니다.
2. Claude가 일정이나 내용을 물으면 답합니다.
3. Claude가 제안한 이름·일정·지시를 읽습니다. 괜찮으면 예약하는 버튼인 「Schedule」을 누릅니다.

```
매주 월요일 아침 9시에, 지난주 우리 팀 Slack 채널의 메시지를 요약해 줘.
```

::: details 옛 화면의 Cowork를 쓰고 있다면 (눌러서 펼치기)
옛 화면의 Cowork에서는 옆 메뉴 「Scheduled」를 누릅니다. 이어서 오른쪽 위 「New task」를 누릅니다. 「Create with Claude」를 고르면 대화로 만듭니다. 「Set up manually」를 고르면 직접 내용을 채웁니다.[^scheduled] 직접 채울 때는 얼마나 자주 할지도 고릅니다. 매시간·매일·매주·평일·수동 중에서 고릅니다.[^scheduled]
:::

만든 예약 작업은 「Scheduled」(예약 작업) 화면에서 관리합니다. 옛 화면에서는 옆 메뉴 「Scheduled」를 누릅니다. 새 화면에서는 옆 메뉴 「예약됨」을 누릅니다.[^screen-ultra] 여기서 작업을 잠시 멈추거나 다시 켤 수 있습니다. 지우거나 지금 바로 한 번 실행할 수도 있습니다.[^scheduled]

![옆 메뉴 「예약됨」을 눌러 연 「예약된 작업」 화면. ① 옆 메뉴 「예약됨」, ② 작업 카드의 「⋯」 메뉴(지금 실행, 일시중지, 편집, 새 탭에서 열기, 링크 복사, 삭제), ③ 오른쪽 위 「새 작업」 버튼에 빨간 번호가 붙어 있다](assets/shot-18-scheduled-marked.png)

새 화면(Ultra 요금제)입니다. 작업 이름과 내용은 예시로 바꿨습니다. **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① **「예약됨」**: 예약 작업 화면을 여는 곳입니다.[^screen-ultra]
- ② **작업 카드의 「⋯」**: 가로 점 세 개를 누르면 메뉴가 나옵니다. 「지금 실행」, 「일시중지」, 「삭제」가 여기 있습니다.[^screen-ultra]
- ③ **「새 작업」**: 예약 작업을 새로 만듭니다.[^screen-ultra]

> 내 파일이 필요한 예약 작업을 만들었다면, 첫 실행 결과가 제대로 왔는지 꼭 확인하세요.[^scheduled-where]

### 무엇을 예약할까

예약 작업은 실행될 때 내가 지켜볼 수 없습니다. 그래서 **요약처럼 위험이 낮은 일부터** 시작하세요.[^safe]
남에게 드러나면 곤란한 파일을 쓰는 일은 예약하지 마세요. 내 대신 메시지를 보내거나 물건을 사는 일도 마찬가지입니다. 되돌리기 어려운 일도 예약하지 마세요.[^safe]

```
매주 금요일 오후 5시에, 우리 구청 홈페이지 공지사항에서 이번 주에 새로 올라온 행사와 접수 일정을 표로 정리해 줘.
날짜가 분명하지 않은 것은 지어내지 말고 「확인 필요」라고 적고, 출처 링크를 붙여 줘. 신청이나 글 올리기는 하지 마.
```

::: details 지금은 새로 쓸 수 없는 기능 (눌러서 펼치기)
휴대폰으로 맡기면 내 데스크톱에서 일하는 **Dispatch**도 있습니다. 하지만 일부 Pro·Max 사용자에게만 시험 삼아 열린 기능입니다. 새 사용자는 쓸 수 없습니다.[^dispatch]
:::

<Quiz id="ch209-scheduled" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 톱니바퀴 모양 설정을 누릅니다. 자막에서 **자동 번역 → 한국어**를 고르면 한국어 자막이 나옵니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Getting started with Claude Cowork](https://www.youtube.com/watch?v=l9sZFo3TfRo)** · Claude · Cowork로 내 파일을 고치는 첫걸음을 보고 싶은 분 (2026년 5월, 4분)

<YouTube id="l9sZFo3TfRo" title="Getting started with Claude Cowork" />

**[Scheduled Tasks in Cowork: Set it once, Claude handles the rest](https://www.youtube.com/watch?v=b-ntWZqHF78)** · Claude · 예약 작업이 어떻게 이루어지는지 짧게 보고 싶은 분 (2026년 3월, 30초)

<YouTube id="b-ntWZqHF78" title="Scheduled Tasks in Cowork: Set it once, Claude handles the rest" />

## 직접 해 보기

유료 요금제라면 해 보세요. 무료 요금제라면 읽기만 하고 [10장](10-cowork-browser-safety.md)으로 넘어가도 됩니다.

1. Claude 전용 연습 폴더를 하나 만듭니다. 아무 파일이나 열 개쯤 넣습니다. 중요한 파일이나 남에게 보이면 곤란한 정보는 넣지 않습니다.
2. 정리를 맡기기 전에 먼저 폴더를 읽게 합니다. 아래처럼 부탁하고, 받은 보고를 내가 넣은 파일과 맞춰 봅니다. 내가 놓친 것을 Claude가 찾았나? Claude가 놓치거나 틀린 것은 무엇인가?[^academy-setup]

   ```
   이 폴더에 있는 것을 모두 살펴보고 짧게 보고해 줘. 어떤 파일이 있는지, 파일끼리 어떻게 이어지는지, 눈에 띄는 점이 있는지 알려 줘.
   ```
3. 권한 모드를 「수동」으로 둡니다. "이 폴더의 파일을 종류별로 하위 폴더에 나눠 줘"라고 맡깁니다. 하위 폴더는 폴더 안에 든 폴더입니다.
4. 허락을 물을 때마다 무엇을 하려는지 읽습니다. 지우려는 파일이 있는지 살핀 뒤 누릅니다.
5. 끝나면 결과를 확인합니다. 그다음 위의 「구청 공지사항」 예시처럼 예약 작업을 만들어 봅니다. 웹에서 찾아 요약만 하는 일을 맡깁니다.
6. 「Scheduled」 화면에서 방금 만든 작업을 잠시 멈춰 봅니다.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 유료 요금제라면 데스크톱 앱에서 해 보세요. 1번 같은 연습 폴더에 예시 파일 여섯 개를 넣습니다. 2번처럼 먼저 폴더를 읽게 합니다. 그다음 "11월 안내문, 회비 요약표, 할 일 목록을 파일로 만들어 줘. 보내거나 지우지는 마"라고 맡깁니다. 받은 파일은 [이어지는 과제](../00-common/practice-kit.md#마지막에-남는-것)의 점검표로 확인합니다.

## 정리

- Cowork는 원하는 결과를 말하면 여러 단계를 거쳐 완성품을 돌려주는 기능입니다. 유료 요금제 전용입니다.
- 새 화면에서는 모든 대화에서 Cowork 일을 맡깁니다. 옛 화면이면 입력창에서 「Cowork」를 고릅니다.
- 권한 모드에는 「수동」·「자동」이 있습니다. 요금제와 화면에 따라 더 있을 수 있습니다. 처음 쓰는 도구는 「수동」으로 둡니다. 돈·메시지·중요 파일이 걸린 일도 그렇습니다. 되돌리기 어려운 일도 「수동」으로 합니다.
- 2026년 10월 6일부터 Pro·Max의 새 Cowork 작업은 클라우드에서 이루어집니다. 내 파일·브라우저·컴퓨터를 쓰려면 데스크톱 앱이 켜져 있어야 합니다. 브라우저는 웹사이트를 여는 앱입니다.
- 새 예약 작업은 대부분 컴퓨터가 잠들어도 실행됩니다. 하지만 내 파일이 필요한 작업은 예외일 수 있습니다. 요약처럼 위험이 낮은 일부터 맡깁니다. 메시지를 보내거나 물건을 사는 일은 예약하지 않습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Cowork | 코워크 | 여러 단계를 거쳐 완성품을 돌려주는 기능 |
| Permission mode | 퍼미션 모드 (권한 모드) | Claude가 언제 허락을 물을지 정하는 설정 |
| Scheduled task | 스케줄드 태스크 (예약 작업) | 정해 둔 때마다 알아서 하는 작업 |
| Cloud | 클라우드 | 내 컴퓨터 대신 회사 서버에서 일하는 방식 |

<ChapterDone :chapter="209" />

다음 장: [10장. 브라우저·컴퓨터 맡기기와 안전](10-cowork-browser-safety.md)

[^cowork]: Anthropic 도움말, 「Get started with Claude Cowork」. "Paid Claude subscription: Cowork is available to paid Claude plans (Pro, Max, Team, Enterprise) only." / "Web and Claude Mobile: Pro, Max, and Team plans (in beta on Team), and Enterprise plans when an owner enables it." / "Claude Cowork uses the same agentic architecture that powers Claude Code, with no terminal required." / "With Cowork, you can describe an outcome, step away, and come back to finished work" / "Work continues if you close your laptop, and you can open the same session from any surface." / "No session sharing: Sessions can't be shared with others, but you can share individual artifacts you create during a session." / "In the message box, select "Cowork."" / "If your message box no longer shows "Chat" and "Cowork" options, you have the new experience, and some steps in this article may look different." / "When using Cowork, Claude requires your explicit permission before permanently deleting any files." / "Multi-step tasks, like ones that run code, create files, or use your connected apps and browser, use more of your usage than a quick question." / "This is set when the task starts and can't be changed later." / "You can give Claude standing instructions that apply to every Cowork session." / "Note: In the new Claude experience, Global instructions are part of Instructions for Claude in Settings > Your Claude (or Settings > Account in the older Settings layout), and they apply to every conversation." / "Your Cowork task will be removed from your task history immediately, and deleted from our backend storage systems within 30 days, in accordance with our data retention periods." / "Cowork has three modes that control when Claude asks your permission before taking an action, like using your connectors." / "Instead, Claude reviews each action for safety (such as checking for data exfiltration or prompt injection) and automatically blocks anything it determines to be unsafe." / "Only use this when you completely trust every action, connector, file, app, etc. involved in the task." / "Note: If you have the new Claude experience, the permission setting in the message box offers Auto (default on Pro, Max, and Team plans) and Manual (default on Enterprise plans)." / "For work with real consequences—money, messages sent as you, important files—stay close and review what Claude does or consider switching back to "Manually approve."" https://support.claude.com/en/articles/13345190 (확인일 2026-10-26)
[^one]: Anthropic 도움말, 「Claude Cowork and chat are one Claude」. "If you're on a Pro or Max plan and your message box still shows "Chat" and "Cowork" options, you don't have it yet." / "Open Claude and describe what you need, the way you'd brief a colleague." / "Once your account has the new experience, you can't switch back to separate "Chat" and "Cowork" options." https://support.claude.com/en/articles/16761823 (확인일 2026-10-26)
[^safe]: Anthropic 도움말, 「Use Claude Cowork safely」. "When something goes wrong, the impact depends almost entirely on two things: what Claude can read and see, and what Claude is allowed to do." / "Write tools inherently carry more risk as they can result in undesired actions." / "A prompt injection attack occurs when malicious instructions are embedded in external content that Claude reads as part of a legitimate task." / "Consider creating a dedicated working folder for Claude rather than granting broad access, and keep backups of important files." / "If something feels off, stop the task immediately." / "Don't schedule tasks that access sensitive files, send messages on your behalf, make purchases, or take other actions that are difficult to undo." / "You're working with a new tool, plugin, or site for the first time." / "Claude always asks before permanently deleting files, in any mode." / "While we've enacted these safety measures to reduce risks, the chances of an attack are still non-zero." / "Block sensitive apps (healthcare portals, banking, dating apps) so Claude doesn't encounter information you'd rather keep private." / "we strongly advise against using either to manage or take actions involving sensitive information." / "You remain responsible for all actions taken by Claude performed on your behalf." / "If Claude suddenly starts discussing unrelated topics, attempts to access unexpected resources, or requests sensitive information unprompted, stop the task and report it" https://support.claude.com/en/articles/13364135 (확인일 2026-10-26)
[^devices]: Anthropic 도움말, 「Use Claude Cowork on web, desktop, and mobile」. "On October 6, 2026, new Cowork tasks on Pro and Max plans run in the cloud." / "For new tasks that run only on your computer, use Claude Code in the desktop app." / "When you delete a session, the copies Claude fetched are deleted too, per our data retention practices." / "Your sessions and files live with your Claude account and go where you go, on any device." / "Web: Go to claude.ai and find the “Home” tab." / "*Local file access, local connectors, browser use, and computer use from web and mobile work through the Claude Desktop app." / "A cloud session can read and write files in folders you've connected on your computer only while the desktop app is open on that computer and the session was started on desktop or is a scheduled task." / "If the app is closed, the session keeps running but can't reach your local files." / "When Claude finishes a task or needs your input, you'll get a notification on your phone." / "If you use Claude at work and at home and want them separate, use a separate account for each. Shared logins aren't supported." https://support.claude.com/en/articles/15520349 (확인일 2026-10-26)
[^scheduled]: Anthropic 도움말, 「Schedule recurring tasks in Claude Cowork」. "Scheduled tasks are available on all paid plans (Pro, Max, Team, and Enterprise), in Claude Cowork and in the new Claude experience." / "Daily briefings: Summarize Slack messages, emails, or calendar events from the past 24 hours." / "Scheduled tasks run remotely, so they run on their cadence even when your computer is asleep or the Claude Desktop app is closed." / "On Pro and Max plans, scheduled tasks you created before October 6 that run on your computer keep running there." / "Note: If a scheduled task requires local files or apps, it will only run locally." / "Describe the task and how often it should run, for example, "Every Monday at 9 AM, summarize last week's messages in my team's Slack channels."" / "Click “New task” in the upper right, then choose "Create with Claude."" / "How frequently the task will run (hourly, daily, weekly, on weekdays, or manually)" / "Run a task on demand" https://support.claude.com/en/articles/13854387 (확인일 2026-10-26)
[^dispatch]: Anthropic 도움말, 「Assign tasks from anywhere in Claude Cowork」. "Dispatch is in limited beta on some Pro and Max plans, and it isn't available to new users." https://support.claude.com/en/articles/13947068 (확인일 2026-10-26)
[^chrome]: Anthropic 도움말, 「Get started with Claude in Chrome」. "Claude in Chrome is a browser extension that allows Claude to read, click, and navigate websites alongside you." / "Claude in Chrome is available on paid plans (Pro, Max, Team, and Enterprise), in the Chrome side panel, Claude Cowork, and Claude Code." / "Note: Claude in Chrome is not supported on other Chromium-based web browsers or mobile devices." / "Click "Add to Chrome" to install the extension." / "Summarize or compare what's open across your tabs." / "The side panel starts in "Automatically approve" mode" https://support.claude.com/en/articles/12012173 (확인일 2026-10-26)
[^screen]: Claude 웹 화면(무료 요금제, 한국어)에서 직접 확인. "수동: Claude는 새 도구를 사용하거나 새 사이트를 열기 전에 확인을 요청합니다." / "자동: Claude가 자체적으로 실행되며 안전하지 않아 보이는 것이 있으면 일시 중지하고 확인합니다." (확인일 2026-10-26)
[^screen-ultra]: Claude 웹 화면(Ultra 요금제, 한국어, 새 화면)에서 직접 확인(2026-12-07). 옆 메뉴 「예약됨」 → 「예약된 작업」 화면, 작업 카드의 「⋯」 메뉴: "지금 실행" / "일시중지" / "편집" / "새 탭에서 열기" / "링크 복사" / "삭제", 오른쪽 위 「새 작업」.
[^memory]: Anthropic 도움말, 「Use Claude’s chat search and memory to build on previous context」. "Memory is shared between Chat and Claude Cowork when Cowork runs in the cloud; Cowork sessions that run locally on your computer don't use memory." https://support.claude.com/en/articles/11817273 (확인일 2026-10-26)
[^academy-shapes]: Claude Academy 「Introduction to Claude Cowork」 강의 「What is Claude Cowork」. "Chat is for thinking with Claude. Cowork is for delegating to Claude. Code is for building software with Claude." https://academy.claude.com/courses/introduction-to-claude-cowork/what-is-cowork (확인일 2026-10-26)
[^academy-desktop]: Claude Academy 「Claude 101」 강의 「How you'll work with Claude on your desktop」. "You describe an outcome — a finished brief, a formatted deliverable, a task that runs every Monday — and Claude plans it, does it, and comes back with the result." / "The task has several steps you'd normally do in sequence." / "The output is finished files, where you need them." / "The work spans your tools." / "It should happen on a schedule, or while you're doing something else." / "If yes to any, it's a hand-off — write down the outcome you'd describe to Claude, not the first question you'd ask." https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code (확인일 2026-10-26)
[^academy-loop]: Claude Academy 「Introduction to Claude Cowork」 강의 「Hand Claude Cowork your first task」. "That sentence directs Claude on the type of output you're looking for, and provides key insights from your expertise that Claude might not see." / "If you're used to prompting a chatbot, this will feel like more upfront work — it is." / "Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words." / "Review it the way you'd read a draft from someone you trust but don't yet fully know" / "Start by asking Claude to identify the docs it pulled from, then check them yourself." / "A specific date, name, or quote that you can't trace to an input is a flag, not a feature." / "If the draft is mostly right, tell Claude what to change rather than starting over. Claude remembers the conversation and edits faster than it regenerates." https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop (확인일 2026-10-26)
[^academy-schedule]: Claude Academy 「Introduction to Claude Cowork」 강의 「What Claude Cowork can do for you」. "do the task once in Cowork, confirm the output looks right" https://academy.claude.com/courses/introduction-to-claude-cowork/scheduled-tasks (확인일 2026-10-26)
[^academy-setup]: Claude Academy 「Introduction to Claude Cowork」 강의 「Setting up Claude Cowork」. "Read the brief and check it against your own knowledge." / "What did Claude catch that you might have missed? What did it miss or get wrong?" https://academy.claude.com/courses/introduction-to-claude-cowork/getting-set-up (확인일 2026-10-26)
[^cowork-code]: Cowork는 개발자용 도구인 Claude Code(이 가이드 3단계에서 다룹니다)의 방식을 코딩 밖 일반 업무로 가져온 것입니다. 근거는 「Get started with Claude Cowork」 도움말의 "Claude Cowork uses the same agentic architecture that powers Claude Code"입니다.
[^cowork-instr-old]: 옛 화면에서는 설정 → 「Cowork」 → 전역 지침 「편집」에 적습니다.
[^scheduled-where]: 내 컴퓨터의 파일이나 앱이 필요한 예약 작업이 어디서 도는지는 문서마다 다르게 적혀 있습니다.
