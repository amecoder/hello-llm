# 9장. 안전과 책임 — 비밀값·공개·라이선스

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 비밀번호나 API 키 같은 **비밀값은 절대 저장소에 올리지 않습니다.** 저장소는 프로젝트 파일을 모아 두는 곳입니다. 파일의 바뀐 모습을 기록하는 커밋을 하면, 파일을 지워도 Git 기록에 남습니다.
> 새어 나갔다면 기록부터 지우지 마세요. **그 비밀값을 먼저 못 쓰게 하고 새 값으로 바꾸는(폐기·교체)** 것이 첫 번째 일입니다.

이 장은 2026년 11월 1일에 확인한 자료로 썼습니다. GitHub·Claude Code 공식 문서와 Anthropic 소비자 약관입니다. 약관은 서비스를 쓸 때 지켜야 할 약속입니다.

어느 AI에나 통하는 안전 수칙은 [1단계 9장](../00-common/09-safety.md)에 있습니다. 이 장은 **공개 저장소와 배포**에서 생기는 위험을 다룹니다. 배포는 만든 것을 다른 사람이 쓰도록 내놓는 일입니다. 이 글은 법률 조언이 아닙니다. 중요한 결정은 전문가와 확인하세요.

## 비밀값은 올리지 않는다

게임 계정의 비밀번호를 알면 남도 들어올 수 있습니다. 프로그램에도 이런 비밀번호가 있습니다. 중요한 시스템과 데이터에 들어가게 해 주는 **비밀값**입니다. 들어갈 자격을 보여 준다는 뜻으로 자격 증명이라고도 합니다. 외부 서비스를 쓰는 열쇠인 API 키와 토큰, 데이터를 모아 둔 데이터베이스의 비밀번호가 그 예입니다.[^secret] GitHub은 이런 중요한 정보를 **절대** 저장소에 올리지 말라고 합니다.[^never]

왜 그렇게 강하게 말할까요? 커밋한 비밀값은 **Git 기록의 일부**가 됩니다. 그래서 최신 파일에서 지워도 기록에는 남습니다.[^history] 게다가 공개 저장소의 비밀값은 검색 엔진에 잡힙니다. 비밀값을 찾아 모으는 전문 수집기에도 걸립니다.[^indexed]

흔히 다음과 같은 곳에서 비밀값이 샙니다.[^paths]

- 시험하려고 넣은 값을 실수로 커밋
- `.env` 같은 설정 파일
- 문서·README(프로젝트를 소개하는 파일) 예시에 적은 진짜 키

<Quiz id="ch709-secret" />

## 세 겹으로 지키기

| 단계 | 하는 일 | 근거 |
|---|---|---|
| 1. 넣지 않기 | `.gitignore`에 적기, Claude 읽기 막기 | 2장, 이 절 |
| 2. 막히기 | GitHub 푸시 보호로 막기 | 이 절 |
| 3. 바꾸기 | 새면 즉시 폐기·교체 | 이 절 |

출처: 이 가이드의 정리(근거는 각 각주)

![비밀값이 공개 저장소에 닿으려면 1. 넣지 않기(.gitignore에 먼저 적기, Read 거부 규칙, 저장소 밖에 두기)와 2. 막히기(GitHub 푸시 보호)를 지나야 한다. 그래도 새었다면 3. 바꾸기(즉시 폐기·교체)](assets/ch709-three-layers.svg)

**1. 넣지 않기.** 할 일은 세 가지입니다. 위에서부터 차례로 하세요.

- **`.gitignore`에 먼저 적기**: 비밀값이 든 파일은 처음부터 `.gitignore`에 적습니다(2장). 이것은 Git이 무시할 파일 목록입니다. 순서가 중요합니다. 이미 커밋한 파일은 목록에 적기만 해서는 무시되지 않습니다.
- **Claude가 못 읽게 막기**: Claude Code에는 무엇을 해도 되는지 정하는 권한 규칙이 있습니다. 여기에 읽기를 뜻하는 `Read`의 거부 규칙을 넣습니다. 예를 들어 `Read(./.env)`라고 적으면 Claude의 파일 도구가 `.env`를 읽지 못합니다.[^deny] 직접 적기 어렵다면 Claude에게 부탁해 보세요. "`.env`를 읽지 못하게 권한 규칙에 `Read(./.env)` 거부 규칙을 넣어 줘"라고 하면 됩니다. 권한은 [Claude Code 4장](../20-claude-code/04-permissions-undo.md)에서 다뤘습니다.
- **저장소 밖에 두기**: 거부 규칙도 완벽하지는 않습니다. 파일 이름을 대지 않고 읽는 명령은 막지 못합니다. 예를 들면 파일 하나를 고르지 않고 폴더 안의 파일을 한꺼번에 읽는 식입니다. 다른 프로그램까지 막지도 못합니다.[^deny-limit] 그래서 비밀값 파일은 처음부터 저장소 폴더 밖에 두는 편이 가장 안전합니다.

