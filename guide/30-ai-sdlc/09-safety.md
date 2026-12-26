# 9장. 안전과 책임 — 비밀값·공개·라이선스

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 비밀번호나 API 키 같은 **비밀값은 절대 저장소에 올리지 않습니다.** 한 번 커밋하면 파일을 지워도 Git 기록에 남습니다.
> 밖으로 새어 나갔다면 기록을 지우기보다 **그 비밀값을 먼저 폐기하고 새 값으로 바꾸세요.**

이 장은 2026년 11월 1일에 확인한 GitHub·Claude Code 공식 문서와 Anthropic 소비자 약관을 바탕으로 썼습니다. 어느 AI에나 통하는 안전 수칙은 [1단계 9장](../00-common/09-safety.md)에 있습니다. 여기서는 **저장소를 공개하고 배포할 때** 새로 생기는 위험을 다룹니다. 법률 조언은 아니므로 중요한 결정은 전문가와 확인하세요.

할 일 보드가 완성됐습니다. 혼자 보던 화면을 이제 다른 사람에게도 보여 주려고 합니다. 잘 작동하는지만 보면 될 줄 알았어요. 그런데 연습할 때 넣은 메모와 설정도 함께 공개되는 건 아닐까요? 공개 버튼을 누르기 전에, 무엇이 함께 나가는지 살펴볼 때입니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 비밀값은 올리지 않는다

할 일 보드에 외부 서비스를 연결하려고 비밀번호를 적어 뒀습니다. 파일을 저장소에 올린 뒤에야 아차 싶었어요. 얼른 파일을 지우면 괜찮을까요?

Git은 파일의 바뀐 모습을 기록으로 남깁니다. 변경 내용을 기록하는 일을 커밋이라고 해요. 다음 커밋에서 파일을 지워도, 앞선 기록에 적힌 비밀번호는 남습니다.

서비스에 접근할 때 쓰는 API 키나 토큰도 마찬가지예요. 이런 정보를 비밀값이라고 부릅니다. 설명 문서에 예시로 적은 진짜 키도 예외가 아닙니다.

**비밀값은 처음부터 올리지 말고, 이미 새어 나갔다면 파일만 지우지 말고 그 값부터 폐기·교체하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

외부 서비스용 API 키와 토큰, 데이터베이스 비밀번호가 있으면 중요한 시스템이나 데이터에 접근할 수 있습니다. 이런 정보를 **비밀값**이라고 합니다.[^secret] GitHub은 비밀번호나 API 키 같은 민감한 정보를 **절대** 저장소에 올리지 말라고 합니다.[^never]

왜 이렇게 강조할까요? 한 번 커밋한 비밀값은 **Git 기록의 일부**가 되기 때문입니다. 최신 파일에서 지워도 기록에는 남습니다.[^history] 게다가 검색 엔진이나 비밀값을 전문으로 수집하는 프로그램이 공개 저장소에 올린 비밀값을 찾아낼 수 있습니다.[^indexed]

:::

비밀값은 흔히 이런 경로로 새어 나갑니다.[^paths]

- 시험 삼아 넣은 값을 실수로 커밋할 때
- `.env` 같은 설정 파일을 올릴 때
- 문서·README의 예시에 진짜 키를 적을 때

<Quiz id="ch709-secret" />

## 세 겹으로 지키기

이번에는 할 일 보드를 올리기 전에 비밀값이 든 파일을 빼 두었습니다. 실수로 올리는 것을 막아 주는 기능도 있다니, 이제 안심해도 되겠다 싶었어요.

막아 주는 기능이 모든 비밀값을 알아보는 것은 아닙니다. 먼저 파일이 저장소에 들어가지 않게 준비해야 해요. 업로드를 막는 보호 기능은 그다음에 한 번 더 걸러 주는 장치예요.

그래도 비밀값이 새었다면 할 일이 달라집니다. 기록을 지우는 동안에도 누군가는 그 값을 쓸 수 있어요. 값을 발급한 곳에서 먼저 폐기하고 새 값으로 바꾸세요.

**새지 않게 준비하되, 이미 새었다면 그 값을 더는 쓸 수 없게 만드는 일이 먼저입니다.**

