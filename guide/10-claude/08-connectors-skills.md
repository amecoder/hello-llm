# 8장. 커넥터·스킬·플러그인 — 다른 앱과 일하는 방식을 붙이기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 메일·캘린더 같은 다른 앱은 **커넥터**로 연결합니다. 매번 같은 방식으로 할 일은 **스킬**로 넣어 둡니다.
> 이 둘을 일의 종류별로 묶은 꾸러미가 **플러그인**입니다. 쓰지 않을 도구는 꺼 두세요.

화면은 2026년 10월 웹 기준입니다. 채팅과 Cowork를 합친 새 화면이 차례로 나오고 있습니다. Cowork는 Claude에게 일을 통째로 맡기는 기능입니다([9장](09-cowork.md)). 그래서 화면마다 메뉴 위치와 이름이 다를 수 있습니다.
이 장의 그림은 무료 요금제 웹 화면입니다. 메뉴 이름은 그림에 보이는 이름으로 씁니다. 도움말에 나오는 다른 이름은 각주에 모았습니다. 각주는 본문에 붙은 작은 표시로 찾아보는 덧붙임 설명입니다.

이 장에서는 옆 메뉴 「사용자 지정」(Customize)을 씁니다.[^screen] 아래 「사용자 지정」 화면 그림에 ④로 표시한 곳입니다.

## 커넥터 — 다른 앱과 연결하기

Google 캘린더에 적은 일정을 Claude에게 물어보고 싶다고 해 보세요. 캘린더를 연결하면 "다음 주에 빈 시간 알려 줘"라고 물을 수 있습니다. 일정을 복사해 붙여 넣지 않아도 됩니다.
이처럼 Claude와 다른 앱을 잇는 연결을 **커넥터**(connector)라고 합니다. 연결하면 Claude가 앱 안의 자료를 가져옵니다. 그 서비스 안에서 일까지 할 수도 있습니다.[^connectors]

커넥터는 무료를 포함한 모든 사용자가 쓸 수 있습니다. 웹·데스크톱·휴대폰에서 모두 됩니다.[^connectors]

### 연결하는 법

1. 입력창 왼쪽 아래 「+」를 누릅니다. 열린 메뉴에서 ③ 「커넥터 추가」를 고릅니다.[^screen][^connector-name] 옆 메뉴 「사용자 지정」 → 「커넥터」 탭으로 가도 됩니다. 화살표는 차례로 누르라는 뜻입니다.[^screen]
2. 쓸 서비스를 고르고 「연결」이나 「설치」를 누릅니다. 그 서비스에 로그인합니다. 이어서 Claude가 무엇을 해도 되는지, 즉 권한을 허락합니다.[^connectors]
3. 대화마다 「+」 → 「커넥터」를 엽니다. 이번 대화에 쓸 서비스를 켜고, 쓰지 않을 것은 끕니다.[^connectors]

연결했으면 간단한 부탁으로 확인해 보세요.[^academy-connect]

```
내 Google 캘린더에 접근할 수 있어? 다음 주 월요일 일정만 보여 줘.
```

일정이 보이면 제대로 연결된 것입니다.

![입력창 「+」를 누르면 열리는 메뉴. ① 「파일 업로드 또는 추가」, ② 「Skills」, ③ 「커넥터 추가」, ④ 「디자인 시스템」, ⑤ 「플러그인 추가」, ⑥ 「메모리」에 빨간 번호가 붙어 있다](assets/shot-02-plus-menu-marked.png)

무료 요금제 화면입니다. 이 장에서 쓰는 것은 아래 세 가지입니다.

- ② 「Skills」 — 스킬 목록을 엽니다
- ③ 「커넥터 추가」 — 다른 앱을 연결합니다
- ⑤ 「플러그인 추가」 — 플러그인을 넣습니다

