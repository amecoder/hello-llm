# 7장. 배포 — GitHub Pages로 공개하기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: **GitHub Pages**는 저장소의 웹 파일을 그대로 인터넷 사이트로 올려 주는 무료 서비스입니다. 무료 계정에서는 **공개 저장소**에서만 쓸 수 있습니다.
> 배포는 외부에 영향을 주는 행동이라 **Claude Code의 되감기로 되돌릴 수 없습니다.** 공개해도 되는지 사람이 확인한 뒤 배포해야 합니다.

이 장은 2026년 11월 1일에 확인한 GitHub·Claude Code 공식 문서를 바탕으로 썼습니다. GitHub 화면은 영어 기준으로 설명합니다.

카페에서 쓸 할 일 보드를 만들었습니다. 내 컴퓨터에서는 잘 보이는데, 함께 일하는 사람에게는 무엇을 보내면 될까요? 주소 하나로 열어 볼 수 있게 하려면 인터넷에 올려야 합니다. 이제 남에게 보여 주기 전의 마지막 준비를 해 봅시다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## GitHub Pages란

카페 동료에게 할 일 보드를 보여 주려고 노트북 화면을 돌렸습니다. 동료도 자기 휴대폰에서 열어 볼 수 있으면 편하겠지요.

그러려면 보드를 이루는 파일을 인터넷에서 볼 수 있는 곳에 올려야 합니다. 저장소에 둔 웹 파일을 사이트로 게시해 주는 서비스가 GitHub Pages예요.

그런데 동료에게만 주소를 알려 주면 우리끼리 쓰는 공간이 될까요? 그렇지는 않습니다. 사이트는 인터넷에 공개되므로, 민감한 정보는 올리기 전에 지워야 해요.

**무료 계정에서는 공개 저장소에서만 Pages를 쓸 수 있고, 올린 사이트도 인터넷에 공개됩니다.**

::: details 자세히 읽기 (눌러서 펼치기)

GitHub Pages는 저장소에 있는 웹 파일을 **웹사이트로 게시하는** 서비스입니다.[^pages] 웹 페이지를 이루는 HTML·CSS·JavaScript 파일을 올리면 됩니다. 필요하면 게시하기 전에 파일을 사이트에 올릴 형태로 바꾸는데, 이 과정을 빌드라고 합니다. 할 일 보드는 파일을 그대로 올리면 되니 빌드는 신경 쓰지 않아도 됩니다.

Pages는 **정적 사이트**(Static site)를 올리는 곳입니다. 정적 사이트는 방문자에 따라 내용을 바꾸는 서버 없이, 정해진 파일을 그대로 보여 줍니다. 할 일 보드처럼 표를 보여 주는 페이지에 잘 맞습니다.

2장에서 본 것처럼, **무료 계정은 공개 저장소에서만** Pages를 쓸 수 있습니다.[^free] 그리고 Pages 사이트는 **인터넷에 공개됩니다.** 비공개 저장소에서도 Pages를 쓸 수 있는 요금제라 해도 사이트는 공개되므로, 민감한 데이터는 게시 전에 지워야 합니다.[^public-site]

:::

<Quiz id="ch707-pages" />

## 게시하는 두 가지 방법

할 일 보드 파일은 준비됐는데, 게시 방법을 고르는 곳에서 멈췄습니다. 선택지가 둘이면 어느 쪽이 내 작업에 맞는지부터 봐야겠지요.

이 보드는 파일을 그대로 올리면 됩니다. 게시 전에 파일을 사이트용으로 바꾸는 과정, 곧 빌드를 따로 손볼 필요가 없어요.

이럴 때 권장되는 방법은 "브랜치에서 게시"입니다. 저장소에서 작업 내용을 나눠 두는 갈래인 브랜치와 게시할 폴더를 골라 두세요. 이후 그 브랜치에 파일을 올리면 선택한 폴더의 내용이 게시됩니다.

**파일을 그대로 올리면 되는 할 일 보드는 "브랜치에서 게시"로 충분합니다.**

| 방법 | 언제 |
|---|---|
| 브랜치에서 게시 | 빌드 과정을 따로 손볼 필요가 없을 때(권장) |
| GitHub Actions로 게시 | 빌드 과정을 직접 정하고 싶을 때 |

출처: GitHub 공식 문서(일부만 옮김)[^two-ways]

::: details 자세히 읽기 (눌러서 펼치기)

두 번째 방법에 쓰는 GitHub Actions는 [5장](05-test.md)에서 본 기능입니다. 파일을 올릴 때마다 GitHub이 정해 둔 일을 자동으로 실행해 주는데, 여기에 사이트 게시까지 맡기는 방법입니다.