::: details 자세히 읽기 (눌러서 펼치기)

| 단계 | 하는 일 | 근거 |
|---|---|---|
| 1. 넣지 않기 | `.gitignore`에 적고, Claude가 못 읽게 막기 | 2장, 이 절 |
| 2. 막히기 | GitHub 푸시 보호로 업로드 막기 | 이 절 |
| 3. 바꾸기 | 새면 즉시 폐기·교체 | 이 절 |

출처: 이 가이드에서 정리(근거는 각주 참고)

![비밀값이 공개 저장소에 닿으려면 1. 넣지 않기(.gitignore에 먼저 적기, Read 거부 규칙, 저장소 밖에 두기)와 2. 막히기(GitHub 푸시 보호)를 지나야 한다. 그래도 새었다면 3. 바꾸기(즉시 폐기·교체)](assets/ch709-three-layers.svg)

:::

**1. 넣지 않기.** 할 일은 세 가지입니다. 위에서부터 차례로 해 보세요.

- **`.gitignore`에 먼저 적기**: `.gitignore`는 Git이 무시할 파일을 적는 목록입니다(2장). 비밀값이 든 파일은 처음부터 이 목록에 적어 두세요. 이미 커밋한 파일은 나중에 목록에 적어도 무시되지 않으므로 순서가 중요합니다.
- **Claude가 못 읽게 막기**: Claude Code에는 무엇을 해도 되는지 정하는 권한 규칙이 있습니다. 여기에 `Read` 거부 규칙을 넣으세요. 예를 들어 `Read(./.env)`라고 적으면 Claude의 파일 도구가 `.env`를 읽지 못합니다.[^deny] 직접 적기 어렵다면 Claude에게 "`.env`를 읽지 못하게 권한 규칙에 `Read(./.env)` 거부 규칙을 넣어 줘"라고 부탁해 보세요. 권한은 [Claude Code 4장](../20-claude-code/04-permissions-undo.md)에서 다뤘습니다.
- **저장소 밖에 두기**: 거부 규칙도 완벽하지는 않습니다. 파일 이름을 지정하지 않고 읽는 명령이나 다른 프로그램까지 막지는 못합니다.[^deny-limit] 그래서 비밀값이 든 파일은 처음부터 저장소 폴더 밖에 두는 편이 가장 안전합니다.

::: details 자세히 읽기 (눌러서 펼치기)

자동 작업(GitHub Actions, 5장)에 비밀값이 필요해도 저장소 파일에 적지 마세요. 대신 저장소 설정에서 비밀값을 따로 보관하는 **Secrets**에 넣습니다.[^actions-secret][^gh-secrets] 할 일 보드에는 비밀값이 필요 없으니, 지금은 이런 곳이 있다는 것만 알아 두세요.

:::

**2. 막히기.** GitHub의 **푸시 보호**는 비밀값이 저장소에 올라가기 **전에** 푸시를 막습니다.[^push] 내 계정에서 공개 저장소로 비밀값을 올리지 못하게 하는 보호 기능은 기본으로 켜져 있습니다.[^push] 그래도 이것은 마지막 안전장치입니다. 모든 종류의 비밀값을 잡아낸다는 보장은 없으니, 1단계부터 지켜 주세요.

**3. 바꾸기.** 비밀값이 새어 나갔다는 경고를 받으면 해당 비밀번호나 키를 **즉시 교체하세요.**[^rotate] Git 기록을 다시 쓰려면 함께 작업하는 사람들과 조율해야 하고, 부작용도 있을 수 있습니다. 공식 문서에서도 지우려는 것이 비밀값이라면 **폐기·교체부터 하라**고 안내합니다.[^revoke-first]

<Quiz id="ch709-layers" />

## 공개에 따라오는 것

할 일 보드가 제대로 움직이는지 보려고 예전에 쓰던 메모를 가져왔습니다. 익숙한 내용이라 시험하기 편했어요. 그런데 그 안에 친구 이름과 연락처도 들어 있습니다.

보드 주소를 친구에게만 알려 주면 괜찮을까요? 공개 저장소와 사이트는 주소를 알려 준 사람만 보는 곳이 아닙니다. 누구나 볼 수 있어요.