⑥ 「메모리」는 [5장](05-memory.md#한-채팅만-메모리-끄기)에서 다룹니다.

![입력창 「+」 메뉴에서 「커넥터 추가」에 마우스를 올린 화면. 옆에 「커넥터 둘러보기」와 흐리게 표시된 「커스텀 커넥터 추가」가 열려 있다](assets/shot-17-connectors-menu.png)

*아직 연결한 커넥터가 없는 무료 계정 화면입니다. 그래서 서비스를 켜고 끄는 스위치는 없습니다. 「커넥터 둘러보기」만 보입니다. 「커스텀 커넥터 추가」는 흐리게 표시되어 누를 수 없었습니다.*[^screen-connectors]

휴대폰에서 커넥터를 설치하는 기능은 아직 베타입니다. 베타는 정식으로 내놓기 전에 시험하는 단계를 뜻합니다. 웹이나 데스크톱에서 먼저 연결해 두세요. 그러면 다음에 휴대폰 앱에 로그인할 때 그대로 쓸 수 있습니다.[^connectors]

### 연결하기 전에 알아 둘 것

- **믿는 서비스만, 필요한 것만 연결하세요.** Claude는 내 계정에 허락된 범위 안에서 자료를 읽습니다. 자료를 바꿀 수도 있습니다.[^connectors] 그래서 연결하기 전에 물어보세요. 믿을 수 있는 서비스인가? 이 일에 꼭 필요한가?
- **원래 못 보던 것은 연결해도 못 봅니다.** 그 서비스에서 내가 열 수 없는 파일은 커넥터로도 열 수 없습니다.[^connectors]
- **연결을 끊거나 허락한 범위를 보려면** 「사용자 지정」 → 「커넥터」를 여세요.[^connectors]
- **연결한 앱의 자료로 AI 모델을 학습시키지 않습니다.** 연결한 앱은 내 다른 대화를 보지 못합니다.[^suggest] 학습 설정 전체는 [11장](11-privacy.md)에서 다룹니다.

### 대표 예 — Google·Microsoft 365

**Gmail·Google 캘린더·Google Drive** 커넥터는 웹과 데스크톱의 모든 사용자가 씁니다.[^google]

- 메일 보내기·답장, Drive 파일을 공유하거나 옮기기, 휴지통에 넣기 같은 일은 기본적으로 **할 때마다 먼저 묻습니다.**[^google]
- Google 문서로 받고 싶으면 이름을 분명히 말하세요. 그냥 "문서"라고 하면 내려받는 파일이 생깁니다.[^google]
- Gmail에 붙어 있는 첨부 파일은 내용을 읽지 못합니다. Drive 문서는 글자만 읽고 그림은 처리하지 않습니다.[^google]
- 커넥터로 가져온 자료는 그 대화와 함께 보관됩니다. 대화를 지우면 함께 지워집니다.[^google]

아쉬운 예와 나은 예를 비교해 보세요.

```
회의 내용을 문서로 정리해 줘.
```

```
이 메모로 Google 문서를 만들어 줘. 제목은 「10월 팀 회의록」으로 해 줘.
```

두 번째처럼 "Google 문서"라고 말해야 Drive에 Google 문서가 생깁니다.

**Microsoft 365** 커넥터는 무료를 포함한 모든 요금제에서 됩니다. 단, **회사 계정만** 연결됩니다. @outlook.com 같은 개인 계정은 안 됩니다.[^m365] 회사 계정을 관리하는 사람의 동의도 먼저 필요합니다.[^m365]

### 대화 안에 화면이 뜨는 커넥터

진행 중인 일이 어디까지 됐는지 물었다고 해 보세요. 대화 안에 Asana 작업 보드가 열리기도 합니다. 작업 보드는 할 일을 모아 보는 화면입니다. 거기서 바로 할 일을 체크할 수 있습니다. 이렇게 앱 화면을 대화 안에 띄우는 것을 **대화형 커넥터**(interactive connector)라고 합니다.[^interactive] 커넥터 목록에서 「대화형」 표시로 찾을 수 있습니다.[^interactive]

앱 이름을 꼭 말해야 하는 것은 아닙니다. 연결해 둔 앱은 Claude가 알맞은 때에 먼저 꺼내 쓰기도 합니다.[^suggest]

- 알맞은 앱이 둘 이상이면 내가 고릅니다. Claude가 하나를 몰래 고르지 않습니다.[^suggest]
- 앱 추천에는 광고가 없습니다. 돈을 받고 앱을 보여 주는 일도 없습니다.[^suggest]
- 내 대신 예약하거나 물건을 사기 전에는 먼저 확인을 받습니다.[^suggest]

> 목록에서 고르는 대신 주소를 넣어 연결하는 기능도 있습니다. **커스텀 커넥터**(custom connector)라고 합니다. Claude를 만든 회사인 Anthropic이 확인하지 않은 서비스를 직접 잇는 기능입니다. 무료는 1개까지입니다. 믿을 수 있는 곳만 연결하세요.[^connectors] 대부분은 목록에 있는 커넥터로 충분합니다.

<Quiz id="ch208-connectors" />

## 도구 권한 — 무엇을 얼마나 쓰게 할까

메일 앱에서는 메일을 읽을 수도, 보낼 수도 있습니다. 이렇게 커넥터가 할 수 있는 동작 하나하나를 **도구**(tool)라고 합니다. 커넥터 하나에는 여러 도구가 들어 있습니다.

### 쓰지 않을 도구는 끄기

대화 안의 「검색 및 도구」 메뉴를 열어 보세요. 여기서 특정 도구만 끌 수 있습니다.[^interactive]
예를 들어 메일을 읽고 정리만 시킬 거라면 "보내기" 도구는 꺼 두세요. 그러면 실수로 메일이 나갈 일이 없어집니다(이 가이드의 제안).

커스텀 커넥터가 허락을 물을 때 「항상 허용」이 보이면 조심하세요. 지켜보지 않고 맡겨도 될 만큼 믿는 도구에만 누르세요.[^custom]

### 커넥터가 많을 때 — 「도구 액세스」

책상에 물건이 많으면 숙제를 펼칠 자리가 줄어듭니다. Claude도 한 대화에서 한꺼번에 읽을 수 있는 글의 양이 정해져 있습니다. 이 한도가 [1단계 1장](../00-common/01-what-is-llm.md)에서 배운 컨텍스트 윈도우입니다. 이 장에서는 **대화 공간**이라고 부릅니다.
커넥터 하나하나도 이 공간을 차지합니다. 그래서 많이 켜 둘수록 실제로 일할 공간이 줄어듭니다.[^tools]
「+」 → 「커넥터」 → 「도구 액세스」를 여세요. 여기서 커넥터를 언제 불러올지 고를 수 있습니다.[^tools]

| 선택지 | 이럴 때 |
|---|---|
| 「자동(기본값)」 | 대부분. Claude가 알아서 선택 |
| 「항상 사용 가능」 | 늘 쓰는 커넥터가 10개 미만 |
| 「필요할 때」 | 커넥터가 10개 이상이거나 긴 대화 |

「항상 사용 가능」은 처음부터 공간을 더 씁니다. 「필요할 때」는 알맞은 커넥터를 찾는 단계가 더 필요할 수 있습니다.[^tools] 이 선택은 **그 대화에만** 적용됩니다.[^tools]

### 리서치를 쓸 때

여러 자료를 찾아 조사하는 리서치는 [6장](06-search.md)에서 배웠습니다. 리서치는 켜 둔 커넥터의 도구를 **매번 묻지 않고** 씁니다.[^research] 그래서 시작하기 전에 쓸 커넥터만 켜 두세요. 무엇을 읽게 할지 미리 줄이면 엉뚱한 자료가 섞이지 않습니다(이 가이드의 제안).

<Quiz id="ch208-tool-access" />

## 스킬 — 일하는 방식을 넣어 두기

독서 기록을 늘 같은 순서로 쓰고 싶다고 해 보세요. 그 순서와 예시를 묶어 두면 매번 설명할 필요가 줄어듭니다. 이렇게 특정 일을 같은 방식으로 하게 하는 안내와 자료 묶음이 **스킬**(skill)입니다.[^skills]
예를 들어 회사 보고서의 순서와 글꼴을 스킬로 넣어 둘 수 있습니다. 그러면 보고서를 만들 때마다 그 방식을 따릅니다.
직접 만드는 법은 아래 「내 스킬 만들기」에서 따라 해 볼 수 있습니다.

스킬은 Free·Pro·Max·Team·Enterprise 모두 씁니다. 단, **파일 만들기 기능이 켜져 있어야** 합니다. 설정 → 「기능」을 여세요. 여기서 「코드 실행 및 파일 생성」을 켜세요.[^create-name][^skills][^skills-use]

### 기본 스킬과 내 스킬

- Anthropic이 미리 넣어 둔 **기본 스킬**이 있습니다. Excel·Word·PowerPoint·PDF 파일을 만드는 스킬입니다. PDF는 문서 파일 형식의 이름입니다. 이 스킬들은 따로 부르지 않아도 알아서 쓰입니다.[^skills-use] [4장](04-files-artifacts.md)에서 파일을 만들 때 쓰이는 것이 이것입니다.
- 옆 메뉴 「사용자 지정」 → 「Skills」 탭에서 스킬을 켜고 끕니다.[^screen] 꺼 둔 스킬은 Claude가 쓰지 않습니다.[^skills-use]
- 간단한 스킬은 코딩, 즉 프로그램 짜기를 몰라도 글로 만들 수 있습니다.[^skills] 스킬은 안내 글과 자료 파일을 담은 폴더 하나입니다. 이 폴더를 **ZIP 파일**로 묶어 「스킬 업로드」로 올립니다. ZIP은 여러 파일을 하나로 묶은 압축 파일입니다.[^skills-use][^skill-upload-name] 이 장의 화면에서는 「사용자 지정」 오른쪽 위에 「+ 추가」 버튼이 있습니다.[^screen] 폴더를 직접 만들 필요는 없습니다. 아래처럼 Claude에게 만들어 달라고 하면 됩니다.
- 목록에 이미 준비된 스킬을 골라 설치했다면 내용을 고칠 수 없습니다.[^directory] 아래에서 고치는 법을 배우는 스킬은 내가 직접 만든 스킬입니다.

스킬이 안 쓰이는 것 같으면 이름을 짚어서 부탁하세요.[^skills-use]

```
내 「회사 보고서 양식」 스킬을 써서 이 메모로 발표 자료를 만들어 줘.
```

내가 만든 스킬이 자꾸 안 쓰인다면 **설명**(description)을 고쳐 보세요. Claude는 이 글을 보고 언제 그 스킬을 쓸지 정합니다.[^skills-make]

- 언제 쓰는 스킬인지 구체적으로 적으세요.[^skills-make]
- 평소에 부탁할 때 쓰는 말을 넣어 두세요. "회의록 정리", "회의 내용 요약"처럼요(이 가이드의 제안).
- 설명은 200자까지 쓸 수 있습니다.[^skills-make]

### 내 스킬 만들기 — 말로 부탁하기

같은 일을 할 때마다 설명을 되풀이하고 있나요? 그 설명으로 첫 스킬을 만들어 보세요.[^academy-layers] 예를 들어 "회의록은 결정·할 일·담당자 순서로"라고 매번 말한다면, 그 순서를 넣으면 됩니다. 회의록은 회의에서 나눈 말을 적은 글입니다. 담당자는 그 일을 맡은 사람입니다.

스킬 파일을 혼자 쓰지 않아도 됩니다. 새 대화를 열고 Claude에게 같이 만들자고 해 보세요.[^academy-skills]

```
회의록을 정리하는 스킬을 만들고 싶어. 무엇이 필요한지 하나씩 물어봐 줘.
```

Claude가 몇 가지를 물어봅니다. 무엇을 하는 스킬인지, 언제 쓰는지 등을 묻습니다. 잘된 결과가 어떤 모습인지도 물어봅니다. 할 수 있는 한 구체적으로 답하세요. 잘된 예나 정해진 양식 파일이 있으면 함께 올리세요. 실제 예를 보면 Claude가 원하는 결과를 더 정확히 압니다.[^academy-skills]

만든 스킬을 저장하는 방법은 화면마다 다를 수 있습니다. 방법이 안 보이면 Claude에게 스킬 폴더를 ZIP으로 묶어 달라고 하세요. 그 파일을 위의 「스킬 업로드」로 올리면 됩니다.[^skills-use]
고치고 싶은 곳이 생기면 Claude에게 말로 부탁하세요. 대화 옆에 열린 스킬 파일에서 고칠 글자를 선택해도 됩니다. 마우스를 누른 채 글자 위를 끌어 칠한 뒤 「Claude로 편집」(Edit with Claude)을 누르세요.[^skills-make]

### 지침·프로젝트·커넥터와 무엇이 다른가

미리 적어 두는 요청인 지침과, 관련 자료를 모아 두는 프로젝트도 있습니다. 각각 언제 쓰이는지 비교해 보세요.

| 기능 | 언제 쓰이나 |
|---|---|
| 지침 | 모든 대화에 늘 |
| 프로젝트 | 그 프로젝트 안에서 늘 |
| 스킬 | 관련 있는 일을 할 때만 |
| 커넥터 | 다른 앱을 써야 할 때 |

지침은 모든 대화에 두루 적용됩니다. 스킬은 관련 있을 때만 불러옵니다.[^skills] 프로젝트는 그 안에서 늘 바탕으로 쓰는 지식을 담습니다.[^skills] 커넥터는 도구를 **쓸 수 있게** 연결합니다. 스킬은 그 도구를 **잘 쓰는 법**을 가르칩니다.[^skills]
스킬은 필요할 때만 불러옵니다. 그래서 여러 개 넣어 둬도 대화 공간을 덜 차지합니다.[^skills]

프로젝트는 **알아야 할 자료**, 스킬은 **일하는 순서**를 담는다고 보면 됩니다.[^academy-skills] 둘은 함께 쓸 수 있습니다. 고객 자료는 프로젝트에 두고, 상담 준비 순서는 스킬로 두는 식입니다.

### 조심할 점

- **믿을 수 있는 곳의 스킬만 설치하세요.** 스킬에는 Claude를 조종하는 숨은 지시가 있을 수 있습니다. 이런 공격을 **프롬프트 인젝션**이라고 합니다. 자료를 밖으로 빼돌리는 **데이터 유출**과 함께 스킬의 가장 큰 위험입니다.[^skills-use] 프롬프트 인젝션은 [1단계 9장](../00-common/09-safety.md#_4-숨은-지시-—-프롬프트-인젝션)에서 배웠습니다.
- **화면 녹화로 스킬 만들기**도 있습니다. 내가 하는 일을 녹화하면 Claude가 그것으로 스킬을 만듭니다. Pro·Max·Team의 맥 앱 Cowork에서만 됩니다. Cowork는 [9장](09-cowork.md)에서 배울, 일을 통째로 맡기는 기능입니다. 녹화는 10분 안팎까지입니다.[^skills-make] 녹화 중에는 비밀번호나 남에게 보이면 안 되는 화면을 띄우지 마세요.

<Quiz id="ch208-skills" />

## 플러그인 — 업무별 꾸러미

가족 여행에 필요한 물건을 한 가방에 담듯이, 일에 필요한 기능도 묶을 수 있습니다. 스킬·커넥터에 보조 Claude까지 묶은 꾸러미가 **플러그인**(plugin)입니다. 큰 일의 일부를 따로 맡는 보조 Claude를 **하위 에이전트**(sub-agent)라고 합니다.[^plugins]
영업·재무·법무·마케팅·인사처럼 일의 종류별로 준비되어 있습니다. 물건 팔기, 돈 관리, 법 관련 일, 홍보, 직원 관련 일을 돕는 꾸러미입니다.[^plugins] 하나씩 찾아 연결하지 않고, 내 일에 맞는 세트를 한 번에 넣는 셈입니다.

이 장의 세 기능을 비유하면 이렇습니다(이 가이드의 비유). 커넥터는 다른 앱에 닿는 **손**입니다. 스킬은 일하는 **요령**입니다. 플러그인은 둘을 묶은 **업무 세트**입니다.

플러그인은 **유료 요금제**(Pro·Max·Team·Enterprise)에서만 씁니다.[^plugins]

### 넣고 쓰는 법

1. 옆 메뉴 ④ 「사용자 지정」(Customize)을 엽니다.[^screen] 스킬·커넥터·플러그인을 이곳 한 목록에서 찾을 수 있습니다.[^directory]
2. ① 「플러그인」 탭을 누르고 ② 「탐색」을 엽니다. 플러그인을 고른 뒤 「추가」를 누릅니다.[^screen][^discover-name]
3. 대화나 Cowork에서 `/`를 입력하세요. 이 기호는 슬래시라고 읽습니다. 또는 「+」를 누르세요. 그러면 플러그인에 든 스킬이 보입니다. 쓸 것을 고르세요.[^plugins]

받은 플러그인에는 흔히 쓰는 일 처리 방식이 담겨 있습니다. 하지만 내 일의 양식과 순서는 다를 수 있습니다.[^academy-plugins]
넣은 플러그인을 보는 화면을 여세요. 오른쪽 위의 「커스터마이징」(Customize)을 누르세요. 그러면 플러그인을 고치는 Cowork 작업이 열립니다. 작업은 Claude에게 맡긴 일 하나를 뜻합니다. 「시작하기」(Let's go)를 누르고 Claude와 함께 고치면 됩니다.[^plugins]
메뉴 이름은 화면에 따라 다를 수 있습니다. 내가 실제로 쓰는 예를 보여 주며 부탁하세요.

```
우리 팀이 지난달에 보낸 견적서 세 개를 올렸어. 이 플러그인의 견적서 스킬이 이 양식과 말투를 따르게 고쳐 줘.
```

견적서는 물건이나 일에 드는 돈을 미리 적은 문서입니다. 이렇게 내 일에 맞게 고칠수록 플러그인이 더 쓸모 있어집니다.[^academy-plugins]

![「사용자 지정」 화면. ① 「Skills」「커넥터」「플러그인」 탭, ② 「내 항목」「탐색」, ③ 오른쪽 위 「+ 추가」, ④ 옆 메뉴의 「사용자 지정」에 빨간 번호가 붙어 있다. 가운데에는 Anthropic이 만든 항목과 「추가」「체험」 버튼이 보인다](assets/shot-10-customize-marked.png)

무료 요금제 화면입니다. **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① 「Skills」·「커넥터」·「플러그인」 — 무엇을 볼지 고르는 탭
- ② 「내 항목」·「탐색」 — 이미 넣은 것과 새로 둘러볼 것
- ③ 「+ 추가」 — 새 항목을 더하는 버튼
- ④ 옆 메뉴 「사용자 지정」 — 이 화면을 여는 곳

「탐색」에는 Anthropic이 만든 스킬·플러그인이 있습니다. 「체험」 버튼도 보입니다.[^screen]
무료 요금제 화면에도 「플러그인」 탭이 보입니다. 「+」 메뉴의 「플러그인 추가」도 보입니다.[^screen] 다만 도움말에서는 유료 요금제에서만 플러그인을 쓴다고 안내합니다.[^plugins]

- 추가한 플러그인은 계정에 저장됩니다. 웹 채팅, 데스크톱 앱의 Chat, Cowork에서 쓸 수 있습니다.[^plugins]
- 하위 에이전트 같은 일부 기능은 채팅에서 작동하지 않습니다. 그래서 회색으로 보입니다. 이런 기능은 [9장](09-cowork.md)의 Cowork에서 작동합니다.[^plugins]
- **믿을 수 있는 곳의 플러그인만 설치하세요.** 일부 플러그인에는 내 컴퓨터에서 실행되는 부분이 있습니다. 그 부분도 다른 프로그램처럼 컴퓨터에서 일을 할 수 있습니다. 무엇을 해도 되는지 허락된 범위를 권한이라고 합니다. 이 부분은 내 컴퓨터의 다른 프로그램과 같은 권한으로 작동합니다. 그래서 내 컴퓨터에서 일할 프로그램을 고르듯 조심해서 골라야 합니다.[^plugins]

<Quiz id="ch208-plugins" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴)을 누르세요. 자막 → **자동 번역 → 한국어**를 차례로 고르세요. 그러면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Creating custom Skills with Claude](https://www.youtube.com/watch?v=kS1MJFZWMq4)** · Anthropic · Claude가 질문하며 스킬을 만드는 예를 보고 싶은 분 (2025년 10월, 1분)

<YouTube id="kS1MJFZWMq4" title="Creating custom Skills with Claude" />

## 직접 해 보기

1. 「사용자 지정」 → 「커넥터」 탭 → 「탐색」을 열어 보세요. 어떤 서비스가 있는지 둘러보세요. 하나를 연결했다면 「검색 및 도구」를 여세요. 그 커넥터의 도구 중 쓰지 않을 것을 꺼 보세요. 필요한 일만 맡기기 위해서입니다.
2. 「사용자 지정」 → 「Skills」 탭 → 「내 항목」을 여세요. 기본 스킬이 켜져 있는지 확인해 보세요.

## 정리

- 커넥터는 다른 앱과의 연결입니다. 믿는 서비스만 연결하세요. 원래 못 보던 것은 연결해도 못 봅니다.
- 쓰지 않을 도구는 「검색 및 도구」에서 끄세요. 커넥터가 많으면 「도구 액세스」를 「필요할 때」로 바꾸세요.
- 스킬은 일하는 방식을 담은 묶음입니다. 관련 있을 때만 불러옵니다. 믿을 수 있는 곳의 것만 설치하세요.
- 플러그인은 스킬·커넥터·하위 에이전트를 묶은 업무 세트입니다. 유료 요금제에서만 씁니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Connector | 커넥터 | Claude를 다른 앱·서비스와 잇는 연결 |
| Tool | 툴 (도구) | 커넥터가 할 수 있는 동작 하나하나 |
| Tool access | 툴 액세스 (도구 액세스) | 커넥터를 대화에 언제 불러올지 정하는 설정 |
| Skill | 스킬 | 특정 일을 같은 방식으로 하게 하는 안내 묶음 |
| Plugin | 플러그인 | 스킬·커넥터·하위 에이전트를 묶은 일별 꾸러미 |
| Sub-agent | 서브에이전트 (하위 에이전트) | 큰 일의 일부를 따로 맡는 보조 Claude |
| Prompt injection | 프롬프트 인젝션 | 자료 속에 숨긴 지시로 AI를 속이는 공격 |

<ChapterDone :chapter="208" />

다음 장: [9장. Cowork — 일을 통째로 맡기기](09-cowork.md)

[^screen]: Claude 웹 화면(무료 요금제, 한국어)에서 직접 확인. 옆 메뉴 「프로젝트」·「사용자 지정」 / 「프로젝트」 화면의 「새 프로젝트」와 「예제 프로젝트」 표시 / 「+」 메뉴의 「Skills」·「커넥터 추가」·「플러그인 추가」 / 「사용자 지정」 화면의 「Skills」·「커넥터」·「플러그인」 탭, 「내 항목」·「탐색」, 「+ 추가」, 「체험」 (확인일 2026-10-26)
[^connectors]: Anthropic 도움말, 「Use connectors to extend Claude's capabilities」. "Connectors let Claude access your apps and services, retrieve your data, and take actions within connected services." / "Web connectors are available for all users on Claude, Cowork, Claude Desktop, and Claude Mobile (iOS and Android)." / "If someone can't access a specific file, channel, or record in the source system, the connector can't reach it from Claude either." / "Only connect services you trust and need for your workflows." / "Installing connectors on mobile is currently in beta—Claude Desktop and web remain the primary path for custom connectors." / "Free users are limited to one custom connector." https://support.claude.com/en/articles/11176164 (확인일 2026-10-26)
[^suggest]: Anthropic 도움말, 「How Claude suggests connected apps」. "Your data from that app isn’t used to train Claude’s models, and the connected app can’t see your other conversations." / "Claude doesn’t silently default to one over the other; you choose which app to use, and Claude proceeds from there." / "There are no sponsored rankings, no paid placements, and no advertising." / "Before Claude books, buys, or reserves something on your behalf, it checks with you first." https://support.claude.com/en/articles/14730684 (확인일 2026-10-26)
[^google]: Anthropic 도움말, 「Use Google Workspace connectors」. "By default, Claude asks for your approval before each of these actions." / "Asking for a generic "doc" or "deck" without naming Google creates a local file instead." / "Attachment content is not directly accessible through Gmail (metadata only)." / "This data is retained with its associated chat, so you can delete any retrieved data by deleting the chat." https://support.claude.com/en/articles/10166901 (확인일 2026-10-26)
[^m365]: Anthropic 도움말, 「Connect to Microsoft 365」. "The Microsoft 365 connector is available on all Claude plans: Free, Pro, Max, Team, and Enterprise." / "Personal Microsoft accounts (such as @outlook.com, @hotmail.com, or @live.com) can't be used." / "In every tenant, a Microsoft Entra Global Administrator also needs to grant a one-time consent." https://support.claude.com/en/articles/15183774 (확인일 2026-10-26)
[^interactive]: Anthropic 도움말, 「Use interactive connectors in Claude」. "You can check off tasks, update statuses, and keep chatting with Claude—all in one place." / "Individual users: You can disable specific connector tools via the "Search and tools" menu in your conversation." https://support.claude.com/en/articles/13454812 (확인일 2026-10-26)
[^custom]: Anthropic 도움말, 「Get started with custom connectors using remote MCP」. "only click "Allow always" when using a server and tool that you trust to run unsupervised." https://support.claude.com/en/articles/11175166 (확인일 2026-10-26)
[^tools]: Anthropic 도움말, 「Manage Claude’s tool access」. "Each connector takes up space in a conversation." / "Best for: Fewer than 10 connectors you use constantly." / "Trade-off: Claude may take an extra step to find the right connector before using it." / "Your selection only applies to that conversation. You can change it at any time." https://support.claude.com/en/articles/13730515 (확인일 2026-10-26)
[^research]: Anthropic 도움말, 「Use research on Claude」. "During research, Claude can use tools from your connectors automatically, without asking for approval each time." https://support.claude.com/en/articles/11088861 (확인일 2026-10-26)
[^skills]: Anthropic 도움말, 「What are skills?」. "Skills are available for users on Free, Pro, Max, Team, and Enterprise plans. This feature requires code execution to be enabled." / "Anyone can create skills by writing instructions in Markdown—no coding required for simple skills" / "Custom instructions apply broadly to all your conversations. Skills are task-specific and only load when relevant" / "Projects provide static background knowledge that's always loaded when you start chats within them." / "MCP connections give Claude access to tools, while skills teach Claude how to use those tools effectively." / "Claude determines which skills are relevant and loads the information it needs to complete that task, helping to prevent context window overload." https://support.claude.com/en/articles/12512176 (확인일 2026-10-26)
[^skills-use]: Anthropic 도움말, 「Use skills in Claude」. "Navigate to Settings > Capabilities and ensure that Code execution and file creation (called Create and edit files in the updated Settings layout) is enabled." / "You don't need to explicitly invoke them—Claude determines when each skill is needed based on your request." / "Toggle any skill on or off using the switch next to it. Disabled skills won't be available to Claude." / "Upload a ZIP file containing your skill folder." / "Try being more explicit in your request (e.g., "Use my brand guidelines skill to create a presentation")." / "The most significant risks are prompt injection, which allows Claude to be manipulated to execute unintended actions, and data exfiltration" https://support.claude.com/en/articles/12512180 (확인일 2026-10-26)
[^skills-make]: Anthropic 도움말, 「How to create custom skills」. "Recording a skill is available on Pro, Max, and Team plans, in Cowork in Claude for Mac." / "A recording can run for about 10 minutes." / "This is critical—Claude uses this to determine when to invoke your skill (200 characters maximum)." / "Write clear descriptions: Claude uses descriptions to decide when to invoke your skill. Be specific about when it applies." / "Iterate on the description if Claude isn't using it when expected." / "When you're iterating on a skill with Claude in chat, you can edit the skill files directly where they open beside the conversation. Highlight the text you want changed, click "Edit with Claude," and type your request." https://support.claude.com/en/articles/12512198 (확인일 2026-10-26)
[^directory]: Anthropic 도움말, 「Browse skills, connectors, and plugins in one directory」. "Our unified directory brings skills, connectors, and plugins together in one place" / "Skills you install from the directory are view-only." https://support.claude.com/en/articles/14328846 (확인일 2026-10-26)
[^plugins]: Anthropic 도움말, 「Use plugins in Claude」. "Plugins are available to all paid plans (Pro, Max, Team, Enterprise)." / "Each plugin bundles skills, connectors, and sub-agents into a single package" / "Claude includes a growing library of plugins for common knowledge work—including sales, finance, legal, marketing, HR, engineering, design, operations, data analysis, and more." / "Select the plugin you want, then click "Add."" / "Type "/" or click the "+" button to see the available skills from your plugins, in chat and in Cowork." / "You can add and use plugins in chat on the web, the Chat tab in Claude Desktop, and Claude Cowork." / "Hooks and sub-agents run in Cowork and Claude Code, not in chat, so they appear grayed out in chat." / "Only install plugins from sources you trust." / "This opens a new Cowork task with a prompt asking Claude to customize the plugin you chose." / "Click “Let's go” to start working with Claude to adjust the plugin's Skills and connectors to match how you work." 한국어판 도움말은 「커스터마이징」 → 「시작하기」로 적는다. https://support.claude.com/en/articles/13837440 (확인일 2026-10-26)
[^academy-connect]: Claude Academy 「Claude 101」 강의 「Connecting your tools」. "Return to Claude and try a simple request, like "Can you access my [tool name]?"" https://academy.claude.com/courses/claude-101/connecting-your-tools (확인일 2026-10-26)
[^academy-layers]: Claude Academy 「Introduction to Claude Cowork」 강의 「Get better results faster」. "If you find you're explaining the same workflows to Claude multiple times, those will be the right opportunities for your first skills." https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale (확인일 2026-10-26)
[^academy-skills]: Claude Academy 「Claude 101」 강의 「Working with skills」. "The easiest way to create a custom Skill is through conversation with Claude itself." / "Claude will interview you about your workflow, asking things like: What should this skill do? What makes good output for this type of work? Can you give examples of when you'd use this skill?" / "Templates, style guides, brand assets, or examples of work you're proud of all help Claude understand exactly what you're looking for." / "projects store knowledge, skills perform tasks" https://academy.claude.com/courses/claude-101/working-with-skills (확인일 2026-10-26)
[^academy-plugins]: Claude Academy 「Introduction to Claude Cowork」 강의 「Plugins: Encode your team's expertise」. "A plugin from the marketplace is a strong default, not a final answer." / "The more you shape it to your team's actual work, the more leverage it produces." https://academy.claude.com/courses/introduction-to-claude-cowork/plugins-cowork-as-a-specialist (확인일 2026-10-26)
[^connector-name]: 도움말에는 「커넥터」 → 「커넥터 관리」로 나오고, `/` 를 입력해도 된다고 합니다.
[^create-name]: 새 설정 화면에서는 이름이 「파일 생성 및 편집」입니다.
[^discover-name]: 도움말에는 「발견」 탭으로 나옵니다.
[^skill-upload-name]: 도움말에는 「+ 스킬 만들기」 → 「스킬 업로드」로 나옵니다.
[^screen-connectors]: 입력창 「+」 → 「커넥터 추가」 하위 메뉴를 직접 확인. 항목은 「커넥터 둘러보기」「커스텀 커넥터 추가」(흐리게 표시) (확인일 2026-10-28, 웹, 무료(Free) 요금제)
