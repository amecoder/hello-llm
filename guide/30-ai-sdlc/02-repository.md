# 2장. GitHub 저장소 만들기 — 프로젝트의 집 짓기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 저장소(Repository)는 프로젝트 파일과 **모든 변경 기록**을 두는 곳입니다. GitHub에 저장소를 만들면 내 컴퓨터 밖에도 안전한 사본이 생깁니다. 다른 사람과 함께 작업할 수도 있습니다.
> 공개·비공개에 따라 **나중에 무료로 웹에 공개할 수 있는지**가 달라집니다. 그래서 만들 때부터 정해 둡니다.

이 장은 2026년 11월 1일에 확인한 GitHub 공식 문서를 바탕으로 썼습니다. GitHub 화면 이름은 영어로 적었습니다. 3단계에서 Git으로 파일의 "변경 기록"을 남겨 봤나요? 이번에는 그 기록을 인터넷에 올려 둡니다.

## Git과 GitHub, 저장소

숙제 글을 고칠 때, 어디를 고쳤는지 남겨 두면 편합니다. 파일이 어떻게 바뀌었는지 기록하는 도구가 **Git**입니다. 이런 도구를 버전 관리 시스템이라고 합니다.[^git] 3단계에서 Claude에게 "기록해 줘"라고 했던 일을 떠올려 보세요. 그렇게 남긴 Git의 기록을 **커밋**이라고 합니다.

**GitHub**은 Git으로 관리하는 프로젝트를 인터넷에 올려 두는 서비스입니다. 계획을 세우고 함께 작업하는 도구도 있습니다.[^git] 그 안에서 코드와 파일을 두는 곳이 **저장소**입니다. 코드는 컴퓨터가 할 일을 적은 글입니다. 저장소에서는 파일을 보관하고, 바뀔 때마다 커밋으로 기록합니다. 다른 사람과 함께 작업할 수도 있습니다.[^repo]

자주 나오는 말을 미리 알아 두세요.

| 말 | 뜻 |
|---|---|
| 브랜치(branch) | 기본 파일에 영향을 주지 않고 따로 작업하는 갈래 |
| 병합(merge) | 한 갈래에서 바꾼 것을 다른 갈래에 합치기 |
| 원격(remote) | 내 컴퓨터가 아닌 GitHub에 있는 저장소 |
| 복제(clone) | 저장소를 기록째 내 컴퓨터로 내려받기 |

출처: GitHub 공식 문서(일부만 옮김)[^terms]

<Quiz id="ch702-basics" />

## 공개와 비공개

저장소를 만들 때는 **누구에게 보여 줄지** 먼저 정합니다. 이것을 공개 범위라고 합니다.

| 범위 | 볼 수 있는 사람 |
|---|---|
| 공개(Public) | 인터넷의 누구나 |
| 비공개(Private) | 나와 내가 공유한 사람 |

출처: GitHub 공식 문서[^visibility]

이 가이드에서는 **Public**(공개)을 고릅니다. 7장에서 만든 것을 웹에 올려 공개하기 때문입니다. **무료 계정은 공개 저장소에서만 GitHub Pages(무료 웹 공개)를 쓸 수 있습니다.**[^pages-free] GitHub의 처음 배우는 사람을 위한 안내도 같은 이유로 **Public**을 고르게 합니다.[^tutorial-public]

공개 저장소는 주의해서 써야 합니다. 코드 전체가 누구에게나 보이기 때문입니다. 그래서 프로그램에서 공격에 쓰일 빈틈을 찾는 사람이 생길 위험이 커집니다. 코드에 적힌 비밀번호처럼 남에게 알려지면 곤란한 정보를 노릴 수도 있습니다.[^public-risk] **공개 저장소에는 개인 정보·비밀번호·실명이 든 메모를 넣지 않습니다.** 실명은 실제 이름을 뜻합니다. 9장에서 자세히 다룹니다.

::: details 나중에 비공개로 바꾸면? (눌러서 펼치기)
나중에 바꿀 수도 있지만 주의할 점이 있습니다. 무료 계정에서 공개 저장소를 비공개로 바꾸면, 올려 둔 Pages 사이트가 자동으로 내려갑니다.[^switch]
:::