그래서 연습에 썼던 메모도 공개 전에는 다시 읽어야 합니다. 화면이 잘 작동하는지와 남에게 보여도 되는지는 따로 확인해야 해요.

**공개하기 전에는 화면뿐 아니라, 함께 올리는 메모에 개인 정보가 없는지도 확인하세요.**

공개 저장소와 Pages 사이트는 누구나 볼 수 있습니다(2·7장). 공개하기 전에 다음을 확인하세요.

- **개인 정보**: 실명·연락처·주소가 든 메모는 넣지 마세요. 3단계에서 정리도구에 쓴 메모를 그대로 올리지 않는 이유입니다.
- **방문자 정보**: Pages는 보안을 위해 방문자 IP를 기록합니다(7장).
- **승인 책임**: AI가 제안한 코드와 명령이 안전한지 승인 전에 검토할 책임은 사용자에게 있습니다.[^responsible]

<Quiz id="ch709-public" />

## 라이선스와 AI가 만든 결과물

공개한 할 일 보드를 보고 친구가 자기 모임에서도 쓰고 싶어 합니다. 누구나 볼 수 있게 올렸으니, 가져가서 고쳐 써도 되는 걸까요?

공개했다는 사실만으로 그런 허락까지 한 것은 아닙니다. 다른 사람이 내 코드를 복제하거나 배포하거나 고쳐 써도 되는지 정하려면, 사용 조건인 라이선스를 골라야 해요.

아무것도 정하지 않으면 기본 저작권법이 적용되어, 다른 사람은 내 코드를 복제하거나 배포하거나 고쳐 쓸 수 없습니다. 친구가 가져다 써도 괜찮다면, 그 뜻에 맞는 라이선스를 골라 저장소에 밝혀 두어야 합니다.

**누구나 볼 수 있게 공개하는 것과, 가져가서 고쳐 쓰도록 허락하는 것은 다릅니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**라이선스**를 정하지 않으면 기본 저작권법이 적용됩니다. 그러면 다른 사람은 내 코드를 복제하거나 배포하거나 고쳐 쓸 수 없습니다(2장). 다른 사람도 쓸 수 있게 하고 싶다면 라이선스를 고르세요.

:::

**AI가 만든 코드의 권리**에 관해서는 이 가이드에서 공식 입장을 찾지 못했습니다. Claude 개인 계정 약관에는 회사가 가진 권리가 "있다면" 사용자에게 넘긴다고만 적혀 있습니다.[^outputs] "AI가 만든 코드에 저작권이 생기는가"라는 질문에는 답하지 않습니다. 중요한 곳에 쓴다면 전문가와 확인하세요.

::: details 자세히: 확인한 약관 조항 (눌러서 펼치기)
확인한 조항은 Claude 개인 계정에 적용되는 Anthropic 소비자 약관에 있습니다(Codex·Antigravity는 각 회사 약관을 따릅니다). Anthropic이 출력물(Outputs)에 관해 가진 권리가 **"있다면"**, 사용자가 약관을 지키는 조건으로 그 권리를 넘긴다는 내용입니다.[^outputs] 이것만으로 "AI가 만든 코드에 저작권이 생기는가"라는 질문에 답할 수는 없습니다.
:::

**내 데이터가 학습에 쓰이는지**도 확인하세요. 공식 문서에 따르면 Claude의 Free·Pro·Max·Ultra 계정에서 학습 설정이 켜져 있을 때는 Claude Code로 한 작업도 새 모델 학습에 쓰입니다.[^training] 설정을 어디서 확인하는지는 2단계 Claude 가이드의 [11장](../10-claude/11-privacy.md)에서 안내합니다. 2단계에서 ChatGPT 가이드를 골랐다면 Claude 가이드는 이 9장 「개인정보와 안전」 하나만 읽어도 됩니다.

<Quiz id="ch709-license" />

## 남이 만든 부품도 살핀다

할 일 보드를 고치던 중 Claude가 새 부품을 설치하자고 제안합니다. 직접 만드는 수고를 덜 수 있다니 바로 승인하고 싶지만, 잠깐 멈춰 봅니다.

