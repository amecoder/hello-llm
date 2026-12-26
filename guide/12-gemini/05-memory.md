# 5장. 기억과 맞춤 설정 — 메모리, 지침, 다른 AI에서 옮겨 오기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: Gemini는 **지난 대화(메모리)**, **연결한 Google 앱**, **내가 적어 둔 지침**을 참고해 나에게 맞춰 답합니다.
> 기억이 틀리면 대화에서 바로잡고, 지우고 싶으면 그 내용이 담긴 대화를 지웁니다. ChatGPT·Claude의 기억과 대화도 옮겨 올 수 있습니다.

화면은 2026년 10월 웹 기준이며, 그림은 유료 요금제(Google AI Pro)의 한국어 화면입니다. 이 장에서 다루는 기능 중 **미국에서만** 쓸 수 있는 것은 따로 표시했습니다.

독서 모임 안내문을 부탁할 때마다 같은 설명을 덧붙입니다. 어떤 모임인지, 어떤 말투를 쓰는지 다시 적다 보면 지난번에 말한 걸 Gemini가 어디까지 알고 있을지 궁금해져요. 맡겨 둘 내용과 그때그때 알려 줄 내용을 나눠 봅시다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## Gemini가 나를 알아 가는 세 가지 길

독서 모임 안내문을 부탁했을 때 내가 좋아하는 형식으로 답이 나오면 편하겠지요. Gemini는 무엇을 보고 내 취향을 알 수 있을까요?

지난 대화에서 알아낸 내용을 참고할 수 있습니다. 연결한 Google 앱의 내용을 쓰거나, 내가 따로 적어 둔 규칙을 참고할 수도 있어요. 각각 메모리, 연결된 앱, 지침이라고 부릅니다.

다만 이 맞춤 기능들은 개인 Google 계정에서만 쓸 수 있습니다. 회사·학교 계정이나 보호자가 관리하는 계정에서는 쓸 수 없어요. 개인 계정이라도 기능마다 조건이 다르고, 아직 모두에게 제공되지는 않습니다.

**나에게 맞는 답이 어디서 왔는지 알려면, 지난 대화와 연결한 앱, 적어 둔 지침을 살펴보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Gemini는 다음 세 가지를 참고해 나에게 맞는 답을 합니다.[^personal]

:::

| 길 | 무엇을 쓰나 | 이 가이드에서 |
|---|---|---|
| 메모리 | 지난 Gemini 대화 | 이 장 |
| 연결된 앱 | Gmail·Google 포토 같은 Google 앱의 내용[^apps] | [7장](07-skills-apps.md) |
| 지침 | 내가 적어 둔 선호(말투·형식 등) | 이 장 |

출처: Google 도움말[^personal]

::: details 자세히 읽기 (눌러서 펼치기)

이 기능들은 **개인 Google 계정**에서만 쓸 수 있습니다. 회사·학교 계정이나 보호자가 관리하는 계정에서는 쓸 수 없습니다.[^personal] 아직 모든 사람에게 제공되지는 않으며, 기능마다 이용 조건이 다릅니다.[^personal]

:::

설정은 한곳에 모여 있습니다. 「설정」 → 「개인 인텔리전스」를 눌러 보세요.[^screen][^memory]

![「설정」 → 「개인 인텔리전스」 화면. 제목 아래 "나에 대해 알고 있는 정보를 바탕으로 더 유용한 대답과 추천을 받아 보세요." ① 「메모리」 카드("Gemini가 이전 대화 내용을 통해 사용자에 대해 더 잘 파악하게 됩니다."), ② 메모리 스위치(켜짐), ③ 「연결된 앱」 카드, ④ 「Gemini 요청 사항」 카드에 빨간 번호가 붙어 있다](assets/shot-14-personal-marked.png)

**그림의 빨간 번호를 아래 목록과 함께 보세요.**[^screen]

