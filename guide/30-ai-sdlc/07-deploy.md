# 7장. 배포 — GitHub Pages로 공개하기

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: **GitHub Pages**는 파일을 모아 두는 저장소의 웹 파일을 인터넷 사이트로 올려 주는 무료 서비스입니다. 무료 계정에서는 **공개 저장소**여야 씁니다.
> 사이트를 인터넷에 올리는 일을 배포라고 합니다. Claude Code의 되감기는 작업을 앞의 모습으로 돌리는 기능입니다. 배포는 바깥 세상에 영향을 줍니다. 그래서 **Claude Code의 되감기로 되돌릴 수 없습니다.** 공개해도 되는지는 사람이 확인하고 누릅니다.

이 장은 2026년 11월 1일에 확인한 GitHub·Claude Code 공식 문서를 바탕으로 썼습니다. GitHub 화면 이름은 영어로 적었습니다.

## GitHub Pages란

숙제로 만든 웹 페이지를 다른 사람도 보게 하려면 인터넷에 올려야 합니다. **GitHub Pages**는 저장소의 웹 파일을 받아 **웹사이트로 올려 주는** 서비스입니다. HTML·CSS·JavaScript는 웹 페이지를 이루는 파일입니다.[^pages]

때로는 파일을 사이트에 올릴 모양으로 바꿔야 합니다. 이 과정을 빌드라고 합니다. 할 일 보드는 파일을 그대로 올리면 됩니다. 그래서 빌드는 신경 쓰지 않아도 됩니다.

Pages는 **정적 사이트**(Static site)를 올리는 곳입니다. 정적 사이트는 정해진 파일을 그대로 보여 줍니다. 방문자마다 내용을 바꿔 만드는 서버 프로그램은 필요하지 않습니다. 할 일 보드처럼 표를 보여 주는 페이지에 잘 맞습니다.

2장에서 본 것처럼, **무료 계정은 공개 저장소에서만** Pages를 쓸 수 있습니다.[^free] 그리고 Pages 사이트는 **인터넷에 공개됩니다.** 요금제에 따라 비공개 저장소에서도 Pages를 쓸 수 있습니다. 하지만 그때도 사이트는 공개됩니다. 그래서 개인 정보 같은 민감한 자료는 올리기 전에 지워야 합니다.[^public-site]

<Quiz id="ch707-pages" />

## 게시하는 두 가지 방법

작업 내용을 따로 나눠 두는 갈래를 브랜치라고 합니다.

| 방법 | 언제 |
|---|---|
| 브랜치에서 게시 | 빌드를 따로 바꿀 필요가 없을 때(권장) |
| GitHub Actions로 게시 | 빌드 방법을 직접 정하고 싶을 때 |

출처: GitHub 공식 문서(일부만 옮김)[^two-ways]

두 번째 방법의 GitHub Actions는 [5장](05-test.md)에서 본 기능입니다. 파일을 올릴 때마다 GitHub이 정해 둔 일을 자동으로 합니다. 이 방법은 사이트를 올리는 일까지 맡깁니다.

할 일 보드처럼 파일을 그대로 보여 주는 페이지는 **브랜치에서 게시**로 충분합니다. 공식 문서도 빌드 방법을 바꿀 필요가 없으면 이 방법을 권합니다.[^two-ways]

브랜치는 작업 내용을 따로 나눠 두는 갈래입니다. 올릴 브랜치와 폴더를 고르면 됩니다. 폴더는 저장소 맨 위 `/` 또는 `/docs`를 고릅니다. 그 뒤로 해당 브랜치에 파일을 올릴 때마다 그 폴더의 내용이 사이트에 올라갑니다.[^branch-source]

게시된 사이트의 주소는 `https://내아이디.github.io/저장소이름/` 모양입니다.

::: details 자세히: GitHub Actions로 게시하는 방법 (눌러서 펼치기)
이 가이드의 「직접 해 보기」에서는 쓰지 않습니다. GitHub의 입문 안내는 이 방법을 씁니다. 그래서 그 안내를 볼 때 헷갈리지 않도록 적어 둡니다.

