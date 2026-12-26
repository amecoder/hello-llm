# 7장. 프로젝트 — 자료와 지침을 한곳에

<Badge type="info" text="선택" /> 필요할 때 읽으세요. 건너뛰어도 뒤 장을 따라갈 수 있습니다.

> **한 줄 요약**: 같은 일에 쓰는 자료와 지침은 **프로젝트**에 묶어 두세요. 그 안에서 새 대화를 열면 Claude가 매번 그 자료와 지침을 참고해 답합니다.

화면은 2026년 10월 웹 기준입니다. 채팅과 Cowork(Claude에게 일을 통째로 맡기는 기능, [9장](09-cowork.md))를 합친 새 화면이 차례로 배포되고 있어서, 메뉴 위치와 이름은 화면에 따라 다를 수 있습니다.
이 장의 그림은 따로 적은 곳이 아니면 무료 요금제 웹 화면입니다. 메뉴 이름은 그림에 보이는 대로 쓰고, 도움말에서 다르게 부르는 이름은 각주에 모았습니다.

이 장에서는 옆 메뉴의 「프로젝트」를 씁니다.[^screen] 아래 그림에서 ③으로 표시한 곳입니다.

금요일마다 업무 메모를 모아 주간 보고를 씁니다. 지난주에 양식까지 맞춰 뒀는데, 새 대화를 열면 파일을 다시 올리고 작성 규칙도 다시 적게 돼요. 늘 쓰는 자료와 규칙을 한곳에 두면 이 준비를 줄일 수 있습니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 프로젝트 — 자료와 지침을 한곳에

지난주 "주간 보고" 프로젝트에서 보고서를 만들면서 Claude에게 표를 세 칸으로 나눠 달라고 했습니다. 이번 주에도 같은 프로젝트에서 새 대화를 열었어요. 그 규칙을 다시 말해야 할까요?

같은 프로젝트라도 앞 대화가 다음 대화로 통째로 넘어가지는 않습니다. 여러 대화에서 꼭 지킬 규칙은 따로 적어 두는 편이 좋아요.

프로젝트에는 규칙을 적는 "지침"과 참고 자료를 넣는 "지식"이 있습니다. 여기에 넣은 내용은 그 안의 모든 대화에서 참고합니다. 프로젝트 이름과 설명은 Claude가 읽지 못하니, 이름이나 설명에만 규칙을 써 두면 안 됩니다.

**매번 지킬 규칙은 대화에서만 말하지 말고, 프로젝트 지침이나 지식에 남겨 두세요.**

::: details 자세히 읽기 (눌러서 펼치기)

**프로젝트**(project)는 한 가지 일을 위한 작업 공간입니다. 프로젝트마다 대화 기록과 참고 자료를 넣어 두는 **지식**(knowledge)이 따로 있습니다.[^projects]
예를 들어 「회사 주간 보고」 프로젝트에 보고 양식 파일을 넣어 두면, 그 안에서 새 대화를 열 때마다 Claude가 그 양식을 참고합니다.

:::

