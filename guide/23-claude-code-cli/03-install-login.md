# 3장. 설치와 로그인

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 공식 문서의 설치 명령을 붙여 넣고, **새 터미널 창**에서 `claude --version`으로 확인합니다. 그다음 연습 폴더에서 `claude`를 실행하고 브라우저에서 로그인하면 준비가 끝납니다.

설치는 한 번만 하면 되고, 명령도 한 줄이면 됩니다.

연습 폴더까지 만들었으니 이제 AI에게 일을 부탁해 보고 싶습니다. 그런데 아직 컴퓨터에 프로그램을 넣고 계정도 연결해야 하네요. 설치부터 로그인까지 차례로 해 보겠습니다. 어디까지 잘됐는지 확인하며 가면 됩니다.

> **이렇게 읽으세요.** 제목마다 짧은 이야기가 하나씩 있습니다. 이야기와 펼쳐진 부분만 차례로 읽어도 이 장을 끝낼 수 있습니다. 「자세히 읽기」 칸은 궁금할 때만 펼쳐 보세요. 제목 아래에 적힌 시간은 접힌 칸까지 모두 읽을 때입니다.

## 붙여 넣기 전에 — 출처부터 확인

설치 방법을 검색했더니 블로그에 명령 한 줄이 나옵니다. 복사해서 붙이면 끝이라니, 얼른 해 보고 싶어요.

그런데 이 한 줄은 무슨 일을 할까요? 인터넷에서 프로그램을 받아 내 컴퓨터에서 바로 실행합니다. 잘못된 곳에서 가져왔다면 나쁜 프로그램이 내 권한으로 실행될 수도 있어요.

붙여 넣기 전에 공식 문서를 열어 보세요. 찾은 명령과 같은지 나란히 놓고 확인하는 겁니다. 지금 읽는 강좌의 명령도 그렇게 확인하면 됩니다.

**설치 명령은 붙여 넣기 전에 공식 문서와 같은지 확인하세요.**

::: details 자세히 읽기 (눌러서 펼치기)

설치 명령은 바로 다음 절에 있습니다. 붙여 넣기 전에 한 가지만 확인해 보세요.

설치 명령을 입력하면 인터넷에서 받은 프로그램이 내 컴퓨터에서 바로 실행됩니다. 편리하지만, 잘못된 사이트에서 가져온 명령이라면 나쁜 프로그램이 내 권한으로 실행될 수 있습니다.

:::

