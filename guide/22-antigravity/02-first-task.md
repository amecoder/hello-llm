# 2장. 앱 설치와 첫 정리 — 폴더를 프로젝트로 열기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Antigravity 앱을 설치하고 Google 계정으로 로그인한 뒤, 정리도구 폴더를 **프로젝트**로 엽니다.
> 처음에는 **Planning mode**(먼저 계획)로 맡기고, 계획을 읽은 뒤 **Proceed**를 눌러 진행합니다.

이 가이드를 쓰면서 아직 앱 화면에서 직접 실습해 보지는 못했습니다. 버튼 이름은 공식 문서에 나온 영어 이름을 그대로 적었으니, 내 화면과 조금 다르면 비슷한 이름의 버튼을 찾아 따라 해 보세요. 실제로 실행해 본 결과는 3장(터미널로 실행)에 있습니다.[^tested]

회의 메모 정리를 Antigravity 앱에 맡겨 보려고 합니다. 메모 파일은 컴퓨터에 있는데, 어디서부터 맡겨야 할지 잠깐 막막해요. 이번 장에서는 그 파일이 있는 폴더를 열고 첫 회의록을 맡겨 봅니다. 결과를 원본과 맞춰 보는 데까지 함께 가 보세요.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 설치하고 로그인하기

Antigravity 앱 설치를 마쳤습니다. 앱을 열고 Sign in을 눌렀더니 브라우저가 열려요. 앱에서 일하려는데 왜 다른 창으로 옮겨 갔을까요?

개인 Google 계정 로그인은 브라우저에서 하기 때문입니다. 브라우저가 열렸다고 설치를 다시 할 필요는 없어요. 그곳에서 로그인을 이어 가면 됩니다.

앱에 쓸 계정도 살펴보세요. 로그인한 계정의 요금제에 따라 사용량과 쓸 수 있는 모델이 정해집니다.

**앱에서 Sign in을 누른 뒤, 브라우저에서 개인 Google 계정으로 로그인합니다.**

