# 8장. 개인정보와 데이터 관리 — 내 대화가 어디에 쓰이는지 정하기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: ChatGPT에 보낸 대화는 OpenAI의 컴퓨터(서버)에 저장됩니다. 설정에 따라 AI를 개선하는 학습에도 쓰일 수 있습니다.
> 「설정 > 데이터 관리」 한 화면에서 학습 허용 여부, 공유 링크, 보관·삭제, 내보내기를 모두 정할 수 있습니다.

화면은 2026년 10월 웹(Plus 요금제) 기준입니다. 무료 요금제나 휴대폰 앱에서는 메뉴 위치가 조금 다를 수 있습니다.

**무엇을 넣지 말아야 하는지**는 어느 AI를 쓰든 같습니다. [1단계 9장 「넣지 말아야 할 것」](../00-common/09-safety.md#넣지-말아야-할-것)에서 이미 다뤘으니, 이 장에서는 **이미 넣은 대화를 ChatGPT에서 어떻게 관리하는지** 알아보겠습니다.

독서 모임을 준비하며 ChatGPT에 책 이야기와 일정 메모를 남겼습니다. 모임이 끝나고 나니 대화는 쌓였고, 다른 사람에게 보낸 링크도 떠오릅니다. 다음 모임을 준비하기 전에, 남길 것과 정리할 것을 한 번 살펴볼까요?

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 데이터 관리 화면 둘러보기

독서 모임이 끝나서 대화를 정리하려고 합니다. 예전에 보낸 공유 링크도 지우고, 남겨 둘 기록은 파일로 받고 싶어요.

이 일을 하려면 메뉴를 하나씩 찾아다녀야 할까요?

먼저 계정 이름을 눌러 「설정」을 열어 보세요. 그 안의 「데이터 관리」에 대화를 관리하는 항목들이 모여 있습니다. 내 대화를 AI 학습에 써도 되는지 정하는 스위치도 여기 있어요.

한꺼번에 모두 바꿀 필요는 없습니다. 아래 그림에서 지금 필요한 항목부터 찾아보세요.

**대화를 어떻게 쓸지 정하고 정리하려면, 「설정 > 데이터 관리」부터 여세요.**

::: details 자세히 읽기 (눌러서 펼치기)

왼쪽 아래 계정 이름을 눌러 「설정」을 여세요. 설정 화면 왼쪽 목록의 맨 아래쪽에 있는 「데이터 관리」를 누릅니다.[^data-name]

:::

![설정 화면에서 「데이터 관리」를 연 모습. 오른쪽 목록 위에서부터 「공유 링크」, 「모델 개선을 위한 데이터 학습 허용」 스위치, 「위치」, 「Work 네트워크 액세스」, 「ChatGPT Work 재설정」, 「앱과 공유되는 정보」, 「보관된 채팅」, 「모든 채팅 보관하기」, 「모든 채팅 삭제」, 「데이터 내보내기」, 「쿠키 설정」이 차례로 있다](assets/shot-07-data-controls-marked.png)

그림의 빨간 번호와 아래 표의 번호를 맞춰 보면 각 항목을 쉽게 찾을 수 있습니다.

| 번호 | 항목 | 하는 일 | 이 장에서 |
|---|---|---|---|
| ① | 「공유 링크」 「관리」 | 내가 만든 대화 공유 링크를 모아 보고 지운다 | [공유 링크](#공유-링크-관리하기) |
| ② | 「모델 개선을 위한 데이터 학습 허용」 | 내 채팅을 학습에 쓰게 할지 정한다 | [학습 끄기](#학습에-쓰이지-않게-하기) |
| ③ | 「위치」 「켜기」 | 기기 위치를 지역 맞춤 추천·날씨 등에 쓰게 한다 | 아래 설명 |
| ④ | 「Work 네트워크 액세스」·「ChatGPT Work 재설정」 | Work 기능을 설정한다 | 아래 설명 |
| ⑤ | 「앱과 공유되는 정보」 「관리」 | 연결한 앱(플러그인)과 나누는 정보를 관리한다 | [7장](07-projects-plugins.md) |
| ⑥ | 「보관된 채팅」·「모든 채팅 보관하기」·「모든 채팅 삭제」 | 대화를 숨기거나 한꺼번에 지운다 | [보관과 삭제](#보관과-전체-삭제) |
| ⑦ | 「데이터 내보내기」 「내보내기」 | 내 대화 기록 전체를 파일로 받는다 | [내보내기](#데이터-내보내기) |
| ⑧ | 「쿠키 설정」 「관리」 | 브라우저에 남는 작은 기록인 쿠키를 설정한다 | — |

**Work 설정**: Work는 긴 작업을 맡겨 완성된 결과물을 받는 기능입니다([7장](07-projects-plugins.md#chat과-work의-차이)). ④의 두 설정은 이 가이드에서 따로 다루지 않습니다. Work를 쓰지 않는다면 그대로 두어도 됩니다.

**위치**: 기기 위치 공유는 처음에는 꺼져 있습니다.[^search] 켜지 않아도 ChatGPT는 인터넷 접속 주소(IP 주소)로 대략적인 지역을 알 수 있습니다. "우리 동네 날씨"처럼 우리 동네에 맞는 답이 꼭 필요할 때만 켜도 충분합니다.

<Quiz id="ch108-screen" />

## 학습에 쓰이지 않게 하기

다음 독서 모임의 안내문을 다듬으려고 합니다. ChatGPT의 도움은 받고 싶지만, 내 대화가 다음 AI를 가르치는 자료로 쓰이는 것은 원하지 않아요.

그럴 때는 「모델 개선을 위한 데이터 학습 허용」을 꺼 둘 수 있습니다. 처음 상태는 요금제와 지역에 따라 다를 수 있으니 직접 확인해 보세요.

다만 스위치를 껐다고 대화가 저장되지 않는 것은 아닙니다. 답변에 좋아요나 싫어요로 평가를 보내면, 그 대화 전체가 학습에 쓰일 수도 있어요.

**학습 허용을 꺼도 대화는 저장되며, 답을 평가하면 그 대화가 학습에 쓰일 수 있습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

AI 회사는 사람들의 대화를 모아 다음 AI를 더 똑똑하게 가르치는 데 씁니다. 이것을 **모델 학습**(model training)이라고 합니다. 내 대화를 여기에 쓰게 할지 정하는 스위치가 「모델 개선을 위한 데이터 학습 허용」입니다. 도움말에서는 영어로 Improve the model for everyone(모두를 위한 모델 개선)이라고 부릅니다.

### 처음에 켜져 있을 수 있습니다

이 스위치가 처음에 켜져 있는지 꺼져 있는지는 **요금제와 지역에 따라 다를 수 있습니다.**[^default-on][^controls][^home]
그러니 "나는 꺼져 있겠지" 하고 넘어가지 말고 **직접 열어서 확인**하세요. 위 그림은 스위치를 꺼서 회색으로 보이는 상태입니다.

:::

### 끄는 법

1. 계정 이름 → 「설정」 → 「데이터 관리」를 엽니다.
2. 「모델 개선을 위한 데이터 학습 허용」(이 장 첫 그림 ②) 오른쪽 스위치를 눌러 회색으로 만듭니다. 확인 창이 뜨면 「완료」를 누릅니다.

로그인한 상태에서 바꾸면 휴대폰 앱을 포함해 **같은 계정으로 로그인한 모든 기기**에 적용됩니다. 로그인하지 않은 상태에서 바꾸면 **그 브라우저에만** 저장됩니다.[^controls]

### 꺼도 달라지지 않는 것

이 스위치를 끄면 어디까지 달라질까요? 흔히 헷갈리는 네 가지를 살펴보겠습니다.

- **끄면 대화 기록이 사라질까?** 아닙니다. 기록은 옆 메뉴에 그대로 남습니다.
- **끄면 어떤 대화도 학습에 안 쓰일까?** 그렇지 않습니다. 답변 아래 좋아요·싫어요 버튼 등으로 피드백(feedback, 답이 좋았는지 알려 주는 평가)을 보내면 그 대화 전체가 학습에 쓰일 수 있습니다.
- **끄면 저장도 안 될까?** 아닙니다. 학습에 쓰이지 않을 뿐, 대화는 서버에 저장됩니다. 지우고 싶다면 아래 [보관과 전체 삭제](#보관과-전체-삭제)를 보세요.
- **켜 두면 연결한 Google 앱 자료도 학습에 쓰일까?** 아닙니다. 도움말에 따르면 연결한 Google 앱(Gmail·Drive 등)에서 직접 읽어 온 자료는 스위치가 켜져 있어도 학습에 쓰지 않습니다. 다만 피드백(좋아요·싫어요)을 보낸 대화, 직접 복사·붙여 넣기·업로드한 내용, ChatGPT 답에 들어간 내용은 예외입니다.[^google]

> 사용자 지정 지침([5장](05-memory.md))에 적은 내용을 학습에 쓸지도 이 스위치로 정합니다.[^ci] 스위치를 끄면 이 내용도 학습에 쓰이지 않게 할 수 있습니다.

<Quiz id="ch108-training" />

## 공유 링크 관리하기

지난달 독서 모임 대화를 공유 링크로 만들어 단체 대화방에 보냈습니다. 이제 모임이 끝났으니 그 링크도 쓸 일이 없어졌어요.

시간이 지나면 저절로 닫힐까요?

공유 링크에는 만료일이 없습니다. 주소를 가진 사람은 누구나 볼 수 있으니, 모임 사람들만 볼 거라고 생각해서도 안 됩니다.

더 이상 보여 줄 필요가 없다면 「공유 링크」의 「관리」에서 지워 주세요. 예전에 만든 링크도 이곳에서 찾아 정리할 수 있습니다.

**공유를 끝내려면 시간이 지나기를 기다리지 말고, 공유 링크를 직접 지우세요.**

::: details 자세히 읽기 (눌러서 펼치기)

대화를 남에게 보여 주려고 만든 **공유 링크**(share link)는 주소를 가진 사람이면 **누구나** 볼 수 있습니다. 특정 사람만 못 보게 막을 수 없고, 만료일이 없어 저절로 사라지지도 않습니다.[^share]
링크 만드는 법은 [3장](03-chats.md)에서 배웠습니다. 여기서는 **예전에 만든 링크를 정리하는 법**을 알아보겠습니다.

:::

1. 「데이터 관리」에서 「공유 링크」 오른쪽 「관리」를 누릅니다.
2. 목록에서 필요 없는 링크를 하나씩 지우거나, 「모든 공유 링크 삭제」로 한꺼번에 지웁니다.

![「공유 링크」 목록 창. 줄마다 이름·유형·공유 날짜와 휴지통 버튼이 있고, 아래에 빨간 「모든 공유 링크 삭제」가 있다](assets/shot-27-shared-links.png)

*링크 이름은 예시로 바꾼 화면입니다. 줄 끝의 휴지통 버튼으로 하나씩 지울 수 있습니다.*

::: details 자세히 읽기 (눌러서 펼치기)

단체 대화방에 한 번 올린 링크는 어디까지 퍼졌는지 내가 알 수 없습니다. 그래서 링크를 지우는 것이 가장 확실한 회수 방법입니다.

:::

<Quiz id="ch108-share" />

## 보관과 전체 삭제

그동안 나눈 대화로 옆 메뉴가 길어졌습니다. 지난 모임 기록은 당장 볼 일이 없지만, 다음 모임을 준비할 때 다시 찾을 수도 있어요.

이럴 때는 삭제보다 보관이 맞습니다. 보관하면 목록에서는 사라져도 내용은 남고, 나중에 다시 꺼낼 수 있거든요.

삭제는 다릅니다. 지운 대화는 고객 지원팀도 되살리지 못합니다. 「모든 채팅 삭제」를 누르려 한다면, 먼저 「데이터 내보내기」로 기록을 받아 두세요.

**목록만 정리하려면 보관하고, 모두 삭제하기 전에는 기록부터 받아 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

대화를 정리하는 방법에는 보관과 삭제가 있습니다. 어느 쪽이든 대화가 옆 메뉴에서 사라지지만, 내용이 남는지에 차이가 있습니다.[^delete]

:::

| | 보관 (Archive) | 삭제 (Delete) |
|---|---|---|
| 옆 메뉴에서 | 사라진다 | 사라진다 |
| 대화 내용 | **그대로 남고** 채팅 검색에도 나온다 | 30일 안에 OpenAI 시스템에서 영구 삭제되도록 예약된다 |
| 되돌리기 | 「보관된 채팅」에서 보관 취소 | **불가능.** 고객 지원팀도 되살리지 못한다 |

「데이터 관리」에서는 여러 대화를 한꺼번에 정리할 수 있습니다.

- 「보관된 채팅」 「관리」: 보관해 둔 대화 목록을 보고 보관을 취소합니다.
- 「모든 채팅 보관하기」 「모두 보관하기」: 옆 메뉴를 한 번에 비우되, 내용은 남겨 둡니다.
- 「모든 채팅 삭제」 「전체 삭제」: 모든 대화를 지웁니다. **되돌릴 수 없으니**, 누르기 전에 아래 [데이터 내보내기](#데이터-내보내기)로 백업을 받아 두세요.

**채팅을 지워도 남는 것이 있습니다.**

- 대화에 올린 파일 중 **라이브러리**([4장](04-files-images.md))에 따로 저장된 파일은 남습니다.[^delete] 라이브러리에서 따로 지우세요.
- 그 대화에서 생긴 **저장된 메모리**([5장](05-memory.md))도 남습니다.[^memory] 「개인 맞춤 설정」에서 따로 지우세요([5장](05-memory.md)).

처음부터 기록을 남기고 싶지 않다면 **임시 채팅**을 쓰는 편이 간단합니다. 오른쪽 위 「임시 채팅」 버튼으로 시작하면 대화 기록에 남지 않고 모델 학습에도 쓰이지 않습니다. 다만 안전을 위해 사본이 최대 30일 보관될 수 있습니다.[^temp] 자세한 사용법은 [3장](03-chats.md)에 있습니다.

<Quiz id="ch108-delete" />

## 데이터 내보내기

쌓인 대화를 지우기 전에 기록을 파일로 받아 두기로 했습니다. 「데이터 내보내기」를 신청했는데 아직 내려받기 링크가 오지 않았어요.

바로 오지 않아도 이상한 것은 아닙니다. 링크를 받기까지 최대 7일이 걸릴 수 있습니다.

하지만 링크가 도착한 뒤에는 오래 미루면 안 됩니다. 받은 뒤 24시간이 지나면 만료되거든요. 놓쳤다면 다시 신청해야 합니다.

파일에는 모임 이야기뿐 아니라 내 모든 대화가 들어 있습니다. 공용 컴퓨터에 받지 말고 나만 쓰는 곳에 보관하세요.

**내보내기 링크가 오면 24시간 안에 받고, 파일은 나만 볼 수 있는 곳에 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**데이터 내보내기**(export)는 지금까지의 대화 기록과 계정 정보를 압축 파일(ZIP) 하나로 받는 기능입니다. 전체 대화나 계정을 삭제하기 전에 백업할 때 씁니다.[^export]

:::

1. 「데이터 관리」에서 「데이터 내보내기」 오른쪽 「내보내기」를 누릅니다.
2. 확인 창에서 「내보내기 확인」을 누릅니다.
3. 가입한 이메일(또는 문자)로 내려받기 링크가 옵니다. **최대 7일**이 걸릴 수 있습니다.
4. 링크는 **받은 뒤 24시간이 지나면 만료**됩니다. 메일이 오면 바로 내려받으세요. 놓쳤다면 다시 신청하면 됩니다.

::: details 자세히 읽기 (눌러서 펼치기)

Free·Go·Plus·Pro 개인 계정에서 쓸 수 있으며, 로그인하지 않은 상태에서는 쓸 수 없습니다.[^export]

> 내려받은 파일에는 **내 모든 대화가 들어 있습니다.** 공용 컴퓨터에 받거나 다른 사람과 함께 쓰는 클라우드 폴더에 올리지 마세요.

:::

**다른 계정으로 대화를 옮기는 기능은 없습니다.** 두 계정을 합치거나 대화 목록을 통째로 옮길 수는 없습니다. 내려받은 기록을 새 계정의 대화에 **참고 자료로** 올릴 수는 있지만, 옆 메뉴에 예전 대화가 생기지는 않습니다.[^transfer]

1. 내려받은 압축 파일을 풉니다. 보통 파일을 두 번 누르거나, 마우스 오른쪽 버튼 메뉴에서 「압축 풀기」를 고르면 됩니다.
2. 풀린 폴더에서 `conversations.json` 파일을 찾습니다. 대화 기록이 글자로 담긴 파일입니다. 끝의 `.json`은 파일 형식 이름이니 신경 쓰지 않아도 됩니다.
3. 새 계정의 대화에 이 파일을 올리고 "이 기록에서 지난달 여행 계획 이야기를 찾아 줘"처럼 물어봅니다.

<Quiz id="ch108-export" />

## 계정 삭제

이제 ChatGPT를 그만 쓰려고 합니다. 필요한 기록은 받아 두었고, 계정을 지우면 끝날 것 같아요.

그런데 아이폰 앱스토어에서 유료 구독을 결제했다면 한 가지가 남습니다. 계정을 지워도 그 구독은 취소되지 않습니다. 휴대폰에서 앱을 지워도 마찬가지예요.

계정을 지우기 전에 결제한 곳에서 구독을 해지해 주세요. 그다음 계정 삭제 안내를 읽고 진행하면 됩니다. 계정은 한 번 지우면 되살릴 수 없으니, 남길 기록을 받았는지도 확인하세요.

**계정을 삭제하기 전에, 결제한 곳에서 구독부터 해지하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

ChatGPT를 더는 쓰지 않을 때는 계정을 지울 수 있습니다.[^account]

:::

1. 「설정」 → ① 「계정」을 엽니다.
2. ② 「계정 삭제」 옆 「삭제」를 누릅니다.
3. 확인 창이 뜨면 안내를 읽고 계속합니다. 로그인한 지 10분이 지났다면 「다시 로그인」부터 눌러야 합니다.[^screen-account]
4. 안내에 따라 이메일 주소와 `DELETE`를 입력하고 「내 계정을 영구 삭제하기」를 누릅니다.

![설정의 「계정」 화면. 「일반」 상자에 이름·사용자명·이메일·계정 상태·GPT 빌더 프로필이 있고, 아래 따로 떨어진 상자에 「계정 삭제」와 빨간 「삭제」 버튼이 있다](assets/shot-14-account-marked.png)

*이름·사용자명·이메일은 예시로 바꾼 화면입니다. 「삭제」는 누르지 않았습니다.*

![「계정 삭제—계속하시겠어요?」 창. 영구 삭제, OpenAI 서비스 접근 불가, 같은 이메일로 새 계정 불가, 30일 안에 데이터 삭제 안내가 있고, 최근 10분 안에 로그인한 경우에만 지울 수 있다며 「다시 로그인」 버튼이 있다](assets/shot-28-account-delete-confirm.png)

*「삭제」를 눌러도 바로 지워지지는 않고 이 창이 먼저 뜹니다. **최근 10분 안에 로그인한 경우에만** 바로 계속할 수 있으니, 창을 오래 켜 두었다면 「다시 로그인」부터 누르세요. 이 화면에서는 「취소」를 눌렀습니다.*[^screen-account]

| 지운 뒤에는 | 내용 |
|---|---|
| 데이터 | 30일 안에 삭제됩니다(법으로 보관해야 하는 경우는 예외) |
| 되살리기 | 불가능합니다 |
| 다시 가입 | 같은 이메일로는 어려울 수 있습니다[^rejoin][^account][^screen-account] |

::: details 자세히 읽기 (눌러서 펼치기)

**구독은 따로 해지하세요.** 아이폰 앱스토어(Apple)로 결제한 구독은 계정을 지워도 취소되지 않습니다.[^account] 휴대폰에서 앱을 지워도 구독은 계속됩니다.[^pro] 그러니 계정을 지우기 전에 결제한 곳에서 먼저 구독을 해지해 두세요.

:::

<Quiz id="ch108-account" />

## 계정 지키기

다음 독서 모임 자료를 찾으려고 ChatGPT를 열었는데, 내가 나눈 적 없는 대화가 보입니다. 누가 쓴 것인지 바로 알 수 없어도 먼저 계정을 지켜야겠지요.

우선 비밀번호를 바꾸세요. Google이나 Microsoft 계정으로 로그인했다면 그쪽 비밀번호를 바꿔야 합니다.

그다음 「보안 및 로그인」에서 접속한 기기를 확인해 보세요. 비밀번호 외에 일회용 코드로 본인인지 한 번 더 확인하는 「다중 인증」도 켜 두기를 권합니다.

**내가 하지 않은 대화가 보이면, 비밀번호를 바꾸고 다중 인증을 켜세요.**

계정에는 내 모든 대화가 들어 있습니다. 비밀번호 하나로만 지키면 위험하니, 설정 → 「보안 및 로그인」에서 아래 항목을 확인해 보세요.[^screen-security]

- 「다중 인증(MFA)」: 비밀번호 외에 **인증 앱의 일회용 코드나 문자 메시지의 6자리 코드**로 한 번 더 본인인지 확인합니다. 켜 두기를 권합니다(이 가이드의 제안).
- 「패스키 및 보안 키」: 비밀번호 대신 휴대폰 지문·얼굴 인식 같은 방법으로 로그인합니다. 피싱(가짜 사이트로 비밀번호를 훔치는 수법)에 강한 방법입니다.
- 「활성 세션」: 내 계정에 접속한 기기를 모두 확인합니다. 기기를 제거하거나 모든 기기에서 로그아웃할 수 있습니다.
- 「로그인 연동」 → 「ChatGPT로 로그인」: ChatGPT 계정으로 로그인한 다른 앱·사이트를 확인하고 접근을 끊습니다.
- 「락다운 모드」: 아래에서 설명합니다.

**모르는 대화나 기기가 보이면** 바로 비밀번호를 바꾸세요. 바꾸면 **30분 안에 모든 기기에서 로그아웃**됩니다. Google·Microsoft 계정으로 로그인해 왔다면 그 회사 계정의 비밀번호를 바꿔야 합니다.[^unrecognized] 계정을 여러 사람이 나눠 쓰면 이상한 활동으로 감지되기 쉬우니, 함께 쓰지 마세요.[^errors]

다른 앱이나 사이트에서 「ChatGPT로 로그인」을 누르면, 그곳에는 **이름·이메일·프로필 사진만** 전달됩니다.[^signin] 대화 내용은 넘어가지 않습니다. 그래도 어디에 로그인했는지는 위 「로그인 연동」에서 가끔 확인하고 정리하세요.

**락다운 모드**(Lockdown Mode)는 외부와 연결하는 기능을 막는 설정입니다. 웹페이지나 파일에 나쁜 지시를 숨겨 AI를 엉뚱하게 움직이게 하는 공격이 있습니다. 이를 **프롬프트 인젝션**(prompt injection)이라고 합니다. 락다운 모드는 이런 공격으로 정보가 새는 위험을 줄여 줍니다.[^lockdown] **민감한 데이터를 다루는 사람과 조직**을 위한 기능이라 보통은 켜지 않아도 됩니다(이 가이드의 판단).

::: details 락다운 모드 자세히 (눌러서 펼치기)

- 웹 검색은 미리 저장된 내용으로만 하도록 제한하고, 심층 리서치 같은 기능은 막습니다.[^lockdown]
- 도움말에서도 모든 사람을 위한 기능은 아니라고 밝힙니다. 숨겨진 지시 자체를 막는 것은 아닙니다.[^lockdown]
- 요금제·계정에 따라 이 메뉴가 없을 수도 있습니다.
- 숨겨진 지시가 무엇인지는 [1단계 9장](../00-common/09-safety.md)을 보세요.

:::

<Quiz id="ch108-security" />

## 가족과 안전을 위한 기능

독서 모임에 쓸 질문을 만드는데, 옆에서 보던 청소년 자녀가 자기도 ChatGPT를 쓴다고 합니다. 사용 시간을 함께 정하고 싶은데, 계정을 연결하면 아이의 대화까지 보게 될까요?

「자녀 보호」는 보호자와 청소년의 계정을 연결하는 기능입니다. 보호자는 일부 기능과 사용 시간을 정할 수 있고, 드물게 안전 알림을 받을 수 있어요.

그렇다고 자녀의 대화 내용이나 기록을 읽을 수 있는 것은 아닙니다. 지금 무엇을 하는지도 볼 수 없어요. 함께 설정할 때 이 차이를 먼저 이야기해 보세요.

**자녀 보호로는 쓸 수 있는 기능과 사용 시간을 정할 수 있지만, 자녀의 대화를 들여다볼 수는 없습니다.**

::: details 자세히 읽기 (눌러서 펼치기)

설정에는 「자녀 보호」와 「신뢰할 수 있는 연락처」 메뉴가 있습니다.[^screen-security] 둘 다 켜지 않아도 ChatGPT를 쓰는 데 문제는 없습니다. 다만 각 기능이 어떤 일을 하고 **무엇은 하지 않는지** 알아 두면 오해를 줄일 수 있습니다.

**자녀 보호**(parental controls)는 보호자와 청소년(만 18세 미만)의 계정을 연결하는 기능입니다. 보호자는 일부 기능과 사용 시간을 정할 수 있고, 드문 경우에 안전 알림을 받습니다.[^parental]

- **보호자는 자녀의 대화를 볼 수 없습니다.** 계정을 연결해도 대화 내용이나 기록, 지금 하는 활동은 볼 수 없습니다.[^parental]
- ChatGPT가 사용 중에 나타나는 신호를 보고 만 18세 미만이라고 판단하면 청소년 보호가 자동으로 켜질 수 있습니다. 성인인데 잘못 판단됐다면 나이 확인을 거쳐 풀 수 있는 경우가 있습니다(아래 「자세히」).[^age]

:::

**신뢰할 수 있는 연락처**(trusted contact)는 성인이 미리 한 사람을 정해 두는 기능입니다. 자살과 관련해 안전이 크게 걱정되는 대화가 있으면 그 사람에게 안부를 확인해 달라는 알림이 갈 수 있습니다. 자동으로 감지한 뒤 훈련받은 사람이 검토합니다.[^trusted]

- 알림에 **대화 내용은 들어가지 않습니다.**[^trusted]
- **응급 서비스가 아니며**, 음성 대화에서는 작동하지 않습니다. 지금 위험하다면 이 기능을 기다리지 말고 응급 서비스나 위기 상담 전화에 바로 연락하세요.[^trusted]

힘든 마음을 털어놓으면 ChatGPT가 내가 사는 지역의 **위기 상담 기관**을 안내할 수 있습니다.[^helpline]

::: details 자세히 — 나이 확인과 신뢰할 수 있는 연락처의 조건 (눌러서 펼치기)

**나이 확인**: 계정에 따라 이 기능을 쓸 수 있는지가 다릅니다. 나이 확인은 **Persona**라는 외부 회사가 맡습니다. **OpenAI는 신분증이나 셀카를 받지 않고**, 주민등록번호 같은 신분증 번호는 보여 줄 필요가 없습니다.[^age]

**신뢰할 수 있는 연락처**를 쓰려면 다음 조건을 갖춰야 합니다.

- **개인 계정에서만** 쓸 수 있습니다. Business·Enterprise·Edu 같은 회사·학교 공간에서는 켜지지 않습니다.[^trusted]
- **한국에서는 본인과 연락처로 정한 사람 모두 만 19세 이상**이어야 합니다(다른 나라는 만 18세 이상).[^trusted-ko]
- 지정받은 사람이 **1주 안에** 초대를 받아들여야 켜집니다. ChatGPT 계정이 없는 사람도 지정할 수 있습니다.[^trusted][^trusted-add]

**위기 상담 안내**: OpenAI는 위기 상담 연결 전문 단체(ThroughLine)와 함께 지역별 상담 기관을 안내합니다.[^helpline]

:::

<Quiz id="ch108-family" />

## 회사 계정은 무엇이 다른가

독서 모임 안내문을 다듬어 보니 회사 회의록도 맡겨 보고 싶어졌습니다. 회사가 계약한 ChatGPT 계정도 있으니 바로 올려도 될까요?

Business·Enterprise·Edu 요금제는 기본적으로 대화를 AI 학습에 쓰지 않습니다. 하지만 이것만으로 모든 회사 자료를 넣어도 된다는 뜻은 아니에요.

어떤 자료를 넣을 수 있는지는 회사 규정을 먼저 확인해야 합니다. 설정에 따라 회사 관리자가 대화 데이터를 볼 권한을 가질 수도 있어요. 또 회사 일이라도 개인 계정으로 하면, 대화를 기본적으로 학습에 쓰지 않는 회사 계정의 보호를 받지 못합니다.

**회사 자료를 넣기 전에는, 회사가 허락한 계정인지와 넣어도 되는 자료인지부터 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

회사가 단체로 계약한 **Business**(예전 이름 Team)·**Enterprise**, 학교용 **Edu** 요금제는 기본적으로 대화 내용을 학습에 쓰지 않습니다.[^controls]
회사 계정으로 쓰고 있다면 앞에서 본 학습 스위치보다 **회사의 AI 사용 규정**을 먼저 따라야 합니다. 무엇을 넣어도 되는지는 회사 담당 부서에 확인하세요.

반대로 회사 일을 **개인 계정**으로 하면 이 보호를 받지 못합니다. 회사 자료는 회사가 허락한 계정에서만 다루세요.

:::

회사 계정을 쓸 때 알아 둘 점이 더 있습니다.

- **관리자가 내 대화를 다룰 수 있습니다.** 설정에 따라 회사 관리자가 그 계정의 데이터를 열람·내보내기·감사·보관·삭제할 권한을 가질 수 있습니다. 모델 개선을 위해 OpenAI와 공유하는 데 동의할 수도 있습니다.[^managed] 회사 계정의 대화는 회사 기록이라고 생각하세요.
- **개인 계정과 회사 계정은 따로입니다.** 계정을 바꿔 들어가도 대화·파일·설정은 옮겨지지 않습니다.[^managed]
- **개인 공간을 회사 공간으로 합치라는 안내**가 뜰 수 있습니다. 한 번 합치면 되돌릴 수 없고, 퇴사하면 옮긴 대화도 볼 수 없게 될 수 있습니다. 회사 공간에서는 직접 내보내기도 안 되니, 합치기 전에 개인 기록을 먼저 내보내 두세요.[^migrate]
- 회사가 메모리 기능을 끄면 그 회사 공간에 저장된 내 메모리는 지워집니다.[^bizmemory]

<Quiz id="ch108-business" />

## 직접 해 보기

**1. 내 학습 설정 확인하기**

「설정」 → 「데이터 관리」를 열고 「모델 개선을 위한 데이터 학습 허용」이 켜져 있는지 보세요. 원하는 쪽으로 바꾼 뒤, 휴대폰 앱이 있다면 앱에도 똑같이 적용됐는지 확인해 보세요.

**2. 공유 링크 대청소**

「공유 링크」 「관리」를 열어 아직 쓸 수 있는 링크가 몇 개인지 세어 보세요. 더 이상 보여 줄 필요가 없는 링크는 지웁니다.

**3. ChatGPT에게 내 설정 점검표 받기**

```
나는 ChatGPT를 개인 계정으로 쓰고 있어.
내 대화가 학습에 쓰이지 않게 하고, 예전 공유 링크를 정리하고 싶어.
설정 화면에서 내가 직접 확인해야 할 항목을 점검표(☐)로 만들어 줘.
네가 확실히 모르는 메뉴 이름은 지어내지 말고 "화면에서 확인"이라고 적어 줘.
```

받은 점검표의 메뉴 이름을 이 장의 표와 비교해 보세요. 다르다면 화면에 보이는 이름이 맞습니다.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 「설정」 → 「데이터 관리」에서 「모델 개선을 위한 데이터 학습 허용」과 「공유 링크」 목록을 확인해 보세요. 「독서 모임」 프로젝트에 실제 모임 자료를 올린다면 이 설정을 어떻게 둘지 정해 보세요.

## 정리

- 「설정 > 데이터 관리」 한 화면에서 학습 허용, 공유 링크, 보관·삭제, 내보내기를 정할 수 있습니다.
- 「모델 개선을 위한 데이터 학습 허용」은 요금제·지역에 따라 처음에 켜져 있을 수 있으니 직접 확인하세요. 꺼도 피드백을 보낸 대화는 학습에 쓰일 수 있습니다.
- 공유 링크는 누구나 볼 수 있고 만료되지 않습니다. 필요 없으면 「관리」에서 지우세요.
- 보관하면 대화가 숨겨지고, 삭제하면 30일 안에 영구 삭제되어 되돌릴 수 없습니다. 라이브러리 파일과 저장된 메모리는 따로 지워야 합니다.
- 내보내기 링크를 받으면 24시간 안에 파일을 내려받으세요. 계정을 지우기 전에는 구독을 먼저 해지하세요.
- 「보안 및 로그인」에서 다중 인증을 켜고 모르는 기기는 로그아웃시키세요. 비밀번호를 바꾸면 30분 안에 모든 기기에서 로그아웃됩니다.
- 자녀 보호로 계정을 연결해도 보호자는 대화를 볼 수 없습니다. 신뢰할 수 있는 연락처는 한국에서 만 19세 이상이어야 쓸 수 있으며, 응급 서비스가 아닙니다.
- 회사 계정(Business·Enterprise·Edu)의 대화는 기본적으로 학습에 쓰이지 않습니다. 다만 회사 규정을 먼저 따라야 하고, 관리자가 대화를 다룰 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Data controls | 데이터 컨트롤 (데이터 관리) | 내 대화의 학습·보관·삭제를 정하는 설정 화면 |
| Model training | 모델 트레이닝 (모델 학습) | 모은 대화로 다음 AI를 가르치는 것 |
| Share link | 셰어 링크 (공유 링크) | 주소를 가진 사람이면 누구나 대화를 볼 수 있는 링크 |
| Archive | 아카이브 (보관) | 대화를 지우지 않고 옆 메뉴에서만 숨기는 것 |
| Export | 익스포트 (내보내기) | 내 기록 전체를 파일로 받는 것 |
| ZIP | 집 | 여러 파일을 하나로 묶어 크기를 줄인 압축 파일 |
| Cookie | 쿠키 | 웹사이트가 내 브라우저에 남기는 작은 기록 |
| Subscription | 서브스크립션 (구독) | 매달 돈을 내고 쓰는 요금제 |
| MFA (Multi-Factor Authentication) | 엠에프에이 (다중 인증) | 비밀번호 외에 다른 방법으로 본인인지 한 번 더 확인하는 로그인 |
| Passkey | 패스키 | 비밀번호 대신 기기의 지문·얼굴 인식으로 로그인하는 방법 |
| Lockdown Mode | 락다운 모드 | 외부 연결 기능을 막아 숨겨진 지시로 정보가 새는 위험을 줄이는 설정 |
| Prompt Injection | 프롬프트 인젝션 | 웹페이지·파일에 지시를 숨겨 AI를 엉뚱하게 움직이게 하는 공격 |
| Parental Controls | 페어런털 컨트롤 (자녀 보호) | 보호자와 청소년 계정을 연결해 일부 기능과 사용 시간을 정하는 기능 |
| Trusted Contact | 트러스티드 컨택트 (신뢰할 수 있는 연락처) | 위기 때 안부 확인 알림을 받도록 미리 정해 둔 사람 |

<ChapterDone :chapter="108" />

다음 장: [9장. 음성으로 대화하기](09-voice.md)

---

[^default-on]: OpenAI 도움말 한 곳(「Data controls in ChatGPT」)은 개인 계정의 Free·Plus·Pro 요금제에서 기본으로 켜져 있다고 적습니다. 다른 곳(「The ChatGPT home page」)은 지역과 설정에 따라 다르다고 적습니다.
[^rejoin]: 도움말(「Deleting your ChatGPT account」)은 **30일 뒤** 같은 이메일로 다시 가입할 수 있다고 합니다. 하지만 삭제 확인 창에는 같은 이메일로 새 계정을 만들 수 없다고 나옵니다. 다시 가입할 생각이라면 지우기 전에 도움말을 한 번 더 확인하세요.
[^controls]: OpenAI 도움말, 「Data controls in ChatGPT」. 개인 워크스페이스의 Free·Plus·Pro 는 기본 켜짐, 로그인 시 모든 기기 적용, 로그아웃 상태는 그 브라우저에만 저장, 피드백 시 대화 전체가 학습에 쓰일 수 있음, Business·Enterprise·Edu 는 기본적으로 학습에 쓰지 않음. https://help.openai.com/en/articles/7730893 (확인일 2026-10-23)
[^home]: OpenAI 도움말, 「The ChatGPT home page」. 학습 사용 여부는 "depends on your location and settings". https://help.openai.com/en/articles/9125172 (확인일 2026-10-23)
[^ci]: OpenAI 도움말, 「ChatGPT Custom Instructions」. 맞춤 지침 사용 정보도 모델 개선에 쓰일 수 있으며 학습 설정으로 거부 가능. https://help.openai.com/en/articles/8096356 (확인일 2026-10-23)
[^search]: OpenAI 도움말, 「Searching the web with ChatGPT」. "Device location sharing is optional and off by default." IP 로 대략적 위치 사용. https://help.openai.com/en/articles/9237897 (확인일 2026-10-23)
[^share]: OpenAI 도움말, 「Sharing conversations and scheduled tasks in ChatGPT」. 링크를 가진 누구나 열람, 만료일 설정 없음, 「공유 링크 > 관리」에서 개별 삭제·모든 공유 링크 삭제. https://help.openai.com/en/articles/7925741 (확인일 2026-10-23)
[^delete]: OpenAI 도움말, 「Deleting and archiving chats in ChatGPT」. 삭제는 30일 안에 영구 삭제 예약·복원 불가, 보관은 사이드바에서만 빠지고 검색에 나옴, 모든 채팅 삭제는 되돌릴 수 없음, 채팅 삭제로 라이브러리 파일은 지워지지 않음. https://help.openai.com/en/articles/8809935 (확인일 2026-10-23)
[^memory]: OpenAI 도움말, 「Memory in ChatGPT」. "Deleting the original chat does not automatically delete a separate saved memory." https://help.openai.com/en/articles/8590148 (확인일 2026-10-23)
[^temp]: OpenAI 도움말, 「Temporary chat in ChatGPT」. 기록에 남지 않고 학습에 쓰이지 않으며 안전 목적으로 최대 30일 보관될 수 있음. https://help.openai.com/en/articles/8914046 (확인일 2026-10-23)
[^export]: OpenAI 도움말, 「Exporting your ChatGPT history and data」. 이메일·SMS 로 링크 발송, 최대 7일 소요, "The download link expires 24 hours after you receive it.", ZIP 파일, Free·Go·Plus·Pro, 로그아웃 상태 불가. https://help.openai.com/en/articles/7260999 (확인일 2026-10-23)
[^account]: OpenAI 도움말, 「Deleting your ChatGPT account」. 30일 안에 데이터 삭제(법적 예외), 재활성화 불가, 같은 이메일은 30일 후 재가입 가능, "Deleting your account does not cancel an Apple subscription." https://help.openai.com/en/articles/6378407 (확인일 2026-10-23)
[^google]: OpenAI 도움말, 「Google app data controls FAQ」. "Even if this setting is enabled, we do not train our generalized models on data accessed directly from connected Google apps." https://help.openai.com/en/articles/10408842 (확인일 2026-10-24)
[^transfer]: OpenAI 도움말, 「Transfer exported conversations between ChatGPT accounts」. "This is not a full account migration." / "Find conversations.json." https://help.openai.com/en/articles/9106926 (확인일 2026-10-24)
[^screen-security]: ChatGPT 웹 설정 화면(Plus 요금제, 한국어)에서 직접 확인. 「보안 및 로그인」의 「다중 인증(MFA)」「패스키 및 보안 키」「활성 세션」「로그인 연동 — ChatGPT로 로그인」「락다운 모드」와 각 항목의 화면 설명("인증 앱의 일회용 코드 사용", "6자리 인증 코드를 받습니다", "신뢰하는 기기를 제거하거나, 모든 기기에서 로그아웃"), 설정 목록의 「자녀 보호」「신뢰할 수 있는 연락처」 (확인일 2026-10-24)
[^unrecognized]: OpenAI 도움말, 「I'm seeing unrecognized activity on my OpenAI account.」. "Once you change your password, all current sessions will be logged out within 30 minutes." / "If you have logged in with Microsoft or Google authentication, you'll need to reset your Microsoft or Google account password." https://help.openai.com/en/articles/8485685 (확인일 2026-10-24)
[^errors]: OpenAI 도움말, 「Troubleshooting ChatGPT Error Messages」. "Ensure you are not sharing your ChatGPT account with other people". https://help.openai.com/en/articles/7996703 (확인일 2026-10-24)
[^signin]: OpenAI 도움말, 「Sign in with ChatGPT」. "the external application receives only your name, email address, and profile picture, if you have one." https://help.openai.com/en/articles/20001410 (확인일 2026-10-24)
[^lockdown]: OpenAI 도움말, 「Lockdown Mode」. "Web browsing is limited to cached content." / "Deep research is disabled." / "It is designed for people and organizations that handle sensitive data" / "Lockdown Mode is not intended for everyone." / "Lockdown Mode does not prevent prompt injections from appearing in the content ChatGPT processes." https://help.openai.com/en/articles/20001061 (확인일 2026-10-24)
[^parental]: OpenAI 도움말, 「Managing parental controls in ChatGPT」. "Parental controls let a parent or guardian link their ChatGPT account to a teen’s account, manage selected settings, set schedules, and receive safety notifications in limited situations." / "Linking accounts does not give a parent or guardian access to a teen’s conversations, chat history, or real-time activity." https://help.openai.com/en/articles/12315553 (확인일 2026-10-24)
[^age]: OpenAI 도움말, 「Age prediction in ChatGPT」. "OpenAI uses Persona, a third-party service, to verify your age." / "OpenAI does not receive your ID or selfie." / "You do not need to show ID numbers, such as a national ID number or Social Security number." https://help.openai.com/en/articles/12652064 (확인일 2026-10-24)
[^trusted]: OpenAI 도움말, 「Trusted contacts in ChatGPT」. "if automated systems and trained reviewers detect you may be talking about suicide in a way that signals a serious safety concern, ChatGPT may notify your trusted contact" / "Your chat details or transcripts are not shared." / "Trusted contact is not an emergency service, a crisis response system, or a substitute for mental health care." / "Trusted contact is not currently available in ChatGPT Voice." / "It is available for personal ChatGPT accounts, and is not enabled in shared workspaces such as ChatGPT Business, Enterprise, or Edu." https://help.openai.com/en/articles/20001105 (확인일 2026-10-24)
[^trusted-ko]: OpenAI 도움말, 「Managing parental controls in ChatGPT」. "Trusted Contact is a separate, optional feature for adults 18 or older, or 19 or older in Korea." 한국어 설정 화면에도 "사용자 본인과 해당 연락처로 지정된 사람 모두 만 19세 이상이어야 합니다"라고 나온다(확인일 2026-10-24). https://help.openai.com/en/articles/12315553 (확인일 2026-10-24)
[^trusted-add]: OpenAI 도움말, 「Adding and managing a trusted contact」. "If the person accepts the invitation within 1 week, the feature becomes active." https://help.openai.com/en/articles/20001194 (확인일 2026-10-24). ChatGPT 계정이 없어도 된다는 것은 「Being someone’s trusted contact」 "You do not need a ChatGPT account to be someone’s trusted contact." https://help.openai.com/en/articles/20001195 (확인일 2026-10-24)
[^helpline]: OpenAI 도움말, 「Crisis helpline support in ChatGPT」. "As part of our partnership with ThroughLine, we have introduced localized helplines in ChatGPT". https://help.openai.com/en/articles/12677603 (확인일 2026-10-24)
[^managed]: OpenAI 도움말, 「Data access for your managed ChatGPT account」. "your administrator may be able to access, export, audit, retain, delete, and opt-in to share data tied to this account with OpenAI to improve OpenAI’s models." / "Switching accounts does not move chats, files, or settings between accounts." https://help.openai.com/en/articles/20001067 (확인일 2026-10-24)
[^migrate]: OpenAI 도움말, 「Migrating your personal workspace to ChatGPT Business or Enterprise」. "Migration does not provide an undo option" / "If you leave, are removed, or lose access to the destination workspace, you may also lose access to that content." / "Self-service data export is not available in ChatGPT Business or Enterprise workspaces." https://help.openai.com/en/articles/8801890 (확인일 2026-10-24)
[^bizmemory]: OpenAI 도움말, 「Memory FAQ (Business Version)」. "If a workspace owner turns off Memory for the workspace, existing saved memories for members in that workspace are deleted." https://help.openai.com/en/articles/9295112 (확인일 2026-10-24)
[^pro]: OpenAI 도움말, 「About ChatGPT Pro tiers」. "Uninstalling the ChatGPT app does not cancel your subscription." https://help.openai.com/en/articles/9793128 (확인일 2026-10-23)
[^data-name]: 공식 도움말에는 이 메뉴가 「데이터 제어」(Data controls)라고 적혀 있습니다. 실제 화면 이름은 「데이터 관리」입니다.
[^screen-account]: 「설정」 → 「계정」 → 「삭제」를 눌러 뜬 확인 창을 직접 확인. "최근 10분 이내에 로그인한 경우에만 계정을 삭제할 수 있습니다." 이 창에는 "같은 이메일 주소로 새 계정을 만들 수 없습니다."라고 적혀 있어, 30일 뒤 다시 가입할 수 있다는 도움말과 다르다. 다시 가입할 생각이라면 지우기 전에 도움말을 한 번 더 확인한다 (확인일 2026-10-28, Plus 계정 웹 화면)