할 일 보드처럼 파일을 그대로 보여 주는 페이지는 **브랜치에서 게시**로 충분합니다. 공식 문서도 빌드 과정을 손볼 필요가 없으면 이 방법을 권합니다.[^two-ways] 브랜치와 폴더(저장소 맨 위 `/` 또는 `/docs`)를 골라 두면, 그 브랜치에 파일을 올릴 때마다 해당 폴더의 내용이 게시됩니다.[^branch-source]

:::

게시된 사이트의 주소는 `https://내아이디.github.io/저장소이름/` 형태입니다.

::: details 자세히: GitHub Actions로 게시하는 방법 (눌러서 펼치기)
이 가이드의 「직접 해 보기」에서는 쓰지 않는 방법입니다. 다만 GitHub의 입문 튜토리얼에서는 이 방법을 쓰므로, 튜토리얼을 볼 때 헷갈리지 않도록 설명해 둡니다.

설정의 Pages에서 **Source**를 **GitHub Actions**로 바꾸고 배포 설정 파일을 넣으면, 그 뒤로 `main`에 파일을 올릴 때마다 사이트가 다시 배포됩니다.[^actions-deploy]
:::

<Quiz id="ch707-ways" />

## 한도와 금지 사항

할 일 보드를 올릴 준비를 하다 보니 카페 주문도 이 페이지에서 받으면 어떨까 싶습니다. 무료로 사이트를 만들 수 있으니 다른 일에도 쓰고 싶어지지요.

하지만 무료라는 말이 모든 용도로 써도 된다는 뜻은 아닙니다. GitHub Pages는 사업이나 쇼핑몰 운영에 쓰면 안 돼요. 비밀번호나 카드 번호를 주고받는 페이지에도 쓰지 마세요.

연습용 할 일 보드는 괜찮지만, 다른 용도로 쓰려면 먼저 사용 조건을 살펴봐야 합니다. 페이지가 잘 열리는지와 허용된 용도인지는 별개예요.

**GitHub Pages는 연습용 보드를 공개하는 데 쓰고, 사업 운영이나 비밀번호·카드 번호를 받는 데는 쓰지 마세요.**

::: details 자세히 읽기 (눌러서 펼치기)

무료라고 해서 어디에나 쓸 수 있는 것은 아닙니다. 먼저 이 두 가지만 기억하세요.

- **사업에 쓰지 않기**: 사업·쇼핑몰·상업용 서비스(SaaS, 돈을 받고 제공하는 온라인 서비스)를 운영하는 데 쓰면 안 됩니다.[^business]
- **비밀번호를 받지 않기**: 비밀번호·카드 번호를 주고받는 페이지에는 쓰지 마세요.[^sensitive]

연습용 할 일 보드는 이 두 가지에 해당하지 않습니다.

:::

**방문자의 IP 주소가 기록됩니다.** IP 주소는 인터넷에 접속한 기기마다 붙는 번호입니다. Pages 사이트에 누가 들어오면, 로그인 여부와 관계없이 보안 목적으로 방문자의 IP 주소가 기록·저장됩니다.[^ip] 내 페이지에 "아무것도 모으지 않습니다"라고 쓰고 싶다면 이 점도 함께 적으세요.

::: details 자세히: 크기·시간 한도와 연습 사이트 조건 (눌러서 펼치기)
| 구분 | 한도 |
|---|---|
| 크기 | 게시된 사이트 1GB 이하 |
| 시간 | 배포가 10분을 넘으면 실패 |
| 대역폭 | 한 달 100GB(느슨한 한도) |

출처: GitHub 공식 문서(일부만 옮김)[^size][^timeout][^bandwidth]

여기서 대역폭은 방문자에게 보낸 데이터의 양을 말합니다.

**실제 서비스를 흉내 낸 연습 사이트**에도 조건이 있습니다. 배우려고 따라 만드는 것 자체는 금지하지 않습니다. 다만 코드를 직접 쓰고, 사용자 데이터를 모으지 않아야 합니다. 원본과 관계없는 교육용 사이트라는 **눈에 띄는 안내**도 달아야 합니다.[^clone-site]
:::

<Quiz id="ch707-limits" />

## 배포는 되감기로 되돌릴 수 없다

할 일 보드를 공개하기 직전, 연습 삼아 적어 둔 연락처가 눈에 들어왔습니다. 잘못 올려도 Claude Code에서 되감으면 괜찮을까요?

되감기는 작업 중인 세션 안에서 빠르게 복구하는 기능입니다. 인터넷 사이트에 게시하는 일처럼 바깥 시스템에 영향을 준 행동까지 되돌려 주지는 못해요.

민감한 정보를 올린 뒤 파일에서 지워도 공개 저장소의 Git 기록에는 그대로 남습니다. 그래서 공개 저장소에는 어느 브랜치든 파일을 올리기 전에 민감한 정보가 없는지 사람이 살펴야 해요. 아래 질문으로 마지막 확인을 해 보세요.

