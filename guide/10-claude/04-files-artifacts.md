# 4장. 파일과 아티팩트 — 보여 주고, 만들어 받기

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 말로 설명하기 어려운 자료는 **파일로 올려** 보여 주고, 필요한 문서·표·발표 자료는 **파일로 만들어 달라고** 하면 됩니다.
> 다른 사람에게 보여 줄 결과물은 대화 옆에 **아티팩트**로 열립니다. 여기서 고치고 공유할 수 있습니다. 다만 Claude는 사진이나 일러스트는 만들지 않습니다.

화면은 2026년 10월 웹 기준입니다. 새 Claude 화면과 새 설정 화면이 차례로 배포되고 있어, 사용하는 화면과 다를 수 있습니다. 휴대폰 앱에서는 쓸 수 있는 기능이 조금 다릅니다.

독서 모임 안내문을 보내려는데 지난 모임 메모는 파일에 있고, 회비 내역은 표에 있습니다. 필요한 내용을 하나씩 옮겨 적으려니 일이 커지네요. 자료를 그대로 보여 주고, 나눠 줄 문서까지 만들어 달라고 하면 어떨까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 파일 올리기

독서 모임에서 함께 읽을 보고서를 받았습니다. 글보다 그래프가 궁금한데, 모양을 말로 설명하려니 쉽지 않아요.

파일을 올려서 그 그래프를 설명해 달라고 하면 어떨까요? 다만 긴 PDF라면 필요한 쪽을 먼저 골라야 합니다.

Claude는 PDF가 100쪽 이하면 그림과 차트까지 읽지만, 101쪽부터는 글자만 읽습니다. 300쪽 보고서를 통째로 올리면 101쪽부터 나오는 그래프는 읽지 못하는 거예요.

**그림이 궁금할 때는 그 그림이 있는 쪽만 따로 떼어 짧은 PDF로 올려 보세요.**

입력창 왼쪽 아래 「+」 버튼을 누르고 ① 「파일 업로드 또는 추가」를 고르세요. 키보드에서는 Ctrl+U를 누르면 됩니다.[^screen] 파일을 입력창에 끌어다 놓아도 되고, 사진은 복사해서 바로 붙여 넣을 수도 있습니다.[^upload]

![입력창의 「+」 메뉴를 펼친 화면. ① 「파일 업로드 또는 추가」, ② 「Skills」, ③ 「커넥터 추가」, ④ 「디자인 시스템」, ⑤ 「플러그인 추가」, ⑥ 「메모리」에 빨간 번호가 붙어 있다](assets/shot-02-plus-menu-marked.png)

무료 요금제 화면입니다. **파일을 올릴 때는 ①만 쓰면 됩니다.**[^screen][^upload-name] ⑥ 「메모리」는 [3장](03-chats.md)과 [5장](05-memory.md)에서 살펴봅니다.

::: details 자세히 읽기 (눌러서 펼치기)

올릴 수 있는 파일은 다음과 같습니다.[^upload]

| 종류 | 형식 |
|---|---|
| 사진 | JPEG, PNG, GIF, WebP |
| 문서 | PDF, Word(DOCX), 텍스트(TXT), RTF, ODT, EPUB, HTML |
| 표 | Excel(XLSX), CSV |
| 그 밖에 | JSON |

모르는 형식은 신경 쓰지 않아도 됩니다. 평소 쓰는 사진·PDF·Word·Excel이면 충분합니다. 낯선 이름은 아래 설명을 참고하세요.

- RTF·ODT: 다른 문서 프로그램에서 쓰는 문서 형식
- EPUB: 전자책 파일
- HTML: 웹페이지 파일
- CSV: 칸을 쉼표로 구분한 간단한 표 파일
- JSON: 프로그램끼리 데이터를 주고받을 때 쓰는 파일

:::

Excel 파일(XLSX)은 설정에서 「코드 실행 및 파일 생성」이 켜져 있어야 올릴 수 있습니다.[^upload] 이름에 「코드」가 들어 있지만, 직접 코드를 쓸 필요는 없습니다. Claude가 내부에서 작은 프로그램을 실행해 표를 다루고 파일을 만들도록 하는 설정입니다. 어디서 켜는지는 다음 절에서 살펴봅니다.

