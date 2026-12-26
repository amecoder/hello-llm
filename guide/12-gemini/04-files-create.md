# 4장. 파일과 만들기 — 파일 올리기, Canvas, 이미지·영상·음악

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 입력창 「+」로 **파일을 올려** 요약·분석을 받고, **Canvas**에서 문서와 앱을 함께 고치고,
> **이미지·동영상·음악**을 만들 수 있습니다. Gemini로 만든 미디어에는 AI가 만들었다는 표시가 들어갑니다. 남이 공유한 앱에는 비밀번호를 넣지 마세요.

화면은 2026년 10월 웹 기준이며, 그림은 유료 요금제(Google AI Pro)의 한국어 화면입니다. 동영상 만들기처럼 **유료 요금제가 필요한 기능**에는 「유료」라고 적었습니다.

독서 모임 날짜는 잡았는데 준비할 것이 남았습니다. 지난 회의록을 읽고, 안내문을 쓰고, 함께 보낼 그림도 골라야 해요. Gemini에게 하나씩 맡겨 보면 어떨까요? 만든 결과를 고치고, 사람들에게 보내기 전에 확인하는 일까지 함께 해 봅시다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 파일 올리기

독서 모임의 지난 회의록이 파일로 남아 있습니다. 다음 모임에서 챙길 일만 알고 싶은데, 내용을 전부 옮겨 적어야 할까요?

파일을 올리고 필요한 내용을 물어보면 됩니다. 다만 파일이 크면 Gemini가 일부 내용을 놓칠 수 있어요.

앞쪽 이야기만 요약된 것 같다면, 빠진 내용을 다시 물어보기 전에 파일을 나눠 보세요. 회차별로 작은 파일을 만들어 올리는 식입니다. 요약을 받으면 원래 회의록과도 맞춰 보고요.

**큰 파일에서 내용이 빠졌다면, 작은 파일로 나눠 올려 보세요.**