자동으로 일을 하는 GitHub Actions(5장)에 비밀값이 필요할 때도 있습니다. 이때도 저장소 파일에 적지 않습니다. 대신 GitHub의 **Secrets**에 넣습니다. 저장소 설정에서 비밀값을 따로 맡아 두는 곳입니다.[^actions-secret][^gh-secrets] 할 일 보드에는 비밀값이 필요 없습니다. 지금은 이런 곳이 있다는 것만 알아 두세요.

**2. 막히기.** 내 기록을 GitHub 저장소로 보내는 일을 푸시라고 합니다. GitHub의 **푸시 보호**는 비밀값이 든 푸시를 저장소에 닿기 **전에** 막습니다.[^push] 내 계정에는 공개 저장소로 비밀값을 올리지 못하게 막는 보호가 기본으로 켜져 있습니다.[^push] 하지만 모든 종류의 비밀값을 잡는다는 보장은 없습니다. 마지막으로 한 번 더 막아 주는 장치이니, 1단계를 먼저 지키세요.

**3. 바꾸기.** 비밀값이 새었다는 경고를 받으면 **즉시 새 값으로 바꿉니다**.[^rotate] 값을 바꿔도 예전 값은 Git 기록에 남습니다. 그 값까지 지우려면 Git 기록을 다시 써야 합니다. 하지만 이 일은 함께 쓰는 사람과 의논해야 합니다. 다른 문제가 생길 수도 있습니다. 그래서 공식 문서도 지울 것이 비밀값이라면 **첫 단계는 폐기·교체**라고 합니다. 새어 나간 값을 못 쓰게 하고 새 값으로 바꾸라는 뜻입니다.[^revoke-first]

<Quiz id="ch709-layers" />

## 공개에 따라오는 것

공개 저장소와 Pages 사이트는 누구나 봅니다(2·7장). Pages 사이트는 GitHub에 올린 파일로 만든 웹사이트입니다. 그래서 공개 전에 다음을 살펴보세요.

- **개인 정보**: 실명·연락처·주소가 든 메모는 넣지 않습니다. 3단계에서 다룬 정리도구에 넣은 메모도 마찬가지입니다. 개인 정보가 들어 있을 수 있으니 그대로 올리지 않습니다.
- **방문자 정보**: Pages는 보안을 위해 방문자의 IP를 기록합니다(7장). IP는 인터넷에서 쓰는 주소입니다.
- **승인 책임**: AI가 제안한 코드와 명령을 살펴보세요. 실행을 허락하기 전에 안전한지 확인할 책임은 사용자에게 있습니다.[^responsible]

<Quiz id="ch709-public" />

## 라이선스와 AI가 만든 결과물

내가 만든 레고 설명서를 남이 고쳐 나눠 줘도 될까요? 내 코드도 남이 어떻게 써도 되는지 정할 수 있습니다. 이런 사용 규칙을 **라이선스**라고 합니다.

라이선스를 정하지 않으면 기본 저작권법이 적용됩니다. 그래서 다른 사람은 내 코드를 복사하거나 나눠 주거나 고쳐 쓸 수 없습니다(2장). 남이 써도 되게 하고 싶다면 라이선스를 고릅니다.

**AI가 만든 코드의 권리**는 이 가이드에서 공식 입장을 찾지 못했습니다. Claude 개인 계정 약관은 조건을 붙여 말합니다. 회사가 가진 권리가 "있다면" 그 권리를 사용자에게 넘긴다는 뜻입니다.[^outputs] 회사에 그런 권리가 있다는 말은 아닙니다. "AI가 만든 코드에 저작권이 생기는가"에도 답하지 않습니다. 그래서 이 말만으로 코드의 권리가 누구에게 있는지 알 수는 없습니다. 중요한 곳에 쓴다면 전문가와 확인하세요.