<Quiz id="ch702-visibility" />

## README·.gitignore·라이선스

새 저장소를 만들 때 세 가지 파일을 함께 넣을 수 있습니다.[^options]

- **README**: 방문자가 가장 먼저 보는 설명서입니다.[^readme] 무엇을 만드는지, 왜 쓸모 있는지, 어떻게 시작하는지 적습니다. GitHub의 따라 하기 안내에서는 **Add README**를 고르게 합니다. 처음 넣는 파일이자 프로젝트를 설명하는 자리가 되기 때문입니다.[^add-readme]
- **.gitignore**: Git이 커밋을 남길 때 **빼놓을 파일**을 적는 목록입니다.[^gitignore] 비밀번호가 든 설정 파일처럼 올리면 안 되는 것을 적습니다. 다만 **이미 커밋한 파일은 목록에 적기만 해서는 빠지지 않습니다.**[^already] 그래서 처음부터 적어 두는 편이 좋습니다.
- **라이선스**: 다른 사람이 내 코드를 어떻게 써도 되는지 알려 주는 사용 허락입니다. 반드시 고를 필요는 없습니다.[^license] 고르지 않으면 기본 저작권법을 따릅니다. 그래서 다른 사람은 내 코드를 복사하거나 나눠 주거나 고쳐 쓸 수 없습니다.[^license] 연습용 저장소라면 고르지 않아도 됩니다.

::: details 라이선스를 고르고 싶다면 (눌러서 펼치기)
고르기 어렵다면 GitHub은 choosealicense.com을 권합니다. 다만 GitHub도 이 안내가 법률 조언은 아니라고 밝힙니다. 법에 관한 전문가의 조언을 대신하지는 않는다는 뜻입니다.[^not-lawyer]
:::

::: details 이미 Git 기록이 있는 폴더를 올릴 때 (눌러서 펼치기)
이 가이드처럼 새 저장소를 처음 만들 때는 신경 쓰지 않아도 됩니다.

이미 Git 기록이 있는 저장소를 가져올 때는 이 세 가지를 고르지 마세요. GitHub에 새로 생긴 파일과 내 폴더의 기록이 엇갈릴 수 있습니다. 그러면 Git이 어느 쪽을 남길지 몰라 멈춥니다. 이것을 병합 충돌(merge conflict)이라고 합니다.[^conflict]
:::

<Quiz id="ch702-files" />

## 내 컴퓨터와 연결하기

GitHub의 저장소를 내 컴퓨터로 가져와 봅시다. 이렇게 기록째 내려받는 일을 **복제**(clone)라고 합니다. 복제한 사본은 GitHub의 원본과 **연결된 채로** 남습니다. 그래서 내가 기록한 것을 다시 올릴 수 있습니다.[^clone]

![GitHub 저장소(원본)를 복제(clone)해 내 컴퓨터 폴더와 Git 기록으로 가져오고, 내가 기록한 것은 다시 GitHub 저장소로 올린다. 복제한 사본은 원본과 연결된 채로 남는다](assets/ch702-clone.svg)

가져오는 방법은 여럿입니다.

| 방법 | 이럴 때 |
|---|---|
| GitHub Desktop | 공식 입문 안내처럼 화면의 버튼으로 작업할 때 |
| Claude Code에게 부탁 | 3단계처럼 말로 맡기고 싶을 때 |

출처: 이 가이드의 정리(GitHub Desktop은 공식 입문 안내의 방법)[^clone]

Claude Code에게는 아래처럼 부탁해 보세요. 먼저 GitHub에서 저장소를 엽니다. 브라우저 위쪽 주소창에 보이는 주소를 쓰면 됩니다. 예를 들면 `https://github.com/내아이디/cafe-todo-board`입니다.

```
이 GitHub 저장소를 ~/hello-ai-연습/할일보드 폴더로 복제해 줘: <저장소 주소>
```