문서, 표 파일, 사진, 동영상 등을 올리면 그 내용을 바탕으로 답을 받을 수 있습니다. 요약을 부탁하거나, 궁금한 점을 묻거나, 분석을 맡겨 보세요.[^files]
입력창 「+」를 누르고 「파일 업로드」를 고르면 됩니다. Google Drive에 있는 파일은 「Drive에서 파일 추가」로 가져옵니다([2장](02-screen-tour.md#입력창과-메뉴)).[^files][^screen]

:::: details 자세히 읽기 (눌러서 펼치기)

파일은 한 번에 **10개까지** 올릴 수 있습니다. 보통 문서나 사진 몇 개를 올릴 때는 한도를 신경 쓰지 않아도 됩니다.[^files]

::: details 올릴 수 있는 양 (눌러서 펼치기)
| 항목 | 한도 |
|---|---|
| 한 번에 올리는 파일 수 | 10개까지(상황에 따라 다름) |
| 동영상 하나 | 2GB까지 |
| 그 밖의 파일 하나 | 100MB까지 |
| 동영상 길이 합계 | 5분(Pro·Ultra는 1시간) |
| 오디오 길이 합계 | 10분(Pro·Ultra는 3시간) |

폴더를 올리면 그 안의 파일도 하나씩 셉니다. 출처: Google 도움말[^files]
:::

::::

Drive에 있는 파일을 가져오려면 다음 두 가지를 미리 켜 두어야 합니다.[^files]

- 「활동 기록 보관」(내 대화를 계정에 남겨 두는 설정, [3장](03-chats.md#지난-대화-찾기))
- Google Workspace(Gmail·Drive 같은 Google 앱 묶음)와 Gemini의 연결([7장](07-skills-apps.md#연결된-앱-—-gmail·drive·캘린더를-gemini에서))

아직 연결하지 않았다면 Drive 파일을 내 컴퓨터에 내려받은 뒤 「파일 업로드」로 올려도 됩니다.

**표 파일을 올리면 차트도 만들 수 있습니다.** 웹에서 표 파일을 올린 뒤 차트를 만들어 달라고 해 보세요. 완성된 차트는 확대해서 보거나 원하는 모양으로 고칠 수 있습니다.[^files]

```
올린 가계부 파일로 이번 달 지출을 항목별 막대 차트로 그려 줘.
가장 많이 쓴 항목 세 개는 따로 한 줄씩 짚어 줘.
```

::: details 자세히 읽기 (눌러서 펼치기)

파일을 쓸 때는 세 가지를 알아 두세요.[^files]

- **큰 파일은 일부 내용을 놓칠 수 있습니다.** 더 나은 결과를 얻으려면 내용을 나눠 작은 파일로 올려 보세요. 한 번에 얼마나 읽을 수 있는지는 [1장](01-getting-started.md#요금제마다-무엇이-다른가)의 요금제 표를 보세요.
- **파일 분석에는 시간 단위 한도가 따로 있습니다.** 파일을 많이 올려 한도에 닿았다면, 시간이 지나 한도가 풀릴 때까지 기다려야 합니다.
- **올린 파일은 Gemini 앱 저장공간을 차지합니다.** 이 공간은 Drive 용량과 따로 셉니다.

:::

::: details 저장공간이 찼을 때 (눌러서 펼치기)
「파일을 업로드하려면 데이터를 삭제하세요」라는 안내가 뜨면 저장공간이 찬 것입니다. 「설정」 → 「활동」에서 지난 활동을 지워 공간을 비울 수 있습니다. 동영상·사진이 들어 있는 대화는 공간을 더 많이 차지합니다.[^files]
:::

파일을 올리기 전에는 다른 사람의 개인정보가 들어 있지 않은지 확인하세요([1단계 9장](../00-common/09-safety.md)).

<Quiz id="ch304-upload" />

## Canvas — 문서와 앱을 함께 고치기

독서 모임 안내문을 읽다가 둘째 문단에서 멈췄습니다. 날짜와 장소는 잘 보이는데, 준비물 설명만 너무 길어요.

안내문 전체를 다시 써 달라고 해야 할까요? 마음에 드는 부분까지 바뀌면 다시 살펴봐야 하겠지요.

문서를 펼쳐 놓고 고칠 부분만 골라 부탁할 수 있습니다. 둘째 문단을 마우스로 끌어 선택한 뒤, 더 짧게 해 달라고 적어 보세요. 직접 문장을 고쳐도 됩니다.

이렇게 문서를 보면서 Gemini와 함께 수정하는 기능이 Canvas예요.

**고칠 부분이 정해져 있다면, 그 부분만 골라 어떻게 바꿀지 말해 보세요.**

**Canvas**(캔버스)는 문서나 앱을 별도 창에 띄워 놓고 Gemini와 함께 고치는 기능입니다. 문서, 앱, 슬라이드, 코드를 만들 수 있습니다.[^canvas]
입력창 「+」 → 「도구 더보기」 → 「Canvas」를 누르고 만들고 싶은 것을 적어 보내세요([2장](02-screen-tour.md#입력창과-메뉴)).[^canvas][^screen]

![Canvas로 만든 「독서 모임 안내문」 문서 창. ① 「변경사항이 저장됨」·「이전 버전」·「다음 버전」, ② 「내보내기」, ③ 「공유」·「전체 화면」·「닫기」, ④ 문서 본문에 빨간 번호가 붙어 있다](assets/shot-13-canvas-marked.png)

연습으로 만든 안내문입니다. 이 가이드를 쓰면서 확인한 화면에서는 문서 창이 **대화 안에** 열렸습니다. ③의 「전체 화면」을 누르면 크게 볼 수 있습니다.[^screen]

| 번호 | 버튼 | 하는 일 |
|---|---|---|
| ① | 「변경사항이 저장됨」·「이전 버전」·「다음 버전」 아이콘 | 저장 상태 확인, 앞뒤 버전 오가기 |
| ② | 「내보내기」 | Docs 등으로 옮기기 |
| ③ | 「공유」·「전체 화면」·「닫기」 아이콘 | 링크 만들기, 크게 보기, 닫기 |
| ④ | 문서 본문 | 직접 수정하거나 일부를 골라 수정 요청하기 |

아이콘 이름은 마우스를 올렸을 때 나오는 이름입니다. 출처: Gemini 웹 화면에서 직접 확인[^screen]

처음 열면 "아무 곳이나 클릭하여 직접 입력하고 수정하거나, 텍스트를 선택하여 Gemini에게 변경을 요청하세요."라는 안내가 나옵니다.[^screen] ④ 본문을 직접 고쳐도 되고, 고칠 부분을 골라 Gemini에게 맡겨도 됩니다.

슬라이드처럼 **원하는 형식**이 있다면 요청할 때 함께 적으세요.[^canvas] 예를 들어 이렇게 부탁할 수 있습니다.

```
다음 달 독서 모임 안내문을 만들어 줘. 날짜, 장소, 읽을 책, 준비물을 넣고
한 장짜리 문서로 써 줘.
```

Canvas에서는 다음과 같은 일을 할 수 있습니다.[^canvas]

- **바꾼 내용은 자동으로 저장됩니다.** 이전 버전·다음 버전 버튼을 누르면 앞서 저장된 모습을 다시 볼 수 있습니다.
- **일부만 고칠 수 있습니다.** 고칠 부분을 마우스로 끌어 선택한 뒤 어떻게 바꿀지 적으세요.
- **문서의 길이와 말투를 바로 바꿀 수 있습니다.** 「길이 변경」·「어조 변경」을 누르면 됩니다.
- **다른 형식으로 바꿀 수 있습니다.** 만든 문서로 슬라이드, 퀴즈, 인포그래픽(정보를 그림으로 정리한 한 장 자료), 웹페이지, 오디오 오버뷰(문서를 대화 형식의 음성으로 들려주는 기능) 등을 만들 수 있습니다. 지금은 만 18세 미만은 이 기능을 쓸 수 없습니다.
- **다른 서비스나 파일로 옮길 수 있습니다.** 문서는 Docs로, 슬라이드는 Google Slides나 PDF로 내보낼 수 있습니다.

::: details 자세히 읽기 (눌러서 펼치기)

앱을 만들면 Canvas 오른쪽 위에서 코드(앱을 움직이는 명령문)를 직접 보고 고칠 수 있습니다. 「콘솔 표시」를 누르면 앱이 실행되면서 남긴 오류 기록도 볼 수 있습니다.[^canvas] 처음에는 이런 기능을 몰라도 괜찮습니다. 고치고 싶은 점을 Gemini에게 말로 부탁하면 됩니다.
앱에 글·그림 만들기 같은 AI 기능을 넣으려면 만 18세 이상이어야 하며, 로그인도 해야 합니다.[^canvas]

:::

**Canvas로 만든 것은 그 대화를 지우면 함께 지워집니다**([3장](03-chats.md#고정·이름-바꾸기·지우기)). 오래 쓸 문서는 Docs로 내보내 두세요.

<Quiz id="ch304-canvas" />

## Canvas 앱을 공유할 때와 받을 때

모임 신청을 받으려고 이름과 연락처를 적는 앱을 만들고 싶습니다. 링크 하나만 보내면 되니 편할 것 같아요.

그런데 적힌 연락처는 누가 볼 수 있을까요? Canvas에서 여러 사람이 데이터를 함께 쓰는 앱이라면, 링크를 가진 누구나 그 자료를 보고 고칠 수 있습니다. 개인정보를 모으는 앱은 공유하지 마세요.

반대로 누군가 보낸 앱에 정보를 적을 때도 살펴봐야 합니다. 비밀번호나 결제 정보를 요구하면 넣지 말고, 위험해 보이면 페이지 아래 링크로 신고하세요.

**앱에 정보를 적기 전에는 누가 그 정보를 볼 수 있는지 먼저 생각해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Canvas로 만든 앱도 링크로 공유할 수 있습니다. 다만 대화를 공유할 때보다 조심해야 합니다.
직접 앱을 만들지 않더라도 누군가 "이 링크로 신청하세요"라며 Canvas 앱을 보내올 수 있으니, 받는 사람도 주의할 점을 알아 두세요.

**여러 사람이 데이터를 함께 쓰는 앱에서는 링크를 가진 누구나 그 데이터를 보고 고칠 수 있습니다.**[^canvas][^canvas-safety]
저장 기능이 있는 앱을 만들면 Gemini가 자료를 저장할 데이터베이스도 함께 만듭니다. 여러 사람이 함께 쓰는 데이터는 공개 데이터베이스에 저장되므로, 링크가 있는 누구나 보고 고칠 수 있습니다.[^canvas-safety]
예를 들어 모임 회원의 연락처를 모으는 앱을 만들어 링크를 나누면, 링크를 받은 누구나 그 연락처를 볼 수 있습니다. 개인정보를 모으는 앱은 공유하지 마세요.

:::

**남이 보낸 앱은 낯선 이메일을 받았을 때처럼 주의해서 살펴보세요.** 앱에 입력한 정보는 앱을 만든 사람이 볼 수 있고, 링크를 가진 다른 사람에게도 보일 수 있습니다. Google은 다음과 같이 안내합니다.[^canvas-safety]

- **비밀번호나 결제 정보를 묻는 앱은 특히 조심하세요.**
- **카메라·마이크 사용 권한을 요구하는 앱**도 조심하세요.
- **믿을 수 없는 곳에서 온 앱은 내려받지 마세요.**
- 위험해 보이는 앱은 페이지 아래의 링크로 신고할 수 있습니다.

::: details 자세히 읽기 (눌러서 펼치기)

공유받은 Canvas 링크는 웹(gemini.google.com)에서만 열리고, 휴대폰 앱에서는 열리지 않습니다.[^canvas]

:::

<Quiz id="ch304-canvas-safety" />

## 이미지 만들기

안내문에 넣을 그림을 떠올려 보세요. 책 한 권이 놓인 조용한 창가가 좋겠습니다. 사진보다는 수채화 느낌이 어울리고요.

그런데 Gemini에게는 "책 그림"이라고만 적었습니다. 머릿속에 있는 창가와 그림의 느낌을 알아줄 수 있을까요?

원하는 장면을 말로 옮겨 보세요. 무엇을 그릴지, 어디에 놓여 있는지, 어떤 느낌으로 그릴지 차례로 적으면 됩니다. "햇살이 드는 창가에 펼쳐진 책 한 권을 수채화 느낌으로 그려 줘"처럼요.

**원하는 그림에 가까워지려면, 무엇을 어디에 어떤 느낌으로 그릴지 알려 주세요.**

원하는 그림을 글로 설명하면 Gemini가 만들어 줍니다. 그림을 만드는 모델은 **Nano Banana**(나노 바나나)입니다.[^image]
입력창 「+」 → 「이미지 만들기」를 누르거나, 옆 메뉴 「이미지」에서 템플릿(미리 준비된 틀)을 고르세요. 바로 설명을 적어도 됩니다.[^image][^screen]

![옆 메뉴 ① 「이미지」를 누른 「이미지 만들기」 화면. "템플릿을 사용해 보거나 채팅으로 아이디어를 설명하세요. Nano Banana 모델로 만듭니다." 아래 ② 입력창 「이미지를 설명하세요」와 「가로세로 비율」 버튼, ③ 「할리우드」「코치」「프론트 로우」「브론즈」「파스텔」 같은 템플릿에 빨간 번호가 붙어 있다](assets/shot-12-images-marked.png)

① 옆 메뉴 「이미지」를 누르면 ② 입력창에 원하는 그림을 설명하거나 ③ 템플릿을 골라 시작할 수 있습니다. 그림의 가로·세로 길이 비율은 입력창 아래 「가로세로 비율」에서 고릅니다.[^screen]

::: details 자세히 읽기 (눌러서 펼치기)

**원하는 그림에 가깝게 만들려면** 이렇게 요청해 보세요.[^image]

- "그려 줘", "만들어 줘"처럼 원하는 작업을 말하며 시작하세요.
- 화풍(사진처럼, 수채화, 만화 등)을 정하고, 무엇이 어디서 어떤 행동을 하는지 자세히 적으세요.

| 아쉬운 요청 | 나은 요청 |
|---|---|
| "고양이 그림" | "창가에서 졸고 있는 주황색 고양이를 수채화 느낌으로 그려 줘. 오후 햇살이 비치는 장면으로." |

나은 요청은 화풍·주인공·장소·분위기를 모두 알려 줍니다. 이렇게 적으면 다시 그려 달라고 할 일이 줄어듭니다.

:::

만든 그림은 **대화로 고칠 수 있습니다.** 옆 메뉴 「라이브러리」에서 그림을 열고 아래 「채팅」을 눌러 바꾸고 싶은 점을 적으세요. 내 사진을 올려 고치거나, 여러 장을 합쳐 새 그림을 만들 수도 있습니다.[^image]

그림을 **만들기만** 하려면 만 13세 이상, **고치기까지** 하려면 만 18세 이상이어야 합니다.[^image][^image-rules]

::: details 요금제에 따라 달라지는 점 (눌러서 펼치기)
- **내려받는 크기**: Google AI 요금제가 있으면 2K, 없으면 1K 해상도입니다.[^image]
- **더 정밀한 모델(유료)**: 유료 요금제에서는 **Nano Banana Pro**로 그림을 다시 만들 수 있습니다. 모델을 Pro로 선택했을 때 쓸 수 있습니다. 다만 그날 쓸 수 있는 Nano Banana 2 그림 한도를 다 쓰면 Pro로 다시 만들 수 없습니다.[^image]
:::

<Quiz id="ch304-image" />

## 동영상·음악 만들기

안내문과 그림을 준비하고 나니, 모임을 소개할 짧은 영상도 만들어 보고 싶습니다. 시작할 때 틀 잔잔한 음악도 있으면 좋겠고요.

바로 만들기 전에 내 계정에서 쓸 수 있는지 살펴보세요. 개인 계정으로 동영상을 만들려면 Google AI 요금제가 필요합니다. 음악은 만 18세 이상이어야 하고, 대화를 계정에 남겨 두는 「활동 기록 보관」 설정도 켜져 있어야 만들 수 있어요.

만들 수 있더라도 어떤 영상과 음악이 필요한지 먼저 정해 두면 좋아요. 이미지·음악·영상을 만들면 사용 한도가 빨리 줄어들고, 그중 영상을 만들 때 가장 많이 줄어듭니다.

**영상과 음악을 만들기 전에는 이용 조건과 남은 사용 한도를 살펴보세요.**

### 동영상 만들기 (유료)

**Gemini Omni**(제미나이 옴니)로 대화를 주고받으며 동영상을 만들고 고칠 수 있습니다. 원하는 영상을 설명할 때 글, 그림, 영상을 섞어 써도 됩니다.[^video]
개인 계정에서는 **Google AI 요금제가 있어야** 쓸 수 있습니다.[^video] 입력창 「+」 → 「동영상 만들기」를 누르고 원하는 영상을 적으세요.[^video][^screen]
그림을 만들 때처럼 무엇이 어디서 어떤 행동을 하는지 적으면 됩니다. 예를 들어 "바닷가에서 강아지가 공을 쫓아 달리는 영상을 만들어 줘"라고 해 보세요.

만들 때 알아 둘 점은 다음과 같습니다.

- **참고 자료를 올릴 수 있습니다.** 동영상 1개와 사진 5장까지 올릴 수 있습니다.[^video]
- **만드는 데 몇 분이 걸립니다.** 그동안은 해당 대화를 쓸 수 없으니, 새 채팅을 열어 다른 일을 하다가 돌아오세요.[^video]
- **대화로 고칠 수 있습니다.** 물건을 지우거나 바꾸고, 카메라 각도나 장면을 바꿔 달라고 하면 됩니다.[^video]
- **가로 화면이 기본입니다.** 참고 사진이나 영상을 올리면 그 비율에 맞춰 만듭니다.[^video]
- 완성된 영상은 YouTube에 올리거나 내려받을 수 있습니다.[^video]

사진은 **내가 쓸 권리가 있는 것만** 올리세요. 약관이나 다른 사람의 권리를 어기면 계정이 해지될 수 있습니다.[^video]

### 음악 만들기

만들고 싶은 곡을 설명하면 **Lyria**(리리아)가 음악과 가사를 만들어 줍니다.[^music] 입력창 「+」 → 「음악 만들기」를 누르세요.[^music][^screen]

- **만 18세 이상**이어야 하며, 「활동 기록 보관」이 켜져 있어야 합니다.[^music]
- 길이는 **짧게(약 1분)** 또는 **전체(약 2~3분)** 중에서 고릅니다. 노래를 넣을지와 장르도 고를 수 있습니다.[^music]
- **전체 길이의 곡을 만들려면 모델을 Pro로** 바꿔야 합니다([2장](02-screen-tour.md#모델-버튼-—-모델과-사고-수준)).[^music]
- 곡은 표지 그림이 붙은 동영상(MP4)이나 소리만 담은 파일(MP3)로 내려받을 수 있습니다.[^music]
- 만들 수 있는 곡 수에는 한도가 있습니다. 한도를 넘으면 알림이 옵니다.[^music]

음악도 "써 줘", "작곡해 줘"로 시작하고 장르와 악기를 함께 적으면 좋습니다.[^music]

```
독서 모임 시작할 때 틀 잔잔한 곡을 작곡해 줘. 어쿠스틱 기타와 피아노로,
가사 없이 짧게 만들어 줘.
```

이미지·음악·영상을 만들면 **사용 한도가 빨리 줄어듭니다.** 그중 영상을 만들 때 가장 많이 줄어듭니다([1장](01-getting-started.md#사용-한도-—-5시간·주간·읽는-양)).

<Quiz id="ch304-media" />

## AI가 만든 것인지 확인하기 — 워터마크

모임 안내문에 쓰라며 지인이 사진 한 장을 보내왔습니다. 실제로 찍은 사진인지 궁금하면 Gemini에 올려 물어볼 수 있어요.

Google의 숨은 표시가 없다는 답을 받았다면, 사람이 찍은 사진이라고 믿어도 될까요?

그렇게 결론 내리기는 어렵습니다. 이 확인 기능은 Google AI가 남긴 표시를 알아봅니다. 이런 표시를 워터마크라고 부릅니다.

Google의 표시가 없어도 다른 회사의 AI로 만든 사진일 수 있어요. 사진을 어디서 구했는지 묻거나 원본을 찾아보는 일도 필요합니다.

**Google의 숨은 표시가 없다는 것만으로 실제 사진이라고 판단할 수는 없습니다.**

:::: details 자세히 읽기 (눌러서 펼치기)

Gemini로 만들거나 고친 이미지·영상·음악에는 **AI가 만들었다는 표시**가 들어갑니다.[^watermark][^music]

이 표시는 크게 두 가지로 나뉩니다.

- **숨은 표시**: 눈에는 보이지 않습니다. 대표적인 것이 SynthID(신스아이디) 워터마크입니다. 뒤에서 살펴볼 확인 기능은 이 표시를 읽습니다.
- **보이는 워터마크**: 그림·영상 위에 겹쳐 보이는 표시입니다. 한국에서는 무료·Plus·Pro로 만들면 붙습니다. 이 표시를 끄는 설정은 한국에서 **AI Ultra 구독자에게만** 보입니다.[^watermark]

::: details 자세히 (눌러서 펼치기)
| 표시 | 보이나 | 하는 일 |
|---|---|---|
| SynthID(신스아이디) 워터마크 | 안 보임 | Google AI로 만들었는지 알아보는 숨은 표시 |
| Content Credentials(콘텐츠 크리덴셜) | 안 보임 | 어디서 어떻게 만들었는지 남기는 기록 |
| 보이는 워터마크 | 보임 | 그림·영상에 겹쳐 보이는 표시 |

출처: Google 도움말[^watermark][^verify]

**한국에서는 AI Ultra가 아니면 보이는 워터마크를 끌 수 없습니다.** 워터마크를 끄고 켜는 「미디어 워터마크」 설정이 있지만, 한국에서는 **AI Ultra 구독자에게만** 보입니다.[^watermark] 따라서 무료·Plus·Pro로 만든 그림과 영상, 음악의 영상 화면에는 보이는 워터마크가 붙습니다. 이 설정으로 바뀌는 것은 보이는 워터마크뿐입니다. 숨은 표시(SynthID·Content Credentials)는 그대로 남습니다.[^watermark]
:::

::::

### 받은 그림이 AI로 만든 것인지 물어보기

받은 그림·영상·소리가 AI로 만든 것인지 궁금하다면 Gemini에 올려 물어보세요.[^verify]

```
이 사진이 AI로 만든 거야?
```

확인할 때는 다음 사항을 알아 두세요.[^verify]

- **Google AI로 만든 것만 알아봅니다.** 숨은 표시가 없다고 나와도 다른 회사의 AI로 만들었을 수 있습니다.
- **스크린샷은 확인하려는 그림만 꼭 맞게 잘라서** 올리세요. 여러 그림을 한 장에 모아 올리면 정확도가 떨어집니다.
- **Content Credentials(만든 과정을 남긴 기록)는 "AI가 만들었다"고 단정해 주지 않습니다.** 출처와 이력을 보여 줄 뿐이므로, 판단은 직접 해야 합니다.
- **파일은 한 번에 하나씩** 확인합니다. 크기와 횟수 한도는 아래 상자에 있습니다.

::: details 확인 기능의 한도 (눌러서 펼치기)
- 파일 크기는 100MB 미만이어야 하고, 영상 길이는 90초보다 짧아야 합니다.[^verify]
- 24시간 동안 그림 약 10번, 영상 10번, 소리 10번까지 확인할 수 있습니다.[^verify]
:::

도구만 믿지 말고 직접 눈으로도 살펴보세요. 글자가 깨졌는지, 손이나 치아 같은 작은 부분이 이상한지, 그림자가 맞는지 확인하세요. Google 이미지 검색으로 원본을 찾아보는 것도 방법입니다.[^verify]

<Quiz id="ch304-verify" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[What is Nano Banana?](https://www.youtube.com/watch?v=TglEnUdBb3o)** · Google · Nano Banana로 어떤 그림을 만들 수 있는지 예시를 보고 싶은 분께 권합니다. 입체 그림, 설계도, 어린이 그림책이 나옵니다. Gemini 앱 사용법이 아니라 이미지 모델을 소개하는 영상입니다 (2026년 6월, 1분 21초)

<YouTube id="TglEnUdBb3o" title="What is Nano Banana?" />

## 직접 해 보기

1. 집에 있는 표 파일(가계부 등)을 올리고 "항목별로 막대 차트를 그려 줘"라고 해 보세요. 개인정보가 없는 파일을 쓰세요.
2. 「Canvas」로 한 장짜리 안내문을 만든 뒤, 한 문단만 마우스로 끌어 선택하고 "더 짧게"라고 요청해 보세요.
3. 「이미지 만들기」로 수채화 느낌의 그림을 하나 만들고, 「라이브러리」에서 열어 색을 바꿔 달라고 해 보세요.
4. 방금 만든 그림을 새 채팅에 올리고 "이 그림이 AI로 만든 거야?"라고 물어보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 과제의 예시 회의록 파일을 올려 요약을 받은 뒤, 「Canvas」로 안내문 초안을 만들어 보세요. 안내문은 Docs로 내보내 두세요.

## 정리

- 입력창 「+」 → 「파일 업로드」로 한 번에 10개까지 올릴 수 있습니다. 동영상은 2GB, 그 밖의 파일은 100MB까지입니다.
- 큰 파일은 일부 내용을 놓칠 수 있습니다. 올린 파일은 Drive와 따로 세는 Gemini 앱 저장공간을 차지합니다.
- Canvas에서는 문서·앱·슬라이드를 별도 창에 띄워 함께 고칩니다. 일부만 골라 고치거나 이전 버전으로 돌아가 볼 수 있습니다.
- 여러 사람이 데이터를 함께 쓰는 Canvas 앱에서는 링크를 받은 누구나 데이터를 보고 고칠 수 있습니다. 남이 보낸 앱에는 비밀번호·결제 정보를 넣지 마세요.
- 이미지는 Nano Banana로 만들고 대화로 고칩니다. 만들기는 만 13세, 고치기까지는 만 18세 이상이어야 합니다.
- Gemini Omni로 동영상을 만들려면 유료 요금제가 필요합니다. Lyria로 전체 길이의 곡을 만들려면 모델을 Pro로 바꿔야 합니다.
- Gemini로 만든 미디어에는 숨은 표시(SynthID)가 들어갑니다. 한국에서 보이는 워터마크를 끌 수 있는 것은 AI Ultra뿐입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Upload | 업로드 | 내 기기의 파일을 서비스에 올리기 |
| Canvas | 캔버스 | 문서·앱을 별도 창에 띄워 Gemini와 함께 고치는 기능 |
| Infographic | 인포그래픽 | 정보를 그림과 도표로 정리한 한 장 자료 |
| Nano Banana | 나노 바나나 | Gemini의 그림 만들기 모델 |
| Gemini Omni | 제미나이 옴니 | Gemini의 동영상 만들기 모델 |
| Lyria | 리리아 | Gemini의 음악 만들기 모델 |
| Watermark | 워터마크 | 누가 무엇으로 만들었는지 알리는 표시 |
| SynthID | 신스아이디 | Google AI로 만든 미디어에 숨겨 넣는 표시 |

<ChapterDone :chapter="304" />

다음 장: [5장. 기억과 맞춤 설정](05-memory.md)

[^screen]: Gemini 웹 화면(Google AI Pro, 한국어)에서 연습용 대화로 직접 확인(대화는 찍은 뒤 삭제). Canvas 문서 창이 대화 안에 열리고 위쪽 버튼은 「변경사항이 저장됨」「이전 버전」「다음 버전」「내보내기」「공유」「전체 화면」「닫기」, 처음 열 때 안내 "직접 또는 Gemini로 수정 — 아무 곳이나 클릭하여 직접 입력하고 수정하거나, 텍스트를 선택하여 Gemini에게 변경을 요청하세요." Canvas 항목은 켜고 끄는 메뉴 항목이고, 켜면 입력창에 「Canvas」 표시가 붙는다. 「이미지」 화면 "템플릿을 사용해 보거나 채팅으로 아이디어를 설명하세요. Nano Banana 모델로 만듭니다.", 입력창 「이미지를 설명하세요」, 「가로세로 비율」, 처음 열 때 안내 창 "Nano Banana 2 사용". 입력창 「+」(「업로드 및 도구」) 메뉴 「파일 업로드」「Drive에서 파일 추가」「업로드 더보기」「이미지 만들기」「동영상 만들기」「음악 만들기」「도구 더보기」 → 「Canvas」. 옆 메뉴 「이미지」「라이브러리」. 「설정」 메뉴에 「미디어 워터마크」는 보이지 않았다(Pro 계정). (확인일 2026-10-31)
[^image-rules]: 만 13세 기준은 나라마다 다를 수 있습니다. 약관을 어긴 것으로 보이는 그림은 지워질 수 있습니다. 근거는 아래 「Generate & edit images with Gemini Apps」 도움말입니다.
[^files]: Google 도움말, 「Upload & analyze files in Gemini Apps」(한국어판 「Gemini 앱에서 파일 업로드하고 분석하기」). "You can upload documents, spreadsheets, notebooks, photos, videos, and more to Gemini Apps to get answers, summaries, and insights about your content." / "To add files from your Drive, you need to have Keep Activity on and connect Google Workspace to Gemini Apps." / "Up to 10 files (subject to availability) can be uploaded in the same prompt. When uploading a folder, each file inside will count towards this limit." / "Each video can be up to 2 GB. All other supported file types can be up to 100 MB." / "Total video length can be up to 5 minutes. Upgrade to Google AI Pro or Google AI Ultra to extend total upload length to 1 hour." / "Total audio length can be up to 10 minutes. Upgrade to Google AI Pro or Google AI Ultra to extend total upload length to 3 hours." / "You can ask the Gemini web app to create a chart based on your uploaded spreadsheet(s), zoom in to explore the chart, and customize the chart for your needs." / "This limit is independent from your Google Drive or Google Workspace storage limit." / "Important: Chats or Gems with uploaded files such as videos, photos, or files from Google Drive or NotebookLM take up more storage space in Gemini Apps." / "There are rolling limits for how much you can upload and analyze files in a period of time. After some time, the limit will reset, and you will be able to upload and analyze files again." / "For better results, upload smaller files with less content, or upgrade to Google AI Pro or Google AI Ultra for a larger 1 million token context window." 한국어 화면 이름 「파일을 업로드하려면 데이터를 삭제하세요」「활동」. https://support.google.com/gemini/answer/14903178 (확인일 2026-10-31)
[^canvas]: Google 도움말, 「Create docs, apps & more with Canvas」(한국어판 「Canvas로 문서, 앱 등 만들기」). "You can collaborate with Gemini in Canvas to create or edit a doc, app, slides, or code. You can also turn your creation into an Audio Overview, quiz, or other format." / "Tip: To have Gemini use a specific format or document type, like a slide deck, include this instruction in your prompt." / "You can use the prompt text box to ask Gemini to make updates to your app or directly edit the code. Changes in Canvas are auto-saved." / "To view your saved versions, at the top, click Previous Version  or Next Version ." / "To open text in a new Google Doc: Click Export to Docs." / "To find errors and logs from the preview, at the top right of the Canvas panel, click Show console ." / "Use the cursor to select the section that you want to edit." / "Important: To add AI to your app, you must be signed in to Gemini Apps and be 18 or over." / "To adjust the tone of text: Click Change tone  and select how casual or formal you want it to be." / "To generate an infographic, click Infographic ." / "Create something based on a Canvas doc Important: For now, this feature isn’t available to users under 18." / "To open slides in Google Slides: Click Export to Slides. You can also choose to export slides as a PDF." / "Anyone with that public link can view and edit data associated with the app." / "Shared links only open in gemini.google.com. You can’t open shared Canvas content in the Gemini mobile app." 한국어 화면 이름 「이전 버전」「다음 버전」「콘솔 표시」「길이 변경」「어조 변경」「Docs로 내보내기」. https://support.google.com/gemini/answer/16047321 (확인일 2026-10-31)
[^canvas-safety]: Google 도움말, 「Canvas safety & security in Gemini Apps」(한국어판 「Gemini 앱의 Canvas 안전 및 보안」). "When you create an app with Canvas that requires persistent data storage, Gemini Apps creates a firestore database instance for you." / "Anyone with the public link to a multi-user app can view and edit all data associated with the app." / "Any info that you share with the app is visible to the app creator and may be visible to anyone else with the public link." / "Use caution if the app requests access to your device’s camera and microphone." / "If the app will share data between users, the data is in a public database and can be seen or edited by anyone with a public link to the app." / "Be extremely wary of any app that asks you for sensitive info like passwords or payment details." / "Do not download apps created or shared by untrustworthy sources." / "If you get a public link to a Canvas app that you feel is unsafe, you can report unsafe apps through the link at the bottom of the page." https://support.google.com/gemini/answer/16419134 (확인일 2026-10-31)
[^image]: Google 도움말, 「Generate & edit images with Gemini Apps」(한국어판 「Gemini 앱으로 이미지 생성 및 수정하기」). "For paid subscribers, Nano Banana Pro is also available to regenerate images." / "To generate and edit images, you must be 18 or over" / "To generate images, you must be 13 (or the applicable age in your country) or over." / "Download images at at 2K resolution with a Google AI plan or at 1K without an AI plan." / "Nano Banana Pro: Available with a Google AI Plan, this option is available when you have the Gemini model set to Pro and want  to redo an image when additional detail is needed." / "Choose a template or enter your prompt to generate an image with Nano Banana 2." / "On the top left, click Open Sidebar   Library ." / "Upload multiple images and ask Gemini to create a new image based on your uploaded images." / "If you reach your daily quota of Nano Banana 2 images, you can’t redo any additional images with Nano Banana Pro." / "Start your prompt with words like draw, generate, and create." / "Gemini Apps may remove images for prompts when our systems detect a possible violation of Google's Terms of Service, including the Prohibited Use Policy." 한국어 화면 이름 「이미지」「라이브러리」「채팅」. https://support.google.com/gemini/answer/14286560 (확인일 2026-10-31)
[^video]: Google 도움말, 「Generate videos with Gemini Apps」(한국어판 「Gemini 앱으로 동영상 생성하기」). "Gemini Omni makes creating and editing videos as easy as having a conversation." / "Blend text, images, and video to bring your ideas to life" / "You must have rights to any images that you upload." / "To use this feature with a personal account, you must have a Google AI plan." / "For text prompts, the default is Landscape. If you upload a reference image or video, the aspect ratio will match your uploaded content." / "In the text box, enter a prompt of the video you want to generate." / "You can upload one video and up to 5 images." / "While your video is being generated, you can’t interact with the same chat. You can start a new chat and come back to view your video later." / "Changing camera angles." / "Click Share on YouTube  or  Download video ." / "The violation of the Prohibited Use Policy or the rights of others could result in the termination of your account." 한국어 화면 이름 「동영상 만들기」. https://support.google.com/gemini/answer/16126339 (확인일 2026-10-31)
[^music]: Google 도움말, 「Generate music with Gemini Apps」(한국어판 「Gemini 앱으로 음악 생성하기」). "Describe the track you have in mind, Gemini Apps will create music and lyrics." / "Be 18 years of age or older." / "Have Keep Activity on." / "Choose whether your track has vocals or not." / "Select a genre for your track." / "Important: To create a full track, switch the model to “Pro”" / "At the bottom of the text box, tap Upload & tools   Create music ." / "Define the length of your track by choosing between short (about 1 minute) or full (about 2-3 minutes)." / "Each generated track will have an embedded digital watermark to help identify it as AI-generated." / "There are limits for how many tracks you can create with Lyria. You’ll get a notification when you’ve exceeded the limit." / "Start your prompt with words like write, compose, or create." 한국어 화면 이름 「음악 만들기」. https://support.google.com/gemini/answer/16901237 (확인일 2026-10-31)
[^watermark]: Google 도움말, 「Manage watermark settings in Gemini Apps」(한국어판 「Gemini 앱에서 워터마크 설정 관리하기」). "This setting controls visible watermarks across all visual media you create with Gemini, including images, videos, and music." / "If you are in India, South Korea, or Vietnam, you'll only see this setting if you have an AI Ultra subscription." / "Otherwise you'll automatically see visible watermarks applied to all visual media you create with Gemini Apps." / "Music: The watermark will appear on the video or visual player that is created with your music track." / "This setting only controls the visible watermark. It doesn’t affect SynthID watermarks or Content Credentials for media you create with Gemini Apps." / "SynthID: All AI-generated media created or edited with Gemini Apps includes an invisible SynthID watermark." 한국어 화면 이름 「미디어 워터마크」. https://support.google.com/gemini/answer/17405358 (확인일 2026-10-31)
[^verify]: Google 도움말, 「Verify AI-generated images, videos, and audio」(한국어판 「AI 생성 이미지, 동영상, 오디오 확인하기」). "You can only choose a single image, video, or audio file to verify at a time, and it should have a file size of 100 MB or less." / "Content Credentials: A technology that acts like a digital passport, documenting the digital content's origin and history, and is used for both AI and non-AI content." / "Videos need to be less than 90 seconds each, and audio files need to be less than 1 hour each" / "If you're taking a screenshot of an image to verify, make sure to crop tight around the image to get maximum accuracy, and don’t upload a collage of multiple distinct images." / "While other companies have started to adopt SynthID watermarks, Gemini can currently only recognize content created by Google AI tools." / "If a SynthID watermark isn’t detected, it means the image or video wasn’t created or edited by Google AI, but it could have been created by other AI systems." / "Tell you if an image, video, or audio file is definitely AI-generated, but you can use the origin and history information with the content itself to make informed decisions." / "There’s a usage quota of approximately 10 image checks, 10 video checks (up to 5 minutes total), and 10 audio checks (up to 3 hours total) within any 24-hour rolling window." / "Reverse image search: Use reverse image search tools (e.g., Google Images) to find original sources or similar images." https://support.google.com/gemini/answer/16722517 (확인일 2026-10-31)