- ① 「메모리」: 지난 대화를 바탕으로 나를 알아 가는 기능입니다. 「관리 및 삭제」를 누르면 지난 대화를 정리할 수 있습니다.
- ② 메모리를 켜고 끄는 스위치입니다.
- ③ 「연결된 앱」: Google 앱을 연결하는 곳입니다([7장](07-skills-apps.md#연결된-앱-—-gmail·drive·캘린더를-gemini에서)).
- ④ 「Gemini 요청 사항」: 지침을 적어 두는 곳입니다. 화면에는 "Gemini의 대답을 맞춤설정합니다(예: '긴 단락에 글머리 기호를 사용해 줘')"라고 적혀 있습니다. 누르면 별도 화면이 열립니다(아래 「지침」 절).

<Quiz id="ch305-overview" />

## 메모리 — 지난 대화를 기억하기

독서 모임 장소가 바뀌었는데 Gemini가 예전 장소를 답에 넣을 수 있습니다. 지난 대화에서 그곳 이야기를 나눴기 때문일 수도 있어요.

그럴 때는 새 장소를 바로 알려 주세요. 메모리가 켜져 있으면 고친 말을 반영하지만, 제대로 고치지 못할 때도 있습니다.

예전 장소를 아예 기억에서 지우고 싶다면 어떨까요? 새 장소를 알려 주는 것과는 방법이 다릅니다. 「Gemini 앱 활동」에서 예전 장소가 담긴 대화를 모두 지워야 해요. 대화를 지워도 그 내용이 답에서 바로 사라지지는 않을 수 있어요.

**기억을 바로잡으려면 고쳐 말하고, 지우려면 그 내용이 담긴 대화를 모두 지우세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**메모리**를 켜면 Gemini가 지난 대화에서 나와 내 주변에 관해 알게 된 내용을 답에 활용합니다.[^memory]
예를 들어 지난번에 "다음 달 제주도 여행을 준비 중"이라고 말했다면, 나중에 여행 이야기를 할 때 그 내용을 참고할 수 있습니다. 하던 일의 다음 단계나 여행 계획을 먼저 제안하기도 합니다.[^memory]

:::

메모리를 쓰려면 다음 조건을 확인하세요.[^memory]

- **만 18세 이상**이며 개인 Google 계정을 써야 합니다.
- **「활동 기록 보관」이 켜져 있어야 합니다**([3장](03-chats.md#지난-대화-찾기)).
- **일부 기능에서는 메모리를 쓰지 않습니다.** 대표적으로 Gem(지침을 넣어 만든 나만의 Gemini, [7장](07-skills-apps.md))과 음성 대화(Live, [10장](10-voice-mobile.md))가 있습니다. 다만 글로 대화할 때 지난 음성 대화를 참고해 달라고 할 수는 있습니다.

### 지난 대화를 물어보기

새 대화에서 **주제나 시기를 말하며 지난 대화를 물어볼 수 있습니다.**[^recent]

```
지난달에 독서 모임 장소 이야기를 나눴던 대화를 찾아서 요약해 줘.
```

Gemini가 지난 대화를 참고했다면 답 아래 「소스 및 관련 콘텐츠」에 「이전 채팅」이 표시됩니다. 다만 이 표시가 가끔 틀릴 수 있습니다.[^recent]
궁금하다면 "지난 대화의 정보를 썼어?"라고 직접 물어보세요.[^memory]

::: details 자세히 읽기 (눌러서 펼치기)

### 기억이 틀렸을 때, 지우고 싶을 때

기억을 고치거나 지우고 싶을 때, 새로 기억하지 않게 하고 싶을 때는 각각 방법이 다릅니다.

| 하고 싶은 일 | 방법 |
|---|---|
| 틀린 기억 고치기 | 대화에서 바로 고쳐 말하기 |
| 기억 지우기 | 그 내용이 담긴 대화를 모두 지우기 |
| 새로 배우지 않게 하기 | 메모리 스위치 끄기 |

**틀린 내용은 대화에서 바로 고쳐 말하세요.** 예를 들어 "나 이제 서울 말고 부산에 살아."라고 하면 됩니다. 메모리가 켜져 있으면 Gemini가 이 말을 반영합니다. 다만 제대로 고치지 못할 때도 있습니다.[^memory]

**기억을 지우려면 그 내용이 담긴 대화를 모두 지워야 합니다.** 「Gemini 앱 활동」에서 해당 대화들을 찾아 지우세요.[^memory]
대화를 지워도 그 내용이 답에 나오지 않게 되기까지는 잠시 걸릴 수 있습니다.[^memory]

"그 이야기는 잊어 줘"라는 지침도 **늘 지켜지지는 않습니다.** 그 내용을 더 이상 쓰지 않게 하려면 해당 주제의 대화를 지우세요.[^instructions]

**메모리 자체를 끄면** Gemini가 나에 대해 새로 배우는 것을 멈춥니다. 위 그림의 ② 스위치를 끄면 됩니다.[^instructions][^screen]

:::

<Quiz id="ch305-memory" />

## 지침 — 매번 말하지 않아도 되게

모임 안내문을 받을 때마다 날짜와 장소를 맨 위로 옮기고 있습니다. 다음에도 같은 수정을 해야 할까요?

원하는 형식을 규칙으로 적어 둘 수 있어요. 이런 규칙을 지침이라고 합니다. 화면에서는 「Gemini 요청 사항」을 찾아보세요.

"보기 좋게 써 줘"보다 "날짜·장소·준비물을 맨 위에 적어 줘"가 낫습니다. 답을 받았을 때 지켰는지 바로 알 수 있으니까요.

한국에서는 아직 대화 중에 "이거 기억해"라고 말해 두는 기능을 쓸 수 없습니다. 새 대화에서도 따랐으면 하는 규칙은 지침으로 추가해 보세요.

**매번 부탁하는 말투나 형식은, 지켰는지 확인할 수 있는 문장으로 지침에 적어 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**지침**은 Gemini가 늘 따랐으면 하는 나만의 규칙입니다. 한 번 적어 두면 새 대화를 시작할 때마다 다시 말할 필요가 없습니다.[^instructions]
화면에서는 「Gemini 요청 사항」이라는 이름으로 나옵니다(위 그림의 ④).[^screen] **지침은 모든 사용자가 추가할 수 있습니다.**[^instructions]

:::

다음처럼 적어 보세요.[^instructions]

```
모든 답은 짧은 요약으로 시작해 줘.
```

```
긴 문단은 글머리 기호로 나눠 줘.
```

아쉬운 지침과 나은 지침을 비교해 보세요.

| 아쉬운 지침 | 나은 지침 |
|---|---|
| "잘 설명해 줘" | "전문 용어가 나오면 괄호 안에 쉬운 말로 풀어 줘" |
| "짧게" | "답은 다섯 줄 안으로, 마지막 줄에 할 일 하나만 적어 줘" |

나은 지침은 구체적이어서 Gemini가 지켰는지 바로 확인할 수 있습니다([1단계 4장](../00-common/04-prompt-basics.md)).

지침은 다음 순서로 추가합니다. 1번은 실제 화면에서 확인했고, 2~3번의 메뉴 이름은 도움말을 따랐습니다. 이 가이드를 작성할 때 지침을 입력하는 화면까지 열어 보지는 않았습니다.[^instructions][^screen]

1. 「설정」 → 「개인 인텔리전스」 → 「Gemini 요청 사항」을 누릅니다.
2. 「추가 +」를 누르고 지침을 적은 뒤 제출합니다.
3. 고치거나 지우려면 해당 지침의 「더보기」를 누릅니다. 맨 위 스위치로 지침 전체를 켜고 끌 수도 있습니다.

:::: details 자세히 읽기 (눌러서 펼치기)

### 대화로 기억시키기 (미국 전용)

"내가 채식주의자라는 걸 기억해"처럼 대화 중에 말해서 기억시키는 기능은 **지금 한국에서 쓸 수 없습니다.** 미국에서만 제공됩니다.[^instructions]
한국에서는 위에서 배운 **지침**으로 같은 효과를 내 보세요. "나는 채식을 해. 음식 추천에서는 고기를 빼 줘."처럼 적어 두면 됩니다.

Gemini가 나에 대해 이해한 내용을 모아 보고 고치는 **메모리 요약**(Memory summary) 화면도 미국 전용입니다.[^summary]

::: details 미국 전용 기능 자세히 (눌러서 펼치기)
- **대화로 기억시키기**: 미국에서만 쓸 수 있으며, Google AI 요금제를 이용하는 만 18세 이상 사용자여야 합니다.[^instructions]
- **메모리 요약**: **미국의 유료 요금제 사용자에게 영어로만** 제공됩니다.[^summary]
:::

::::

<Quiz id="ch305-instructions" />

## 다른 AI에서 옮겨 오기

다른 AI와 독서 모임을 오래 준비했다면, Gemini에서 처음부터 설명하기가 번거로울 수 있습니다. ChatGPT나 Claude를 썼다면 그동안 나눈 대화와 나에 관해 정리된 내용을 가져올 수 있어요. 개인 Google 계정을 쓰는 만 18세 이상만 이용할 수 있습니다.

하지만 옮기기 전에 대화에 무엇이 들어 있는지 살펴보세요. 모임 준비 이야기 사이에 개인적인 사정도 섞여 있을 수 있습니다.

가져온 뒤 계속 이어 간 대화는 내 활동에 저장됩니다. 생성형 AI 모델 학습을 비롯한 Google 서비스 개선에도 쓰입니다. 저장된 활동은 언제든 관리하고 지울 수 있어요.

**대화를 옮기기 전에는, 가져와 이어 간 내용이 서비스 개선에 쓰인다는 점을 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

ChatGPT나 Claude를 쓰다가 Gemini로 옮긴다면 **기억과 대화를 가져올 수 있습니다.**[^import] 다른 AI를 써 본 적이 없다면 이 절은 건너뛰어도 됩니다.

:::

「설정」 메뉴의 「데이터 및 개인 정보 보호」 아래에서 「Gemini로 메모리 가져오기」를 누르세요([2장](02-screen-tour.md#설정-화면-—-계정·환경설정·개인정보)).[^screen]

![「Gemini로 메모리 가져오기」 화면. ① 다른 AI에 붙여 넣을 프롬프트와 「복사」, ② 「여기에 정보를 붙여넣으세요...」 칸과 「메모리 추가」, ③ 「채팅 가져오기」 — ZIP 파일(5 GB 이하)과 「추가」, ④ 가져온 채팅이 활동에 저장되고 AI 모델 학습을 비롯한 서비스 개선에 쓰인다는 안내에 빨간 번호가 붙어 있다](assets/shot-15-import-marked.png)

**기억을 가져오는 순서**는 다음과 같습니다.[^import][^screen]

1. ①의 프롬프트를 「복사」해서 ChatGPT나 Claude 대화창에 붙여 넣습니다.
2. 그 AI가 나에 대해 정리해 준 답을 복사합니다.
3. ② 칸에 붙여 넣고 「메모리 추가」를 누릅니다.

**대화는 ③에서 가져옵니다.** ChatGPT나 Claude에서 내보낸 ZIP 파일을 「추가」로 올리세요.[^import][^screen]

- ChatGPT는 「설정 > 데이터 관리」의 「데이터 내보내기」에서, Claude는 「설정」 → 「개인정보보호」의 「데이터 내보내기」에서 파일을 받습니다.[^import][^menu-name] 자세한 방법은 [ChatGPT 8장](../11-chatgpt/08-privacy.md#데이터-내보내기)·[Claude 11장](../10-claude/11-privacy.md#내-데이터-내려받기)을 보세요.
- 파일 하나는 5GB까지, 하루 5개까지 올릴 수 있습니다.[^import]
- 같은 ZIP을 다시 올리면 새 대화는 추가되고, 전에 가져온 대화는 덮어씁니다.[^import]

::: details 자세히 읽기 (눌러서 펼치기)

**가져오기 전에 알아 둘 점이 있습니다.** ④의 안내처럼, 가져와서 **계속 이어 간** 대화는 내 활동에 저장되며 **생성형 AI 모델 학습을 비롯한 Google 서비스 개선에 쓰입니다.**[^import][^screen] 활동은 언제든 관리하고 지울 수 있습니다.

:::

가져오기 기능은 개인 Google 계정을 쓰는 만 18세 이상 사용자만 이용할 수 있습니다.[^import][^import-region]

<Quiz id="ch305-import" />

## 직접 해 보기

1. 「설정」 → 「개인 인텔리전스」를 열고 「메모리」가 켜져 있는지 확인해 보세요.
2. 「Gemini 요청 사항」에 "모든 답은 짧은 요약으로 시작해 줘."를 추가하고, 새 대화에서 아무 질문이나 해 보세요. 답이 요약으로 시작하나요?
3. 새 대화에서 "지난 대화의 정보를 썼어?"라고 물어보세요.
4. 확인이 끝나면 2번 지침을 지우거나 스위치로 꺼 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 「Gemini 요청 사항」에 "독서 모임 안내문은 존댓말로, 날짜·장소·준비물을 맨 위에 적어 줘."를 추가해 보세요. 새 대화에서 안내문을 다시 요청해 보세요. Gemini가 지침을 지켰나요?

## 정리

- Gemini는 메모리(지난 대화), 연결된 앱, 지침을 참고해 나에게 맞춰 답합니다. 설정은 「설정」 → 「개인 인텔리전스」에 모여 있습니다.
- 메모리를 쓰려면 만 18세 이상이어야 하고, 개인 계정에서 「활동 기록 보관」을 켜 두어야 합니다. Gem과 음성 대화에서는 쓰이지 않습니다.
- 틀린 기억은 대화에서 고쳐 말하세요. 기억을 지우려면 그 내용이 담긴 대화를 모두 지워야 합니다. "잊어 줘"라는 지침은 늘 지켜지지는 않습니다.
- 지침(「Gemini 요청 사항」)은 모든 사용자가 쓸 수 있습니다. 대화로 기억시키기와 메모리 요약은 미국 전용입니다.
- ChatGPT·Claude의 기억은 프롬프트를 복사해 옮기고, 대화는 내보낸 ZIP 파일로 가져옵니다. 가져와서 계속 이어 간 대화는 AI 학습을 비롯한 서비스 개선에 쓰입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Memory | 메모리 | 지난 대화에서 나에 대해 알게 된 내용을 답에 쓰는 기능 |
| Personal Intelligence | 퍼스널 인텔리전스 (개인 인텔리전스) | 메모리·연결된 앱·지침을 묶은 맞춤 기능과 그 설정 화면 |
| Instructions for Gemini | 인스트럭션스 (Gemini 요청 사항) | Gemini가 늘 따랐으면 하는 나만의 규칙 |
| Memory summary | 메모리 서머리 (메모리 요약) | Gemini가 나에 대해 이해한 내용을 보고 고치는 화면. 미국 전용 |
| Import | 임포트 (가져오기) | 다른 AI의 기억·대화를 Gemini로 옮기기 |
| ZIP | 집 | 여러 파일을 하나로 묶은 압축 파일 |

<ChapterDone :chapter="305" />

다음 장: [6장. 검색과 Deep Research](06-search.md)

[^screen]: Gemini 웹 화면(Google AI Pro, 한국어)에서 직접 확인. 「설정」 → 「개인 인텔리전스」(주소 /personalization-settings) 화면 "나에 대해 알고 있는 정보를 바탕으로 더 유용한 대답과 추천을 받아 보세요.", 카드 「메모리」("Gemini가 이전 대화 내용을 통해 사용자에 대해 더 잘 파악하게 됩니다. 언제든지 이전 채팅을 관리 및 삭제할 수 있습니다.")와 스위치, 「연결된 앱」, 「Gemini 요청 사항」. 「설정」 → 「Gemini로 메모리 가져오기」(주소 /import) 화면 "1 다른 AI 제공업체와의 채팅에 이 프롬프트 복사하기" 「복사」, "2 여기에 대답 붙여넣기" 「여기에 정보를 붙여넣으세요...」 「메모리 추가」, 「채팅 가져오기」 "지원되는 AI 제공업체에서 데이터를 내보낸 후 ZIP 파일(5 GB 이하)로 Gemini에 직접 업로드하세요." 「추가」, "Gemini로 가져와 계속 이어 간 채팅은 활동에 저장됩니다. 이 데이터는 생성형 AI 모델 학습을 비롯한 Google 서비스를 개선하고 Google, Google 사용자, 일반 대중을 보호하는 데 사용됩니다." 「Gemini 요청 사항」 카드 설명 "Gemini의 대답을 맞춤설정합니다(예: '긴 단락에 글머리 기호를 사용해 줘')". 「Gemini로 메모리 가져오기」는 「설정」 메뉴의 「데이터 및 개인 정보 보호」 묶음에 있다. 「Gemini 요청 사항」 안의 화면은 사용자 지침이 보여 열지 않았다. Google AI Pro 화면만 확인했고, 무료·미성년 계정에서 이 카드가 보이는지는 확인하지 못했다. (확인일 2026-10-31)
[^personal]: Google 도움말, 「Get personalization in Gemini Apps」(한국어판 「Gemini 앱에서 개인화 기능 사용하기」). "You can get a personalized experience in Gemini Apps based on:" / "These features are not available to everyone at this time. You can find details about each feature in the articles linked below." / "To use these features, you must sign in to Gemini Apps with a personal Google Account. These features are not available while signed in to a work, school, or supervised account." https://support.google.com/gemini/answer/16598623 (확인일 2026-10-31)
[^memory]: Google 도움말, 「Get personalization with memory of your past Gemini chats」(한국어판 「이전 Gemini 채팅의 메모리를 사용해 개인화 기능 사용하기」). "With this feature, Gemini can learn from your chats to understand more about you and your world." / "Be 18 or over." / "Not available in certain features, like Gems or Live chats. In a text chat, you can ask Gemini to reference a past Gemini Live conversation." / "At the top, tap Menu   Settings & help   Personal Intelligence." / "Tip: When Memory is turned on, Gemini may suggest topics or tools for you based on previous conversations. For instance, Gemini might:" / "Suggest next steps for a project you’re working on" / "Offer to help plan a trip you’ve mentioned" / "To correct what Gemini knows about you and uses in a response:" / "Make sure that Memory is turned on." / "If you delete a chat, there might be a short delay before Gemini stops using it to personalize your responses." / "To check if Gemini used your past chats, just ask Gemini, “Did you use any info from past chats?”" / "To delete something that Gemini remembered about you, delete all chats with this info from Gemini Apps Activity." / "While Gemini continues to improve, it might not always get it right." https://support.google.com/gemini/answer/16598469 (확인일 2026-10-31)
[^recent]: Google 도움말, 「Find & manage your recent chats in Gemini Apps」. "In a new chat, you can ask Gemini about your past Gemini chats by topic or timeframe, or ask it to reference them before responding." / "Gemini may occasionally make mistakes and display this label incorrectly." 한국어 화면 이름 「소스 및 관련 콘텐츠」「이전 채팅」. https://support.google.com/gemini/answer/13666746 (확인일 2026-10-31)
[^instructions]: Google 도움말, 「Manage what Gemini remembers about you and customize responses」(한국어판 「Gemini가 나에 대해 기억하는 정보 관리 및 대답 맞춤설정」). "Gemini will remember the information or instructions you share with it, even in new chats." / "be over 18." (한국어판 "만 18세 이상이어야 합니다.") / "Have a Google AI plan." / "Only available in the US. All users can add instructions for Gemini Apps." / "Remember that I am vegetarian." / "“Start all responses with a short summary.”" / "Important: Instructions for Gemini to forget or avoid topics in chats doesn’t always work perfectly. To make sure Gemini stops mentioning a topic, delete any chats about it from your Gemini Apps Activity." / "Tap Add +." / "At the top, turn Instructions for Gemini off  or on ." / "To stop Gemini from learning about you" 한국어 화면 이름 「Gemini 요청 사항」「추가 +」「제출」「더보기」「수정」「삭제」. https://support.google.com/gemini/answer/16598625 (확인일 2026-10-31)
[^summary]: Google 도움말, 「View & manage your Memory summary in Gemini Apps」(한국어판 「Gemini 앱에서 내 메모리 요약 보기 및 관리하기」). "You can use memory summary to view, edit, and delete what Gemini Apps understands about you." / "Currently available to US users with an active Google AI plan." / "Available in English." https://support.google.com/gemini/answer/18617127 (확인일 2026-10-31)
[^apps]: Google 도움말, 「Connect your Google apps to personalize your Gemini experience」(한국어판 「Google 앱을 연결하여 Gemini 환경 개인화하기」). "Get content from Gmail and Google Photos, like photos from your last vacation." https://support.google.com/gemini/answer/16598406 (확인일 2026-10-31)
[^menu-name]: Gemini 도움말은 ChatGPT 메뉴를 「데이터 제어」라고 옮겼지만, 이 가이드가 확인한 ChatGPT 화면 이름은 「데이터 관리」입니다.
[^import-region]: 유럽경제지역(EEA)·스위스·영국에서는 가져오기를 쓸 수 없습니다. 근거는 아래 「Import from other AI platforms to Gemini Apps」 도움말입니다.
[^import]: Google 도움말, 「Import from other AI platforms to Gemini Apps」(한국어판 「다른 AI 플랫폼에서 Gemini 앱으로 가져오기」). "You can bring over your preferences, remembered facts & details, and general contextual information (sometimes called  "memory") from other AI platforms." / "Be signed in with a personal Google Account. This feature isn’t available if you sign in to a work, school, or supervised Google Account." / "Be 18 or older." / "The EEA, Switzerland, or the United Kingdom." / "Click Settings  Data controls." / "Click Settings  Privacy." / "Copy the response from the other AI platform that contains memories about you." / "Tip:  You can upload up to 5 .zip.files per day." / "A download link will be sent to the email associated with your account on the other AI platform." / "If you reupload a  .zip file with your exported chats it will add any new conversations and overwrite previously imported ones." / "Your imported and continued chats are saved in your Activity. This data is used to improve our services (including training generative AI models), and to protect Google, our users and the public." https://support.google.com/gemini/answer/16868299 (확인일 2026-10-31)