설정의 Pages에서 **Source**를 **GitHub Actions**로 바꿉니다. 이어서 사이트를 올릴 방법을 적은 배포 설정 파일을 넣습니다. 그러면 그 뒤로 `main`에 올릴 때마다 사이트가 다시 올라갑니다.[^actions-deploy]
:::

<Quiz id="ch707-ways" />

## 한도와 금지 사항

무료지만 쓰면 안 되는 곳이 있습니다. 먼저 이 두 가지만 기억하세요.

- **사업에 쓰지 않기**: 사업·쇼핑몰·상업용 서비스 운영은 금지입니다. 상업용 서비스에는 돈을 받고 제공하는 온라인 서비스인 SaaS도 들어갑니다.[^business]
- **비밀번호를 받지 않기**: 비밀번호·카드 번호를 주고받는 페이지에는 쓰지 마세요.[^sensitive]

연습용 할 일 보드는 둘 다 해당하지 않습니다.

**방문자의 IP 주소가 기록됩니다.** IP 주소는 인터넷에 접속한 기기마다 붙는 번호입니다. Pages 사이트에 누가 들어오면 이 번호를 기록하고 저장합니다. 로그인하지 않아도 안전을 지키기 위해 기록합니다.[^ip] 내 페이지에 "아무것도 모으지 않습니다"라고 쓰고 싶다면 이 점도 함께 적으세요.

::: details 자세히: 크기·시간 한도와 연습 사이트 조건 (눌러서 펼치기)
| 구분 | 한도 |
|---|---|
| 크기 | 게시된 사이트 1GB 이하 |
| 시간 | 배포가 10분을 넘으면 실패 |
| 대역폭 | 한 달 100GB(느슨한 한도) |

출처: GitHub 공식 문서(일부만 옮김)[^size][^timeout][^bandwidth]

GB는 파일이나 데이터의 양을 세는 단위입니다. 방문자에게 보낸 데이터의 양을 대역폭이라고 합니다.

**실제 서비스를 흉내 낸 연습 사이트**에는 조건이 있습니다. 배우려고 따라 만드는 것 자체를 금지하지는 않습니다. 하지만 다음 조건을 지켜야 합니다.[^clone-site]

- 코드를 직접 씁니다.
- 사용자 데이터를 모으지 않습니다.
- 원본과 관계없는 교육용 사이트라고 **눈에 띄게 안내**합니다.
:::

<Quiz id="ch707-limits" />

## 배포는 되감기로 되돌릴 수 없다

숙제를 고치다가 잘못 지우면 앞의 모습으로 돌리고 싶을 때가 있습니다. 3단계에서 배운 Claude Code의 되감기도 이런 때 쓰는 기능입니다. 되돌아갈 지점을 체크포인트라고 합니다.

이 기능은 **한 번 이어서 작업하는 동안 빠르게 되돌리는 용도**입니다. 이 작업 시간을 세션이라고 합니다. 오래 남길 기록은 파일의 변화를 기록하는 Git이 맡습니다.[^checkpoint]

하지만 바깥 시스템에 영향을 준 일은 체크포인트로 되돌릴 수 없습니다. 자료를 모아 두는 데이터베이스나 외부 서비스를 바꾼 일이 여기에 속합니다. **배포**도 마찬가지입니다.[^remote]