::: details 자세히: 확인한 약관 조항 (눌러서 펼치기)
확인한 것은 Claude 개인 계정에 적용되는 Anthropic 소비자 약관입니다. Codex·Antigravity는 각 회사 약관을 따릅니다. AI가 내놓은 결과물을 출력물(Outputs)이라고 합니다. 약관을 지키는 사용자에게 Anthropic은 자신이 가진 권리를 넘깁니다. 단, 그런 권리가 **"있다면"** 넘긴다는 조건입니다.[^outputs] 이것이 "AI가 만든 코드에 저작권이 생기는가"에 답해 주지는 않습니다.
:::

**내 데이터가 학습에 쓰이는지**도 확인하세요. 학습은 데이터를 써서 AI 모델을 가르치는 일입니다. 공식 문서는 Claude의 Free·Pro·Max·Ultra 계정에서 학습 설정이 켜져 있으면, Claude Code로 한 작업도 새 모델 학습에 쓴다고 적습니다.[^training] 설정을 보는 곳은 2단계 Claude 가이드의 [11장](../10-claude/11-privacy.md)에 있습니다. 2단계에서 ChatGPT 가이드를 골랐다면 Claude 가이드는 이 9장 「개인정보와 안전」 하나만 읽어도 됩니다.

<Quiz id="ch709-license" />

## 남이 만든 부품도 살핀다

레고를 만들 때 이미 만들어진 부품을 끼우기도 합니다. 소프트웨어도 남이 만든 부품을 가져다 쓰는 경우가 많습니다. 이런 부품을 패키지라고 합니다. 그런데 모르는 사이 그 부품에 보안 약점이 들어올 수 있습니다.[^deps]

할 일 보드처럼 부품을 거의 쓰지 않는 페이지라면 걱정이 적습니다. 기억할 것은 하나입니다. Claude가 새 부품을 설치하자고 하면, **무엇을 왜 설치하는지** 물어보세요. 그다음에 허락하세요. 4장에서 계획을 살펴볼 때와 같은 질문입니다.

::: details 자세히: 부품이 많아지면 (눌러서 펼치기)
GitHub의 **Dependabot**(디펜더봇)은 내가 쓰는 부품에 이미 알려진 보안 약점이 있으면 경고합니다. 이런 약점을 취약점이라고 합니다.
:::

<Quiz id="ch709-deps" />

## 직접 해 보기 — 공개 전 점검표

1. 할일보드 폴더에 `.gitignore`가 있는지 보세요. 비밀값이 들 만한 파일(`.env` 등)이 목록에 있는지도 보세요. 없으면 Claude에게 만들어 달라고 하세요.
2. Claude에게 이렇게 부탁하세요. "이 저장소에 비밀번호·API 키·토큰처럼 보이는 문자열이 있는지 찾아 줘. 찾으면 파일과 줄만 알려 주고 값은 보여 주지 마." 문자열은 글자가 이어진 것을 말합니다.
3. README·SPEC.md·데이터에 실명·연락처가 없는지 직접 훑어보세요.
4. 라이선스를 정할지 생각해 보세요. 정하지 않으면 남이 쓸 수 없다는 점을 기억하세요.
5. 만약 비밀값을 올렸다면, 먼저 그 값을 발급한 곳에서 못 쓰게 하고 새 값으로 바꾸세요. 그다음에 저장소를 정리하세요.

**이어지는 과제**: 10장에서는 1~9장을 처음부터 끝까지 한 번에 해 보는 실습 과제를 합니다.

## 정리

- 비밀값은 절대 올리지 않습니다. 커밋하면 지워도 Git 기록에 남습니다. 공개 저장소의 비밀값은 수집기에 모이기도 합니다.
- 세 겹으로 지킵니다. `.gitignore`로 넣지 않고, 푸시 보호로 막습니다. 그래도 새면 먼저 바꿉니다. Read 거부는 Claude 파일 도구만 막습니다.
- 공개 저장소와 Pages에는 개인 정보를 넣지 않습니다. 실행을 허락하기 전 살펴볼 책임은 사용자에게 있습니다.
- 라이선스가 없으면 남이 쓸 수 없습니다. AI가 만든 결과물의 권리는 공식 답을 찾지 못했습니다.
- 새 부품은 무엇을 왜 설치하는지 묻고 허락합니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Secret | 시크릿 | 비밀번호·API 키처럼 들어갈 자격을 보여 주는 비밀값 |
| Push protection | 푸시 프로텍션 | 비밀값을 저장소로 보내기 전에 막는 GitHub 기능 |
| Rotate | 로테이트 | 새어 나간 비밀값을 새 값으로 바꾸기 |
| Dependency | 디펜던시 | 내 소프트웨어가 가져다 쓰는 남의 부품 |