그래서 **처음 보는 사이트의 설치 명령은 그대로 붙여 넣지 마세요.** 이 강좌에 나온 명령도 마찬가지입니다. 공식 문서 「[Quickstart](https://code.claude.com/docs/en/quickstart)」를 열어 같은 명령인지 눈으로 비교해 보세요.

::: details 자세히 읽기 (눌러서 펼치기)

- **아쉬운 예**: 블로그에서 찾은 설치 명령을 바로 터미널에 붙인다.
- **나은 예**: 공식 문서를 열어 같은 명령인지 확인하고 붙인다.

터미널에 붙여 넣는 명령은 무엇이든 출처부터 확인하세요. 다른 프로그램을 설치할 때도 이 습관이 도움이 됩니다.

:::

<Quiz id="ch803-safe" />

## 운영체제별 설치 명령

공식 문서와 비교한 명령을 입력했습니다. 그런데 화면이 조용합니다. 잘못 눌렀나 싶어 창을 닫고 다시 시작하려고 해요.

잠깐 기다려 보세요. 이 설치 명령은 파일을 내려받는 동안 진행 상황을 보여 주지 않습니다. 화면에 변화가 없다는 이유만으로 멈췄다고 볼 수는 없어요.

내 컴퓨터에 맞는 명령 하나를 입력했다면 창을 열어 둔 채 기다립니다. 설치가 끝나면 성공했다는 문구가 나옵니다. 아래에서 그 문구도 확인해 보세요.

**내려받는 동안 화면이 조용해도 창을 닫지 말고 기다리세요.**

터미널을 열고 내 컴퓨터에 맞는 명령 **하나만** 붙여 넣은 뒤 Enter를 누릅니다. 아래는 공식 문서에 나온 명령입니다.[^install]

맥·리눅스·WSL(Windows 안에서 리눅스를 쓰는 기능)에서는 이렇게 입력합니다.

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows PowerShell에서는 이렇게 입력합니다.

```powershell
irm https://claude.ai/install.ps1 | iex
```

:::: details 자세히 읽기 (눌러서 펼치기)

두 명령이 하는 일은 같습니다. 앞부분에서 설치 파일을 받고, `|`(세로 막대) 뒤에서 받은 내용을 실행합니다. 각 부분의 뜻을 다 몰라도 설치할 수 있습니다.

::: details 자세히 (눌러서 펼치기)
- `|`는 앞 명령의 결과를 뒤 명령으로 넘기는 기호입니다.
- 맥·리눅스에서는 `curl`이 받고 `bash`가 실행합니다.
- PowerShell에서는 `irm`이 받고 `iex`가 실행합니다.[^irm]
- `-fsSL`은 받는 방식을 정하는 옵션 네 개를 붙여 쓴 것입니다. 뜻은 [명령어 사전](command-reference.md)에 있습니다.
:::

::::

내려받는 동안에는 진행 상황이 표시되지 않습니다. 아무 일도 없는 것 같아도 창을 닫지 말고 기다리세요. 설치가 끝나면 `Claude Code successfully installed!`라는 문구가 나옵니다.[^progress]

명령을 입력할 창을 잘못 고르면 오류가 납니다. 이런 경우는 고장이 아닙니다.[^wrong-shell]

- `'irm' is not recognized`가 나온다: PowerShell이 아니라 CMD에 입력한 것입니다. PowerShell을 열어 다시 해 보세요.
- `-fsSL` 때문에 오류가 난다: 맥·리눅스용 명령을 PowerShell에 입력한 것입니다. PowerShell용 명령을 쓰세요.

화면 언어에 따라 오류 문구가 한글로 나올 수도 있지만, 뜻은 같습니다.

:::: details 자세히 읽기 (눌러서 펼치기)

Windows에서는 관리자 권한으로 실행하지 않아도 됩니다.[^no-admin] 대부분은 위의 한 줄이면 충분합니다.

::: details 자세히 (눌러서 펼치기)
- **Windows와 Git**: Git(파일의 변경 기록을 남기는 도구)이 없어도 그대로 따라 할 수 있습니다. Git이 없으면 Claude Code가 PowerShell을 대신 씁니다.[^git-win] Git은 12장에서 설치합니다.
- **다른 설치 방법**: 맥의 Homebrew나 Windows의 WinGet 같은 프로그램 관리 도구로도 설치할 수 있습니다.[^brew] 평소 쓰던 도구가 없다면 위의 한 줄을 쓰세요.
:::

::::

<Quiz id="ch803-install" />

## 설치 확인

설치가 끝났다는 문구를 봤습니다. 이제 이 창에서 바로 확인하면 될 것 같지요.

그런데 이미 열려 있던 터미널 창은 예전 설정을 그대로 씁니다. 설치를 마쳤어도 그 창에서는 새 프로그램을 실행하지 못할 수 있어요.

새 터미널 창을 열고 아래의 확인 명령을 입력해 보세요. 번호와 함께 `(Claude Code)`가 나오면 설치된 것입니다. 내 화면의 번호가 아래 예시와 달라도 괜찮아요.

**설치를 마쳤다면 새 터미널 창에서 확인하세요.**

설치가 끝나면 **새 터미널 창을 열고** 이 명령을 입력합니다.[^check]

```bash
claude --version
```

::: details 자세히 읽기 (눌러서 펼치기)

아래처럼 번호가 나오면 설치에 성공한 것입니다. 번호는 달라도 괜찮으니, 뒤에 `(Claude Code)`가 붙어 있는지 보세요.

:::

![버전 확인 화면. ① 버전 번호. 이 그림을 찍은 날은 자동 업데이트로 2.1.319였습니다. 번호는 내 화면과 달라도 됩니다](assets/shot-01-version-marked.png)

```text
2.1.318 (Claude Code)
```

::: details 자세히 읽기 (눌러서 펼치기)

왜 새 창을 열어야 할까요? 이미 열려 있던 창은 예전 설정을 그대로 쓰기 때문입니다.[^old-path] 그래서 설치를 마친 창에서는 안 되던 명령이 새 창에서는 실행되기도 합니다.

:::

<Quiz id="ch803-check" />

## command not found가 나올 때

새 창을 열었는데도 프로그램을 찾을 수 없다는 문구가 나옵니다. 설치가 끝났다고 했는데, 왜 못 찾는 걸까요?

터미널은 컴퓨터의 모든 폴더를 뒤지지 않습니다. 정해진 폴더 목록에서 프로그램을 찾아요. 설치한 폴더가 그 목록에 빠져 있으면 프로그램이 있어도 찾지 못합니다.

이 폴더 목록을 PATH, "패스"라고 부릅니다. 아래 명령 가운데 내 컴퓨터에 맞는 것 하나만 골라 설치 폴더를 목록에 추가한 뒤 다시 확인해 보세요.

**프로그램이 설치되어 있어도 PATH에 그 폴더가 없으면 터미널이 찾지 못합니다.**

새 창에서도 아래와 같은 문구가 나올 수 있습니다. Windows에서는 `not recognized`라고 나옵니다. 화면 언어에 따라 한글로 표시되기도 하지만, 뜻은 같습니다.

```text
zsh: command not found: claude
bash: claude: command not found
```

::: details 자세히 읽기 (눌러서 펼치기)

설치는 됐는데 터미널이 프로그램을 찾지 못한다는 뜻입니다.[^path-cause]

터미널은 정해진 목록에 있는 폴더에서 프로그램을 찾습니다. 이 목록을 **PATH**(패스)라고 합니다. 프로그램이 설치되어 있어도 그 폴더가 목록에 없으면 찾지 못합니다. 설치 프로그램은 고치는 방법만 알려 주고 PATH를 직접 바꾸지는 않습니다.[^path-what]

:::

프로그램은 맥·리눅스에서는 `~/.local/bin/claude`, Windows에서는 `%USERPROFILE%\.local\bin\claude.exe`에 있습니다.[^path-where] 이 프로그램이 들어 있는 폴더를 목록에 추가하면 됩니다. 아래는 공식 문서에 나온 명령이니, **내 컴퓨터에 맞는 것 하나만** 쓰세요.

터미널 안에서 명령을 받는 프로그램을 셸이라고 합니다. 맥에서 기본으로 쓰는 셸은 Zsh이며, 다음과 같이 입력하면 됩니다.

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

대부분의 리눅스(Bash)에서는 이렇게 입력합니다.

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

Windows PowerShell에서는 이렇게 입력합니다.

```powershell
$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', "$currentPath;$env:USERPROFILE\.local\bin", 'User')
```

각 부분의 뜻과 입력할 때 주의할 점은 다음과 같습니다.

- **`echo` 줄**: 설정을 파일에 저장합니다. `>>`는 파일 끝에 덧붙이는 기호라서, 설정 파일에 있던 내용은 지워지지 않습니다.
- **`source` 줄**: 저장한 설정을 지금 열려 있는 창에 적용합니다.
- **한 번만 입력하기**: 두 번 입력하면 같은 줄이 두 번 들어갑니다.
- **Windows**: 두 줄을 입력한 뒤 터미널을 다시 시작해야 합니다.[^path-apply]

그런 다음 `claude --version`을 다시 입력해 보세요. 번호가 나오면 해결된 것입니다.

그래도 안 되면 공식 문서 「[Troubleshoot installation and login](https://code.claude.com/docs/en/troubleshoot-install)」을 보세요. `claude`가 실행은 된다면 `claude doctor`로 설치 상태를 확인할 수 있습니다. 세션을 열지 않고 진단 결과만 보여 줍니다.[^doctor]

<Quiz id="ch803-path" />

## 로그인

설치 확인까지 마쳤습니다. 연습 폴더에서 Claude Code를 켰더니 이번에는 로그인 안내가 나옵니다. 로그인은 브라우저에서 진행해요.

그런데 브라우저가 저절로 열리지 않으면 어떻게 할까요? 설치부터 다시 할 필요는 없습니다. 터미널에서 `c`를 누르면 로그인 주소가 복사됩니다. 그 주소를 브라우저에 붙여 넣고 로그인을 이어 가면 돼요.

브라우저에 코드가 나오면 아래 순서에 따라 터미널로 돌아와 붙여 넣습니다.

**로그인할 브라우저가 열리지 않으면 `c`로 주소를 복사해 직접 여세요.**

새 창에서 2장의 연습 폴더로 이동한 뒤 `claude`를 입력합니다. 맥·리눅스에서는 이렇게 입력하세요.

```bash
cd ~/hello-ai-연습/터미널
claude
```

Windows PowerShell에서는 이렇게 입력합니다.

```powershell
cd $HOME\hello-ai-연습\터미널
claude
```

처음 실행하면 로그인 안내가 나옵니다. 개인 구독자는 claude.ai 계정으로 로그인하면 됩니다.[^login] 순서는 다음과 같습니다.[^login-steps]

1. 브라우저가 열리면 로그인합니다.
2. 브라우저가 열리지 않으면 터미널에서 `c`를 누릅니다. 로그인 주소가 복사되니 브라우저에 붙여 넣습니다.
3. 브라우저에 코드가 나오면 터미널의 `Paste code here if prompted` 자리에 붙여 넣습니다.
4. `Login successful`이 나오면 Enter를 누릅니다.

한 번 로그인하면 정보가 저장되어 다음에는 다시 로그인하지 않아도 됩니다. 계정을 바꾸고 싶을 때는 실행 중에 `/login`을 입력하세요.[^login-once]

로그인 전후에 처음 사용할 때 필요한 설정 화면이 더 나올 수 있습니다. 폴더를 신뢰하는지 묻는 창이 나올 수도 있는데, 이 창은 4장에서 함께 살펴봅니다. 지금은 `Esc`를 눌러 나가도 됩니다.

<Quiz id="ch803-login" />

## 업데이트와 지우기

로그인까지 마치고 나니 앞으로도 새 버전이 나올 때마다 설치해야 하는지 궁금해집니다. 그렇게 직접 설치해야 하는 프로그램도 있으니까요.

이 장의 한 줄 명령으로 설치했다면 따로 챙길 일은 없습니다. 쓰는 동안 뒤에서 업데이트를 자동으로 내려받고, 다음에 Claude Code를 켤 때 적용해요.

다만 다른 프로그램을 설치하고 관리하는 도구인 Homebrew나 WinGet을 썼다면 그 도구로 직접 업데이트해야 합니다. 설치 방법에 따라 달라지는 거예요.

**이 장의 한 줄 명령으로 설치했다면 업데이트는 자동으로 받고, 다음 실행 때 적용됩니다.**

::: details 자세히 읽기 (눌러서 펼치기)

**업데이트.** 위의 한 줄로 설치했다면 따로 할 일은 없습니다. 백그라운드에서 업데이트를 자동으로 내려받고, 다음에 Claude Code를 켤 때 적용합니다.[^auto-update] 바로 업데이트하고 싶으면 터미널에서 `claude update`를 입력하세요. 이미 최신 버전이면 `Claude Code is up to date`라고 알려 줍니다.[^update]

Homebrew나 WinGet으로 설치했다면 자동으로 업데이트되지 않습니다. 그 도구로 가끔 직접 업데이트해야 합니다.[^manual-update]

:::

**지우기.** 지우는 방법은 지금 필요하지 않으니 접어 두었습니다. 나중에 필요할 때 펼쳐 보세요.

::: details 자세히 (눌러서 펼치기)
맥·리눅스에서 위의 한 줄로 설치했다면 다음 두 줄로 지울 수 있습니다.[^uninstall]

```bash
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude
```

`rm`은 휴지통을 거치지 않고 바로 지우는 명령입니다. `-r`은 폴더 안의 내용까지 전부 지우라는 옵션이고, `-f`는 지울지 묻지 않고 바로 지우라는 옵션입니다. 입력하기 전에 글자를 꼭 확인하세요. Windows를 쓰거나 다른 방법으로 설치했다면 공식 문서 「[Advanced setup](https://code.claude.com/docs/en/setup)」의 Uninstall 절을 따르세요.
:::

<Quiz id="ch803-update" />

## 직접 해 보기

1. 공식 문서를 열어 설치 명령이 이 장에 나온 것과 같은지 확인합니다.
2. 내 운영체제에 맞는 명령을 붙여 넣고 설치가 끝날 때까지 기다립니다.
3. 새 창을 열어 `claude --version`을 입력합니다. `command not found`가 나오면 위의 절을 따라 해 봅니다.
4. 연습 폴더에서 `claude`를 실행해 로그인합니다. 신뢰 여부를 묻는 창이 뜨면 `Esc`로 나옵니다. 입력창까지 들어갔다면 `/exit`를 입력합니다.

스스로 물어보세요. `claude --version`을 입력했을 때 번호가 나오나요? 그렇다면 다음 장에서 첫 일을 시켜 볼 준비가 됐습니다.

## 정리

- 설치 명령은 공식 문서와 같은지 확인하고 붙여 넣습니다.
- 맥·리눅스는 `curl` 줄, Windows는 PowerShell의 `irm` 줄을 씁니다. 진행 상황이 표시되지 않아도 기다립니다.
- 설치 확인은 새 창에서 `claude --version`으로 합니다.
- `command not found`가 나오면 새 창부터 열어 보고, 그래도 안 되면 PATH에 폴더를 추가합니다.
- 연습 폴더에서 `claude`를 실행하고 브라우저에서 한 번만 로그인합니다.
- 기본 설치 방법을 썼다면 자동으로 업데이트됩니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| PATH | 패스 | 터미널이 프로그램을 찾을 때 살펴보는 폴더 목록 |
| WSL | 더블유에스엘 | Windows 안에서 리눅스를 쓰는 기능 |
| `curl` | 컬 | 인터넷에서 내용을 받아 오는 명령 |
| `irm` | 아이알엠 | PowerShell에서 인터넷 내용을 받아 오는 명령 |
| `rm` | 알엠 | 파일을 지우는 명령 |

<ChapterDone :chapter="803" />

다음 장: [4장. 첫 세션](04-first-session.md)

[^install]: 이 가이드는 이미 설치·로그인된 컴퓨터에서 실행해서, 설치와 로그인 과정은 직접 해 보지 않았습니다. 이 장의 설치·로그인 순서는 공식 문서의 설명입니다. Claude Code 공식 문서, 「Quickstart」. "curl -fsSL https://claude.ai/install.sh | bash" / "irm https://claude.ai/install.ps1 | iex" https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^progress]: Claude Code 공식 문서, 「Quickstart」. "The install command shows no progress while it downloads Claude Code." https://code.claude.com/docs/en/quickstart · 「Terminal guide for new users」. "When the installer finishes, you'll see "Claude Code successfully installed!"" https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
[^wrong-shell]: Claude Code 공식 문서, 「Quickstart」. "If you see `'irm' is not recognized as an internal or external command`, you're in CMD, not PowerShell." https://code.claude.com/docs/en/quickstart · 「Troubleshoot installation and login」. "you ran the macOS/Linux `curl -fsSL ... | bash` installer in Windows PowerShell, where `curl` is an alias for `Invoke-WebRequest` and rejects the `-fsSL` flags" https://code.claude.com/docs/en/troubleshoot-install (확인일 2026-11-06)
[^no-admin]: Claude Code 공식 문서, 「Advanced setup」. "You do not need to run as Administrator." https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^git-win]: Claude Code 공식 문서, 「Quickstart」. "Git for Windows is recommended on native Windows so Claude Code can use the Bash tool." / "If Git for Windows is not installed, Claude Code uses PowerShell as the shell tool instead." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^brew]: Claude Code 공식 문서, 「Quickstart」. "brew install --cask claude-code" / "winget install Anthropic.ClaudeCode" https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^check]: Claude Code 공식 문서, 「Quickstart」. "When the installer finishes, open a new terminal window and run `claude --version`." / "The command prints a version number followed by `(Claude Code)`." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^old-path]: Claude Code 공식 문서, 「Troubleshoot installation and login」. "a window that was already open keeps its old PATH, and a terminal inside an editor takes its PATH from the editor." https://code.claude.com/docs/en/troubleshoot-install (확인일 2026-11-06)
[^path-cause]: Claude Code 공식 문서, 「Troubleshoot installation and login」. "If installation succeeded but you get a `command not found` or `not recognized` error when running `claude`, the install directory isn't in your PATH." https://code.claude.com/docs/en/troubleshoot-install (확인일 2026-11-06)
[^path-what]: Claude Code 공식 문서, 「Troubleshoot installation and login」. "Your shell searches for programs in directories listed in PATH" / "It prints the fix with that note but doesn't change PATH itself." https://code.claude.com/docs/en/troubleshoot-install (확인일 2026-11-06)
[^path-where]: Claude Code 공식 문서, 「Troubleshoot installation and login」. "the installer places `claude` at `~/.local/bin/claude` on macOS/Linux or `%USERPROFILE%\.local\bin\claude.exe` on Windows" https://code.claude.com/docs/en/troubleshoot-install (확인일 2026-11-06)
[^path-apply]: Claude Code 공식 문서, 「Troubleshoot installation and login」. "The `echo` command saves the setting for every new terminal, and `source` applies it to the window you're in." / "Restart your terminal for the change to take effect." https://code.claude.com/docs/en/troubleshoot-install (확인일 2026-11-06)
[^doctor]: Claude Code 공식 문서, 「Advanced setup」. "prints read-only installation and settings diagnostics without starting a session" https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^login]: Claude Code 공식 문서, 「Quickstart」. "Claude Code prompts you to log in on first use." https://code.claude.com/docs/en/quickstart · 「Authentication」. "Claude Pro, Max, or Ultra subscription: log in with your claude.ai account." https://code.claude.com/docs/en/authentication (확인일 2026-11-06)
[^login-steps]: Claude Code 공식 문서, 「Authentication」. "If the browser doesn't open automatically, press `c` to copy the login URL to your clipboard, then paste it into your browser." / "If your browser shows a login code instead of redirecting back after you sign in, paste it into the terminal at the `Paste code here if prompted` prompt." / "When login completes, the terminal shows `Login successful` and prompts you to press `Enter` to continue." https://code.claude.com/docs/en/authentication (확인일 2026-11-06)
[^login-once]: Claude Code 공식 문서, 「Quickstart」. "Once logged in, your credentials are stored and you won't need to log in again." / "To switch accounts later or re-authenticate, type `/login` inside the running session." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^auto-update]: Claude Code 공식 문서, 「Quickstart」. "Native installations automatically update in the background to keep you on the latest version." https://code.claude.com/docs/en/quickstart · 「Advanced setup」. "Updates download and install in the background, then take effect the next time you start Claude Code." https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^update]: Claude Code 공식 문서, 「CLI reference」. "Update to latest version" https://code.claude.com/docs/en/cli-reference · 「Advanced setup」. "If you're already on the newest version, it reports `Claude Code is up to date (<version>)`." https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^manual-update]: Claude Code 공식 문서, 「Quickstart」. "Homebrew installations do not auto-update." / "Run `winget upgrade Anthropic.ClaudeCode` periodically to get the latest features and security fixes." https://code.claude.com/docs/en/quickstart (확인일 2026-11-06)
[^uninstall]: Claude Code 공식 문서, 「Advanced setup」. "rm -f ~/.local/bin/claude" https://code.claude.com/docs/en/setup (확인일 2026-11-06)
[^irm]: Claude Code 공식 문서, 「Terminal guide for new users」. "`irm` fetches the file and `iex` runs it." https://code.claude.com/docs/en/terminal-guide (확인일 2026-11-06)
