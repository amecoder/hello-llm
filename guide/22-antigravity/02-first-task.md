# 2장. 앱 설치와 첫 정리 — 폴더를 프로젝트로 열기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: Antigravity 앱을 설치하고 Google 계정으로 로그인합니다. 그런 다음 정리도구 폴더를 **프로젝트**로 엽니다.
> 처음에는 **Planning mode**(먼저 계획)로 맡깁니다. 계획을 읽은 뒤 **Proceed**를 눌러 진행합니다.

이 가이드는 아직 앱 화면으로 실습하지 못했습니다. 버튼 이름은 공식 문서의 영어 이름을 썼습니다. 내 화면과 조금 달라도 괜찮습니다. 이름이 비슷한 버튼을 찾아 따라 해 보세요. 실제로 돌려 본 결과는 3장에 있습니다. 글로 명령을 적는 화면인 터미널에서 실행한 결과입니다.[^tested]

## 설치하고 로그인하기

1. [antigravity.google/download](https://antigravity.google/download)에서 내 컴퓨터용 설치 파일을 받습니다. 맥 컴퓨터에서 쓰는 기본 프로그램인 macOS를 쓴다면 `Antigravity.dmg`를 엽니다. 그런 다음 **Applications** 폴더로 끌어 넣습니다.[^dmg]
2. 앱을 열고 **Sign in**을 누릅니다. 인터넷 화면인 브라우저가 열립니다. 여기서 개인 Google 계정으로 로그인합니다.[^signin]

계정의 요금제(무료·Pro·Ultra)에 따라 쓸 수 있는 양이 정해집니다. 답을 만드는 AI인 모델도 요금제에 따라 정해집니다([1장](01-what-is.md)).

<Quiz id="ch602-install" />

## 폴더를 프로젝트로 열기

레고를 함께 만들 때는 어느 상자의 블록을 쓸지 정합니다. Antigravity에서도 AI가 일할 폴더를 먼저 정합니다. 이처럼 일할 폴더와 해도 되는 일을 묶은 것이 **프로젝트**(Projects)입니다. 일을 맡아 하는 AI인 에이전트는 그 안에서 일합니다.[^projects]

1. 왼쪽 메뉴에서 **New Project** 아이콘을 누릅니다. 더하기가 붙은 폴더 모양입니다.[^new-project]
2. **Add Folder**를 눌러 정리도구 폴더를 고릅니다. Git은 파일이 바뀐 기록을 남기는 도구입니다. 이 기록을 켠 폴더를 Git 저장소라고 합니다. Git 저장소가 아니어도 됩니다. 일반 폴더도 고를 수 있습니다.[^new-project]

첫 지시를 보낼 때 일하는 방식을 고릅니다.[^modes]

| 이름 | 하는 일 |
|---|---|
| Local mode | 지금 폴더에서 바로 일하기 |
| New worktree mode | Git으로 마련한 별도 작업 폴더에서 일하기 |

출처: Antigravity 공식 문서[^modes]

정리도구에는 **Local mode**를 고르세요. 지금 폴더에서 일하므로 결과 파일을 바로 찾을 수 있습니다.

에이전트가 무엇을 해도 되는지를 권한이라고 합니다. 권한은 4장에서 다룹니다. 지금은 설정을 바꾸지 않아도 됩니다.

::: details 자세히 (눌러서 펼치기)
- New worktree mode는 Git 저장소에서만 씁니다. 숙제의 다른 풀이를 별도 종이에 써 보는 것과 비슷합니다. 폴더를 쪼개는 것이 아니라 따로 일할 폴더를 마련합니다. 그래서 복잡한 일을 지금 폴더와 떼어 놓고 시킬 때 씁니다.[^worktree]
- 새 프로젝트는 **Inherit Global** 권한으로 시작합니다. 이때는 프로젝트 폴더 전부를 읽고 쓸 수 있습니다.[^inherit]
- 개인 계정은 처음 실행할 때 직업을 고릅니다. 고른 직업에 따라 화면 배치가 정해집니다.[^layout] **Knowledge Work** 배치에는 Local·New worktree 선택 칸이 없습니다. 그래서 지금 폴더에서 바로 일합니다.[^knowledge] 바뀐 내용을 보여 주는 Review 창도 없습니다.[^knowledge-review] 이 장대로 따라 하려면 Settings를 여세요. General에서 **Interface Layout**을 찾아 Software Engineering으로 바꾸세요.[^layout]
:::

<Quiz id="ch602-project" />

## 계획부터 받고 진행하기

숙제를 시작하기 전에 할 순서를 적을 때가 있습니다. AI에게도 먼저 계획을 세우게 할 수 있습니다. 새 대화를 시작할 때 다음 두 방식 중 하나를 고릅니다.[^planning]

| 이름 | 하는 일 | 언제 |
|---|---|---|
| Planning mode | 계획을 세운 뒤 실행 | 처음 맡기는 일 |
| Fast mode | 계획 없이 바로 실행 | 이름 바꾸기 같은 작은 일 |

출처: Antigravity 공식 문서(일부만 옮김)[^planning]

처음에는 **Planning mode**를 권합니다. 어떤 일을 할지 미리 살펴볼 수 있기 때문입니다. 계획서(Implementation plan)가 나오면 읽어 보세요. 괜찮으면 대화에 뜬 계획 카드에서 **Proceed**를 누릅니다.[^proceed] Claude Code 5장의 「계획」 모드와 같은 역할입니다. Codex 4장의 `/plan`도 같은 역할을 합니다.

일을 마치면 에이전트가 바뀐 내용을 짧게 정리합니다. 이것을 **정리 보고**(Walkthrough)라고 합니다.[^walkthrough]

![계획부터 받고 진행하는 흐름: 요청 → Planning mode로 먼저 계획 → Implementation plan(계획서) → 계획을 읽고 승인(계획 카드의 Proceed, 버튼이 없으면 proceed 입력) → 실행 → Walkthrough(정리 보고) → Review 창에서 바뀐 내용 보기](assets/ch602-plan-flow.svg)

처음에는 내 허락을 기다리는 방식이 안전합니다. 공식 문서에서는 이 방식을 **Request review**라고 부릅니다. 에이전트는 계획을 만든 뒤 멈춥니다. 그리고 내가 Proceed를 누를 때까지 기다립니다.[^review-mode] 이 방식을 쓰려면 Settings를 여세요. **General**의 **Plan Review Policy**에서 **Always Ask**를 고르세요. Request review가 설정 화면에서는 이 이름으로 보입니다.[^review-mode]

::: details 자세히 (눌러서 펼치기)
반대쪽 설정인 Always Proceed도 있습니다. 하지만 이것을 골라도 계획을 건너뛰지는 않습니다. 계획 카드에 Proceed 버튼이 없을 수 있습니다. 그때는 입력창에 proceed라고 답하면 진행합니다.[^always]
:::

<Quiz id="ch602-plan" />

## 첫 정리 맡기기

앞에서 배운 Claude Code와 Codex에 보냈던 요청을 보냅니다.

```
inbox/회의-2026-10-27-주간회의.txt 메모를 회의록으로 정리해서 notes/ 폴더에 새 파일로 저장해 줘.
```

파일을 직접 고르고 싶으면 `@` 기호를 입력해 보세요. 파일을 고를 수 있습니다. 이때 파일 내용이 대화에 붙는 것은 아닙니다. 파일이 있는 위치만 에이전트에게 전달됩니다. 에이전트는 필요할 때 그 파일을 읽습니다.[^mention]

이 가이드는 같은 요청을 터미널에서 실행했습니다. 이때 Antigravity를 실행하는 명령인 `agy`를 썼습니다. 그 결과는 [3장](03-rules-skills.md)에 있습니다. 앱과 터미널은 같은 에이전트를 씁니다([1장](01-what-is.md)).

**결과를 원본과 맞춰 보세요.** 할 일 5개가 다 옮겨졌나? 맡은 사람과 마칠 날짜가 메모와 같나? 메모에 없는 내용을 지어내지 않았나?

<Quiz id="ch602-first" />

## 바뀐 내용 보기

숙제를 고친 뒤 처음 쓴 글과 나란히 보면 차이를 알기 쉽습니다. 파일도 바뀐 기록을 남기면 비교하기 쉽습니다. 파일이 언제 어떻게 바뀌었는지 기록하는 도구가 **Git**(깃)입니다.

앱의 **Review** 창은 프로젝트의 Git 기록과 지금 파일을 비교합니다. 그래서 무엇이 바뀌었는지 볼 수 있습니다.[^review] 처음에는 **Uncommitted**가 선택되어 있습니다. 아직 Git에 기록하지 않은 변경을 모두 보여 줍니다. 그래서 내가 고친 것도 함께 보입니다. **Agent Edits**를 고르면 이 대화에서 에이전트가 고친 파일만 보입니다.[^views]

정리도구 폴더도 Git 기록을 켜 두면 편합니다. 이렇게 기록을 켠 폴더를 Git 저장소라고 합니다.

- Claude Code 3장이나 Codex 2장을 따라 했다면 이미 Git 저장소입니다.
- 아직 아니라면 Git 명령을 몰라도 됩니다. 에이전트에게 「이 폴더에 변경 기록(Git)을 켜 줘」라고 부탁할 수 있습니다. 방법은 [Claude Code 3장](../20-claude-code/03-screen-tour.md)에 있습니다. 필요할 때 따라 해 보세요. 다만 Claude Code에서 확인한 방법입니다. Antigravity에서도 그대로 되는지는 이 가이드가 확인하지 못했습니다.

Git이 아닌 폴더에서는 Review 창이 어떻게 보일까요? 이 내용은 공식 문서에 나오지 않습니다.

<Quiz id="ch602-review" />

## 직접 해 보기

1. 앱을 설치하고 로그인해 보세요.
2. New Project를 누르세요. Add Folder로 정리도구 폴더를 여세요.
3. Planning mode로 위의 요청을 보내세요. 계획을 읽은 뒤 Proceed를 누르세요.
4. 결과 회의록을 원본 메모와 맞춰 보세요. Review 창에서 바뀐 파일도 확인하세요.

**이어지는 과제**: 3장에서는 규칙(`AGENTS.md`)과 스킬을 따로 옮기지 않아도 Antigravity가 지키는지 시험합니다. 스킬은 일을 하는 방법을 담은 안내입니다.

## 정리

- 앱에서 Sign in을 누르고 개인 Google 계정으로 로그인합니다.
- New Project를 누르고 Add Folder로 폴더를 엽니다. 일반 폴더도 프로젝트로 열 수 있습니다.
- 처음에는 Planning mode를 고릅니다. 설정에서는 Request review에 해당하는 Always Ask를 고릅니다. 계획을 읽고 Proceed를 누릅니다.
- Review 창은 Git 기록과 비교해 바뀐 내용을 보여 줍니다. Agent Edits를 고르면 에이전트가 고친 것만 보입니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Project | 프로젝트 | AI가 일할 폴더와 해도 되는 일을 묶은 것 |
| Planning mode | 플래닝 모드 | 계획을 먼저 세우고 실행하는 방식 |
| Implementation plan | 임플리멘테이션 플랜 | AI가 만든 작업 계획서 |
| Walkthrough | 워크스루 | 일을 마친 뒤 바뀐 내용을 정리한 글 |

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