프로젝트는 무료 요금제에서도 5개까지 만들 수 있습니다.[^projects-how][^projects-limit]
Pro·Max·Ultra 요금제에서는 프로젝트가 새 버전(베타)으로 바뀌고 있습니다.[^projects] 「프로젝트」 화면에 「프로젝트를 시작해 볼까요?」가 보이면 새 버전이므로, 아래 [「새 버전 프로젝트」](#새-버전-프로젝트-—-일을-나눠-맡기기)를 보세요.[^screen-new-project]

### 만들고 채우는 법

1. 옆 메뉴 ③ 「프로젝트」(claude.ai/projects)를 열고, 오른쪽 위 ① 「새 프로젝트」를 누릅니다.[^screen][^projects-how][^new-project-name]
2. 이름과 설명을 적습니다. 이름과 설명은 **Claude가 읽지 못하므로**, 일하는 데 필요한 내용은 지식이나 지침에 넣으세요.[^projects-how]
3. 프로젝트 화면 오른쪽 **프로젝트 지식**의 「+」로 파일이나 글을 올립니다. 여기에 올린 자료는 그 프로젝트의 모든 대화에서 씁니다.[^projects-how]
4. 「프로젝트 지침 설정」에 이 프로젝트에서 지킬 규칙을 적고 「지침 저장」을 누릅니다.[^projects-how]
5. 이미 있는 대화를 옮기려면 대화 이름 옆 화살표 → 「프로젝트에 추가」를 누릅니다.[^projects-how]

이번 대화에서만 볼 자료는 프로젝트 지식 대신 그 대화에 바로 올리세요. 그래야 프로젝트 지식에 자료가 뒤섞이지 않습니다.[^academy-projects]

![「프로젝트」 화면. ① 오른쪽 위 「새 프로젝트」 버튼, ② 가운데 프로젝트 목록(일부에 「예제 프로젝트」 표시), ③ 옆 메뉴의 「프로젝트」에 빨간 번호가 붙어 있다](assets/shot-10-projects-marked.png)

프로젝트 이름과 대화 제목은 예시로 바꾼 화면입니다(무료 요금제). **빨간 번호가 가리키는 곳은 아래 목록에서 확인하세요.**

- ① 「새 프로젝트」 — 새 프로젝트를 만듭니다
- ② 프로젝트 목록 — 만든 프로젝트가 날짜와 함께 보입니다
- ③ 옆 메뉴 「프로젝트」 — 이 화면을 여는 곳입니다

목록에는 「예제 프로젝트」 표시가 붙은 것도 있습니다.[^screen] 내가 만들지 않은 프로젝트가 보여도 놀라지 마세요.

<!-- 스크린샷 필요: 프로젝트 화면. 오른쪽 「프로젝트 지식」 칸과 「+」, 「프로젝트 지침 설정」 버튼 -->

[5장](05-memory.md)의 지침은 모든 대화에 적용되지만, 프로젝트 지침은 **그 프로젝트 안의 대화에만** 적용됩니다.[^personal][^project-instr-free]

::: details 자세히 읽기 (눌러서 펼치기)

### 같은 프로젝트라도 대화 내용을 그대로 나누지는 않는다

같은 프로젝트 안이라도 **대화 내용이 다음 대화로 통째로 넘어가지는 않습니다.** 다른 대화에서도 알아야 할 내용은 프로젝트 지식에 넣으세요.[^projects-how]
예를 들어 어제 대화에서 "표는 세 칸으로"라고 정했다면, 메모리가 켜져 있을 때 Claude가 오늘 새 대화에서도 그 내용을 기억할 수 있습니다. 하지만 꼭 지켜야 할 규칙이라면 지침이나 지식에 적어 두세요. 그러면 모든 대화에서 그 규칙을 참고합니다.

메모리는 프로젝트마다 따로 있습니다. 프로젝트 안에서는 그 프로젝트의 메모리와 프로젝트 밖 대화의 메모리를 함께 쓰지만, 다른 프로젝트의 메모리는 쓰지 않습니다.[^projects-how]
프로젝트를 완전히 따로 두고 싶으면 프로젝트 화면의 메모리에서 「계정 메모리 사용」을 끄세요.[^projects-how] 메모리 자체는 [5장](05-memory.md)에서 다룹니다.

:::

### 자료가 많아지면 — RAG

자료가 많을 때는 파일 이름을 알아보기 쉽게 짓고, 질문할 때 문서 이름을 짚어 주세요. 그러면 Claude가 어디를 찾아야 할지 범위를 좁힐 수 있습니다.[^rag]

```
「2026년 3분기 매출 보고서」 파일에서 지역별 매출만 표로 뽑아 줘.
```

유료 요금제에서는 지식이 한도에 가까워지면 **필요한 부분만 찾아 읽는 방식**으로 저절로 바뀝니다. 이 방식을 RAG(Retrieval Augmented Generation)라고 합니다. 따로 켜거나 끄는 설정은 없습니다.[^rag]

::: details 자세히 (눌러서 펼치기)
RAG로 바뀌면 프로젝트에 넣을 수 있는 자료의 양이 최대 10배까지 늘어납니다.[^rag]
:::

### 정리할 때

- **한 가지 일부터 시작하세요.** 모든 일을 프로젝트 하나에 담으려 하지 말고, 「주간 보고」처럼 범위가 좁은 일부터 시작하세요. 자료는 쓰면서 더하면 됩니다.[^academy-projects]
- **지난 자료는 가끔 바꿔 주세요.** 프로젝트 지식에 낡은 자료가 남아 있으면 답도 오래된 내용을 바탕으로 나올 수 있습니다. 가끔 지식 목록을 훑어보고 고치세요.[^academy-projects]

::: details 그 밖에 알아 둘 것 (눌러서 펼치기)
- **별 표시**를 달면 옆 메뉴에서 빨리 찾을 수 있습니다.[^projects-how]
- 끝난 프로젝트는 **보관**할 수 있습니다. 보관한 프로젝트를 지우려면 먼저 「보관 해제」를 해야 합니다.[^projects-how]
- 프로젝트를 다른 사람과 공유하는 기능은 Team·Enterprise(회사 요금제)에만 있습니다.[^projects]
:::

### 다시 쓸 틀을 지침에 넣기

[1단계 8장](../00-common/08-meta-prompting.md#_4-다시-쓸-틀로-만들기)에서는 잘된 요청을 빈칸만 바꿔 다시 쓸 수 있는 **틀**로 만들었습니다. 그 틀을 프로젝트 지침에 넣어 두면 대화마다 붙여 넣지 않아도 됩니다.

```
이 프로젝트의 대화에서는 내가 보내는 업무 메모를 주간 보고로 정리해 줘.
- "완료 / 진행 중 / 다음 주 계획" 세 칸 표로 만들 것
- 항목마다 한 줄로 쓸 것
- 메모에 없는 내용은 지어내지 말고 [확인 필요]라고 표시할 것
```

::: details 받는 답은 대략 이렇게 (예시 — 눌러서 펼치기)
이 가이드가 만든 예시입니다. 실제 답은 서비스나 상황에 따라 달라집니다.

예를 들어 이번 주 메모가 "견적서 두 곳에 보냄. 홈페이지 사진 바꾸는 중. 다음 주 거래처 미팅"이라면 이런 답이 옵니다.

> | 완료 | 진행 중 | 다음 주 계획 |
> |---|---|---|
> | 견적서 두 곳 발송 | 홈페이지 사진 교체 | 거래처 미팅(날짜 [확인 필요]) |

**원하는 답이 나왔는지 확인해 보세요**: 세 칸 표로 왔나? 항목마다 한 줄인가? 메모에 없는 내용이 끼어들지 않았나? 메모에 없던 날짜 같은 부분에 [확인 필요]가 붙었나?

:::

이제 프로젝트 안에서 새 대화를 열고 이번 주 메모만 붙여 넣으면 됩니다.

<Quiz id="ch207-projects" />

## 새 버전 프로젝트 — 일을 나눠 맡기기

주간 보고를 준비하다 보니 매출 자료도 살펴야 하고, 다음 주 일정도 정리해야 합니다. 할 일이 여럿이면 한꺼번에 맡기고 싶어지지요.

Pro·Max·Ultra 요금제에 차례로 열리는 새 버전 프로젝트에서는 Claude가 일을 여러 갈래로 나눠 동시에 진행합니다. 이 갈래를 "스레드"라고 해요.

한꺼번에 진행하면 편하겠지만, 남은 사용량도 더 빨리 줄어듭니다. 처음부터 보고서 전체를 맡기기보다 작은 일 하나를 맡겨 보세요. 내가 원하는 대로 하는지 살피기도 쉽습니다.

**새 버전 프로젝트는 여러 일을 동시에 진행해 사용량이 더 빨리 줄어드니, 처음에는 작은 일부터 맡겨 보세요.**

::: details 자세히 읽기 (눌러서 펼치기)

Pro·Max·Ultra 요금제에서는 **새 버전 프로젝트**(베타)가 차례로 열리고 있습니다. 무료 요금제는 아직 위에서 본 프로젝트 그대로입니다.[^projects]

새 버전에서는 **프로젝트 하나가 대화 하나**입니다. 할 일을 떠오르는 대로 말하면 Claude가 일을 여러 갈래로 나누는데, 이 갈래를 **스레드**(thread)라고 합니다. 스레드들은 클라우드(인터넷으로 연결된 컴퓨터)에서 동시에 작업합니다.[^projects]
노트북을 닫아도 작업은 계속되고, Claude는 무엇이 끝났고 무엇이 내 답을 기다리는지 알려 줍니다.[^projects] 그래서 여러 갈래로 나눌 수 있는 큰 일을 맡길 때 알맞습니다.

:::

![새 버전 「프로젝트」 화면에서 「새 프로젝트」를 누른 모습. 뒤로 「프로젝트를 시작해 볼까요?」 안내가 보이고, 가운데 창에 ① 「이름」, ② 「어떤 작업을 하고 싶으신가요? (선택 사항)」, ③ 「컨텍스트 (선택 사항)」 칸과 「프로젝트 생성」 버튼이 있다](assets/shot-new-project-marked.png)

*Ultra 요금제 웹 화면입니다(2026-12-08). 프로젝트는 만들지 않고 창만 열어 찍었습니다.*[^screen-new-project]

- ① 「이름」 — 프로젝트 이름
- ② 「어떤 작업을 하고 싶으신가요?」 — 맡길 일을 적는 칸. 비워 둬도 됩니다
- ③ 「컨텍스트」 — 파일이나 폴더를 넣는 곳. 내가 넣은 파일과 Claude가 만든 파일이 여기 모입니다[^projects]

옛 버전에서 쓰던 내용이 어떻게 이어지고, 무엇이 달라지는지 살펴보세요.

- **지침과 파일은 그대로 씁니다.** 모든 스레드가 프로젝트 지침을 알고 시작합니다.[^projects]
- **옛 프로젝트는 차례로 옮겨집니다.** 지침, 파일, 대화 기록, 예약 작업이 빠짐없이 함께 옮겨집니다. 최근 30일 안에 쓴 프로젝트는 옮기기 전에 메일로 알려 줍니다.[^projects]
- **옮긴 뒤에도 원본 프로젝트를 지우지 마세요.** 원본을 지우면 그 안의 대화가 영구히 삭제되고, 새 프로젝트에서도 함께 사라집니다.[^projects]
- **다른 사람과 공유할 수 없습니다.**[^projects]
- **남은 사용량이 더 빨리 줄어듭니다.** 여러 스레드가 한꺼번에 작업하기 때문입니다. 처음에는 작은 일 하나로 시작해 보세요.[^projects]

<Quiz id="ch207-new-version" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Projects are now a conversation with Claude](https://www.youtube.com/watch?v=5qt_aGyAsKk)** · Claude · 프로젝트가 바뀐 모습을 보고 싶은 분 (2026년 9월, 1분)

<YouTube id="5qt_aGyAsKk" title="Projects are now a conversation with Claude" />

이 영상은 위의 [「새 버전 프로젝트」](#새-버전-프로젝트-—-일을-나눠-맡기기)를 소개합니다. 무료 요금제이거나 아직 옛 버전을 쓰고 있다면 화면이 영상과 다릅니다.

## 직접 해 보기

아래 1~3번은 옛 버전 프로젝트에 맞춘 실습입니다. **새 버전**이라면 이렇게 해 보세요. 「주간 보고」 프로젝트를 만들고, 첫 메시지에 위의 틀과 이번 주에 한 일 다섯 줄을 함께 적어 보내세요. 표가 틀대로 나오는지 확인하면 됩니다.

1. 「새 프로젝트」로 「주간 보고」 프로젝트를 만들고, 위의 틀을 프로젝트 지침에 넣어 보세요. 지침 칸이 없으면 틀을 글로 적어 프로젝트 지식에 올리세요.
2. 프로젝트 안에서 새 대화를 열고, 이번 주에 한 일을 생각나는 대로 다섯 줄 적어 보내세요. 표가 지침대로 나오는지 확인해 보세요.
3. 프로젝트 안에서 새 대화를 하나 더 열고, 첫 메시지를 보내기 전에 「+」 → 「메모리」(Memory)를 끄세요([5장](05-memory.md#한-채팅만-메모리-끄기)). 그다음 "아까 대화에서 뭐라고 했지?"라고 물어보세요. 메모리를 끈 대화는 앞 대화의 내용을 모른다는 것을 확인해 보세요.

**이어지는 과제** ([독서 모임 준비하기](../00-common/practice-kit.md)): 파일을 올리기 전에 members.csv를 열어 이름·연락처 같은 개인정보가 없는지 확인하세요. 그다음 「독서 모임」 프로젝트를 만들어 「프로젝트 지식」에 예시 파일 넷(memo-next-month.txt, minutes-last-meeting.txt, members.csv, fees.csv)을 올리고, 5장의 지침 한 줄을 프로젝트 지침에 넣으세요. 프로젝트 안에서 새 대화를 열고 "11월 안내문 초안을 써 줘"라고만 보내 보세요. 메모와 회의록 내용이 들어가는지 확인하면 됩니다. 새 버전이라면 예시 파일을 「컨텍스트」에 넣고, 5장의 지침 한 줄은 첫 메시지에 함께 적으세요.

## 정리

- 프로젝트는 대화·지식·지침을 묶어 두는 작업 공간입니다. 무료는 5개까지 만들 수 있습니다(도움말 기준).
- 프로젝트 이름과 설명은 Claude가 읽지 못합니다. 같은 프로젝트라도 대화 내용이 통째로 넘어가지는 않으니, 여러 대화에서 알아야 할 내용은 지식이나 지침에 넣으세요.
- 유료 요금제에서는 자료가 많아지면 RAG로 저절로 바뀝니다. 파일 이름만 봐도 어떤 자료인지 알 수 있게 지으세요.
- 새 버전 프로젝트(베타)는 프로젝트 하나가 대화 하나입니다. Claude가 일을 여러 스레드로 나눠 동시에 진행하므로, 사용량이 더 빨리 줄어듭니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Project | 프로젝트 | 대화 기록과 지식을 따로 두는 작업 공간 |
| Project knowledge | 프로젝트 날리지 (프로젝트 지식) | 프로젝트의 모든 대화가 함께 쓰는 참고 자료 |
| RAG | 래그 | 자료 전체가 아니라 필요한 부분만 찾아 읽는 방식 |
| Thread | 스레드 | 새 버전 프로젝트에서 Claude가 나눠 맡는 일의 갈래 |

<ChapterDone :chapter="207" />

다음 장: [8장. 커넥터·스킬·플러그인 — 다른 앱과 일하는 방식을 붙이기](08-connectors-skills.md)

[^screen]: Claude 웹 화면(무료 요금제, 한국어)에서 직접 확인. 옆 메뉴 「프로젝트」·「사용자 지정」 / 「프로젝트」 화면의 「새 프로젝트」와 「예제 프로젝트」 표시 / 「+」 메뉴의 「Skills」·「커넥터 추가」·「플러그인 추가」 / 「사용자 지정」 화면의 「Skills」·「커넥터」·「플러그인」 탭, 「내 항목」·「탐색」, 「+ 추가」, 「체험」 (확인일 2026-10-26)
[^projects]: Anthropic 도움말, 「What are projects?」. "Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases." / "For users on Team and Enterprise plans, projects can be shared with other members of your organization" / "Nothing is lost or deleted in the move." / "The new version of projects is rolling out in beta on Pro, Max, and Ultra plans in chat, Cowork, and Claude Code." / "a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud." / "if you close your laptop, the threads keep going." / "Every thread starts with the project's instructions" / "Context collects the files you add and the files Claude produces." / "we’ll email you before we move your projects." / "If you delete the original, its chats are permanently deleted and disappear from the new project too." / "Projects on the new version (beta) can't be shared with other members." / "running several threads at once uses it faster." https://support.claude.com/en/articles/9517075 (확인일 2026-10-26, 새 버전 내용은 2026-12-08, 원본 삭제 주의는 2026-12-26)
[^projects-how]: Anthropic 도움말, 「How can I create and manage projects?」. "Free users can create a maximum of five projects." / "Click "+ New Project" in the upper right corner." / "Give your project a name and description (note that Claude will not have access to these details)." / "Anything you upload to this space will be used across all of your chats within that project." / "Claude will use these instructions for all the chats within the project." / "Note: Context is not shared across chats within a project unless the information is added into the project knowledge base." / "While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects." / "There is no way to delete archived projects at this time (you must unarchive it first)." https://support.claude.com/en/articles/9519177 (확인일 2026-10-26)
[^personal]: Anthropic 도움말, 「Understanding Claude's personalization features」. "These instructions only apply to chats within that project." https://support.claude.com/en/articles/10185728 (확인일 2026-10-26)
[^rag]: Anthropic 도움말, 「Retrieval augmented generation (RAG) for projects」. "RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)." / "When your project knowledge approaches the context window limit, Claude will automatically enable RAG mode to expand your project's capacity by up to 10x while maintaining quality responses." / "When asking questions, you can reference specific documents by name to help Claude focus its search." https://support.claude.com/en/articles/11473015 (확인일 2026-10-26)
[^academy-projects]: Claude Academy 「Claude 101」 강의 「Introduction to projects」. "Simply upload it during the conversation and it stays separate from your project knowledge. It's a perfect way to share context or examples without cluttering the knowledge base." / "Begin with a specific use case rather than trying to create one project for everything. You can always add more content as you go." / "Outdated documents can lead to outdated responses. Review and update your project knowledge periodically." https://academy.claude.com/courses/claude-101/introduction-to-projects (확인일 2026-10-26)
[^projects-limit]: 요금 페이지 설명과는 다를 수 있으니 내 화면에서 확인하세요.
[^new-project-name]: 도움말에는 「+ 새 프로젝트」로 나옵니다.
[^project-instr-free]: 무료 요금제에서 프로젝트 지침을 쓸 수 있는지는 문서마다 다르게 적혀 있습니다.
[^screen-new-project]: Claude 웹 화면(Ultra 요금제, 한국어)에서 직접 확인. `claude.ai/projects` 와 `claude.ai/cowork/projects` 모두 「프로젝트를 시작해 볼까요?」 화면과 "Claude에게 더 큰 작업을 맡겨 보세요. Claude가 작업을 나누고, 여러 스레드를 동시에 실행하며, 백그라운드에서 계속 작업합니다." 안내가 나옴 / 「새 프로젝트」 창의 「이름」·「어떤 작업을 하고 싶으신가요? (선택 사항)」·「컨텍스트 (선택 사항)」. 도움말은 새 프로젝트를 만들 때 「Project coordinator」를 끄면 옛 버전이 만들어진다고 적지만, 이 화면에는 그 스위치가 없었습니다 (확인일 2026-12-08)