**배포는 Claude Code의 되감기로 되돌릴 수 없으므로, 공개해도 되는지 사람이 먼저 확인합니다.**

::: details 자세히 읽기 (눌러서 펼치기)

3단계에서 배운 Claude Code의 되감기(체크포인트)는 **세션 안에서 빠르게 복구할 때** 쓰는 기능입니다. 영구적인 기록은 Git이 맡습니다.[^checkpoint] 데이터베이스를 바꾸거나 외부 서비스를 이용하거나 **배포**하는 등 외부 시스템에 영향을 주는 행동은 체크포인트로 되돌릴 수 없습니다.[^remote]

![되감기(체크포인트)는 세션 안의 빠른 복구용이고, 영구적인 기록은 Git이 맡는다. 배포는 그 바깥 시스템이다: main에 올리면 GitHub Pages가 https://내아이디.github.io/저장소이름/ 사이트로 인터넷에 공개하고, 이것은 되감기로 되돌릴 수 없다](assets/ch707-deploy-boundary.svg)

그래서 배포 직전에는 사람이 직접 확인해야 합니다. 공식 문서도 제안된 명령이 안전한지 **승인 전에 검토할 책임은 사용자에게** 있다고 설명합니다.[^responsible]

:::

배포 전에 스스로 물어보세요.

- 5장의 확인 장치를 모두 통과했나?
- 6장의 리뷰를 마치고 PR을 합쳤나?
- 공개 저장소와 페이지에 실명·연락처·비밀번호가 없나?(9장)

민감한 정보를 올렸다면 변경 내용을 되돌리는 것만으로는 부족합니다. 공개 저장소의 Git 기록에 남기 때문입니다. [9장](09-safety.md)에서 설명한 순서대로 먼저 폐기·교체하세요.

<Quiz id="ch707-undo" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상의 설정(톱니바퀴) → 자막 → **자동 번역 → 한국어**를 고르면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Getting started with GitHub Pages for beginners | Tutorial](https://www.youtube.com/watch?v=b2r9Cdvssi0)** · GitHub · GitHub Pages로 사이트를 공개하는 과정을 보고 싶은 분. 영상은 GitHub Actions로 배포하고, 이 장은 브랜치에서 바로 배포합니다 (2026년 4월, 4분)

<YouTube id="b2r9Cdvssi0" title="Getting started with GitHub Pages for beginners | Tutorial" />

## 직접 해 보기

1. 먼저 [9장의 공개 전 점검표](09-safety.md)로 비밀값·개인 정보가 있는지 확인하세요.
2. GitHub에서 `cafe-todo-board` 저장소의 **Settings → Pages**를 여세요.
3. 「Build and deployment」의 **Source**에서 **Deploy from a branch**를 고르세요. 이어서 **Branch**에서 `main` 브랜치와 `/`(맨 위) 폴더를 고릅니다.[^quickstart]
4. 저장소 맨 위에 `index.html`이 있는지 확인하세요. GitHub Pages는 게시 폴더 맨 위에서 이 파일을 찾습니다.[^entry] 그다음 `https://내아이디.github.io/cafe-todo-board/`를 열어 보세요. 올린 내용이 반영되기까지 최대 10분쯤 걸릴 수 있습니다.[^quickstart] 할 일 보드가 보이면 성공입니다.
5. 휴대폰에서도 열어 보세요.
6. 페이지 아래에 "연습용으로 만든 페이지이며 방문 정보를 모으지 않습니다(GitHub Pages는 보안 목적으로 방문자 IP를 기록함)" 같은 안내를 달지 생각해 보세요.

**이어지는 과제**: 8장에서는 "기한 지난 할 일을 빨간색으로" 같은 개선 사항을 이슈로 적고, 개발 과정을 한 번 더 거칩니다.

## 정리

- GitHub Pages는 저장소의 웹 파일을 사이트로 올려 줍니다. 무료 계정에서는 공개 저장소에서만 쓸 수 있고, 사이트는 늘 공개됩니다.
- 빌드를 손볼 필요가 없으면 브랜치에서 게시하면 됩니다.
- 사업·쇼핑몰·비밀번호 입력에는 쓰지 마세요. 크기·시간 한도가 있고, 방문자 IP가 기록됩니다.
- 배포는 되감기로 되돌릴 수 없습니다. 확인·리뷰·공개 점검을 마친 뒤 사람이 배포해야 합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| GitHub Pages | 깃허브 페이지스 | 저장소의 웹 파일을 무료로 웹사이트로 공개해 주는 서비스 |
| Static site | 스태틱 사이트 | 정해진 파일을 그대로 보여 주는 사이트(정적 사이트) |
| Hosting | 호스팅 | 사이트를 인터넷에 올려 두는 일 |
| Bandwidth | 밴드위스 | 방문자에게 보낸 데이터의 양(대역폭) |

<ChapterDone :chapter="707" />

다음 장: [8장. 운영과 개선](08-operate.md)

[^pages]: GitHub 공식 문서, 「What is GitHub Pages?」. "GitHub Pages is a static site hosting service that takes HTML, CSS, and JavaScript files straight from a repository on GitHub, optionally runs the files through a build process, and publishes a website." https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages (확인일 2026-11-01)
[^free]: GitHub 공식 문서, 「What is GitHub Pages?」. "GitHub Pages is available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server." https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages (확인일 2026-11-01)
[^public-site]: GitHub 공식 문서, 「Configuring a publishing source for your GitHub Pages site」. "GitHub Pages sites are publicly available on the internet, even if the repository for the site is private (if your plan or organization allows it)." https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site (확인일 2026-11-01)
[^two-ways]: GitHub 공식 문서, 「Configuring a publishing source for your GitHub Pages site」. "You can publish your site when changes are pushed to a specific branch, or you can write a GitHub Actions workflow to publish your site." / "If you do not need any control over the build process for your site, we recommend that you publish your site when changes are pushed to a specific branch." https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site (확인일 2026-11-01)
[^branch-source]: GitHub 공식 문서, 「Configuring a publishing source for your GitHub Pages site」. "Whenever changes are pushed to the source branch, the changes in the source folder will be published to your GitHub Pages site." https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site (확인일 2026-11-01)
[^actions-deploy]: GitHub 공식 문서, 「Deploying your website automatically」. "Under "Build and deployment", from the **Source** dropdown, select **GitHub Actions**." / "From now on, every push to `main` redeploys your site with your latest changes." https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically (확인일 2026-11-01)
[^business]: GitHub 공식 문서, 「GitHub Pages limits」. "GitHub Pages is not intended for or allowed to be used as a free web-hosting service to run your online business, e-commerce site, or any other website that is primarily directed at either facilitating commercial transactions or providing commercial software as a service (SaaS)." https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits (확인일 2026-11-01)
[^sensitive]: GitHub 공식 문서, 「GitHub Pages limits」. "GitHub Pages sites shouldn't be used for sensitive transactions like sending passwords or credit card numbers." https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits (확인일 2026-11-01)
[^size]: GitHub 공식 문서, 「GitHub Pages limits」. "Published GitHub Pages sites may be no larger than 1 GB." https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits (확인일 2026-11-01)
[^timeout]: GitHub 공식 문서, 「GitHub Pages limits」. "GitHub Pages deployments will timeout if they take longer than 10 minutes." https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits (확인일 2026-11-01)
[^bandwidth]: GitHub 공식 문서, 「GitHub Pages limits」. "GitHub Pages sites have a _soft_ bandwidth limit of 100 GB per month." https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits (확인일 2026-11-01)
[^ip]: GitHub 공식 문서, 「What is GitHub Pages?」. "When a GitHub Pages site is visited, the visitor's IP address is logged and stored for security purposes, regardless of whether the visitor has signed into GitHub or not." https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages (확인일 2026-11-01)
[^clone-site]: GitHub 공식 문서, 「GitHub Pages limits」. "Using GitHub Pages to create a copy of an existing website as a learning exercise is not prohibited." / "you must write the code yourself, the site must not collect any user data, and you must include a prominent disclaimer on the site indicating that the project is not associated with the original and was only created for educational purposes." https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits (확인일 2026-11-01)
[^checkpoint]: Claude Code 공식 문서, 「Checkpointing」. "Checkpoints are designed for quick, session-level recovery. For permanent version history and collaboration, continue using version control, such as Git, for commits, branches, and long-term history." https://code.claude.com/docs/en/checkpointing (확인일 2026-11-01)
[^remote]: Claude Code 공식 문서, 「How Claude Code works」. "Actions that affect remote systems (databases, APIs, deployments) can't be checkpointed. You control those with your permission mode and permission rules." https://code.claude.com/docs/en/how-claude-code-works (확인일 2026-11-01)
[^responsible]: Claude Code 공식 문서, 「Security」. "You're responsible for reviewing proposed code and commands for safety before approval." https://code.claude.com/docs/en/security (확인일 2026-11-01)
[^quickstart]: GitHub 공식 문서, 「Quickstart for GitHub Pages」. "Under "Build and deployment", under "Source", select **Deploy from a branch**." / "Note that it can take up to 10 minutes for changes to your site to publish after you push the changes to GitHub." https://docs.github.com/en/pages/quickstart (확인일 2026-11-01)
[^entry]: GitHub 공식 문서, 「Creating a GitHub Pages site」. "GitHub Pages will look for an `index.html`, `index.md`, or `README.md` file as the entry file for your site." https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site (확인일 2026-11-01)
