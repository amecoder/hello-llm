# 5장. 기억과 맞춤 설정 — 매번 나를 소개하지 않아도 되게

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 늘 지켜 줬으면 하는 규칙은 **지침**에 적습니다. 대화하며 알게 된 내 정보는 **메모리**가 기억합니다.
> 무엇을 기억하는지 보고, 고치고, 끄는 법을 익힙니다. 오래 쓸 때 쉬도록 알려 주는 휴식 알림도 봅니다.

화면은 2026년 10월 웹 기준입니다. 그림은 무료 요금제 화면입니다. 메뉴 이름이 내 화면과 조금 다르면 비슷한 이름을 찾아보세요. 사용자마다 새 화면으로 바뀌는 때가 달라서 생기는 차이입니다.

## 나를 알려 주는 세 가지 방법

친구에게 숙제를 도와 달라고 할 때도 어떤 숙제인지 알려 줍니다. AI도 답에 필요한 앞뒤 이야기를 알아야 합니다. 이런 이야기를 **맥락**이라고 합니다.
[1단계 4장](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)에서는 AI에게 보내는 글인 **프롬프트**에 맥락을 넣으라고 배웠습니다.

그런데 "나는 동네 반찬가게 사장이야"를 새 채팅마다 쓰기는 번거롭습니다.
[1단계 6장](../00-common/06-conversation.md#새-대화에서는-기본적으로-모른다)에서 본 것처럼, 새 대화는 원래 나를 모르고 시작하기 때문입니다.

Claude에는 이 수고를 덜어 주는 기능이 세 가지 있습니다.

| 기능 | 누가 정하나 | 하는 일 |
|---|---|---|
| **지침**(instructions) | 내가 직접 적는다 | 늘 지킬 규칙 알려 주기 |
| **메모리**(memory, 기억) | Claude가 대화하며 저장한다 | 내 정보 기억하기 |
| **지난 대화 참고** | 내가 물으면 Claude가 찾아본다 | 지난 이야기 찾아 쓰기 |

셋 다 처음부터 완벽하게 설정할 필요는 없습니다. 쓰면서 하나씩 손보면 됩니다.

<Quiz id="ch205-three-ways" />

## 지침 — 모든 대화에 적용할 규칙

심부름할 때 늘 지킬 일을 메모해 둘 수 있습니다. Claude에게도 "늘 지켜 줄 것"을 적어 둘 수 있습니다. 이것이 **지침**입니다. 여기에 적은 규칙은 Claude와의 **모든 대화**에 쓰입니다.[^personal]

규칙을 적을 칸은 이렇게 엽니다.[^personal]

1. 왼쪽 아래 내 이름을 누릅니다.
2. 「설정」을 누른 뒤 「계정」을 고릅니다.[^screen]
3. ② 「Claude 지침」 칸에 규칙을 적습니다.[^screen]

![설정의 「계정」 화면. ① 「성명」과 「Claude가 어떻게 불러드릴까요?」, ② 「Claude 지침」 입력 칸, ③ 「모든 기기에서 로그아웃」, ④ 「계정 삭제」에 빨간 번호가 붙어 있다](assets/shot-09-settings-account-marked.png)

이름·이메일은 예시로 바꾼 화면입니다(무료 요금제). **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① 「성명」·「Claude가 어떻게 불러드릴까요?」 — Claude가 나를 부를 이름
- ② 「Claude 지침」 — 모든 대화에서 지킬 규칙을 적는 칸
- ③ 「모든 기기에서 로그아웃」
- ④ 「계정 삭제」

② 칸 위에는 규칙을 어디에 쓰는지 안내가 있습니다. Claude가 채팅과 Cowork 모두에서 이 규칙을 보고 답한다는 뜻입니다. Cowork는 여러 단계 일을 통째로 맡기는 기능입니다([9장](09-cowork.md)).[^screen] 빈칸에는 「예시: 설명을 간단명료하게 유지」라고 흐리게 적혀 있습니다.[^screen]

::: details 설정에 「계정」 대신 「Your Claude」가 보이면 (눌러서 펼치기)
도움말에는 이 칸이 「설정」 → 「Your Claude」의 「지침」으로 나옵니다.[^personal] 새 설정 화면을 받은 계정은 그렇게 보일 수 있습니다. 화면에 보이는 이름을 따르세요.
:::

무엇을 적을지 막막하면 [1단계 4장](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)을 떠올려 보세요. 거기서 배운 다섯 요소 중 **매번 같은 것**만 골라 넣으면 됩니다.

```
나는 동네 반찬가게를 운영하는 50대 사장이야. 컴퓨터 용어는 잘 몰라.
- 답은 존댓말로, 어려운 말은 괄호로 풀어서 써 줘.
- 처음에 결론을 한 줄로 말하고, 그다음에 설명해 줘.
- 확실하지 않은 내용은 지어내지 말고 모른다고 말해 줘.
```

아쉬운 예와 나은 예를 비교해 보세요.

- 아쉬운 예: "친절하게 답해 줘."
- 나은 예: "어려운 말은 괄호로 풀어 줘. 결론을 먼저 한 줄로 말해 줘."

나은 예는 무엇을 해야 하는지 뚜렷합니다.

지침을 적었다면 새 채팅에서 짧은 질문을 보내 보세요. "말투가 맞나? 결론이 먼저 나오나?"를 살펴보면 됩니다.

지침은 첫날 다 채우지 않아도 됩니다. 쓰다 보면 **같은 말을 자꾸 고쳐 달라고** 하게 됩니다. "결론부터 말해 줘", "표는 세 칸까지만" 같은 말입니다. 그 말을 지침에 옮겨 적으면 됩니다.[^academy-context] 한 번 적어 두면 다음 대화부터는 다시 말하지 않아도 됩니다.

특정 일에만 쓸 규칙은 **프로젝트 지침**에 두는 편이 낫습니다. 이 규칙은 그 프로젝트 안의 채팅에만 쓰입니다.[^personal] 한 가지 일을 모아 두는 공간인 프로젝트는 [7장](07-projects.md)에서 다룹니다.

<Quiz id="ch205-instructions" />

## 메모리 — Claude가 대화하며 기억하는 것

친구가 내가 좋아하는 놀이를 기억하면 다시 말할 필요가 없습니다. Claude에도 대화에서 알게 된 내 정보를 기억하는 기능이 있습니다. 이것을 **메모리**라고 합니다.
Claude는 **대화하는 동안** 내용을 주제별로 나눠 저장합니다. 대화가 끝난 뒤 한꺼번에 줄여 적는 방식은 아닙니다.[^memory]
그래서 "마감일이 바뀌었어"라고 말하면 다음 대화가 이미 그 사실을 압니다.

Free·Pro·Max 요금제에서는 웹·데스크톱·휴대폰 앱 모두 **처음부터 켜져 있습니다.** 데스크톱 앱은 컴퓨터에 설치해 쓰는 앱입니다. 따로 켤 것은 없습니다.[^memory]

[1단계 6장](../00-common/06-conversation.md#새-대화에서는-기본적으로-모른다)이나 다른 AI 강좌에서는 "새 대화는 처음부터 시작한다"고 배웁니다.[^academy-memory] 하지만 Claude에서는 메모리가 켜져 있으면 다릅니다. 새 대화도 내가 알려 준 내용을 알고 시작할 수 있습니다.

기억한 내용을 쓰지 않고 시작하는 모습도 볼 수 있습니다. 새 채팅에서 첫 메시지를 보내기 전에 「+」 → 「메모리」를 끄세요. 그 채팅에서는 기억한 내용을 쓰지 않습니다.[^off] 방법은 아래 「한 채팅만 메모리 끄기」에 있습니다.

::: details 회사용 요금제라면 (눌러서 펼치기)
회사용 요금제(Team·Enterprise)는 관리자가 허락해야 쓸 수 있습니다. 각자 켜기 전까지는 꺼져 있습니다.[^memory]
:::

### 무엇을 기억하나

Claude는 함께 일할 때 도움이 되는 일상 정보를 기억합니다.[^memory]

- 내 역할, 하고 있는 일
- 일과 생활에 나오는 사람과 장소
- 좋아하는 대화 방식과 일하는 방식
- 진행 중인 일의 자세한 내용

Claude가 알아서 저장하기도 합니다. 꼭 남기고 싶은 것은 직접 "기억해 줘"라고 말하면 됩니다.[^memory]

```
기억해 줘: 나는 서울에서 반찬가게를 하고 있고, 손님은 주로 40~60대야.
홍보 문구를 부탁하면 이 손님층에 맞춰서 써 줘.
```

### 기억하지 않는 것

건강·인종·종교·정치·성 정체성처럼 조심해서 다뤄야 할 **민감한 주제**는 기본적으로 저장하지 않습니다.[^sensitive] 성 정체성은 자신이 어떤 성별이라고 느끼는지를 뜻합니다.
매번 다시 설명하기 싫다면 설정을 바꿀 수 있습니다. 「설정」 → 「메모리」에서 「민감한 주제를 메모리에 포함」을 켜세요.[^screen][^sensitive][^your-claude] 처음에는 꺼져 있습니다.[^screen]

신분증 번호·범죄 기록·금융 계좌 번호는 **부탁해도 저장하지 않습니다.** 다른 나라에 머물 수 있는 자격인 체류 신분도 같습니다.[^sensitive]
그렇다고 이런 정보를 채팅에 적어도 된다는 뜻은 아닙니다. 넣기 전에 [1단계 9장](../00-common/09-safety.md#넣지-말아야-할-것)을 한 번 떠올려 보세요.

> 프로젝트 안에서는 그 프로젝트만의 메모리가 따로 쌓입니다. 다른 프로젝트의 메모리는 쓰지 않습니다.[^memory] 자세한 것은 [7장](07-projects.md)에서 봅니다.

<Quiz id="ch205-memory" />

## 기억한 내용 보고 고치기

Claude가 나에 대해 무엇을 기억하는지 직접 볼 수 있습니다.
메모리 설정은 「설정」 → 「메모리」 한 화면에 모여 있습니다.[^screen]

![설정의 「메모리」 화면. ① 「채팅에서 메모리 생성」 스위치, ② 「민감한 주제를 메모리에 포함」 스위치, ③ 「다른 AI 제공업체에서 메모리 가져오기」와 「가져오기 시작」, ④ 「메모리 내보내기」와 「내보내기」에 빨간 번호가 붙어 있다](assets/shot-09-settings-memory-marked.png)

무료 요금제 화면입니다. **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① 「채팅에서 메모리 생성」 — 메모리를 켜고 끄는 스위치
- ② 「민감한 주제를 메모리에 포함」 — 건강·종교 같은 주제도 기억하게 하는 스위치
- ③ 「다른 AI 제공업체에서 메모리 가져오기」 — 다른 AI의 기억을 옮겨 오는 곳
- ④ 「메모리 내보내기」 — 기억을 파일로 내려받는 곳

이 화면 아래쪽에 저장된 메모리 목록이 있습니다.[^screen] 주제를 누르면 내용을 읽을 수 있습니다. 고치려면 연필 모양을 누르세요. 지우려면 「삭제」를 누르면 됩니다.[^manage][^your-claude]

::: details 설정에 「메모리」 대신 「내 Claude」가 보이면 (눌러서 펼치기)
새 설정 화면에서는 「설정」 → 「내 Claude」를 여세요. 그 안의 「메모리」 부분에 설정이 있습니다. 스위치 이름도 「채팅 및 세션에서 메모리 생성」으로 조금 다릅니다.[^screen-new-settings]
저장된 메모리를 보려면 같은 곳에서 「Claude의 메모리」를 찾으세요. 옆의 「열기」를 누르면 목록이 따로 열립니다.[^screen-new-settings][^your-claude]

![새 설정 화면의 「Claude의 메모리」 목록. ① 옆 메뉴 「내 Claude」, ② 「채팅 및 Cowork」·「Claude Code」 탭, ③ 「가게 홍보」 줄의 연필·휴지통 버튼, ④ 아래 「Claude에게 변경할 내용을 알려 주세요」 입력칸에 빨간 번호가 붙어 있다. 목록은 「나」·「주제」·「영역」·「사람」으로 나뉜다](assets/shot-19-memory-list-marked.png)

*Ultra 요금제 웹 화면입니다(2026-12-08). 메모리 항목은 화면에서만 예시로 바꿨습니다.*[^screen-new-settings] **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① 옆 메뉴 「내 Claude」 — 메모리 설정이 모인 곳
- ② 「채팅 및 Cowork」·「Claude Code」 탭 — 눌러서 볼 내용을 바꾸는 곳입니다. 채팅·Cowork의 기억과 Claude Code가 저장한 파일을 나눠 봅니다.
- ③ 연필·휴지통 — 줄 위에 마우스를 올리면 나옵니다. 고치거나 지울 때 누릅니다.
- ④ 「Claude에게 변경할 내용을 알려 주세요」 — 말로 고쳐 달라고 하는 칸

기억은 「나」·「주제」·「영역」·「사람」 네 묶음으로 나뉘어 보입니다.[^screen-new-settings]
:::

목록 맨 아래에는 「Claude에게 변경할 내용을 알려 주세요」라는 입력칸도 있습니다.[^screen]
설정 화면까지 가지 않아도 됩니다. 채팅에서 말로 고쳐도 다음 대화부터 바뀐 내용을 씁니다.[^manage]

```
내가 반찬가게를 한다는 건 이제 잊어 줘. 지난달에 가게를 정리했어.
```

목록을 열었다면 스스로 물어보세요. "틀린 내용은 없나? 남기기 싫은 내용은 없나?"

### 채팅을 지워도 기억은 남는다

헷갈리기 쉬운 점이 하나 있습니다. **대화를 지워도 그 대화에서 생긴 메모리는 남습니다.**[^manage]
그래서 지우고 싶은 기억은 따로 지워야 합니다. 「설정」 → 「메모리」의 목록에서 찾아 지우세요.

> 이 설명은 지금의 새 메모리 기준입니다. 일부 회사용 요금제에는 옛 방식의 메모리가 남아 있습니다.[^manage] 내 화면과 다르면 화면을 따르세요.

<Quiz id="ch205-manage" />

## 메모리 끄기 — 일시 중지와 재설정

「설정」 → 「메모리」를 열어 보세요. ① 「채팅에서 메모리 생성」(Memory from chats)이 메모리 스위치입니다.[^screen][^off][^your-claude]
스위치를 끄려고 누르면 두 가지 중 하나를 고르게 됩니다.[^off]

- **「메모리 일시 중지」**(Pause memory) — 기억은 그대로 둡니다. 다만 쓰지도, 새로 만들지도 않습니다.
- **「메모리 재설정」**(Reset memory) — 프로젝트 메모리까지 **모두 영원히 지웁니다.** 되돌릴 수 없습니다.

잠깐 멈추고 싶다면 일시 중지를 고르세요. 재설정은 다시 켜도 처음부터 시작합니다.[^off]

### 한 채팅만 메모리 끄기

메모리는 켜 둔 채 **이번 채팅에서만** 끌 수도 있습니다.[^off] [3장](03-chats.md)의 「대화는 남기고 메모리만 끄기」에서 본 방법입니다. 이 장에서 다시 정리합니다.

1. 새 채팅을 엽니다.
2. 입력창의 「+」를 누릅니다. 메뉴를 여는 버튼입니다.
3. 메뉴 맨 아래 ⑥ 「메모리」(Memory)를 눌러 끕니다. 오른쪽에 체크 표시가 있으면 켜진 상태입니다.[^screen]
4. 첫 메시지를 보냅니다.

![입력창 「+」를 누르면 열리는 메뉴. ① 「파일 업로드 또는 추가」, ② 「Skills」, ③ 「커넥터 추가」, ④ 「디자인 시스템」, ⑤ 「플러그인 추가」, ⑥ 체크 표시가 붙은 「메모리」에 빨간 번호가 붙어 있다](assets/shot-02-plus-menu-marked.png)

무료 요금제 화면입니다. 이 장에서 쓰는 것은 ⑥ 「메모리」입니다. 나머지는 [4장](04-files-artifacts.md)과 [8장](08-connectors-skills.md)에서 다룹니다.

**첫 메시지를 보내기 전에만** 끌 수 있습니다. 대화가 시작되면 바꿀 수 없습니다.[^off]

이 채팅은 [3장](03-chats.md)의 **시크릿 채팅**과 다릅니다. 시크릿 채팅은 대화 기록을 남기지 않는 채팅입니다. 하지만 메모리만 끈 채팅은 대화 기록에 그대로 남습니다.[^off] 기록까지 남기기 싫다면 시크릿 채팅을 쓰세요.

| 고르는 것 | 메모리 | 대화 기록 |
|---|---|---|
| 「+」 → 「메모리」 끄기 | 안 쓰고 안 만든다 | 남는다 |
| 시크릿 채팅 | 저장 안 함 | 안 남는다 |

<Quiz id="ch205-off" />

## 지난 대화 참고하기

"지난번에 얘기한 그거 있잖아" 하고 물을 수도 있습니다.
유료 요금제(Pro·Max·Team·Enterprise)에서는 Claude가 **지난 대화를 찾아보고** 그 내용을 이어서 씁니다.[^past]
[3장](03-chats.md#지난-대화-찾기)의 「Claude에게 찾아 달라고 하기」와 같은 기능입니다.

메모리와는 어떻게 다를까요? 메모리는 Claude가 미리 적어 둔 메모입니다. 이 기능은 물을 때마다 지난 대화를 직접 찾아봅니다.

그냥 자연스럽게 물어보세요.

```
지난번에 같이 만든 가게 홍보 문구 기억나? 거기서 이어서 다듬어 줘.
```

Claude는 지난 대화를 찾는 기능을 도구로 씁니다. 이 기능을 쓰면 지금 채팅에 **지난 대화를 찾는 기능을 썼다는 표시**가 나타납니다.[^past]
찾아 쓴 대화에는 원래 대화로 가는 링크가 붙습니다.[^past] 링크를 눌러 제대로 된 대화를 찾았는지 확인해 보세요.

알아 둘 점입니다.

- **프로젝트 안의 대화**는 그 프로젝트 안에서만 찾습니다.[^past]
- **끄고 싶다면** 「설정」 → 「메모리」에서 「채팅 검색 및 참조」를 끄세요.[^past][^past-where] 유료 요금제 기능이라 이 장의 무료 요금제 화면에서는 이 스위치를 볼 수 없었습니다.[^screen]
- 옆 메뉴에서 내가 직접 지난 대화를 찾는 방법은 [3장](03-chats.md)에서 다룹니다.

<Quiz id="ch205-past-chats" />

## 다른 AI의 기억 옮겨 오기·내보내기

다른 AI 서비스를 쓰다가 Claude로 옮겨 왔나요? 그쪽에 쌓인 기억을 가져올 수 있습니다.
**모든 요금제**에서 웹과 데스크톱 앱으로 할 수 있습니다.[^import]

1. **원래 쓰던 AI에서 기억을 뽑습니다.** Claude를 만든 회사인 Anthropic의 도움말 [「Import and export your memory from Claude」](https://support.claude.com/en/articles/12123587)를 여세요. 추천 프롬프트가 있습니다. "I'm moving to another service and need to export my data."로 시작하는 영어 글입니다. 통째로 복사해 원래 쓰던 AI에 보내세요. 영어 그대로 보내도 됩니다. 돌아온 답이 뽑아 온 기억입니다.[^import]
2. **Claude에서 가져오기를 엽니다.** 「설정」 → 「메모리」를 여세요. ③ 「다른 AI 제공업체에서 메모리 가져오기」 옆 「가져오기 시작」을 누릅니다.[^screen][^your-claude]
3. **붙여 넣습니다.** 뽑아 온 글을 칸에 붙여 넣고 「메모리에 추가」를 누릅니다.[^import]
4. **확인합니다.** 끝나면 「Claude가 나에 대해 학습한 내용 보기」를 누르세요. 어떤 기억이 들어갔는지 볼 수 있습니다.[^import]

가져오기 전에 프롬프트를 고쳐서 **민감한 정보는 빼도 됩니다.**[^import] 남기고 싶지 않은 내용은 처음부터 넣지 않는 편이 안전합니다.

알아 둘 점이 두 가지 있습니다.

- **아직 시험 중인 실험 기능입니다.** 가져온 기억이 항상 제대로 들어가지는 않습니다.[^import]
- **일과 상관없는 개인 정보는 남지 않을 수 있습니다.**[^import]

반대로 Claude의 기억을 **내보내고** 싶으면 「설정」 → 「메모리」를 여세요. ④ 「메모리 내보내기」 옆 「내보내기」를 누릅니다. 글자만 담는 간단한 문서 형식인 Markdown 파일을 받습니다. 이 문서는 파일을 묶어 담는 .zip 파일 안에 들어 있습니다.[^screen]
채팅에서 이렇게 부탁해도 됩니다.[^import]

```
메모리에 들어 있는 그대로, 나에 대한 기억을 한 글자도 바꾸지 말고 모두 적어 줘.
```

받은 글은 내 컴퓨터에 파일로 저장해 두세요. 잃어버릴 때를 대비해 따로 보관하는 **백업**이 됩니다.

<Quiz id="ch205-import" />

## 휴식 알림과 방해 금지 시간

기억과 지침은 Claude를 나에게 맞추는 설정입니다. 쓰는 시간도 나에게 맞게 정해 둘 수 있습니다.
AI와 이야기하다 보면 시간 가는 줄 모를 때가 있습니다. 이럴 때 쓸 수 있는 기능이 두 가지 있습니다.
Free·Pro·Max 요금제에서 **베타**로 쓸 수 있습니다. 베타는 정식으로 내놓기 전 시험 중인 기능을 뜻합니다.[^wellbeing]

「설정」 → 「시간 및 집중」(Time and focus)을 누르면 열립니다.[^screen][^wellbeing-name]

![설정의 「시간 및 집중」 화면. ① 「휴식 알림」과 시간·분을 고르는 칸 두 개, ② 「방해 금지 시간」과 일~토 요일 버튼에 빨간 번호가 붙어 있다](assets/shot-09-settings-time-marked.png)

무료 요금제 화면입니다. **빨간 번호는 아래 목록의 번호와 같은 곳입니다.**

- ① **휴식 알림** — 시간과 분을 골라 둡니다.[^screen] 그만큼 쓰면 알림이 뜹니다. 멈추거나 나중에 다시 알리게 할 수 있습니다. 알림을 닫고 계속 써도 됩니다.[^wellbeing]
- ② **방해 금지 시간**(quiet hours)[^quiet-name] — 가족과 함께 보내려고 시간을 비워 두는 경우를 떠올려 보세요. 이렇게 다른 일을 할 시간을 챙기도록 알려 주는 기능입니다. Claude를 못 쓰게 막지는 않습니다. 이 화면에서는 다른 일을 하려고 비워 둘 요일을 고릅니다.[^screen]

웹이나 데스크톱에서 한 번 정하면 휴대폰 앱에도 같은 설정이 쓰입니다.[^wellbeing]

둘 다 **강제로 막는 잠금이 아닙니다.** 언제든 「계속」을 눌러 이어 쓸 수 있습니다.[^wellbeing]
또 요금제마다 정해진 사용량인 **사용 한도와는 따로**입니다.[^wellbeing] 사용 한도는 [1장](01-getting-started.md)에서 다룹니다.

<Quiz id="ch205-wellbeing" />

## 직접 해 보기

1. 「설정」 → 「메모리」의 목록을 여세요. Claude가 나에 대해 무엇을 기억하는지 읽어 보세요. 틀린 내용이 있으면 고치거나 지우세요.
2. 「설정」 → 「계정」의 「Claude 지침」을 여세요. 위 예시처럼 나를 설명하는 한 줄과 규칙 세 줄을 적어 보세요.
3. 새 채팅에서 "주말에 할 만한 일 세 가지 추천해 줘"라고만 보내세요. 말투와 답의 모양이 지침대로인지 살펴보세요.
4. 다시 새 채팅을 여세요. 첫 메시지 전에 「+」 → 「메모리」를 끄고 같은 질문을 보내세요. 두 답을 비교하면 기억을 쓸 때의 차이를 살펴볼 수 있습니다.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 안내문에 늘 바라는 규칙 한 줄을 「Claude 지침」에 넣어 보세요. 예: "안내문을 쓸 때는 날짜·장소·준비물을 맨 위에 둬 줘." 이 한 줄은 7장에서 프로젝트 지침으로 옮겨도 됩니다.

## 정리

- 지침은 내가 적는 규칙입니다. 모든 대화에 쓰입니다. 「설정」 → 「계정」 → 「Claude 지침」에 적으세요. 특정 일에만 쓸 규칙은 프로젝트 지침에 둡니다.
- 메모리는 Claude가 대화하는 동안 주제별로 저장합니다. Free·Pro·Max는 처음부터 켜져 있습니다.
- 민감한 주제는 기본적으로 저장하지 않습니다. 신분증 번호·계좌 번호 같은 것은 부탁해도 저장하지 않습니다.
- 「설정」 → 「메모리」에서 기억을 보고 고칩니다. 대화를 지워도 메모리는 남으니 따로 지우세요.
- 메모리를 끌 때 일시 중지는 기억을 남깁니다. 재설정은 모두 지웁니다. 한 채팅만 끄려면 첫 메시지 전에 「+」 → 「메모리」를 끄세요.
- 유료 요금제에서는 지난 대화를 찾아 이어서 쓸 수 있습니다.
- 다른 AI의 기억은 「가져오기 시작」으로 옮겨 옵니다. 아직 실험 기능입니다. 내 기억은 「내보내기」로 내려받습니다.
- 휴식 알림과 방해 금지 시간은 「설정」 → 「시간 및 집중」에서 정합니다. 잠그는 기능은 아니므로 계속 쓸 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Instructions | 인스트럭션스 (지침) | 모든 대화에서 지키도록 내가 적는 규칙 |
| Memory | 메모리 | Claude가 대화에서 알게 된 내 정보를 기억하는 기능 |
| Pause memory | 포즈 메모리 (메모리 일시 중지) | 기억은 두고 쓰지도 만들지도 않게 하는 것 |
| Reset memory | 리셋 메모리 (메모리 재설정) | 모든 기억을 되돌릴 수 없게 지우는 것 |
| Search and reference chats | 서치 앤 레퍼런스 챗스 (채팅 검색 및 참조) | 지난 대화를 찾아 지금 답에 쓰는 기능 |
| Memory import | 메모리 임포트 (메모리 가져오기) | 다른 AI의 기억을 Claude로 옮기는 기능 |
| Time and focus | 타임 앤 포커스 (시간 및 집중) | 휴식 알림·방해 금지 시간 설정(도움말의 새 이름 Wellbeing) |
| Quiet hours | 콰이엇 아워스 (방해 금지 시간) | 다른 일을 하려고 비워 둘 요일을 정하는 기능 |

<ChapterDone :chapter="205" />

다음 장: [6장. 검색과 리서치](06-search.md)

[^screen]: Claude 웹 화면(무료 요금제, 한국어)에서 직접 확인. 「설정」 → 「계정」의 「Claude 지침」: "Claude는 Anthropic의 가이드라인 범위 내에서 이 계정 및 연결된 모든 계정의 채팅과 Cowork 전반에 걸쳐 이 지침을 염두에 둡니다." / 「설정」 → 「메모리」: 「채팅에서 메모리 생성」, 「민감한 주제를 메모리에 포함」, 「다른 AI 제공업체에서 메모리 가져오기」, 「메모리 내보내기」("메모리를 Markdown 파일이 담긴 .zip 파일로 다운로드합니다.") / 「+」 메뉴의 「메모리」 / 「설정」 → 「시간 및 집중」: 「휴식 알림」, 「방해 금지 시간」 (확인일 2026-10-26)
[^personal]: Anthropic 도움말, 「Understanding Claude's personalization features」. "Any instructions you add here will be applied to all of your conversations with Claude." / "Select "Settings," then "Your Claude" (or "Account" in the older Settings layout)." / "These instructions only apply to chats within that project." https://support.claude.com/en/articles/10185728 (확인일 2026-10-26)
[^memory]: Anthropic 도움말, 「Use Claude’s chat search and memory to build on previous context」. "Memory is on by default for Free, Pro, and Max plans on the web, Claude Desktop, and Claude Mobile" / "On Team and Enterprise plans, owners control whether memory is available, and it's off for each member until they turn it on." / "Claude saves memory as a set of individual topics as you chat, rather than summarizing conversations after they end." / "Your role, projects, and professional context" / "Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects." https://support.claude.com/en/articles/11817273 (확인일 2026-10-26)
[^sensitive]: Anthropic 도움말, 「Use Claude’s chat search and memory to build on previous context」. "By default, Claude does not store topics related to personal or sensitive subject matter" / "Turn on Include sensitive topics in memory in Settings > Your Claude" / "This includes government ID numbers, criminal history, financial account numbers, and immigration status." https://support.claude.com/en/articles/11817273 (확인일 2026-10-26)
[^manage]: Anthropic 도움말, 「Use Claude’s chat search and memory to build on previous context」. "Select any topic to read it, then use the edit icon to change it or select "Delete" to remove it." / "Tell Claude what you'd like it to remember, change, or forget, and the update applies to your next conversation." / "When a conversation is deleted, including under a retention period, memory entries generated from it aren’t removed" / "A small number of Team and Enterprise organizations still use the legacy memory from chats experience." https://support.claude.com/en/articles/11817273 (확인일 2026-10-26)
[^off]: Anthropic 도움말, 「Use Claude’s chat search and memory to build on previous context」. "navigating to Settings > Your Claude and turning on Memory from chats" / "Reset memory: Permanently deletes all memories including project memories." / "You need to turn memory off before you send the first message." / "Unlike incognito chats, they stay in your chat history." / "Claude won't use what it remembers about you in that chat, and nothing from the chat is saved to memory." https://support.claude.com/en/articles/11817273 (확인일 2026-10-26)
[^past]: Anthropic 도움말, 「Use Claude’s chat search and memory to build on previous context」. "Searching past chats is available to users on paid plans (Pro, Max, Team, and Enterprise plans) on the web, Claude Desktop, and Claude Mobile apps." / "When Claude searches your previous chats, you will see this reflected in your current chat as a tool call." / "When Claude references previous conversations through search, you'll see citations linking back to the original chats, along with the option to delete specific conversations." / "Individual project conversations (searches are limited to within each specific project)." / "navigate to Settings > Your Claude (or Settings > Memory in the older Settings layout) and switch the toggle next to Search and reference chats off." https://support.claude.com/en/articles/11817273 (확인일 2026-10-26)
[^import]: Anthropic 도움말, 「Import and export your memory from Claude」. "Memory imports are available for Free, Pro, Max, Team, and Enterprise plans on the web and Claude Desktop." / "I'm moving to another service and need to export my data." / "Paste the exported text from your previous AI provider into the text box and click the "Add to memory" button to submit it." / "Click the "See what Claude learned about you" button to start a new conversation" / "You can customize this prompt to exclude any sensitive information before importing into Claude." / "Claude may not retain imported personal details unrelated to work." / "Important: Memory imports are experimental and still in active development" / "Write out your memories of me verbatim, exactly as they appear in your memory." https://support.claude.com/en/articles/12123587 (확인일 2026-10-26)
[^wellbeing]: Anthropic 도움말, 「Set break reminders and quiet hours」. "Break reminders and quiet hours are in beta on Free, Pro, and Max plans." / "Go to Settings > Wellbeing (or Settings > Time and focus in the older Settings layout)." / "When you reach the amount you set, Claude shows a reminder. You can stop, snooze it, or dismiss it and keep going." / "Neither is a hard lock, so you can always continue past them." / "They’re separate from your plan’s usage limits." https://support.claude.com/en/articles/15672868 (확인일 2026-10-26)
[^academy-context]: Claude Academy 「Introduction to Claude Cowork」 강의 「Standing context: Global instructions and projects」. "Your global instructions don't need to be complete on day one." / "those are global-instruction candidates." https://academy.claude.com/courses/introduction-to-claude-cowork/giving-cowork-context (확인일 2026-10-26)
[^academy-memory]: Claude Academy 「AI capabilities and limitations」 강의 「Working Memory」. "Then open a brand-new conversation and ask a question that assumes it remembers what you taught it. Watch it start from zero." https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory (확인일 2026-10-26)
[^your-claude]: 도움말에는 이 메뉴가 새 설정 화면 이름인 「설정」 → 「Your Claude」 아래에 나옵니다(예: 메모리 목록은 「Your memory」 옆 「관리」). 새 설정 화면을 받은 계정은 그렇게 보일 수 있습니다. 화면에 보이는 이름을 따르세요.
[^screen-new-settings]: Claude 웹 화면(Ultra 요금제, 한국어, 새 설정 화면)에서 직접 확인(2026-12-08). 「설정」 → 「내 Claude」 → 「메모리」 절: 「채팅 검색 및 참조」·「채팅 및 세션에서 메모리 생성」·「민감한 주제를 메모리에 포함」 스위치, 「Claude의 메모리」 "메모리에 저장된 내용을 확인, 추가, 편집 또는 삭제합니다." 와 「열기」 버튼. 목록 화면: 「채팅 및 Cowork」·「Claude Code」 탭("Claude Code가 저장한 파일이 여기에 표시됩니다."), 「나」·「주제」·「영역」·「사람」 묶음, 열 「이름」·「요약」·「마지막 업데이트」·「작업」, 줄마다 수정·삭제 버튼, 아래 「Claude에게 변경할 내용을 알려 주세요」 입력칸
[^past-where]: 도움말은 이 스위치가 「설정」 → 「Your Claude」에 있고, 옛 화면에서는 「설정」 → 「메모리」에 있다고 안내합니다.
[^wellbeing-name]: 도움말에는 새 설정 화면 이름인 「Wellbeing」으로도 나옵니다. 화면에 따라 다를 수 있습니다.
[^quiet-name]: 도움말 번역은 「조용한 시간」입니다.
