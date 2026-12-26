# 8장. 커넥터·스킬·플러그인 — 다른 앱과 일하는 방식을 붙이기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 메일·캘린더 같은 다른 앱은 **커넥터**로 연결하고, 매번 같은 방식으로 할 일은 **스킬**로 넣어 둡니다.
> 이 둘을 업무별로 묶은 것이 **플러그인**입니다. 쓰지 않을 도구는 꺼 두세요.

화면은 2026년 10월 웹 기준입니다. 채팅과 Cowork(Claude에게 일을 통째로 맡기는 기능, [9장](09-cowork.md))를 합친 새 화면이 차례로 배포되고 있어, 화면에 따라 메뉴 위치와 이름이 다를 수 있습니다.
이 장의 그림은 무료 요금제 웹 화면입니다. 메뉴 이름도 그림에 보이는 대로 쓰고, 도움말에서 쓰는 다른 이름은 각주에 모았습니다.

이 장에서는 옆 메뉴의 「사용자 지정」(Customize)을 씁니다.[^screen] 아래 「사용자 지정」 화면 그림에서 ④로 표시한 곳입니다.

팀 회의를 준비하려고 캘린더를 열고, 지난 회의록을 찾고, 보고서 양식을 꺼냅니다. Claude에게 일을 부탁하기도 전에 준비할 게 많네요. 쓰던 앱을 연결하고 익숙한 일 처리 방식을 넣어 두면, 매번 다시 준비하는 수고를 줄일 수 있습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 커넥터 — 다른 앱과 연결하기

다음 주 팀 회의를 잡으려고 캘린더의 일정을 하나씩 대화에 옮기고 있습니다. 일정을 복사하지 않고 빈 시간을 물어볼 수는 없을까요?

Claude에 Google 캘린더를 연결하면 그렇게 부탁할 수 있습니다. 이런 연결 기능을 커넥터라고 해요.

그렇다고 쓰는 앱을 모두 연결할 필요는 없습니다. 연결하면 Claude가 그 서비스의 자료를 허용된 범위 안에서 읽을 뿐 아니라 바꿀 수도 있거든요. 회의 시간을 찾는 일이라면, 우선 캘린더만 연결해 보세요.

**믿을 수 있는 서비스 가운데 지금 할 일에 필요한 것만 연결하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude를 내가 쓰는 앱이나 서비스와 연결하는 기능을 **커넥터**(connector)라고 합니다. 연결하면 Claude가 그 안의 자료를 가져오거나 그 서비스에서 일을 할 수 있습니다.[^connectors]
예를 들어 Google 캘린더를 연결하면 일정을 복사해 붙여 넣지 않고도 "다음 주에 빈 시간 알려 줘"라고 물을 수 있습니다.

커넥터는 무료를 포함한 모든 사용자가 웹·데스크톱·휴대폰에서 쓸 수 있습니다.[^connectors]

:::

### 연결하는 법

1. 입력창 왼쪽 아래 「+」를 누르고 ③ 「커넥터 추가」를 고릅니다.[^screen][^connector-name] 옆 메뉴의 「사용자 지정」 → 「커넥터」 탭에서도 연결할 수 있습니다.[^screen]
2. 쓸 서비스를 고르고 「연결」이나 「설치」를 누릅니다. 그 서비스에 로그인한 뒤 권한을 허용합니다.[^connectors]
3. 대화마다 「+」 → 「커넥터」에서 이번에 쓸 서비스를 켜고 끕니다.[^connectors]

연결한 뒤에는 간단한 부탁으로 확인해 보세요.[^academy-connect]

```
내 Google 캘린더에 접근할 수 있어? 다음 주 월요일 일정만 보여 줘.
```

일정이 보이면 제대로 연결된 것입니다.

![입력창 「+」를 누르면 열리는 메뉴. ① 「파일 업로드 또는 추가」, ② 「Skills」, ③ 「커넥터 추가」, ④ 「디자인 시스템」, ⑤ 「플러그인 추가」, ⑥ 「메모리」에 빨간 번호가 붙어 있다](assets/shot-02-plus-menu-marked.png)

무료 요금제 화면입니다. 이 장에서는 아래 세 가지를 씁니다.

- ② 「Skills」 — 스킬 목록을 엽니다
- ③ 「커넥터 추가」 — 다른 앱을 연결합니다
- ⑤ 「플러그인 추가」 — 플러그인을 추가합니다