먼저 무엇을 왜 설치하려는지 물어보세요. 소프트웨어에도 남이 만들어 둔 부품이 있습니다. 이런 부품을 패키지라고 해요. 편리할 수 있지만, 나도 모르는 보안 약점이 들어 있을 수 있습니다.

할 일 보드처럼 부품을 거의 쓰지 않는 페이지라면 크게 걱정할 필요는 없어요. 다만 새로 들이는 부품이 무슨 일을 맡는지 알아두면, 지금 필요한 것인지 판단할 수 있습니다.

**새 부품을 설치할 때는 무엇을 왜 쓰는지 확인한 뒤 승인하세요.**

:::: details 자세히 읽기 (눌러서 펼치기)

소프트웨어는 여러 곳에서 가져온 부품을 함께 쓰는 경우가 많습니다. 이런 부품을 패키지라고 하는데, 여기에 나도 모르는 보안 약점이 있을 수 있습니다.[^deps]

할 일 보드처럼 부품을 거의 쓰지 않는 페이지라면 크게 걱정할 필요는 없습니다. 다만 Claude가 새 부품을 설치하자고 하면 **무엇을 왜 설치하는지** 물어보고 승인하세요. 4장에서 계획을 점검할 때와 같은 질문입니다.

::: details 자세히: 부품이 많아지면 (눌러서 펼치기)
GitHub의 **Dependabot**(디펜더봇)은 내가 쓰는 부품에 알려진 취약점(보안 약점)이 있으면 경고해 줍니다.
:::

::::

<Quiz id="ch709-deps" />

## 직접 해 보기 — 공개 전 점검표

1. 할 일 보드 폴더에 `.gitignore`가 있는지, 그 안에 비밀값이 들어갈 만한 파일(`.env` 등)이 적혀 있는지 확인하세요. 없으면 Claude에게 만들어 달라고 하세요.
2. Claude에게 "이 저장소에 비밀번호·API 키·토큰처럼 보이는 문자열이 있는지 찾아 줘. 찾으면 파일과 줄만 알려 주고 값은 보여 주지 마."라고 부탁하세요.
3. README·SPEC.md·데이터에 실명·연락처가 없는지 직접 훑어보세요.
4. 라이선스를 정할지 생각해 보세요. 정하지 않으면 다른 사람이 쓸 수 없다는 점을 기억하세요.
5. 비밀값을 올렸다면 먼저 그 값을 발급한 곳에서 폐기하고 새 값으로 바꾸세요. 저장소 정리는 그다음에 합니다.

**이어지는 과제**: 10장에서는 1~9장에서 배운 내용을 처음부터 끝까지 한 번에 해 보는 실습 과제를 합니다.

## 정리

- 비밀값은 절대 올리지 마세요. 커밋하면 파일에서 지워도 Git 기록에 남고, 공개 저장소에서는 수집될 수 있습니다.
- 세 겹으로 지키세요. 비밀값이 든 파일은 `.gitignore`에 먼저 적어 저장소에 넣지 말고(Read 거부는 Claude 파일 도구만 막음), 푸시 보호를 쓰고, 그래도 새어 나가면 먼저 교체하세요.
- 공개 저장소와 Pages에는 개인 정보를 넣지 마세요. 승인 전에 검토할 책임은 사용자에게 있습니다.
- 라이선스가 없으면 다른 사람이 쓸 수 없습니다. AI 출력물의 권리에 관해서는 공식 답을 찾지 못했습니다.
- 새 부품을 설치할 때는 무엇을 왜 설치하는지 묻고 승인하세요.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| Secret | 시크릿 | 시스템이나 데이터에 접근할 때 쓰는 비밀번호·API 키 같은 비밀값 |
| Push protection | 푸시 프로텍션 | 비밀값이 든 푸시를 미리 막는 GitHub 기능 |
| Rotate | 로테이트 | 새어 나간 비밀값을 새 값으로 바꾸기(교체) |
| Dependency | 디펜던시 | 내 소프트웨어가 작동하는 데 필요한 남의 부품(의존성) |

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