**이미 있는 폴더를 올릴 수도 있습니다.** 3단계 정리도구처럼 내 컴퓨터에 있던 폴더도 GitHub에 올릴 수 있습니다. Git으로 관리하지 않던 폴더라면 먼저 Git 저장소로 만듭니다.[^existing] 다만 이 가이드는 **할 일 보드를 새 저장소로** 만듭니다. 정리도구에는 메모 원본이 있습니다. 공개 저장소에 그대로 올리면 메모 내용도 누구나 볼 수 있습니다. 그래서 그대로 올리는 것은 피하는 편이 안전합니다.

<Quiz id="ch702-clone" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상에서 설정을 여는 톱니바퀴를 누르세요. 자막을 누른 뒤 **자동 번역 → 한국어**를 고르세요. 그러면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[What is GitHub?](https://www.youtube.com/watch?v=pBy1zgt0XPc)** · GitHub · GitHub가 무엇을 하는 곳인지 먼저 알고 싶은 분 (2022년 11월, 3분)

<YouTube id="pBy1zgt0XPc" title="What is GitHub?" />

**[A brief introduction to Git for beginners | GitHub](https://www.youtube.com/watch?v=r8jQ9hVA2qs)** · GitHub · 기록을 남기는 커밋과 작업 갈래인 브랜치를 배우고 싶은 분. 이 가이드에서는 이런 명령을 AI가 대신 실행하니 외울 필요는 없습니다 (2024년 5월, 9분)

<YouTube id="r8jQ9hVA2qs" title="A brief introduction to Git for beginners | GitHub" />

## 직접 해 보기

1. [github.com](https://github.com)에 가입하거나 로그인해 보세요. 무료 계정이면 됩니다.
2. 오른쪽 위 **+**(더하기 모양)를 누르세요. 이어서 새 저장소를 만드는 **New repository**를 고르세요. 이름은 `cafe-todo-board`로 적습니다. 공개 범위는 **Public**으로 고르고, **Add README**도 고르세요. `.gitignore`도 함께 넣을 수 있으면 넣으세요. 이것은 비밀번호가 든 설정 파일처럼 올리지 않을 파일을 적는 목록입니다. 어떤 목록을 고를지는 화면 안내를 따릅니다. 이 장에서는 특정 목록을 정하지 않습니다.
3. 저장소 화면에서 README가 보이는지 확인해 보세요. 첫 설명서가 들어갔는지 살펴보는 것입니다.
4. GitHub Desktop이나 Claude Code로 저장소를 `~/hello-ai-연습/할일보드`에 복제해 보세요. 나중에 내 컴퓨터의 기록을 GitHub에 올리는 일은 푸시(push)라고 합니다. 4장에서 다룹니다. 푸시하려면 그 도구가 내 GitHub 계정에 로그인돼 있어야 합니다. 처음 올릴 때 로그인 창이 뜨면 안내를 따르세요.
5. 복제한 폴더를 Claude Code 앱에서 여세요. 폴더 안에 README.md가 있는지 확인해 보세요. 설명서가 내 컴퓨터에도 잘 내려왔는지 보는 것입니다.

**이어지는 과제**: 3장에서는 이 저장소에 무엇을 만들지 정합니다. Claude의 질문에 답하며, 만들 것을 적은 문서인 SPEC.md로 정리합니다.

## 정리

- Git은 파일의 변경 기록을 남기는 도구입니다. GitHub은 그 기록을 인터넷에 두고 함께 작업하는 곳입니다. 저장소는 프로젝트의 집입니다.
- 무료 계정은 공개 저장소에서만 GitHub Pages를 쓸 수 있습니다. 공개 저장소에는 개인 정보를 넣지 않습니다.
- README는 설명서입니다. .gitignore는 올리지 않을 목록이고, 라이선스는 사용 허락입니다. .gitignore는 처음부터 적습니다.
- 복제한 사본은 GitHub과 연결된 채로 남습니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Git | 깃 | 파일이 어떻게 바뀌었는지 기록하는 도구 |
| GitHub | 깃허브 | Git 저장소를 인터넷에 두고 함께 작업하는 서비스 |
| README | 리드미 | 저장소의 첫 설명서 |
| .gitignore | 깃이그노어 | Git이 기록할 때 빼놓을 파일 목록 |
| Clone | 클론 | 저장소를 기록째 내 컴퓨터로 내려받기(복제) |

<ChapterDone :chapter="702" />

다음 장: [3장. 기획과 명세](03-plan-spec.md)

[^git]: GitHub 공식 문서, 「What is GitHub?」. "Git is a version control system that tracks changes to files." https://docs.github.com/en/get-started/start-your-journey/what-is-github (확인일 2026-11-01)
[^repo]: GitHub 공식 문서, 「Creating a repository for your project on GitHub」. "It stores your files, tracks each change as a commit, and gives collaborators a shared place to work." https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github (확인일 2026-11-01)
[^terms]: GitHub 공식 문서, 「About repositories」. "Branch | A parallel version of your code that is contained within the repository, but does not affect the primary or main branch." / "Merge | To take the changes from one branch and apply them to another." / "Remote | A repository stored on GitHub, not on your computer." https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories (확인일 2026-11-01)
[^visibility]: GitHub 공식 문서, 「About repositories」. "Public repositories are accessible to everyone on the internet." / "Private repositories are only accessible to you, people you explicitly share access with, and, for organization repositories, certain organization members." https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories (확인일 2026-11-01)
[^pages-free]: GitHub 공식 문서, 「What is GitHub Pages?」. "GitHub Pages is available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server." https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages (확인일 2026-11-01)
[^tutorial-public]: GitHub 공식 문서, 「Creating a repository for your project on GitHub」. "Use the **Choose visibility** dropdown menu to select **Public** so you can publish your software project to a live site later in this series." https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github (확인일 2026-11-01)
[^public-risk]: GitHub 공식 문서, 「About repositories」. "Public repositories expose your codebase to everyone, increasing the risk that attackers might exploit vulnerabilities or access sensitive information." https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories (확인일 2026-11-01)
[^switch]: GitHub 공식 문서, 「Setting repository visibility」. "Any published GitHub Pages site will be automatically unpublished." https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility (확인일 2026-11-01)
[^options]: GitHub 공식 문서, 「Creating a new repository」. "If you're importing an existing repository to GitHub, don't choose any of these options, as you may introduce a merge conflict." https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository (확인일 2026-11-01)
[^readme]: GitHub 공식 문서, 「About the repository README file」. "A README is often the first item a visitor will see when visiting your repository." https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes (확인일 2026-11-01)
[^add-readme]: GitHub 공식 문서, 「Creating a repository for your project on GitHub」. "Select **Add README**. This gives your repository a starting file and a place to describe your software project." https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github (확인일 2026-11-01)
[^gitignore]: GitHub 공식 문서, 「Ignoring files」. "You can create a `.gitignore` file in your repository's root directory to tell Git which files and directories to ignore when you make a commit." https://docs.github.com/en/get-started/git-basics/ignoring-files (확인일 2026-11-01)
[^already]: GitHub 공식 문서, 「Ignoring files」. "If you want to ignore a file that is already checked in, you must untrack the file before you add a rule to ignore it." https://docs.github.com/en/get-started/git-basics/ignoring-files (확인일 2026-11-01)
[^license]: GitHub 공식 문서, 「Licensing a repository」. "A software license tells others what they can and can't do with your source code, so it's important to make an informed decision." / "However, without a license, the default copyright laws apply, meaning that you retain all rights to your source code and no one may reproduce, distribute, or create derivative works from your work." https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository (확인일 2026-11-01)
[^not-lawyer]: GitHub 공식 문서, 「Licensing a repository」. "We hope it helps, but please keep in mind that we’re not lawyers and that we make mistakes like everyone else." https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository (확인일 2026-11-01)
[^conflict]: GitHub 공식 문서, 「Creating a new repository」. "If you're importing an existing repository to GitHub, don't choose any of these options, as you may introduce a merge conflict." https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository (확인일 2026-11-01)
[^clone]: GitHub 공식 문서, 「Connecting to your code locally」. "Cloning creates a copy of your repository on your computer that stays connected to the version on GitHub." https://docs.github.com/en/get-started/start-your-journey/connecting-to-your-code-locally (확인일 2026-11-01)
[^existing]: GitHub 공식 문서, 「Adding locally hosted code to GitHub」. "If your locally-hosted code isn't tracked by any VCS, the first step is to initialize a Git repository." https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github (확인일 2026-11-01)