<ChapterDone :chapter="709" />

다음 장: [10장. 실습 과제](10-practice.md)

[^secret]: GitHub 공식 문서, 「Secret leakage risks」. "Secrets are credentials that grant access to sensitive systems and data." / "API keys and tokens used to authenticate with external services" https://docs.github.com/en/code-security/concepts/secret-security/secret-leakage-risks (확인일 2026-11-01)
[^never]: GitHub 공식 문서, 「Adding locally hosted code to GitHub」. "Never `git add`, `commit`, or `push` sensitive information, for example passwords or API keys, to a remote repository." https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github (확인일 2026-11-01)
[^history]: GitHub 공식 문서, 「Secret leakage risks」. "These hardcoded secrets become part of your Git history and remain accessible even after being removed from the latest commit." https://docs.github.com/en/code-security/concepts/secret-security/secret-leakage-risks (확인일 2026-11-01)
[^indexed]: GitHub 공식 문서, 「Secret leakage risks」. "Public repositories with exposed secrets are indexed by search engines and specialized scanning services." https://docs.github.com/en/code-security/concepts/secret-security/secret-leakage-risks (확인일 2026-11-01)
[^paths]: GitHub 공식 문서, 「Secret leakage risks」. "Secrets in configuration files such as `.env` files or infrastructure-as-code templates" https://docs.github.com/en/code-security/concepts/secret-security/secret-leakage-risks (확인일 2026-11-01)
[^deny]: Claude Code 공식 문서, 「Configure permissions」. "To block Claude's file tools from reading a file or directory, add a `Read` deny rule for its path, such as `Read(./.env)` or `Read(./secrets/**)`;" https://code.claude.com/docs/en/permissions (확인일 2026-11-01)
[^actions-secret]: Claude Code 공식 문서, 「Claude Code GitHub Actions」. "Never commit API keys or OAuth tokens directly to your repository." https://code.claude.com/docs/en/github-actions (확인일 2026-11-01)
[^push]: GitHub 공식 문서, 「Push protection」. "Rather than alerting you to credential leaks after the fact, push protection blocks pushes that contain secrets _before_ they reach your repository." / "Stops you from pushing secrets to public repositories on GitHub" https://docs.github.com/en/code-security/concepts/secret-security/push-protection (확인일 2026-11-01)
[^rotate]: GitHub 공식 문서, 「Secret scanning」. "When you receive an alert, rotate the affected credential immediately to prevent unauthorized access." https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning (확인일 2026-11-01)
[^revoke-first]: GitHub 공식 문서, 「Removing sensitive data from a repository」. "It is important to note that if the sensitive data you need to remove is a secret (e.g. password/token/credential), as is often the case, then as a first step you need to revoke and/or rotate that secret." https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository (확인일 2026-11-01)
[^responsible]: Claude Code 공식 문서, 「Security」. "You're responsible for reviewing proposed code and commands for safety before approval." https://code.claude.com/docs/en/security (확인일 2026-11-01)
[^outputs]: Anthropic 소비자 약관(Consumer Terms of Service). "Subject to your compliance with our Terms, we assign to you all of our right, title, and interest—if any—in Outputs." https://www.anthropic.com/legal/consumer-terms (확인일 2026-11-01)
[^training]: Claude Code 공식 문서, 「Data usage」. "We will train new models using data from Free, Pro, Max, and Ultra accounts when this setting is on (including when you use Claude Code from these accounts)." https://code.claude.com/docs/en/data-usage (확인일 2026-11-01)
[^deps]: GitHub 공식 문서, 「Dependabot alerts」. "Software often relies on packages from various sources, creating dependency relationships that can unknowingly introduce security vulnerabilities." https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-alerts (확인일 2026-11-01)
[^gh-secrets]: GitHub 공식 문서, 「Secrets」. "GitHub Actions can only read a secret if you explicitly include the secret in a workflow." https://docs.github.com/en/actions/concepts/security/secrets (확인일 2026-11-01)
[^deny-limit]: Claude Code 공식 문서, 「Configure permissions」. "They don't apply to a command that reads files without naming them, such as `grep -r pattern .` run from the directory that holds the file, or to arbitrary subprocesses that read or write files indirectly, like a Python or Node script that opens files itself." https://code.claude.com/docs/en/permissions (확인일 2026-11-01)