![되감기(체크포인트)는 세션 안의 빠른 복구용이고, 영구적인 기록은 Git이 맡는다. 배포는 그 바깥 시스템이다: main에 올리면 GitHub Pages가 https://내아이디.github.io/저장소이름/ 사이트로 인터넷에 공개하고, 이것은 되감기로 되돌릴 수 없다](assets/ch707-deploy-boundary.svg)

그래서 배포 직전에 사람이 확인합니다. 공식 문서도 AI가 제안한 명령을 살펴보라고 안내합니다. **실행을 허락하기 전에 안전한지 확인할 책임은 사용자에게** 있습니다.[^responsible]

배포 전에 이 질문을 해 보세요.

- 5장의 확인 장치가 통과했나?
- 6장에서 배운 코드 살펴보기, 즉 리뷰를 마쳤나? 변경 내용을 합쳐 달라는 요청인 PR도 합쳤나?
- 공개 저장소와 페이지에 실명·연락처·비밀번호가 없나?(9장)

민감한 것을 올렸다면 되돌리는 것만으로는 부족합니다. 공개 저장소의 Git 기록에 남기 때문입니다. [9장](09-safety.md)의 순서를 따르세요. 비밀값은 비밀번호처럼 숨겨야 하는 값입니다. 먼저 해당 비밀값을 못 쓰게 하고 새것으로 바꿔야 합니다.

<Quiz id="ch707-undo" />

## 영상으로 더 보기

회사가 직접 만든 소개 영상입니다. 화면과 기능 이름은 이 장의 설명과 다를 수 있습니다.

> 아래 영상은 모두 **영어**입니다. YouTube 영상에서 설정(톱니바퀴)을 누르세요. 자막을 누르고 **자동 번역 → 한국어**를 고르세요. 그러면 한국어 자막으로 볼 수 있습니다. 영상은 이 페이지 안에서 바로 재생됩니다.

**[Getting started with GitHub Pages for beginners | Tutorial](https://www.youtube.com/watch?v=b2r9Cdvssi0)** · GitHub · GitHub Pages로 사이트를 공개하는 과정을 보고 싶은 분. 영상은 GitHub Actions로 배포합니다. 이 장은 브랜치에서 바로 배포합니다 (2026년 4월, 4분)

<YouTube id="b2r9Cdvssi0" title="Getting started with GitHub Pages for beginners | Tutorial" />

## 직접 해 보기

1. 먼저 [9장의 공개 전 점검표](09-safety.md)를 보세요. 비밀번호처럼 숨겨야 하는 비밀값과 개인 정보가 있는지 확인하세요. 공개해도 되는지 살피는 단계입니다.
2. GitHub에서 `cafe-todo-board` 저장소를 여세요. **Settings → Pages**를 차례로 누르세요.
3. 「Build and deployment」에서 **Source**를 찾으세요. **Deploy from a branch**를 고르세요. 이어서 **Branch**에서 `main` 브랜치를 고르세요. 폴더는 저장소 맨 위를 뜻하는 `/`를 고르세요.[^quickstart]
4. 저장소 맨 위에 `index.html`이 있는지 확인하세요. GitHub Pages는 게시 폴더 맨 위에서 이 파일을 찾습니다.[^entry] 그다음 `https://내아이디.github.io/cafe-todo-board/`를 여세요. 올린 내용이 보이기까지 최대 10분쯤 걸릴 수 있습니다.[^quickstart] 할 일 보드가 보이면 성공입니다.
5. 휴대폰에서도 열어 보세요.
6. 페이지 아래에 안내를 달지 생각해 보세요. "연습용으로 만든 페이지이며 방문 정보를 모으지 않습니다(GitHub Pages는 보안 목적으로 방문자 IP를 기록함)"처럼 쓸 수 있습니다.

**이어지는 과제**: 8장에서는 "기한 지난 할 일을 빨간색으로" 같은 개선할 일을 적습니다. 이렇게 할 일을 적어 두는 글을 이슈라고 합니다. 이를 바탕으로 작업 과정을 한 번 더 따라갑니다.

## 정리

- GitHub Pages는 저장소의 웹 파일을 사이트로 올립니다. 무료 계정은 공개 저장소에서만 쓸 수 있습니다. 사이트는 늘 공개됩니다.
- 빌드를 바꿀 필요가 없으면 브랜치에서 게시합니다.
- 사업·쇼핑몰·비밀번호 입력에는 쓰지 않습니다. 사이트 크기와 배포에 걸리는 시간에는 한도가 있습니다. 자세한 내용은 앞의 ‘자세히: 크기·시간 한도와 연습 사이트 조건’을 눌러 확인하세요. 방문자 IP도 기록됩니다.
- 배포는 되감기로 되돌릴 수 없습니다. 그래서 테스트와 코드 살펴보기, 공개 전 확인을 마치고 사람이 누릅니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| GitHub Pages | 깃허브 페이지스 | 저장소 파일을 무료 웹사이트로 올리는 서비스 |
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