⑥ 「메모리」는 [5장](05-memory.md#한-채팅만-메모리-끄기)에서 다룹니다.

![입력창 「+」 메뉴에서 「커넥터 추가」에 마우스를 올린 화면. 옆에 「커넥터 둘러보기」와 흐리게 표시된 「커스텀 커넥터 추가」가 열려 있다](assets/shot-17-connectors-menu.png)

*아직 커넥터를 연결하지 않은 무료 계정 화면입니다. 그래서 서비스를 켜고 끄는 스위치 대신 「커넥터 둘러보기」만 보입니다. 「커스텀 커넥터 추가」는 흐리게 표시되어 누를 수 없었습니다.*[^screen-connectors]

::: details 자세히 읽기 (눌러서 펼치기)

휴대폰에서 커넥터를 설치하는 기능은 아직 베타입니다. 웹이나 데스크톱에서 연결해 두면 다음에 휴대폰 앱에 로그인할 때 그대로 쓸 수 있습니다.[^connectors]

:::

### 연결하기 전에 알아 둘 것

- **믿을 수 있는 서비스만, 필요한 것만 연결하세요.** 연결하면 Claude가 내 계정에 허용된 범위에서 자료를 읽고 바꿀 수도 있습니다.[^connectors] 연결하기 전에 생각해 보세요. 믿을 수 있는 서비스인가? 이 일에 꼭 필요한가?
- **원래 못 보던 것은 연결해도 못 봅니다.** 그 서비스에서 내가 열 수 없는 파일은 커넥터로도 열 수 없습니다.[^connectors]
- **연결을 끊거나 권한을 확인하려면** 「사용자 지정」 → 「커넥터」로 가세요.[^connectors]
- **연결한 앱의 자료로 모델을 학습하지 않습니다.** 연결한 앱은 내 다른 대화를 보지 못합니다.[^suggest] 다만 학습을 허용했다면, Gmail·Drive·캘린더에서 내가 직접 복사해 대화에 붙인 내용은 학습에 쓰일 수 있습니다. 그 자료의 내용이 담긴 Claude의 답도 마찬가지입니다.[^google] 학습 설정 전체는 [11장](11-privacy.md)에서 다룹니다.

### 대표 예 — Google·Microsoft 365

**Gmail·Google 캘린더·Google Drive** 커넥터는 웹과 데스크톱의 모든 사용자가 쓸 수 있습니다.[^google]

- 메일을 보내거나 답장할 때, Drive 파일을 공유·이동하거나 휴지통에 넣을 때는 기본적으로 **실행하기 전에 매번 확인을 받습니다.**[^google]
- Google 문서로 받고 싶으면 이름을 분명히 말하세요. 그냥 "문서"라고 하면 내려받는 파일이 생깁니다.[^google]
- Gmail 첨부 파일의 내용은 읽지 못합니다. Drive 문서는 글자만 읽고 그림은 처리하지 않습니다.[^google]
- 커넥터로 가져온 자료는 그 대화와 함께 보관되며, 대화를 지우면 함께 지워집니다.[^google]

아쉬운 예와 나은 예를 비교해 보세요.

```
회의 내용을 문서로 정리해 줘.
```

```
이 메모로 Google 문서를 만들어 줘. 제목은 「10월 팀 회의록」으로 해 줘.
```

두 번째처럼 "Google 문서"라고 말해야 Drive에 Google 문서가 생깁니다.

**Microsoft 365** 커넥터는 무료를 포함한 모든 요금제에서 쓸 수 있습니다. 다만 **회사 계정만** 연결할 수 있고, @outlook.com 같은 개인 계정은 연결할 수 없습니다.[^m365] 회사 관리자의 동의도 먼저 받아야 합니다.[^m365]

### 대화 안에 화면이 뜨는 커넥터

**대화형 커넥터**(interactive connector)는 대화 안에 앱 화면을 띄워 줍니다. 예를 들어 프로젝트 상황을 물으면 Asana 작업 보드가 대화 안에 열리고, 거기서 바로 할 일을 체크할 수 있습니다.[^interactive] 커넥터 목록에서 「대화형」 표시가 붙은 것을 찾으면 됩니다.[^interactive]

연결해 둔 앱은 이름을 말하지 않아도 Claude가 필요할 때 먼저 꺼내 쓰기도 합니다.[^suggest]

- 알맞은 앱이 둘 이상이면 Claude가 임의로 고르지 않고 내가 고르게 합니다.[^suggest]
- 앱 추천에는 광고나 돈을 받고 보여 주는 항목이 없습니다.[^suggest]
- 나를 대신해 예약하거나 구매하기 전에는 먼저 확인을 받습니다.[^suggest]

> **커스텀 커넥터**(custom connector)는 Anthropic이 검증하지 않은 서비스의 주소를 직접 넣어 연결하는 기능입니다. 무료는 1개까지 연결할 수 있습니다. 믿을 수 있는 곳만 연결하세요.[^connectors] 대부분은 목록에 있는 커넥터로 충분합니다.

<Quiz id="ch208-connectors" />

## 도구 권한 — 무엇을 얼마나 쓰게 할까

회의 준비에 편해서 앱을 하나둘 연결했는데, 어느새 열 개가 넘었습니다. 많이 연결해 두면 늘 편하기만 할까요?

Claude가 한 대화에서 한꺼번에 읽을 수 있는 양에는 한도가 있습니다. 연결한 앱을 쓰기 위한 정보도 그 안에 들어가요. 처음부터 모두 불러오면 정작 일에 쓸 수 있는 자리가 줄어듭니다.

이럴 때는 「도구 액세스」를 「필요할 때」로 바꿔 보세요. 필요한 커넥터를 그때 불러오게 하는 설정입니다. 바꾼 설정은 그 대화에만 적용돼요.

**연결한 앱이 많아 대화에 쓸 자리가 부족하면, 커넥터를 필요할 때 불러오도록 바꿔 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

커넥터 하나에는 "메일 읽기", "메일 보내기"처럼 여러 기능이 들어 있습니다. 이렇게 커넥터가 할 수 있는 동작 하나하나를 **도구**(tool)라고 합니다.

:::

### 쓰지 않을 도구는 끄기

대화 안의 「검색 및 도구」 메뉴에서 특정 도구만 끌 수 있습니다.[^interactive]
이 메뉴가 보이지 않으면 「사용자 지정」 → 「커넥터」에서 커넥터를 고르고 권한(Permissions) 탭을 여세요. 도구마다 "항상 묻기"(Always ask)나 "차단"(Blocked)을 고를 수 있습니다. "항상 묻기"는 차례로 배포되고 있어 아직 없을 수도 있습니다.[^tool-permission]
예를 들어 메일을 읽고 정리하는 일만 시킬 거라면 "보내기" 도구는 꺼 두세요. 그러면 Claude가 그 도구로 메일을 보낼 수 없습니다(이 가이드의 제안).

커스텀 커넥터가 권한을 요청할 때 「항상 허용」이 보이면 신중하게 선택하세요. 지켜보지 않고 맡겨도 될 만큼 믿을 수 있는 도구일 때만 이 항목을 누르세요.[^custom]

### 커넥터가 많을 때 — 「도구 액세스」

Claude가 한 대화에서 한꺼번에 읽을 수 있는 글의 양에는 한도가 있습니다([1단계 1장](../00-common/01-what-is-llm.md)의 컨텍스트 윈도우). 이 장에서는 이것을 **대화 공간**이라고 부릅니다.
커넥터도 저마다 이 공간을 차지하므로, 많이 켜 둘수록 실제로 일할 공간이 줄어듭니다.[^tools]
「+」 → 「커넥터」 → 「도구 액세스」에서 커넥터를 불러오는 방식을 고를 수 있습니다.[^tools]

| 선택지 | 이럴 때 |
|---|---|
| 「자동(기본값)」 | 대부분의 경우. Claude가 알아서 선택 |
| 「항상 사용 가능」 | 늘 쓰는 커넥터가 10개 미만 |
| 「필요할 때」 | 커넥터가 10개 이상이거나 대화가 길어질 때 |

::: details 자세히 읽기 (눌러서 펼치기)

「항상 사용 가능」은 처음부터 공간을 더 차지합니다. 「필요할 때」는 알맞은 커넥터를 찾는 단계가 더 필요할 수 있습니다.[^tools] 이 설정은 **그 대화에만** 적용됩니다.[^tools]

:::

### 리서치를 쓸 때

[6장](06-search.md)의 리서치는 켜 둔 커넥터의 도구를 **매번 묻지 않고** 씁니다.[^research] 그러니 리서치를 시작하기 전에 쓸 커넥터만 켜 두세요. 읽을 수 있는 자료를 미리 좁혀 두면 엉뚱한 자료가 섞이지 않습니다(이 가이드의 제안).

<Quiz id="ch208-tool-access" />

## 스킬 — 일하는 방식을 넣어 두기

회의가 끝날 때마다 같은 부탁을 적습니다. 결정한 내용을 먼저 쓰고, 할 일과 담당자를 뒤에 정리해 달라는 말이에요.

다음 회의에서도 이 설명을 또 써야 할까요? 반복하는 일의 순서와 자료를 모아 두면, 관련 있는 일을 할 때 불러와 쓸 수 있습니다. 이것을 스킬이라고 해요.

남이 만든 스킬을 받았다면 출처부터 살펴보세요. 편리해 보이는 파일에도 Claude에게 엉뚱한 일을 시키거나 자료를 밖으로 빼돌리는 지시가 숨어 있을 수 있습니다.

**반복할 일의 방식은 스킬에 담되, 남이 만든 것은 믿을 수 있는 곳의 것만 설치하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**스킬**(skill)은 특정 일을 매번 같은 방식으로 하도록 지침과 자료를 모아 둔 것입니다.[^skills]
예를 들어 "회사 보고서는 이 순서와 이 글꼴로"라는 규칙을 스킬로 넣어 두면 보고서를 만들 때마다 그 방식을 따릅니다.
아래 「내 스킬 만들기」를 보며 직접 만들어 볼 수 있습니다.

:::

스킬은 Free·Pro·Max·Ultra·Team·Enterprise 모두 쓸 수 있습니다. 단, **파일 만들기 기능이 켜져 있어야** 합니다. 설정 → 「기능」에서 「코드 실행 및 파일 생성」을 켜세요.[^create-name][^skills][^skills-use]

### 기본 스킬과 내 스킬

- Anthropic이 넣어 둔 **기본 스킬**(Excel·Word·PowerPoint·PDF 만들기)은 따로 요청하지 않아도 알아서 쓰입니다.[^skills-use] [4장](04-files-artifacts.md)에서 파일을 만들 때도 이 스킬이 쓰입니다.
- 스킬은 옆 메뉴의 「사용자 지정」 → 「Skills」 탭에서 켜고 끕니다.[^screen] 꺼 둔 스킬은 Claude가 쓰지 않습니다.[^skills-use]
- **만들기**: 간단한 스킬은 코딩 없이 글만으로 만들 수 있습니다.[^skills] 스킬은 지침 글과 자료 파일을 담은 폴더 하나인데, 직접 만들 필요는 없습니다. 아래 「내 스킬 만들기」처럼 Claude에게 만들어 달라고 하면 됩니다.
- **올리기**: 스킬 폴더를 **ZIP 파일**로 압축해 「스킬 업로드」로 올립니다.[^skills-use][^skill-upload-name] 이 장의 화면에서는 「사용자 지정」 오른쪽 위에 「+ 추가」 버튼이 있습니다.[^screen]
- **고치기**: 스킬 목록에서 설치한 스킬은 그 자리에서 고칠 수 없습니다. 복사본을 내려받아 고친 뒤, 내 스킬로 다시 올리세요.[^directory]

Claude가 스킬을 쓰지 않는 것 같으면 스킬 이름을 말하며 써 달라고 부탁하세요.[^skills-use]

```
내 「회사 보고서 양식」 스킬을 써서 이 메모로 발표 자료를 만들어 줘.
```

내가 만든 스킬이 자꾸 쓰이지 않는다면 스킬의 **설명**(description)을 고쳐 보세요. Claude는 이 설명을 보고 언제 그 스킬을 쓸지 정합니다.[^skills-make]

- 언제 쓰는 스킬인지 구체적으로 적으세요.[^skills-make]
- "회의록 정리", "회의 내용 요약"처럼 내가 평소에 부탁할 때 쓰는 말을 넣어 두세요(이 가이드의 제안).
- 설명은 200자까지 쓸 수 있습니다.[^skills-make]

### 내 스킬 만들기 — 말로 부탁하기

어떤 일을 시킬 때마다 같은 설명을 되풀이한다면, 그 설명부터 스킬로 만들어 보세요.[^academy-layers] 예를 들어 "회의록은 결정·할 일·담당자 순서로"라는 말을 매번 하고 있다면 스킬로 만들기 좋습니다.

스킬 파일을 혼자 작성할 필요는 없습니다. 새 대화를 열고 Claude에게 같이 만들자고 해 보세요.[^academy-skills]

```
회의록을 정리하는 스킬을 만들고 싶어. 무엇이 필요한지 하나씩 물어봐 줘.
```

Claude가 이 스킬로 무엇을 하려는지, 어떤 결과를 원하는지, 언제 쓸지 등을 물어봅니다. 되도록 구체적으로 답하고, 잘된 예나 양식 파일이 있으면 함께 올리세요. 실제 예를 보면 Claude가 내가 원하는 결과를 더 정확히 알 수 있습니다.[^academy-skills]

만든 스킬을 저장하는 방법은 화면에 따라 다를 수 있습니다. 저장 방법이 보이지 않으면 Claude에게 스킬 폴더를 ZIP으로 묶어 달라고 하세요. 그 파일을 위의 「스킬 업로드」로 올리면 됩니다.[^skills-use] 고치고 싶은 곳이 생기면 Claude에게 말로 부탁하세요. 대화 옆에 열린 스킬 파일에서 고칠 부분을 선택하고 「Claude로 편집」(Edit with Claude)을 눌러도 됩니다.[^skills-make]

**화면 녹화로 만들 수도 있습니다.** 내가 하는 일을 녹화하면 Claude가 그 내용을 바탕으로 스킬을 만듭니다. Pro·Max·Ultra·Team의 맥 앱 Cowork([9장](09-cowork.md)에서 배울, 일을 통째로 맡기는 기능)에서만 쓸 수 있고, 녹화는 10분 안팎까지 가능합니다.[^skills-make]

### 지침·프로젝트·커넥터와 무엇이 다른가

| 기능 | 언제 쓰이나 |
|---|---|
| 지침 | 모든 대화에서 늘 |
| 프로젝트 | 그 프로젝트 안에서 늘 |
| 스킬 | 관련 있는 일을 할 때만 |
| 커넥터 | 다른 앱을 써야 할 때 |

::: details 자세히 읽기 (눌러서 펼치기)

지침은 모든 대화에 두루 적용되지만, 스킬은 관련 있는 일을 할 때만 불러옵니다.[^skills] 프로젝트에 넣은 자료는 그 프로젝트 안에서 늘 참고하는 배경 지식이 됩니다.[^skills] 커넥터가 다른 앱의 도구를 **쓸 수 있게** 해 준다면, 스킬은 그 도구를 **잘 쓰는 법**을 알려 줍니다.[^skills]
스킬은 필요할 때만 불러오기 때문에 여러 개 넣어 둬도 대화 공간을 덜 차지합니다.[^skills]

프로젝트에는 **알아야 할 자료**를, 스킬에는 **일하는 순서**를 담는다고 생각하면 됩니다.[^academy-skills] 둘은 함께 쓸 수 있습니다. 고객 자료는 프로젝트에 두고, 상담을 준비하는 순서는 스킬로 두는 식입니다.

:::

### 조심할 점

- **믿을 수 있는 곳의 스킬만 설치하세요.** 스킬의 가장 큰 위험은 숨은 지시로 Claude를 조종하는 **프롬프트 인젝션**과 자료를 밖으로 빼돌리는 **데이터 유출**입니다.[^skills-use] 프롬프트 인젝션은 [1단계 9장](../00-common/09-safety.md#_4-숨은-지시-—-프롬프트-인젝션)에서 배웠습니다.
- **화면을 녹화해 스킬을 만들 때는 비밀번호나 민감한 화면을 띄우지 마세요.**[^skills-make]

<Quiz id="ch208-skills" />

## 플러그인 — 업무별 꾸러미

고객에게 보낼 견적서를 만들려고 영업 플러그인을 추가했습니다. 그런데 결과가 우리 팀에서 쓰던 양식과 다르네요. 잘못 고른 걸까요?

플러그인은 앱 연결과 일하는 방식 등을 업무별로 묶어 둔 것입니다. 여러 사람이 쓰도록 만든 것이니, 우리 팀의 세세한 방식까지 처음부터 담겨 있지는 않아요.

이럴 때는 실제로 쓴 견적서를 보여 주며 고쳐 달라고 해 보세요. 플러그인을 고치는 작업은 유료 요금제에 있는 Cowork에서 열립니다. 어떤 순서와 말투를 원하는지 길게 설명하는 대신, 예를 보며 함께 맞출 수 있습니다.

**플러그인이 내 방식과 다르면, 실제로 쓰는 예를 보여 주며 고쳐 달라고 하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**플러그인**(plugin)은 스킬·커넥터·**하위 에이전트**(sub-agent)를 한데 묶은 것입니다. 하위 에이전트는 큰 일의 일부를 따로 맡아 하는 보조 Claude입니다.[^plugins]
영업·재무·법무·마케팅·인사처럼 업무별 플러그인이 준비되어 있습니다.[^plugins] 필요한 것을 하나씩 찾아 연결하는 대신, 내 일에 맞는 세트를 한 번에 추가하는 셈입니다.

이 장의 세 기능은 이렇게 비유할 수 있습니다(이 가이드의 비유). 커넥터는 다른 앱을 쓰는 **손**, 스킬은 일하는 **요령**, 플러그인은 둘을 묶은 **업무 세트**입니다.

:::

플러그인은 무료를 포함한 **모든 요금제**에서 쓸 수 있습니다.[^plugins] 다만 플러그인의 기능 가운데 Cowork에서만 작동하는 것은, Cowork가 있는 유료 요금제([9장](09-cowork.md))가 필요합니다.

### 넣고 쓰는 법

![「사용자 지정」 화면. ① 「Skills」「커넥터」「플러그인」 탭, ② 「내 항목」「탐색」, ③ 오른쪽 위 「+ 추가」, ④ 옆 메뉴의 「사용자 지정」에 빨간 번호가 붙어 있다. 가운데에는 Anthropic이 만든 항목과 「추가」「체험」 버튼이 보인다](assets/shot-10-customize-marked.png)

무료 요금제 화면입니다. **그림의 빨간 번호에 맞춰 각 항목을 아래에 설명했습니다.**

- ① 「Skills」·「커넥터」·「플러그인」 — 무엇을 볼지 고르는 탭
- ② 「내 항목」·「탐색」 — 이미 추가한 항목과 새로 둘러볼 항목
- ③ 「+ 추가」 — 새 항목을 추가하는 버튼
- ④ 옆 메뉴 「사용자 지정」 — 이 화면을 여는 곳

「탐색」에는 Anthropic이 만든 스킬·플러그인이 있고, 「체험」 버튼도 보입니다.[^screen]
무료 요금제 화면에도 「플러그인」 탭과 「+」 메뉴의 「플러그인 추가」가 보입니다.[^screen]

1. 옆 메뉴 ④ 「사용자 지정」(Customize)을 엽니다.[^screen] 이곳에서 스킬·커넥터·플러그인을 한 목록으로 볼 수 있습니다.[^directory]
2. ① 「플러그인」 탭을 누르고, ② 「탐색」에서 플러그인을 고르고 「추가」를 누릅니다.[^screen][^discover-name]
3. 대화나 Cowork에서 `/` 를 입력하거나 「+」를 누르면 플러그인에 들어 있는 스킬이 보입니다. 쓸 스킬을 고르세요.[^plugins]

설치한 플러그인에는 일반적인 일 처리 방식이 담겨 있어, 내가 쓰는 양식이나 순서와는 다를 수 있습니다.[^academy-plugins] 설치한 플러그인을 보는 화면 오른쪽 위에서 「커스터마이징」(Customize)을 누르면, 그 플러그인을 고칠 수 있는 Cowork 작업이 열립니다. 「시작하기」(Let's go)를 누르고 Claude와 함께 고치면 됩니다.[^plugins] 메뉴 이름은 화면에 따라 다를 수 있습니다. 내가 실제로 쓰는 예를 보여 주며 부탁하세요.

```
우리 팀이 지난달에 보낸 견적서 세 개를 올렸어. 이 플러그인의 견적서 스킬이 이 양식과 말투를 따르게 고쳐 줘.
```

::: details 자세히 읽기 (눌러서 펼치기)

내 일에 맞게 고칠수록 플러그인이 더 쓸모 있어집니다.[^academy-plugins]

:::

- 추가한 플러그인은 계정에 저장되며, 웹 채팅과 데스크톱 앱의 Chat, Cowork에서 쓸 수 있습니다.[^plugins]
- 하위 에이전트 같은 일부 기능은 채팅에서 작동하지 않고 회색으로 보입니다. 이 기능들은 [9장](09-cowork.md)의 Cowork에서 작동합니다.[^plugins]
- **믿을 수 있는 곳의 플러그인만 설치하세요.** 플러그인에 따라 내 컴퓨터에서 다른 프로그램과 같은 권한으로 실행되는 부분이 들어 있기 때문입니다.[^plugins]

<Quiz id="ch208-plugins" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Creating custom Skills with Claude](https://www.youtube.com/watch?v=kS1MJFZWMq4)** · Anthropic · Claude가 질문하며 스킬을 만들어 주는 모습을 보고 싶은 분 (2025년 10월, 1분)

<YouTube id="kS1MJFZWMq4" title="Creating custom Skills with Claude" />

## 직접 해 보기

1. 「사용자 지정」 → 「커넥터」 탭 → 「탐색」을 열어 어떤 서비스가 있는지 둘러보세요. 하나를 연결했다면, 그 커넥터의 도구 중 쓰지 않을 것을 「검색 및 도구」나 커넥터의 권한 탭에서 꺼 보세요.
2. 「사용자 지정」 → 「Skills」 탭 → 「내 항목」에서 기본 스킬이 켜져 있는지 확인해 보세요.

## 정리

- 커넥터는 Claude를 다른 앱과 연결합니다. 믿을 수 있는 서비스만 연결하세요. 원래 못 보던 것은 연결해도 볼 수 없습니다.
- 쓰지 않을 도구는 「검색 및 도구」나 커넥터의 권한 탭에서 끄고, 커넥터가 많으면 「도구 액세스」를 「필요할 때」로 바꾸세요.
- 스킬은 일하는 방식을 담아 둔 것입니다. 관련 있는 일을 할 때만 불러오며, 믿을 수 있는 곳의 스킬만 설치하세요.
- 플러그인은 스킬·커넥터·하위 에이전트를 묶은 업무 세트입니다. 모든 요금제에서 쓸 수 있지만, 하위 에이전트처럼 Cowork에서 작동하는 기능은 유료 요금제가 필요합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Connector | 커넥터 | Claude를 다른 앱·서비스와 연결하는 기능 |
| Tool | 툴 (도구) | 커넥터가 할 수 있는 동작 하나하나 |
| Tool access | 툴 액세스 (도구 액세스) | 커넥터를 대화에 언제 불러올지 정하는 설정 |
| Skill | 스킬 | 특정 일을 같은 방식으로 하도록 모아 둔 지침 |
| Plugin | 플러그인 | 스킬·커넥터·하위 에이전트를 업무별로 묶은 것 |
| Sub-agent | 서브에이전트 (하위 에이전트) | 큰 일의 일부를 따로 맡는 보조 Claude |
| Prompt injection | 프롬프트 인젝션 | 자료 속에 숨긴 지시로 AI를 속이는 공격 |

<ChapterDone :chapter="208" />

다음 장: [9장. Cowork — 일을 통째로 맡기기](09-cowork.md)

[^screen]: Claude 웹 화면(무료 요금제, 한국어)에서 직접 확인. 옆 메뉴 「프로젝트」·「사용자 지정」 / 「프로젝트」 화면의 「새 프로젝트」와 「예제 프로젝트」 표시 / 「+」 메뉴의 「Skills」·「커넥터 추가」·「플러그인 추가」 / 「사용자 지정」 화면의 「Skills」·「커넥터」·「플러그인」 탭, 「내 항목」·「탐색」, 「+ 추가」, 「체험」 (확인일 2026-10-26)
[^connectors]: Anthropic 도움말, 「Use connectors to extend Claude's capabilities」. "Connectors let Claude access your apps and services, retrieve your data, and take actions within connected services." / "Web connectors are available for all users on Claude, Cowork, Claude Desktop, and Claude Mobile (iOS and Android)." / "If someone can't access a specific file, channel, or record in the source system, the connector can't reach it from Claude either." / "Only connect services you trust and need for your workflows." / "Installing connectors on mobile is currently in beta—Claude Desktop and web remain the primary path for custom connectors." / "Free users are limited to one custom connector." https://support.claude.com/en/articles/11176164 (확인일 2026-10-26)
[^suggest]: Anthropic 도움말, 「How Claude suggests connected apps」. "Your data from that app isn’t used to train Claude’s models, and the connected app can’t see your other conversations." / "Claude doesn’t silently default to one over the other; you choose which app to use, and Claude proceeds from there." / "There are no sponsored rankings, no paid placements, and no advertising." / "Before Claude books, buys, or reserves something on your behalf, it checks with you first." https://support.claude.com/en/articles/14730684 (확인일 2026-10-26)
[^google]: Anthropic 도움말, 「Use Google Workspace connectors」. "By default, Claude asks for your approval before each of these actions." / "Asking for a generic "doc" or "deck" without naming Google creates a local file instead." / "Attachment content is not directly accessible through Gmail (metadata only)." / "This data is retained with its associated chat, so you can delete any retrieved data by deleting the chat." / "you have chosen to allow us to use your chats and coding sessions for model training, then any content you copy/paste from your Gmail, Drive, Calendar, or Claude's responses which include specific information from these connectors may be used to improve our models." https://support.claude.com/en/articles/10166901 (확인일 2026-10-26, 학습 예외는 2026-12-26)
[^m365]: Anthropic 도움말, 「Connect to Microsoft 365」. "The Microsoft 365 connector is available on all Claude plans: Free, Pro, Max, Team, and Enterprise." / "Personal Microsoft accounts (such as @outlook.com, @hotmail.com, or @live.com) can't be used." / "In every tenant, a Microsoft Entra Global Administrator also needs to grant a one-time consent." https://support.claude.com/en/articles/15183774 (확인일 2026-10-26)
[^interactive]: Anthropic 도움말, 「Use interactive connectors in Claude」. "You can check off tasks, update statuses, and keep chatting with Claude—all in one place." / "Individual users: You can disable specific connector tools via the "Search and tools" menu in your conversation." https://support.claude.com/en/articles/13454812 (확인일 2026-10-26)
[^custom]: Anthropic 도움말, 「Get started with custom connectors using remote MCP」. "only click "Allow always" when using a server and tool that you trust to run unsupervised." https://support.claude.com/en/articles/11175166 (확인일 2026-10-26)
[^tools]: Anthropic 도움말, 「Manage Claude’s tool access」. "Each connector takes up space in a conversation." / "Best for: Fewer than 10 connectors you use constantly." / "Trade-off: Claude may take an extra step to find the right connector before using it." / "Your selection only applies to that conversation. You can change it at any time." https://support.claude.com/en/articles/13730515 (확인일 2026-10-26)
[^research]: Anthropic 도움말, 「Use research on Claude」. "During research, Claude can use tools from your connectors automatically, without asking for approval each time." https://support.claude.com/en/articles/11088861 (확인일 2026-10-26)
[^skills]: Anthropic 도움말, 「What are skills?」. "Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans. This feature requires code execution to be enabled." / "Anyone can create skills by writing instructions in Markdown—no coding required for simple skills" / "Custom instructions apply broadly to all your conversations. Skills are task-specific and only load when relevant" / "Projects provide static background knowledge that's always loaded when you start chats within them." / "MCP connections give Claude access to tools, while skills teach Claude how to use those tools effectively." / "Claude determines which skills are relevant and loads the information it needs to complete that task, helping to prevent context window overload." https://support.claude.com/en/articles/12512176 (확인일 2026-10-26, 요금제는 2026-12-26)
[^skills-use]: Anthropic 도움말, 「Use skills in Claude」. "Navigate to Settings > Capabilities and ensure that Code execution and file creation (called Create and edit files in the updated Settings layout) is enabled." / "You don't need to explicitly invoke them—Claude determines when each skill is needed based on your request." / "Toggle any skill on or off using the switch next to it. Disabled skills won't be available to Claude." / "Upload a ZIP file containing your skill folder." / "Try being more explicit in your request (e.g., "Use my brand guidelines skill to create a presentation")." / "The most significant risks are prompt injection, which allows Claude to be manipulated to execute unintended actions, and data exfiltration" https://support.claude.com/en/articles/12512180 (확인일 2026-10-26)
[^skills-make]: Anthropic 도움말, 「How to create custom skills」. "Recording a skill is available on Pro, Max, Ultra, and Team plans, in Cowork in Claude for Mac." / "A recording can run for about 10 minutes." / "This is critical—Claude uses this to determine when to invoke your skill (200 characters maximum)." / "Write clear descriptions: Claude uses descriptions to decide when to invoke your skill. Be specific about when it applies." / "Iterate on the description if Claude isn't using it when expected." / "When you're iterating on a skill with Claude in chat, you can edit the skill files directly where they open beside the conversation. Highlight the text you want changed, click "Edit with Claude," and type your request." https://support.claude.com/en/articles/12512198 (확인일 2026-10-26, 요금제는 2026-12-26)
[^directory]: Anthropic 도움말, 「Browse skills, connectors, and plugins in one directory」. "Our unified directory brings skills, connectors, and plugins together in one place" / "Skills you install from the directory are view-only." / "If you want to change how a skill works, download a copy, modify it, and upload it as your own." https://support.claude.com/en/articles/14328846 (확인일 2026-12-26)
[^plugins]: Anthropic 도움말, 「Use plugins in Claude」. "Plugins are available on all plans." / "Each plugin bundles skills, connectors, and sub-agents into a single package" / "Claude includes a growing library of plugins for common knowledge work—including sales, finance, legal, marketing, HR, engineering, design, operations, data analysis, and more." / "Select the plugin you want, then click "Add."" / "Type "/" or click the "+" button to see the available skills from your plugins, in chat and in Cowork." / "You can add and use plugins in chat on the web, the Chat tab in Claude Desktop, and Claude Cowork." / "Hooks and sub-agents run in Cowork and Claude Code, not in chat, so they appear grayed out in chat." / "Only install plugins from sources you trust." / "This opens a new Cowork task with a prompt asking Claude to customize the plugin you chose." / "Click “Let's go” to start working with Claude to adjust the plugin's Skills and connectors to match how you work." 한국어판 도움말은 「커스터마이징」 → 「시작하기」로 적는다. https://support.claude.com/en/articles/13837440 (확인일 2026-10-26, 요금제는 2026-12-26)
[^academy-connect]: Claude Academy 「Claude 101」 강의 「Connecting your tools」. "Return to Claude and try a simple request, like "Can you access my [tool name]?"" https://academy.claude.com/courses/claude-101/connecting-your-tools (확인일 2026-10-26)
[^academy-layers]: Claude Academy 「Introduction to Claude Cowork」 강의 「Get better results faster」. "If you find you're explaining the same workflows to Claude multiple times, those will be the right opportunities for your first skills." https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale (확인일 2026-10-26)
[^academy-skills]: Claude Academy 「Claude 101」 강의 「Working with skills」. "The easiest way to create a custom Skill is through conversation with Claude itself." / "Claude will interview you about your workflow, asking things like: What should this skill do? What makes good output for this type of work? Can you give examples of when you'd use this skill?" / "Templates, style guides, brand assets, or examples of work you're proud of all help Claude understand exactly what you're looking for." / "projects store knowledge, skills perform tasks" https://academy.claude.com/courses/claude-101/working-with-skills (확인일 2026-10-26)
[^academy-plugins]: Claude Academy 「Introduction to Claude Cowork」 강의 「Plugins: Encode your team's expertise」. "A plugin from the marketplace is a strong default, not a final answer." / "The more you shape it to your team's actual work, the more leverage it produces." https://academy.claude.com/courses/introduction-to-claude-cowork/plugins-cowork-as-a-specialist (확인일 2026-10-26)
[^tool-permission]: Anthropic 도움말, 「Get started with Claude Cowork」. "Select the Permissions tab to see Tool permissions." / "Claude is built to ask before each use of that tool, in chat and Cowork, in every mode." / ""Always ask" is rolling out gradually on Pro, Max, Ultra, Team, and Enterprise plans." 한국어 화면 이름은 확인하지 못해 뜻으로 옮겼습니다. https://support.claude.com/en/articles/13345190 (확인일 2026-12-26)
[^connector-name]: 도움말에는 「커넥터」 → 「커넥터 관리」로 나오고, `/` 를 입력해도 된다고 합니다.
[^create-name]: 새 설정 화면에서는 이름이 「파일 생성 및 편집」입니다.
[^discover-name]: 도움말에는 「발견」 탭으로 나옵니다.
[^skill-upload-name]: 도움말에는 「+ 스킬 만들기」 → 「스킬 업로드」로 나옵니다.
[^screen-connectors]: 입력창 「+」 → 「커넥터 추가」 하위 메뉴를 직접 확인. 항목은 「커넥터 둘러보기」「커스텀 커넥터 추가」(흐리게 표시) (확인일 2026-10-28, 웹, 무료(Free) 요금제)