1. [antigravity.google/download](https://antigravity.google/download)에서 내 컴퓨터에 맞는 설치 파일을 받습니다. macOS라면 `Antigravity.dmg`를 열고 **Applications** 폴더로 끌어 넣습니다.[^dmg]
2. 앱을 열고 **Sign in**을 누릅니다. 브라우저가 열리면 개인 Google 계정으로 로그인합니다.[^signin]

::: details 자세히 읽기 (눌러서 펼치기)

로그인한 계정의 요금제(무료·Pro·Ultra)에 따라 사용량과 쓸 수 있는 모델이 정해집니다([1장](01-what-is.md)).

:::

<Quiz id="ch602-install" />

## 폴더를 프로젝트로 열기

회의 메모는 정리도구 폴더 안에 있습니다. 앱에 로그인했으니 이제 정리를 맡기면 될까요?

먼저 어느 폴더에서 일할지 정해야 합니다. New Project를 누르고 Add Folder로 정리도구 폴더를 골라 보세요. 이렇게 폴더와 작업 범위를 정해 두는 곳이 프로젝트입니다.

일하는 방식을 고르는 칸이 나오면 Local mode를 선택하세요. 지금 폴더에서 바로 일하므로 결과 파일을 찾기 쉽습니다.

**일을 맡기기 전에 New Project → Add Folder로 작업할 폴더부터 엽니다.**

::: details 자세히 읽기 (눌러서 펼치기)

Antigravity 앱의 에이전트는 **프로젝트**(Projects) 안에서 일합니다. 프로젝트에서는 에이전트가 어느 폴더까지 다룰 수 있는지, 어떤 일을 해도 되는지 정합니다.[^projects]

:::

1. 왼쪽 사이드바에서 **New Project** 아이콘(더하기가 붙은 폴더)을 누릅니다.[^new-project]
2. **Add Folder**를 눌러 정리도구 폴더를 고릅니다. Git 저장소가 아닌 일반 폴더도 됩니다.[^new-project]

첫 지시를 보낼 때는 일하는 방식도 고릅니다.[^modes]

| 이름 | 하는 일 |
|---|---|
| Local mode | 지금 폴더에서 바로 일하기 |
| New worktree mode | 따로 떼어 낸 Git 작업 공간에서 일하기 |

출처: Antigravity 공식 문서[^modes]

::: details 자세히 읽기 (눌러서 펼치기)

정리도구에는 **Local mode**를 고르세요. 지금 폴더에서 바로 일하므로 결과 파일을 쉽게 찾을 수 있습니다.

:::

에이전트에게 어디까지 허용할지 정하는 권한 설정은 4장에서 다룹니다. 지금은 설정을 바꾸지 않아도 됩니다.

::: details 자세히 (눌러서 펼치기)
- New worktree mode는 Git 저장소에서만 쓸 수 있습니다. 복잡한 작업을 지금 폴더와 분리해서 맡길 때 씁니다.[^worktree]
- 새 프로젝트의 권한은 처음에 **Inherit Global**로 설정됩니다. 프로젝트 폴더 전체를 읽고 쓸 수 있는 상태입니다.[^inherit]
- 개인 계정은 처음 실행할 때 고른 직업에 따라 화면 배치가 달라집니다.[^layout] **Knowledge Work** 배치에서는 Local·New worktree를 고르는 칸 없이 지금 폴더에서 바로 일합니다.[^knowledge] 바뀐 내용을 보여 주는 Review 창도 보이지 않습니다.[^knowledge-review] 이 장을 따라 하려면 Settings → General → **Interface Layout**에서 Software Engineering으로 바꾸세요.[^layout]
:::

<Quiz id="ch602-project" />

## 계획부터 받고 진행하기

막상 일을 맡기려니 한 가지가 마음에 걸립니다. 내가 생각한 회의록과 다른 방식으로 정리하면 어쩌지요?

처음에는 어떻게 정리할지 계획부터 받아 보세요. 먼저 계획을 세우는 방식이 Planning mode입니다. 계획을 읽으면 잘못 알아들은 부분을 실행 전에 짚을 수 있어요.

내 확인을 기다리게 하려면 검토 설정도 살펴야 합니다. 아래 안내대로 Request review를 고르세요. 설정 화면에서는 Always Ask라는 이름으로 보입니다.

**처음 맡기는 일은 계획을 먼저 읽고, 괜찮을 때 Proceed를 눌러 진행하세요.**

새 대화를 시작할 때 두 가지 방식 중 하나를 고릅니다.[^planning]

| 이름 | 하는 일 | 언제 |
|---|---|---|
| Planning mode | 먼저 계획을 세우고 실행 | 처음 맡기는 일 |
| Fast mode | 계획 없이 바로 실행 | 이름 바꾸기 같은 작은 일 |

출처: Antigravity 공식 문서(일부만 옮김)[^planning]

처음에는 **Planning mode**를 권합니다. 계획서(Implementation plan)가 나오면 읽어 보세요. 괜찮으면 대화에 뜬 계획 카드에서 **Proceed**를 눌러 진행합니다.[^proceed] Claude Code 5장의 「계획」 모드, Codex 4장의 `/plan`과 같은 역할입니다.

일을 마치면 에이전트는 무엇이 바뀌었는지 요약한 **정리 보고**(Walkthrough)를 만듭니다.[^walkthrough]

![계획부터 받고 진행하는 흐름: 요청 → Planning mode로 먼저 계획 → Implementation plan(계획서) → 계획을 읽고 승인(계획 카드의 Proceed, 버튼이 없으면 proceed 입력) → 실행 → Walkthrough(정리 보고) → Review 창에서 바뀐 내용 보기](assets/ch602-plan-flow.svg)

처음에는 내 승인을 기다리도록 **Request review**로 설정해 두는 것이 안전합니다. 그러면 에이전트는 계획을 만든 뒤 멈추고, 내가 Proceed를 누를 때까지 기다립니다.[^review-mode] 이 검토 방식은 Settings → **General**의 **Plan Review Policy**에서 고릅니다. 설정 화면에서는 Request review가 **Always Ask**라는 이름으로 보입니다.[^review-mode]

::: details 자세히 (눌러서 펼치기)
다른 선택지인 Always Proceed를 골라도 에이전트가 계획을 건너뛰고 실행하지는 않습니다. 계획 카드에 Proceed 버튼이 없을 수 있는데, 그때는 입력창에 proceed라고 답하면 진행합니다.[^always]
:::

<Quiz id="ch602-plan" />

## 첫 정리 맡기기

이제 회의 메모를 골라 회의록으로 정리해 달라고 부탁할 차례입니다. 파일 내용을 전부 복사해서 대화창에 넣어야 할까요?

파일이 있는 곳을 알려 주는 방법도 있습니다. 아래 요청처럼 경로를 적거나, @를 입력해 파일을 고를 수 있어요. 경로는 파일이 어느 폴더에 있는지 알려 주는 주소입니다.

@로 골랐다고 파일 내용까지 대화에 붙는 것은 아닙니다. 에이전트는 전달받은 경로를 보고 필요할 때 파일을 읽습니다.

**파일 내용을 복사해 넣지 않아도, 경로를 적거나 @로 파일을 골라 맡길 수 있습니다.**

앞의 두 도구에 보냈던 요청을 그대로 보내 보세요.

```
inbox/회의-2026-10-27-주간회의.txt 메모를 회의록으로 정리해서 notes/ 폴더에 새 파일로 저장해 줘.
```

::: details 자세히 읽기 (눌러서 펼치기)

파일을 직접 지정하고 싶으면 `@`를 입력해 고를 수도 있습니다. 이때는 파일 내용 대신 경로가 전달되고, 에이전트가 필요할 때 그 파일을 읽습니다.[^mention]

이 가이드에서 같은 요청을 터미널(`agy`)로 실행한 결과는 [3장](03-rules-skills.md)에 있습니다. 앱과 터미널은 같은 에이전트를 씁니다([1장](01-what-is.md)).

:::

**결과를 원본과 맞춰 보세요.** 할 일 5개가 다 옮겨졌나? 담당과 기한이 메모와 같나? 메모에 없는 내용을 지어내지 않았나?

<Quiz id="ch602-first" />

## 바뀐 내용 보기

회의록 정리가 끝나 바뀐 파일을 살펴봅니다. 그런데 내가 아까 고친 파일도 함께 보인다면, 어느 것이 이번에 맡긴 결과인지 헷갈리겠지요.

파일의 변경 기록을 남기는 도구를 Git이라고 합니다. 그 기록이 켜진 폴더라면 Review 창에서 바뀐 내용을 볼 수 있어요.

처음 보이는 Uncommitted에는 아직 기록하지 않은 변경이 모두 나옵니다. 그래서 내가 고친 것도 함께 보입니다. 이 대화에서 에이전트가 고친 파일만 보고 싶다면 Agent Edits를 고르세요.

**Review 창에서는 Agent Edits를 골라 이번 대화에서 에이전트가 고친 파일을 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

앱의 **Review** 창에서는 프로젝트 Git 저장소의 변경 내용을 볼 수 있습니다.[^review] 처음에는 아직 기록하지 않은 모든 변경(**Uncommitted**)이 보이므로, 내가 고친 내용도 함께 나옵니다. **Agent Edits**를 고르면 이 대화에서 에이전트가 고친 파일만 볼 수 있습니다.[^views]

**Git**(깃)은 파일이 언제 어떻게 바뀌었는지 기록해 두는 도구입니다. Review 창은 그 기록과 지금 파일을 비교해 보여 줍니다. 그래서 정리도구 폴더도 Git 저장소(Git 기록이 켜진 폴더)로 만들어 두면 편합니다.

:::

- Claude Code 3장이나 Codex 2장을 따라 했다면 이미 Git 저장소입니다.
- 아직 아니라도 Git 명령을 알 필요는 없습니다. 에이전트에게 「이 폴더에 변경 기록(Git)을 켜 줘」라고 부탁하는 방법이 [Claude Code 3장](../20-claude-code/03-screen-tour.md)에 있으니, 필요하면 따라 해 보세요(선택). 다만 Claude Code에서 확인한 방법이라, Antigravity에서도 그대로 되는지는 확인하지 못했습니다.

Git 저장소가 아닌 폴더에서 Review 창이 어떻게 보이는지는 공식 문서에 나와 있지 않습니다.

<Quiz id="ch602-review" />

## 직접 해 보기

1. 앱을 설치하고 로그인합니다.
2. New Project → Add Folder로 정리도구 폴더를 엽니다.
3. Planning mode로 위의 요청을 보내고, 계획을 읽은 뒤 Proceed를 누릅니다.
4. 결과 회의록을 원본 메모와 맞춰 보고, Review 창에서 바뀐 파일을 확인합니다.

**이어지는 과제**: 3장에서는 규칙(`AGENTS.md`)과 스킬을 옮기지 않아도 에이전트가 그대로 지키는지 시험합니다.

## 정리

- 앱에서 Sign in을 누르고 개인 Google 계정으로 로그인합니다.
- New Project → Add Folder로 폴더를 프로젝트로 엽니다. 일반 폴더도 됩니다.
- 처음에는 Planning mode와 Request review를 고릅니다. 계획을 읽고 Proceed를 눌러 진행합니다.
- Review 창에서는 Git 변경을 확인합니다. Agent Edits를 고르면 에이전트가 바꾼 내용만 볼 수 있습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Project | 프로젝트 | 에이전트가 일할 폴더와 권한을 정해 둔 단위 |
| Planning mode | 플래닝 모드 | 계획을 먼저 세우고 실행하는 방식 |
| Implementation plan | 임플리멘테이션 플랜 | 에이전트가 만든 작업 계획서 |
| Walkthrough | 워크스루 | 일을 마친 뒤 바뀐 내용을 정리한 보고 |

<ChapterDone :chapter="602" />

다음 장: [3장. 규칙과 스킬 — 옮기지 않아도 된다](03-rules-skills.md)

[^tested]: 이 장은 2026년 11월 1일에 확인한 Antigravity 공식 문서를 바탕으로 썼고, 2026년 12월 6일에 다시 확인해 바뀐 곳을 고쳤습니다. 이 가이드는 아직 앱 화면으로 실습하지 못했습니다.
[^dmg]: Antigravity 공식 문서, 「Get started」. "Open the downloaded `Antigravity.dmg` disk image and drag **Antigravity** into your **Applications** folder." https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^signin]: Antigravity 공식 문서, 「Authenticate」. "Click **Sign in** to open the browser authentication flow." / "Complete the browser-based OAuth flow using your personal Google Account (Free, Pro, or Ultra plan)." https://antigravity.google/docs/install (확인일 2026-11-01)
[^projects]: Antigravity 공식 문서, 「Get started」. "Agents operate within **Projects**, which define the repository boundaries, file scopes, and security permissions for your workspaces." https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^new-project]: Antigravity 공식 문서, 「Get started」. "Click the **New Project** icon (folder with a plus sign) in the left sidebar." / "Click **Add Folder** to select one or more local Git repositories or working directories." https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^modes]: Antigravity 공식 문서, 「Get started」. "**Local mode**: The agent operates directly in your active folders." / "**New worktree mode**: The agent operates in an isolated Git worktree." https://antigravity.google/docs/getting-started (확인일 2026-11-01)
[^worktree]: Antigravity 공식 문서, 「Projects」. "**New worktree mode**: Creates a new Git worktree for the conversation. Best for complex tasks, keeping your active working folder untouched and preventing parallel subagents from conflicting." https://antigravity.google/docs/projects (확인일 2026-11-01)
[^inherit]: Antigravity 공식 문서, 「Projects」. "**Settings**: When a project is created, it starts with the **Inherit Global** permission preset, following your global permission settings, with read and write access to all of your project’s folders." https://antigravity.google/docs/projects (확인일 2026-11-01)
[^planning]: Antigravity 공식 문서, 「Artifact review」. "**Planning mode**: The agent plans thoroughly before executing tasks." / "**Fast mode**: The agent executes tasks directly without a dedicated planning phase." https://antigravity.google/docs/artifact-review (확인일 2026-11-01)
[^proceed]: Antigravity 공식 문서, 「Implementation plan」. "Click **Proceed** on the plan’s card in the conversation to immediately continue with the agent’s plan." https://antigravity.google/docs/implementation-plan (확인일 2026-12-06)
[^review-mode]: Antigravity 공식 문서, 「Artifact review」. "You can customize the review workflow with Plan Review Policy in Settings > General." / "Shown as Always Ask in Settings." / "The agent always halts and requests your explicit approval before proceeding with proposed changes:" https://antigravity.google/docs/artifact-review (확인일 2026-12-06)
[^always]: Antigravity 공식 문서, 「Artifact review」. "This setting doesn’t make the agent continue past a plan." / "To approve the plan, reply in the message box, for example with proceed." https://antigravity.google/docs/artifact-review (확인일 2026-12-06)
[^layout]: Antigravity 공식 문서, 「Settings」. "Antigravity picks an initial layout based on the role you select" / "Switching layouts updates open and new conversations immediately without restarting the app." https://antigravity.google/docs/settings (확인일 2026-12-06)
[^knowledge]: Antigravity 공식 문서, 「Projects」. "new conversations run directly in your project's folders without showing the worktree selector." https://antigravity.google/docs/projects (확인일 2026-12-06)
[^knowledge-review]: Antigravity 공식 문서, 「Settings」. "Overview stays hidden until the conversation produces output, omits Review, Terminal, and Customize Sections" https://antigravity.google/docs/settings (확인일 2026-12-06)
[^walkthrough]: Antigravity 공식 문서, 「Walkthrough」. "The agent creates walkthrough artifacts when it completes task implementation. This type of artifact includes a concise summary of the changes made to remind you of what happened in the active conversation." https://antigravity.google/docs/walkthrough (확인일 2026-11-01)
[^mention]: Antigravity 공식 문서, 「Mentions and quoting」. "Mentioning a file or folder doesn’t paste its contents into your prompt." / "| A file or folder | Its full path. The agent reads it when it needs to. |" https://antigravity.google/docs/at-mentions (확인일 2026-11-01)
[^review]: Antigravity 공식 문서, 「Review changes」. "In the Antigravity App, the **Review** pane shows the changes in your project’s Git repository, including the agent’s edits." https://antigravity.google/docs/review-changes (확인일 2026-11-01)
[^views]: Antigravity 공식 문서, 「Review changes」. "| **Agent Edits** | The files the agent modified in this conversation, whether or not they’re committed. |" / "| **Uncommitted** | Staged and unstaged changes in your working tree, grouped under **Staged Changes** and **Changes**. This is the default. |" https://antigravity.google/docs/review-changes (확인일 2026-11-01)