파일만 올리고 "봐 줘"라고 하기보다, 무엇을 원하는지 함께 써 보세요. 그러면 훨씬 쓸모 있는 답을 받을 수 있습니다([1단계 4장](../00-common/04-prompt-basics.md#좋은-프롬프트의-5요소)).

```
첨부한 PDF는 우리 아파트 관리비 고지서야.
지난달보다 많이 오른 항목 세 개를 찾아 표로 보여 주고, 왜 올랐을 수 있는지 한 줄씩 적어 줘.
확실하지 않은 내용은 "추측"이라고 표시해 줘.
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드에서 만든 예시입니다. 실제 답은 서비스와 상황에 따라 달라집니다.

> 지난달보다 많이 오른 항목 세 개입니다.
>
> | 항목 | 지난달 | 이번 달 | 오른 이유 |
> |---|---|---|---|
> | 난방비 | ○○원 | ○○원 | 날이 추워져 난방을 더 썼을 수 있습니다(추측) |
> | 전기료 | ○○원 | ○○원 | 공용 전기 사용이 늘었을 수 있습니다(추측) |
> | 수선유지비 | ○○원 | ○○원 | (고지서 안내문에 적힌 이유) |

**원하는 답을 받았는지 확인해 보세요**: 많이 오른 세 항목이 표로 정리됐나? 금액이 내 고지서와 같은가? 이유가 한 줄씩 적혀 있고, 고지서에 근거가 없는 이유에는 "추측"이 붙었나?

:::

:::: details 자세히 읽기 (눌러서 펼치기)

처음에는 두 가지만 알아 두세요.[^upload]

- **그림이 중요한 자료는 짧은 PDF로 올리세요.** PDF는 100쪽 이하면 그림과 차트까지 읽지만, 101쪽부터는 글자만 읽습니다. 필요한 쪽만 따로 떼어 올려 보세요.
- **PDF가 아닌 문서는 글자만 읽습니다.** Word 파일 안에 넣은 그림은 읽지 못하니, 그림이 중요하면 PDF로 바꿔 올리세요.

큰 파일이 올라가지 않으면 나눠서 올려 보세요.

::: details 숫자 한도 더 보기 (눌러서 펼치기)
- **한 대화에 20개까지 올릴 수 있습니다.**[^upload]
- **PDF는 1,000쪽까지입니다.**[^upload]
- **사진은 가로세로 1,000픽셀 이상이 좋습니다.**[^upload]
- **PDF 쪽수는 화면에 나오는 쪽 번호로 말하세요.** 문서에 인쇄된 번호가 아니라, PDF 보기 프로그램에 표시되는 번호입니다.[^upload]
- 파일 하나의 크기 한도는 도움말마다 다르게 적혀 있습니다. 파일 올리기 도움말에는 파일당 500MB로 나옵니다.[^upload] 파일 만들기 기능 도움말에는 올리기·내려받기 모두 파일당 30MB로 나옵니다.[^create]
:::

::::

> 신분증, 계약서, 진료 기록처럼 개인정보가 담긴 파일은 올리기 전에 개인정보를 가리거나 빼세요. 원칙은 [1단계 9장](../00-common/09-safety.md#_2-개인정보와-비밀-—-넣기-전에-한-번-생각하기)에서 다뤘습니다.

<Quiz id="ch204-upload" />

## 파일 만들어 받기 — Excel·Word·PowerPoint·PDF

이번에는 독서 모임 회비를 정리할 차례입니다. 매번 계산기를 두드리는 대신, 금액을 넣으면 합계가 나오는 Excel 파일을 부탁해 보고 싶어요.

어떤 항목을 넣고 어디에 합계를 낼지 적어 주면 됩니다. 이렇게 받은 파일은 바로 써도 될까요?

합계 칸이 있다고 계산까지 맞는 것은 아닙니다. 금액 몇 개를 넣고 직접 더한 값과 비교해 보세요. 복잡하거나 중요한 계산은 다시 확인해야 합니다.

**계산해 주는 파일을 받았어도, 합계 몇 개는 직접 더해 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude는 글로 답할 뿐 아니라 **파일을 만들어** 줄 수도 있습니다. 만든 파일은 내려받거나 Google Drive에 바로 저장할 수 있습니다.[^create]

| 만드는 파일 | 예 |
|---|---|
| Excel(.xlsx) | 가계부, 일정표 |
| Word(.docx) | 안내문, 보고서 |
| PowerPoint(.pptx) | 발표 자료 |
| PDF | 인쇄용 문서 |
| PNG 그림 | 숫자로 그린 차트 |

무료 요금제를 포함한 모든 요금제에서 쓸 수 있고, 웹·데스크톱·휴대폰 앱에서 모두 됩니다.[^create] 수식이 작동하는 표 파일(스프레드시트)과 PowerPoint로 여는 발표 자료도 만들 수 있습니다.[^new]

:::

**먼저 설정이 켜져 있는지 확인하세요.** 개인 요금제(Free·Pro·Max)는 처음부터 켜져 있습니다.[^create] 꺼져 있다면 「설정 > 기능」(Capabilities)에서 ④ 「코드 실행 및 파일 생성」을 켜세요.[^create][^create-name]

![「설정 > 기능」 화면. ① 「메시지가 플래그 지정되면 모델 전환」, ② 「아티팩트」, ③ 「채팅 내 시각화」, ④ 「코드 실행 및 파일 생성」 스위치에 빨간 번호가 붙어 있다](assets/shot-09-settings-capabilities-marked.png)

무료 요금제 화면입니다. **빨간 번호는 아래 표의 번호와 같습니다.**[^screen]

| 번호 | 이름 | 하는 일 |
|---|---|---|
| ① | 「메시지가 플래그 지정되면 모델 전환」 | 안전장치가 작동하면 다른 모델로 이어 간다 |
| ② | 「아티팩트」 | 대화 옆 창에 결과물을 만든다 |
| ③ | 「채팅 내 시각화」 | 대화 안에 차트·도표를 그린다 |
| ④ | 「코드 실행 및 파일 생성」 | 문서·표·발표 자료·PDF를 만든다 |

② 「아티팩트」 아래에는 "코드 실행 및 파일 생성에 필요"라고 적혀 있고, ④ 아래에는 "Skills 사용에 필요합니다"라고 적혀 있습니다.[^screen] 파일을 만들어 받으려면 ④가 켜져 있는지만 확인하세요.

요청할 때는 원하는 구조와 내용, 서식을 구체적으로 적어 보세요.[^create]

```
월별 생활비를 기록하는 Excel 표를 만들어 줘.
항목은 식비, 교통비, 통신비, 기타로 하고, 맨 아래에 항목별 합계와 월 합계가 자동으로 계산되게 해 줘.
```

이미 있는 파일을 올리고 고쳐 달라고 해도 됩니다.

```
첨부한 Word 파일은 동네 독서 모임 안내문이야.
날짜를 11월 14일 토요일 오후 2시로 바꾸고, 준비물 목록을 맨 아래에 추가해서 Word 파일로 다시 만들어 줘.
```

파일을 만들 때는 다음을 기억하세요.

- **파일을 만들면 보통 대화할 때보다 사용량이 더 많이 듭니다.**[^create] 사용 한도는 [1장](01-getting-started.md)에서 살펴봤습니다. 짧은 질문은 글로 받고, 꼭 필요할 때 파일로 받으세요.
- **받은 숫자는 확인하세요.** Claude가 계산해 주더라도, 복잡하거나 중요한 계산은 다른 계산 프로그램이나 손으로 다시 확인하세요.[^math] 합계 몇 개만이라도 직접 더해 보세요.
- **올린 파일이나 웹사이트에 숨은 지시가 있을 수 있습니다.** 이 기능을 쓰는 동안 Claude가 하는 일을 살펴보고, 엉뚱한 자료를 쓰면 멈추세요.[^create] 숨은 지시는 [1단계 9장](../00-common/09-safety.md#_4-숨은-지시-—-프롬프트-인젝션)에서 다뤘습니다.

<Quiz id="ch204-create" />

## 아티팩트 — 대화 옆에 열리는 결과물

독서 모임 안내문을 만들었는데, 한 문장이 너무 깁니다. 어디를 고칠지 다시 설명하려니 그 문장을 통째로 옮겨 적어야 할 것 같아요.

대화 옆 칸에서 열어 보고 고치는 결과물을 아티팩트라고 불러요. 안내문이 문서 아티팩트로 열려 있다면 더 간단한 방법이 있습니다.

바꿀 글자를 마우스로 선택하고 「Claude로 편집」을 누르세요. 그다음 문장을 짧게 해 달라고 적으면 됩니다. 어느 문장인지 다시 옮겨 적을 필요가 없어요.

**문서 아티팩트의 한 부분만 고치려면, 그 글자를 선택해 「Claude로 편집」을 눌러 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude가 만든 문서나 발표 자료, 디자인, 작은 도구가 대화 옆 칸에 열릴 때가 있습니다. 이렇게 다른 사람에게 보여 줄 만한 결과물을 **아티팩트**(artifact)라고 부릅니다. 고치거나 나중에 다시 열어 볼 수 있고, 다른 사람과 공유할 수도 있습니다.[^artifacts]
아래 그림에서는 대화 오른쪽 칸에 A4 한 장짜리 안내문이 열려 있습니다.
무료 요금제를 포함한 모든 요금제에서 쓸 수 있으며, 앞 절의 「코드 실행 및 파일 생성」이 켜져 있어야 합니다.[^artifacts]

앞 절의 파일 만들기와 헷갈릴 수 있는데, 결과물을 받는 방식이 다릅니다.[^academy-artifacts]

:::

| | 아티팩트 | 파일 만들기 |
|---|---|---|
| 열리는 곳 | Claude 안, 대화 옆 칸 | 내려받아 다른 프로그램에서 |
| 나누는 법 | 링크로 공유 | 파일을 보내서 |

Claude 안에서 계속 고치거나 링크로 공유하려면 아티팩트로 받으세요. Word·Excel 파일이 필요하면 파일 만들기를 쓰면 됩니다. 아티팩트도 나중에 Word·PDF 같은 파일로 내보낼 수 있습니다(아래 「파일로 내보내기」).[^artifacts]

![아래 안내문 프롬프트를 보낸 화면. 가운데 대화에 「독서 모임 안내문 · Claude Design · 나만」 카드가 생기고, 오른쪽 칸에 큰 글씨로 날짜·시간·장소를 적은 A4 안내문이 열려 있다](assets/shot-16-design-panel.png)

*아래 안내문 프롬프트로 만든 화면입니다. 오른쪽 칸 위쪽에는 내려받기 버튼과 보기 크기를 바꾸는 「Fill」「Fit」 버튼이 있습니다. 카드의 「Claude Design」은 디자인 아티팩트를 만드는 기능 이름이고(아래 영상 절 참고), 「나만」은 아직 나만 볼 수 있다는 뜻입니다. 대화와 아티팩트는 촬영한 뒤 지웠습니다.*[^screen-design]

만드는 방법은 세 가지입니다.[^artifacts]

- 대화에서 바로 부탁합니다.
- 입력창의 「출력」(Output)을 누르고 템플릿(문서·발표 자료 같은 틀)을 고릅니다.
- 옆 메뉴 「아티팩트」 탭에서 템플릿을 고릅니다.

입력창 주변에 「출력」이 보이지 않으면 첫째나 셋째 방법을 쓰세요. 셋째 방법은 아래 화면을 참고하면 됩니다.

![옆 메뉴 「아티팩트」를 누른 화면. ① 위쪽 「전체」「내 항목」「공유받음」 탭, ② 「새로운 무언가 만들기」 아래 「문서」「슬라이드」「디자인」 카드에 빨간 번호가 붙어 있다](assets/shot-10-artifacts-marked.png)

무료 요금제 화면입니다. 무료 계정에서도 ② 「새로운 무언가 만들기」에 「문서」·「슬라이드」·「디자인」이 보이며, 셋 다 「신규」 표시가 붙어 있습니다.[^screen] 이 카드가 세 번째 방법에서 고르는 템플릿입니다. ① 탭에서는 내가 만든 것과 다른 사람이 공유해 준 것을 나눠 볼 수 있습니다.[^screen]

```
동네 독서 모임 회원에게 보낼 한 장짜리 안내문을 만들어 줘.
모임 날짜는 11월 14일 토요일 오후 2시, 장소는 구립도서관 2층 세미나실, 이번 책은 『어린 왕자』야.
읽는 사람은 60대 이상이 많으니 글자를 크게, 문장은 짧게 써 줘.
```

아티팩트로 받고 싶으면 **내용을 묻기보다 결과물을 만들어 달라고** 부탁하세요.[^academy-artifacts]

- 아쉬운 예: "3분기 실적 정리해 줘."
- 나은 예: "3분기 실적을 팀장님들이 볼 한 쪽짜리 문서로 만들어 줘."

나은 예에서는 '한 쪽짜리 문서'처럼 무엇을 만들지 분명히 말했습니다. 꼭 아티팩트로 받고 싶으면 "아티팩트로 만들어 줘"라고 덧붙이세요.[^academy-artifacts]

**누가 쓸지도 알려 주세요.** 위 안내문 예시에서는 "읽는 사람은 60대 이상"이라고 적었습니다. "신입 직원이 볼 흐름도"와 "기술팀이 볼 흐름도"는 다르게 나옵니다.[^academy-artifacts]

::: details 자세히 읽기 (눌러서 펼치기)

**대화를 충분히 나눈 뒤에 만들면 좋습니다.** Claude가 문제를 이미 이해하고 있을 때 결과물이 가장 잘 나옵니다.[^academy-artifacts] 함께 분석을 마친 뒤 발표 자료를 부탁해 보세요.

만든 아티팩트는 모두 옆 메뉴 「아티팩트」 탭에 저장되므로, 어느 대화에서든 다시 찾을 수 있습니다.[^artifacts]

**고칠 곳만 짚어서 고치기.** 문서 아티팩트에서 바꿀 글자를 마우스로 선택하고 「Claude로 편집」(Edit with Claude)을 누르세요. 그다음 어떻게 바꿀지 적으면 됩니다.[^artifacts] 어느 부분인지 말로 설명할 필요가 없습니다.

:::

**다른 방향으로 다시 해 보기.** 앞에서 보낸 메시지를 고쳐 다시 보내면 대화가 다른 갈래로 이어집니다. 같은 대화에서 또 하나의 버전이 생기는 셈입니다. 새 갈래에도 아티팩트가 따로 생기므로 전에 만든 것을 잃지 않습니다.[^artifacts]
예를 들어 "격식 있게 써 줘"라고 보냈던 메시지를 "친근하게 써 줘"로 고쳐 보내 보세요. 격식 있는 안내문도 그대로 남아 있습니다.

**파일로 내보내기.** 「내보내기」(Export)를 누르면 다른 프로그램에서 열 수 있는 파일로 받을 수 있습니다.[^artifacts]

| 만든 것 | 내보낼 수 있는 형식 |
|---|---|
| 문서 | Word, PDF, Markdown, Google 문서 |
| 발표 자료 | PowerPoint, PDF, Google 프레젠테이션 |

다음 두 가지도 알아 두세요.[^artifacts]

- **오류가 나면 「Claude로 수정 시도」를 눌러 보세요.** 다만 반드시 고쳐지는 것은 아닙니다.
- **휴대폰 앱에서는 요청하고, 보고, 고칠 수 있습니다.** 공유 설정은 웹이나 데스크톱 앱에서 바꿉니다.

::: details 회사 요금제와 예전 아티팩트 (눌러서 펼치기)
- **애니메이션**은 MP4 동영상으로 내보낼 수 있습니다. Team·Enterprise 전용 베타입니다.[^artifacts]
- **2026년 9월 16일 전에 만든 것은 「레거시 아티팩트」입니다.** 계속 쓸 수는 있지만, 같은 방식으로 새로 만들 수는 없습니다.[^artifacts]
:::

<Quiz id="ch204-artifacts" />

## 아티팩트 공유하기

안내문을 다듬었으니 모임 회원에게 링크를 보내려 합니다. 링크만 누르면 누구나 읽을 수 있을까요?

아티팩트는 처음에는 나만 볼 수 있습니다. 「공유」에서 누가 볼 수 있게 할지 골라야 해요.

여기서 한 가지 더 확인할 것이 있습니다. 받는 사람에게도 Claude 계정이 있어야 합니다. 공유 설정을 바꿨더라도 계정이 없는 사람은 열 수 없어요.

먼저 회원들이 Claude를 쓰는지 물어보세요. 계정이 없다면 안내문을 파일로 내려받아 전해도 됩니다.

**아티팩트 링크를 보내기 전에는, 받는 사람에게 Claude 계정이 있는지 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

아티팩트는 **처음에는 나만 볼 수 있습니다.** 직접 공유하기 전에는 다른 사람에게 보이지 않습니다.[^share]

:::

1. 아티팩트를 열고 「공유」를 누릅니다.
2. 누가 볼 수 있게 할지 고릅니다. Pro·Max 요금제에서는 「본인만」과 「링크가 있는 누구나」 중에서 고릅니다. 무료 요금제는 선택지가 다를 수 있으니, 내 화면의 「공유」 창에 나오는 항목을 따르세요.
3. 링크를 복사해 보냅니다.

![아티팩트 「공유」를 누르면 열리는 「이 아티팩트 공유」 창. ① 오른쪽 위 「공유」 버튼, ② 이메일 주소를 넣는 칸, ③ 「일반 액세스」의 「나만」 버튼, ④ 펼친 목록의 「초대받은 사람만」과 「링크가 있는 모든 사용자」에 빨간 번호가 붙어 있다](assets/shot-18-artifact-share-marked.png)

새 화면(Ultra 요금제)입니다. 이름, 이메일, 아티팩트 제목은 예시로 바꿨습니다. **빨간 번호는 아래 목록의 번호와 같습니다.**

- ① **「공유」**: 이 창을 엽니다.[^screen-share]
- ② **이메일 칸**: 특정 사람에게만 보여 주려면 이메일 주소를 넣습니다.[^screen-share]
- ③ **「일반 액세스」**: 처음에는 「나만」으로 되어 있습니다. 누르면 다른 항목을 고를 수 있습니다.[^screen-share]
- ④ **선택지**: 「초대받은 사람만」과 「링크가 있는 모든 사용자」입니다. 링크로 연 사람은 볼 수만 있고 고칠 수는 없습니다.[^screen-share]

이 화면의 이름은 도움말에 나오는 「본인만」·「링크가 있는 누구나」와 다릅니다. 내 화면에 보이는 이름을 따르세요.

권한은 세 단계로 나뉩니다. 아티팩트 종류에 따라 일부만 고를 수 있습니다.[^share]

| 권한 | 할 수 있는 일 |
|---|---|
| 「볼 수 있음」 | 열어 보기, 댓글 읽기 |
| 「댓글 작성자」 | 위에 더해 댓글 달기, 파일 받기 |
| 「편집 가능」 | 위에 더해 고치기 |

공유할 때는 다음을 기억하세요.[^share]

- **여는 사람도 Claude 계정이 있어야 합니다.** 계정이 없으면 링크를 받아도 열 수 없습니다. 대화 공개 링크(3장)와 다른 점입니다.
- **공유를 멈추려면** 「공유」에서 「본인만」으로 바꾸세요(Pro·Max).
- **다른 사람이 보낸 아티팩트는 모르는 사람이 보낸 파일처럼 다루세요.**

::: details 무료 요금제라면 (눌러서 펼치기)
무료 요금제에서 「링크가 있는 누구나」로 공유할 수 있는지는 도움말마다 다르게 적혀 있습니다. 그래서 이 가이드에서는 내 화면에 보이는 선택지를 따르도록 안내합니다.
:::

<Quiz id="ch204-share" />

## 눈으로 보는 답 — 카드·되묻기·도표

모임에서 김장 봉사를 준비합니다. 할 일을 글로 읽으니 어떤 순서로 움직일지 헷갈려서, 흐름도로 그려 달라고 부탁했어요.

대화 안에 흐름도가 그려졌어요. 다음 모임에서도 꺼내 보고 싶은데, 이런 그림은 따로 저장되지 않는 임시 그림입니다.

그림에 마우스를 올려 복사하거나 내려받는 메뉴가 있는지 보세요. 아티팩트로 저장하는 메뉴가 보이면 그것을 써도 됩니다. 화면에 메뉴가 없다면 화면 캡처로 남겨 두세요.

**대화 안에 나온 도표를 나중에도 쓰려면, 따로 저장해 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude는 질문에 따라 글 대신 **카드나 도표로** 답하기도 합니다. 따로 켤 필요는 없습니다. 어떤 모양으로 답할지 Claude가 판단하므로 평소처럼 물어보면 됩니다.[^visual]

:::

### 날씨·요리 카드

날씨나 요리법을 물으면 카드 모양으로 답할 수 있습니다.[^visual] "오늘 서울 날씨 어때?"나 "된장찌개 끓이는 법 알려 줘"라고 물어보세요.

- 요리 카드에서는 몇 인분인지와 단위를 바꿀 수 있습니다.[^visual]
- 날씨 카드는 웹·데스크톱에서만 보이고, 휴대폰에서는 글로 나옵니다.[^visual]
- 카드가 나오려면 웹 검색이 켜져 있어야 합니다. 새 화면에는 웹 검색 스위치가 없으며, Claude가 필요할 때 알아서 검색합니다.[^visual][^new][^old-search]

### 골라서 답하기

Claude가 되물을 때 객관식, 여러 개 고르기, 순위 매기기 같은 선택지를 보여 줄 수 있습니다. 선택지를 눌러 답해도 되고, 글로 답해도 됩니다.[^visual]

### 도표와 차트

설명을 그림으로 보고 싶으면 그렇게 부탁해 보세요. 흐름도, 차트, 직접 눌러 볼 수 있는 그림을 대화 안에 그려 줍니다. 이 기능을 **맞춤 시각화**(Custom visuals)라고 합니다. 베타(정식 출시 전 시험 중인 기능)이며, 웹과 데스크톱 앱에서 쓸 수 있습니다.[^custom]
「설정 > 기능」에는 ③ 「채팅 내 시각화」 스위치도 있습니다. 설명에는 "Claude가 대화 중에 바로 인터랙티브 시각화, 차트, 다이어그램을 생성할 수 있도록 허용합니다"라고 적혀 있습니다.[^screen]

아래 프롬프트로 직접 부탁해 보세요.

```
김장하는 순서를 배추 절이기부터 김치통에 담기까지 단계별 흐름도로 그려 줘.
```

![대화 안에 그려진 김장 흐름도. 배추 절이기 → 배추 씻기 줄과 양념 재료 손질 → 양념 버무리기 줄이 가운데 「배춧잎 사이에 속 넣기」에서 만나고, 마지막이 「김치통에 담기」다](assets/shot-16-custom-visual.png)

*위 프롬프트를 시크릿 채팅에서 보낸 화면입니다. 그림에 마우스를 올려도 「이미지로 복사」「아티팩트로 저장」 메뉴는 보이지 않았습니다.*[^screen-design]

::: details 자세히 읽기 (눌러서 펼치기)

맞춤 시각화는 화이트보드에 그린 그림처럼 **따로 저장되지 않는 임시 그림**입니다.[^custom]
도움말에서는 그림을 남겨 두는 방법으로 아래 세 메뉴를 안내합니다. 다만 화면에 따라 메뉴가 보이지 않을 수 있으며, 위 화면에도 없었습니다.[^custom][^screen-design]

- 「이미지로 복사」: 그림으로 복사해 메모나 발표 자료에 붙입니다.
- 「다운로드」: .svg나 .html 파일로 받습니다.
- 「아티팩트로 저장」: 아티팩트로 바꿔 계속 고칩니다.

그림에 마우스를 올려 메뉴가 보이는지 확인해 보세요. 보이면 써 보고, 없다면 남겨 두고 싶은 그림을 화면 캡처로 저장하세요.

:::

맞춤 시각화는 휴대폰 앱(iPhone·Android)에서는 보이지 않습니다.[^custom]

<Quiz id="ch204-visuals" />

## 사진·일러스트는 만들지 않는다

독서 모임 안내문에 고양이 그림을 넣고 싶어졌습니다. 앞에서 흐름도를 그려 줬으니, 고양이도 그려 줄 수 있을까요?

둘 다 그림처럼 보이지만 Claude가 할 수 있는 일은 다릅니다. 순서를 보여 주는 도표나 숫자를 비교하는 차트는 만듭니다. 사진이나 일러스트는 만들지 않아요.

사진을 올려 무엇이 보이는지 설명해 달라고 할 수는 있습니다. 이미 있는 사진을 읽는 것과 새 그림을 만드는 것은 다른 일이에요.

**Claude에게는 도표와 차트를 부탁하고, 사진이나 일러스트는 그림을 만드는 다른 서비스를 쓰세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Claude는 이미지를 생성하는 AI처럼 **사진이나 일러스트를 만들지는 않습니다.**[^images] "바닷가에서 웃는 강아지 그림"을 부탁해도, 그림을 만드는 AI와 같은 결과를 기대하기는 어렵습니다.

대신 다음과 같은 일은 할 수 있습니다.

- **도표와 차트**는 만듭니다. 앞 절에서 본 맞춤 시각화입니다.[^images] 숫자로 그린 차트는 PNG 그림 파일로도 받을 수 있습니다.[^create]
- **올린 사진을 보고 설명할 수 있습니다.** 영수증 사진에 적힌 내용을 표로 정리하는 일도 여기에 들어갑니다.[^images]

:::

아쉬운 예와 나은 예를 비교해 보세요.

- **아쉬운 예**: "우리 가게 홍보용 귀여운 고양이 그림 그려 줘."
- **나은 예**: "우리 가게 지난 6개월 매출을 막대그래프로 그려 줘."

::: details 자세히 읽기 (눌러서 펼치기)

앞에서는 그림을 만드는 AI가 맡을 일러스트를 요청했고, 뒤에서는 Claude가 만들 수 있는 차트를 요청했습니다. 사진이나 일러스트가 꼭 필요하면 그림을 만드는 다른 서비스를 쓰세요. 예를 들어 ChatGPT는 그림을 만듭니다([ChatGPT 4장](../11-chatgpt/04-files-images.md)).

:::

<Quiz id="ch204-images" />

## Claude Docs — 함께 쓰는 문서

독서 모임 안내문이 쌓여서 예전 문서부터 지우려 합니다. 다음 달에 비슷한 안내문을 쓸 때 다시 참고할지도 모르겠네요.

일단 지웠다가 휴지통에서 꺼내면 되지 않을까요? Claude의 문서에는 휴지통이 없습니다. 삭제하면 되돌릴 수 없어요.

앞에서 만든 문서 아티팩트를 Claude Docs라고 부릅니다. Claude와도, 다른 사람과도 함께 고칠 수 있는 문서예요.

남길지 망설여진다면 「내보내기」로 Word나 PDF 파일을 먼저 받아 두세요.

**나중에 다시 볼지도 모르는 문서는, 지우기 전에 파일로 받아 두세요.**

**Claude Docs**는 Claude와도, 다른 사람과도 함께 고칠 수 있는 문서입니다. Claude는 궁금한 점을 먼저 물어본 뒤 눈앞에서 초안을 쓰고, 왜 그렇게 썼는지 댓글로 남깁니다.[^docs]
무료 요금제를 포함한 모든 요금제에서 쓸 수 있고, 처음부터 켜져 있습니다.[^docs] 만든 문서는 「아티팩트」 탭에 저장됩니다.

앞 절의 문서 아티팩트와 별개인 기능은 아닙니다. 아티팩트 가운데 「문서」를 Claude Docs라고 부릅니다. 그래서 만드는 곳(「출력」 → 「문서」)과 저장되는 곳(「아티팩트」 탭), 내보낼 수 있는 형식이 같습니다.[^docs][^artifacts] 여기서는 문서를 함께 고치는 방법을 조금 더 살펴봅니다.

다음 방법 가운데 하나로 시작하세요.[^docs]

- 대화에서 문서를 만들어 달라고 합니다.
- 메시지 맨 앞에 `/docs`를 씁니다.
- 입력창 「출력」 → 「문서」를 고릅니다.

요청할 때는 **무엇에 쓸 문서인지, 누가 읽는지, 무엇을 다룰지**를 알려 주세요.[^docs]

- **아쉬운 예**: "가족 여행 계획 문서 써 줘."
- **나은 예**: 아래처럼 용도·독자·내용을 넣습니다.

```
/docs 12월 가족 제주 여행 계획 문서를 만들어 줘.
용도: 가족 단체방에 올려서 의견을 모으려고 해.
읽는 사람: 부모님과 형제 가족, 모두 8명.
다룰 내용: 2박 3일 일정, 숙소 후보 두 곳, 예상 경비, 각자 준비할 것.
```

::: details 자세히 읽기 (눌러서 펼치기)

나은 예에는 무엇에 쓸지, 누가 읽을지, 무엇을 넣을지가 모두 들어 있어 원하는 문서가 어떤 것인지 분명합니다.[^docs]

:::

문서를 다룰 때는 다음을 기억하세요.[^docs]

- **고쳐 달라고 할 때는 댓글에서 `@Claude`를 부르세요.** 고친 뒤에는 이유도 설명해 줍니다.
- **「내보내기」를 누르면 Word, PDF, Markdown, Google 문서로 받을 수 있습니다.**
- **문서 속 차트는 저절로 바뀌지 않습니다.** 숫자가 바뀌면 다시 불러 달라고 하세요.
- **삭제하면 되돌릴 수 없습니다.** 휴지통이 없으니, 지우기 전에 내보내기로 받아 두세요.

<Quiz id="ch204-docs" />

## Google 문서·시트·슬라이드 안에서 쓰기

모임 회비를 Google 시트에 적어 두었습니다. Pro 이상 유료 요금제에서 확장 프로그램을 설치하면 시트 안에서도 Claude를 쓸 수 있어요. 그렇게 합계를 넣어 달라고 했는데, 다른 칸까지 바뀌었다면 어떻게 할까요?

기억을 더듬어 한 칸씩 고치기 전에 「파일 > 버전 기록」을 열어 보세요. Claude가 고친 내용도 내 이름으로 기록되므로 이전 버전으로 되돌릴 수 있습니다.

처음 쓸 때는 고치기 전에 확인을 받는 기본 설정을 유지해 보세요. 바꾸려는 내용을 하나씩 확인하면 뜻밖의 수정을 알아채기 쉽습니다.

**Google 시트에서 원치 않는 칸이 바뀌면, 버전 기록에서 이전 상태로 되돌리세요.**

이미 Google 문서나 시트로 일하고 있다면 그 파일 안에서 Claude를 쓸 수도 있습니다. **Claude for Google Workspace**라는 확장 프로그램을 설치하면 Google 문서·시트·슬라이드에 Claude 칸(사이드바)이 생깁니다. 베타이며, Pro 이상 유료 요금제에서 쓸 수 있습니다.[^gws]

1. Google Workspace Marketplace(구글 앱 장터)에서 Claude를 설치합니다. 한 번 설치하면 문서·시트·슬라이드에서 모두 쓸 수 있습니다.
2. 파일을 열고 「확장 프로그램 > Claude > Claude 열기」를 누릅니다.

<!-- 스크린샷 필요: Google 시트 오른쪽에 Claude 사이드바가 열린 화면 (예시 시트) -->

```
이 시트 B열의 금액을 모두 더해서 맨 아래 칸에 합계를 넣어 줘. 다른 칸은 건드리지 마.
```

사용할 때는 다음을 알아 두세요.[^gws]

- **지금 열려 있는 파일만 읽습니다.**
- **처음에는 고치기 전에 물어봅니다.** 기본 모드가 「편집 전에 묻기」입니다. 「모든 편집 수락」으로 바꿀 수도 있지만, 처음에는 하나씩 확인해 보세요.
- **고친 내용은 내 이름으로 버전 기록에 남습니다.** 마음에 들지 않으면 「파일 > 버전 기록」에서 이전 버전으로 되돌리세요.

::: details 안 되는 것과 주의할 것 (눌러서 펼치기)
- **파일을 공유하거나 권한을 바꾸지는 못합니다.** 부탁해도 할 수 없습니다.[^gws]
- **Word·Excel·PowerPoint 파일에서는 안 됩니다.** 먼저 Google 형식으로 바꾸세요.[^gws]
- **작업 중에는 Claude 칸을 닫지 마세요.** 닫으면 하던 일이 멈춥니다. 한 번에 작업할 수 있는 시간은 6분까지이니 큰 일은 나눠서 맡기세요.[^gws]
- **Chrome, Edge, Safari에서 쓸 수 있습니다.** Firefox에서는 안 됩니다.[^gws]
:::

<Quiz id="ch204-google" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Meet Claude Slides, Claude Design and Claude Docs](https://www.youtube.com/watch?v=To5nrYqvR44)** · Claude · 발표 자료·홍보용 이미지·한 쪽짜리 문서를 대화 안에서 만드는 모습을 보고 싶은 분 (2026년 9월, 2분)

<YouTube id="To5nrYqvR44" title="Meet Claude Slides, Claude Design and Claude Docs" />

## 직접 해 보기

1. 집에 있는 영수증을 찍어 「+」 → 「파일 업로드 또는 추가」로 올리고 "적힌 내용을 표로 정리해 줘"라고 요청해 보세요. 이름·카드번호는 가리세요.
2. 위의 생활비 Excel 표를 만들어 달라고 한 뒤 내려받으세요. 숫자 몇 개를 넣고 합계가 맞게 바뀌는지 확인해 보세요.
3. 독서 모임 안내문을 아티팩트로 만들고 날짜를 바꿔 달라고 해 보세요. 문서 아티팩트로 열렸다면 날짜 부분을 선택해 「Claude로 편집」을 눌러 보세요.
4. "김장 순서를 흐름도로 그려 줘"라고 보내 대화 안에 흐름도가 그려지는지 확인하세요. 그림에 「아티팩트로 저장」 메뉴가 보이면 눌러 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 예시 파일 minutes-last-meeting.txt를 올리고 "정한 것·할 일·아직 못 정한 것을 표로 나눠 줘. 할 일에는 담당과 기한을 적고, 기한이 없는 일은 「기한 미정」이라고 적어 줘"라고 보내세요. 3번의 안내문은 memo-next-month.txt의 내용으로 만들어 보세요.

## 정리

- 「+」 → 「파일 업로드 또는 추가」로 사진·문서·표를 올립니다. 한 대화에 20개, PDF는 1,000쪽까지 올릴 수 있습니다.
- PDF는 100쪽까지 그림도 읽고, 그 뒤는 글자만 읽습니다. PDF가 아닌 문서는 글자만 읽습니다.
- Excel·Word·PowerPoint·PDF 파일을 만들어 받을 수 있습니다. 「코드 실행 및 파일 생성」이 켜져 있어야 하며, 사용량이 더 많이 듭니다.
- 아티팩트는 대화 옆에 열리는 결과물입니다. 「아티팩트」 탭에 모이며, 「Claude로 편집」으로 고치고 「내보내기」로 파일을 받습니다.
- 아티팩트는 처음에는 나만 볼 수 있습니다. 공유받은 사람도 Claude 계정이 있어야 열 수 있습니다.
- 맞춤 시각화는 저장되지 않는 임시 그림입니다. 남겨 두려면 복사하거나 다운로드하거나 아티팩트로 저장합니다.
- Claude는 사진·일러스트는 만들지 않지만, 도표와 차트는 만듭니다.
- Claude Docs는 용도·독자·내용을 넣어 요청하세요. 삭제하면 되돌릴 수 없습니다.
- Google 문서 안에서도 쓸 수 있습니다(Pro 이상 베타). 고친 내용은 버전 기록에서 되돌릴 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Upload | 업로드 | 내 기기의 파일을 서비스에 올리는 것 |
| Artifact | 아티팩트 | 대화 옆에 열리는, 다른 사람에게 보여 줄 만한 결과물 |
| Template | 템플릿 | 문서·발표 자료를 만들 때 쓰는 틀 |
| Export | 익스포트 (내보내기) | 다른 프로그램에서 열 수 있는 파일로 받는 것 |
| Custom visuals | 커스텀 비주얼 (맞춤 시각화) | 대화 안에 그려 주는 도표·차트 |
| Beta | 베타 | 정식으로 내놓기 전 시험 중인 기능 |
| Claude Docs | 클로드 독스 | Claude나 다른 사람과 함께 고치는 문서 |
| Extension | 익스텐션 (확장 프로그램) | 다른 프로그램에 기능을 더하는 작은 프로그램 |
| Version history | 버전 히스토리 (버전 기록) | 파일이 어떻게 바뀌었는지 남겨 둔 기록 |

<ChapterDone :chapter="204" />

다음 장: [5장. 기억과 맞춤 설정](05-memory.md)

[^screen]: Claude 웹 화면(무료 요금제, 한국어)에서 직접 확인. "파일 업로드 또는 추가" / "코드 실행 및 파일 생성" / "코드 실행 및 파일 생성에 필요" / "Skills 사용에 필요합니다" / "채팅 내 시각화" / "새로운 무언가 만들기" (확인일 2026-10-26)
[^upload]: Anthropic 도움말, 「Upload files to Claude」. "Claude can work with the following document types:" / "Note: You must enable code execution and file creation in your account to upload XLSX files." / "Claude supports the following image formats:" / "Click the "+" button in the lower left corner of the chat box" / "You can also copy images and paste them from your clipboard into Claude." / "File size: 500MB per file" / "Number of files: Up to 20 files per chat" / "You can't upload PDFs over 1000 pages." / "For PDFs from 101 to 1000 pages, Claude processes text only and doesn't analyze visual elements." / "Claude extracts text only from these files. If they contain embedded images, Claude won't be able to read or interpret them." / "For images: Use images that are 1000x1000 pixels or larger." / "use the PDF page numbers as shown in your PDF viewer, not the page numbers printed on the document itself." https://support.claude.com/en/articles/8241126 (확인일 2026-10-26)
[^create]: Anthropic 도움말, 「Create and edit files with Claude」. "Code execution and file creation is available to all Claude users (Free, Pro, Max, Team, and Enterprise) on the web, Claude Desktop, and Claude Mobile." / "Code execution and file creation is enabled by default" / "Be specific in your requests—describe the structure, content, and formatting you want." / "Enable file creation from Settings > Capabilities by toggling Code execution and file creation (called Create and edit files in the updated Settings layout) on." / "You can download the files Claude creates or save them directly to Google Drive." / "Claude can create data visualizations in image files like PNG." / "The maximum file size is 30MB per file for both uploads and downloads." / "Note that creating files will use more of your limit compared to normal chats with Claude." / "we recommend you monitor Claude while using the feature and stop it if you see it using or accessing data unexpectedly." https://support.claude.com/en/articles/12111783 (확인일 2026-10-26)
[^new]: Anthropic 도움말, 「Claude Cowork and chat are one Claude」. "Claude can create documents, spreadsheets with working formulas, and presentations you can open in PowerPoint." / "Web search: There's no web search toggle. Claude searches the web when it helps." https://support.claude.com/en/articles/16761823 (확인일 2026-10-26)
[^math]: Anthropic 도움말, 「How does Claude handle mathematical equations and calculations?」. "complex or mission-critical calculations should be verified using specialized mathematical software or manual methods." https://support.claude.com/en/articles/10366421 (확인일 2026-10-26)
[^artifacts]: Anthropic 도움말, 「What are artifacts and how do I use them?」. "It opens beside your conversation, and you can edit it, come back to it, and share it with others." / "Artifacts are available on Free, Pro, Max, Team, and Enterprise plans" / "Important: Artifacts require Cloud code execution and file creation (called Create and edit files in the updated Settings layout) to be turned on in Settings > Capabilities (Free, Pro, Max)" / "Ask for one in any chat, select "Output" in the message box and choose a template, or pick one in the Artifacts tab." / "Everything you make is saved to the Artifacts tab in your Claude sidebar, so you can find it again from any conversation." / "highlight the text you want changed, click "Edit with Claude," and type your request." / "Edit an earlier message to create a different version of the chat, with its own artifacts" / "Docs export to Word, PDF, Markdown, and Google Docs." / "Export the result as an MP4 video. Available on Team and Enterprise plans." / "Claude will attempt to fix the error, but success isn't guaranteed." / "To change sharing settings, use Claude on the web or Claude Desktop." / "Note: Legacy artifacts are artifacts made in a chat before September 16, 2026." https://support.claude.com/en/articles/17153992 (확인일 2026-10-26)
[^share]: Anthropic 도움말, 「Share artifacts」. "Artifacts start private to you. Nothing is shared until you share it." / "Open the artifact and click "Share."" / "Pro and Max plans: "Only you" or "Anyone with the link."" / "Everything in Commenter, plus make changes." / "Everyone needs a Claude account. People without one can't open a shared artifact, even with the link." / "choose "Only you" (Pro and Max) or "Only people invited" (Team and Enterprise)." / "Treat someone else's artifact the way you'd treat a file from an unknown sender." https://support.claude.com/en/articles/9547008 (확인일 2026-10-26)
[^screen-share]: Claude 웹 화면(Ultra 요금제, 한국어, 새 화면)에서 직접 확인(2026-12-07). 「이 아티팩트 공유」 창: "이메일 주소를 쉼표로 구분하여 추가하세요" / "일반 액세스" / "나만" / "초대받은 사람만" / "링크가 있는 모든 사용자" / "링크가 있는 사람은 볼 수 있지만 편집할 수는 없습니다."
[^visual]: Anthropic 도움말, 「Visual and interactive content」. "Data display widgets (weather and recipes) require web search to be enabled." / "On mobile (iOS and Android), Claude provides weather information as text in the conversation." / "change the number of servings or the units of measurement, or click “Get cooking” to launch a step-by-step interface" / "Claude may present interactive options you can click or tap — like multiple choice questions, multi-select options, or a ranking interface." / "Claude decides when a visual response is appropriate based on your question. Just ask naturally." https://support.claude.com/en/articles/13641943 (확인일 2026-10-26)
[^custom]: Anthropic 도움말, 「Custom visuals in chat and Cowork」. "Note: Custom visuals are currently in beta and available to all Claude users on web and desktop, in both chat and Cowork." / "Custom visuals are ephemeral by default." / "Download — save the visual as an .svg or .html file." / "They don’t render on Claude for iOS or Claude for Android." https://support.claude.com/en/articles/13979539 (확인일 2026-10-26)
[^images]: Anthropic 도움말, 「Can Claude produce images?」. "Claude doesn’t generate photos or illustrations the way image-generation tools do." / "These are generated using HTML and SVG—so you can interact with them, ask follow-up questions, and have Claude adjust them as you go." / "Claude can also view and analyze images you upload." https://support.claude.com/en/articles/9002504 (확인일 2026-10-26)
[^docs]: Anthropic 도움말, 「Get started with Claude Docs」. "Claude drafts it in front of you, asks clarifying questions up front, and leaves comments explaining its choices." / "Claude Docs is available on Free, Pro, Max, Team, and Enterprise plans, and it's on by default." / "You can also start your request with /docs, or by selecting “Output” then “Docs” from the message box." / "A good request says what the doc is for, who will read it, and what it should cover." / "To ask Claude for an edit, mention @Claude in a comment." / "To export a doc, click "Export" and choose a format:" / "Charts and diagrams don't update on their own" / "Deleting a doc is permanent. There's no trash" https://support.claude.com/en/articles/16923645 (확인일 2026-10-26)
[^gws]: Anthropic 도움말, 「Use Claude in Google Docs, Sheets, and Slides」. "Claude for Google Workspace is available in beta for Pro, Max, Team, and Enterprise plans." / "One install covers Docs, Sheets, and Slides." / "Open a Google Docs, Sheets, or Slides file and go to Extensions > Claude > 'Open Claude'" / "Claude reads the file you have open, and only that file" / "Ask before edits (default)" / "Google records them under your name, so they appear in File, Version history like any edit you make yourself." / "Claude cannot share the file, give anyone access, or change who owns it." / "Google doesn’t support extensions in Word, Excel, or PowerPoint files" / "Keep the sidebar open while Claude is working. Closing it stops the current task." / "A single long operation can run for up to six minutes before Google stops it." / "Use Chrome, Edge, or Safari. Firefox is not supported in this beta" https://support.claude.com/en/articles/16951679 (확인일 2026-10-26)
[^academy-artifacts]: Claude Academy 「Claude 101」 강의 「Creating with artifacts」. "The practical difference: an artifact opens and updates right in Claude and is shared by link, while file creation hands you a file to download and open in other apps." / "If you want to ensure Claude creates an artifact, just say so: "Create this as an artifact."" / "Ask for the deliverable, not just the content." / "Describe the end user." / "The best artifacts come at the end of a conversation, when Claude already understands the problem." https://academy.claude.com/courses/claude-101/creating-with-artifacts (확인일 2026-10-26)
[^upload-name]: 도움말에는 ① 메뉴 이름이 「파일 또는 사진 추가」(Add files or photos)로 적혀 있습니다. 화면에 따라 다를 수 있습니다.
[^create-name]: 도움말은 새 설정 화면에서는 이름이 「파일 생성 및 편집」(Create and edit files)이라고 적습니다. 화면에 따라 다를 수 있습니다.
[^old-search]: 옛 화면이라면 웹 검색 스위치를 켜 두세요([6장](06-search.md)).
[^screen-design]: 이 절의 안내문 프롬프트와 김장 흐름도 프롬프트를 보내 직접 확인. 시크릿 채팅에서는 "Claude Docs는 시크릿 모드 대화에서는 만들 수 없어서(문서가 계정에 남기 때문입니다)"라며 안내문을 대화에 글로 적어 줬고, 일반 대화에서는 「Claude Design · 나만」 아티팩트가 오른쪽 칸에 열렸다. 처음 프롬프트의 「11월 15일 토요일」은 실제로는 일요일이라고 Claude가 짚어, 이 가이드의 예시 날짜를 11월 14일 토요일로 고쳤다. 흐름도는 시크릿 채팅에서도 그려졌다 (확인일 2026-10-28, 웹, 무료(Free) 요금제)
