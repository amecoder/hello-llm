# 3장. 설치와 로그인

<Badge type="tip" text="필수" /> 이 단계를 따라가려면 꼭 읽으세요.

> **한 줄 요약**: 공식 문서의 설치 명령을 붙여 넣습니다. 글로 명령을 적는 화면인 **새 터미널 창**을 여세요. `claude --version`으로 설치됐는지 확인합니다. 그다음 연습 폴더에서 `claude`를 실행합니다. 인터넷 화면을 여는 브라우저에서 로그인하면 준비가 끝납니다.

설치는 한 번만 하면 됩니다. 명령도 한 줄입니다.

## 붙여 넣기 전에 — 출처부터 확인

설치 명령은 바로 다음 절에 있습니다. 붙이기 전에 한 가지만 확인하세요.

설치 명령은 인터넷에서 프로그램을 받습니다. 그리고 내 컴퓨터에서 바로 실행합니다. 편리하지만, 잘못된 사이트의 명령은 위험합니다. 나쁜 프로그램이 내가 할 수 있는 일을 대신 할 수도 있습니다.

그래서 **처음 보는 사이트의 설치 명령은 그대로 붙여 넣지 마세요.** 이 강좌의 명령도 마찬가지입니다. 공식 문서 「[Quickstart](https://code.claude.com/docs/en/quickstart)」를 여세요. 같은 명령인지 눈으로 맞춰 보세요.

- **아쉬운 예**: 블로그에서 찾은 설치 명령을 바로 터미널에 붙입니다.
- **나은 예**: 공식 문서와 같은 명령인지 확인하고 붙입니다.

터미널에 붙이는 명령은 어디서 왔는지 먼저 보세요. 다른 프로그램을 설치할 때도 이 습관이 컴퓨터를 지켜 줍니다.

<Quiz id="ch803-safe" />

## 운영체제별 설치 명령

컴퓨터를 움직이는 기본 프로그램을 운영체제라고 합니다. 터미널을 열고 내 컴퓨터에 맞는 명령 **하나만** 붙여 넣으세요. 그런 다음 키보드의 Enter 키를 눌러 실행합니다. 공식 문서의 명령입니다.[^install]

리눅스는 Windows처럼 운영체제의 한 종류입니다. 맥·리눅스·WSL(Windows 안에서 리눅스를 쓰는 기능)은 이렇게 칩니다.

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows에서 명령을 적는 화면인 PowerShell은 이렇게 칩니다.

```powershell
irm https://claude.ai/install.ps1 | iex
```

두 명령은 같은 일을 합니다. 앞부분이 설치 파일을 받습니다. `|`(세로 막대) 뒤는 받은 내용을 실행합니다. 각 부분의 뜻을 다 몰라도 설치할 수 있습니다.

::: details 자세히 (눌러서 펼치기)
- `|`는 앞 명령의 결과를 뒤 명령으로 넘기는 기호입니다.
- 맥·리눅스는 `curl`이 받고 `bash`가 실행합니다.
- PowerShell은 `irm`이 받고 `iex`가 실행합니다.[^irm]
- `-fsSL`은 받는 방식을 정하는 옵션 네 개를 붙인 것입니다. 옵션은 명령이 일하는 방식을 정하는 글자입니다. 뜻은 [명령어 사전](command-reference.md)에 있습니다.
:::

내려받는 동안에는 진행 표시가 없습니다. 아무 일도 없어 보여도 창을 닫지 말고 기다리세요. 끝나면 설치에 성공했다는 `Claude Code successfully installed!` 문구가 보입니다.[^progress]

명령을 엉뚱한 창에 넣으면 오류가 납니다. 고장이 아니라 창을 잘못 고른 것입니다.[^wrong-shell]

- `'irm' is not recognized`가 나옵니다: PowerShell이 아니라 다른 명령 입력 화면인 CMD에 있습니다. PowerShell을 열어 다시 하세요.
- `-fsSL` 때문에 오류가 납니다: 맥·리눅스용 명령을 PowerShell에 넣은 것입니다. PowerShell용 명령을 쓰세요.

오류는 화면 언어에 따라 한글로 나올 수 있습니다. 뜻은 같습니다.

Windows에서는 관리자 권한으로 실행하지 않아도 됩니다.[^no-admin] 관리자 권한은 컴퓨터의 중요한 설정도 바꿀 수 있는 허락입니다. 대부분은 위의 한 줄이면 충분합니다.

::: details 자세히 (눌러서 펼치기)
- **Windows와 Git**: 파일을 고친 기록을 남기는 도구가 Git입니다. Git이 없어도 그대로 따라올 수 있습니다. 없으면 Claude Code가 PowerShell을 대신 씁니다.[^git-win] Git은 12장에서 설치합니다.
- **다른 설치 방법**: 맥의 Homebrew나 Windows의 WinGet으로도 설치할 수 있습니다.[^brew] 프로그램을 설치하고 관리하는 도구입니다. 쓰던 도구가 없다면 위의 한 줄을 쓰세요.
:::

<Quiz id="ch803-install" />

## 설치 확인

설치가 끝나면 **새 터미널 창을 열고** 이 명령을 칩니다.[^check]

```bash
claude --version
```

이렇게 번호가 나오면 성공입니다. 번호는 달라도 됩니다. 뒤에 `(Claude Code)`가 붙어 있는지 보세요.

![버전 확인 화면. ① 버전 번호. 이 그림을 찍은 날은 자동 업데이트로 2.1.319였습니다. 번호는 내 화면과 달라도 됩니다](assets/shot-01-version-marked.png)

```text
2.1.318 (Claude Code)
```

왜 새 창일까요? 이미 열려 있던 창은 예전 설정을 그대로 씁니다.[^old-path] 그래서 설치를 마친 창에서는 안 될 수 있습니다. 이때 새 창을 열면 같은 명령이 제대로 실행될 수 있습니다.

<Quiz id="ch803-check" />

## command not found가 나올 때

새 창에서도 이런 말이 나올 수 있습니다. Windows에서는 `not recognized`라는 말이 나옵니다. 화면 언어에 따라 한글로 나올 수 있습니다. 뜻은 같습니다.

```text
zsh: command not found: claude
bash: claude: command not found
```

설치는 됐는데 터미널이 프로그램을 못 찾는다는 뜻입니다.[^path-cause]

도서관에서 책을 찾을 때 어느 책장에 있는지 목록을 보죠. 터미널도 정해진 폴더 목록에서 프로그램을 찾습니다. 이 목록을 **PATH**(패스)라고 합니다. 프로그램이 있어도 그 폴더가 목록에 없으면 못 찾습니다. 앞의 설치 명령으로 받은 설치 프로그램은 이때 고치는 법을 안내합니다. 하지만 PATH를 직접 바꾸지는 않습니다.[^path-what]

프로그램은 맥·리눅스에서 `~/.local/bin/claude`에 있습니다. Windows에서는 `%USERPROFILE%\.local\bin\claude.exe`에 있습니다.[^path-where] 여기서 ~와 %USERPROFILE%는 내 사용자 폴더를 뜻합니다. 그 안의 .local 폴더, 그 안의 bin 폴더에 프로그램이 있습니다. 이 폴더를 목록에 더해 주면 됩니다. 아래는 공식 문서의 명령입니다. **내 컴퓨터에 맞는 것 하나만** 쓰세요.

터미널 안에서 명령을 받는 프로그램을 셸이라고 합니다. 맥의 기본 셸인 Zsh는 이렇게 씁니다.

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

대부분의 리눅스가 쓰는 셸인 Bash는 이렇게 씁니다.

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

Windows PowerShell은 이렇게 씁니다.

```powershell
$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', "$currentPath;$env:USERPROFILE\.local\bin", 'User')
```

명령의 각 부분은 이런 뜻입니다.

- **`echo` 줄**: 설정을 파일에 저장합니다. `>>`는 파일 끝에 덧붙이는 기호입니다. 그래서 설정 파일에 있던 내용은 지워지지 않습니다.
- **`source` 줄**: 저장한 설정을 지금 창에서 쓰게 합니다.
- **한 번만 치기**: 두 번 치면 같은 줄이 두 번 들어갑니다.
- **Windows**: 두 줄을 친 뒤 터미널을 다시 시작해야 합니다.[^path-apply]

그런 다음 `claude --version`을 다시 쳐 보세요. 번호가 나오면 해결된 것입니다.

그래도 안 되면 공식 문서 「[Troubleshoot installation and login](https://code.claude.com/docs/en/troubleshoot-install)」을 보세요. `claude`가 실행은 된다면 `claude doctor`를 쳐 보세요. 이 명령은 설치에 문제가 있는지만 보여 줍니다. 그래서 AI와 일하는 대화인 세션은 시작하지 않고 설치 상태만 확인할 수 있습니다.[^doctor]

<Quiz id="ch803-path" />

## 로그인

새 창에서 2장의 연습 폴더로 옮겨 갑니다. 그다음 `claude`를 칩니다. 맥·리눅스는 이렇게 칩니다.

```bash
cd ~/hello-ai-연습/터미널
claude
```

Windows PowerShell은 이렇게 칩니다.

```powershell
cd $HOME\hello-ai-연습\터미널
claude
```

처음 실행하면 로그인하라는 안내가 나옵니다. 개인 구독자는 개인용 요금제에 돈을 내고 쓰는 사람입니다. 개인 구독자는 claude.ai 계정으로 로그인합니다.[^login] 순서는 이렇습니다.[^login-steps]

1. 브라우저가 열리면 로그인합니다.
2. 브라우저가 안 열리면 터미널에서 키보드의 `c`를 누릅니다. 로그인 주소가 복사됩니다. 그 주소를 브라우저에 붙여 넣습니다.
3. 브라우저가 코드를 보여 주면 복사합니다. 터미널의 `Paste code here if prompted` 자리에 붙여 넣습니다.
4. 로그인에 성공했다는 `Login successful`이 뜨면 Enter를 누릅니다.

로그인은 한 번이면 됩니다. 정보가 저장되어 다시 묻지 않습니다. 계정을 바꾸고 싶으면 실행 중에 `/login`을 칩니다.[^login-once]

로그인 전후로 첫 설정 화면이 더 나올 수 있습니다. 폴더 안의 내용을 믿고 작업해도 되는지 묻는 창이 나올 수도 있습니다. 이 창은 4장에서 함께 봅니다. 지금은 키보드의 `Esc` 키를 눌러 나가도 됩니다.

<Quiz id="ch803-login" />

## 업데이트와 지우기

**업데이트.** 프로그램을 새 버전으로 바꾸는 일입니다. 위의 한 줄로 설치했다면 따로 할 일이 없습니다. 다른 일을 하는 동안 뒤에서 자동으로 받습니다. 다음에 Claude Code를 켜면 새 버전을 씁니다.[^auto-update] 바로 바꾸고 싶으면 터미널에서 `claude update`를 칩니다. 이미 최신이면 `Claude Code is up to date`라고 알려 줍니다.[^update]

프로그램을 설치하고 관리하는 도구도 있습니다. 맥에서는 Homebrew, Windows에서는 WinGet이라고 합니다. 이 도구로 깔았다면 자동으로 바뀌지 않습니다. 그 도구로 가끔 직접 새 버전을 설치해야 합니다.[^manual-update] 위에 나온 한 줄 명령으로 설치했다면 여기에 해당하지 않습니다.

**지우기.** 지우는 방법은 지금 필요 없으니 접어 두었습니다. 나중에 필요할 때 펼쳐 보세요.

::: details 자세히 (눌러서 펼치기)
맥·리눅스에서 위의 한 줄로 설치했다면 이 두 줄로 지웁니다.[^uninstall]

```bash
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude
```

`rm`은 휴지통을 거치지 않고 바로 지우는 명령입니다. `-r`은 폴더 안까지 전부 지우라는 옵션입니다. `-f`는 묻지 않고 지우라는 옵션입니다. 옵션은 명령이 일하는 방식을 정하는 글자입니다. 그래서 글자를 꼭 확인하고 치세요. Windows와 다른 설치 방법은 공식 문서 「[Advanced setup](https://code.claude.com/docs/en/setup)」을 보세요. 지우기를 뜻하는 Uninstall 절을 따르면 됩니다.
:::

<Quiz id="ch803-update" />

## 직접 해 보기

1. 공식 문서를 열어 설치 명령이 이 장과 같은지 확인합니다.
2. 내 컴퓨터의 운영체제에 맞는 명령을 붙여 넣습니다. 끝날 때까지 기다립니다.
3. 새 창을 열어 `claude --version`을 칩니다. `command not found`가 나오면 위의 절을 따라갑니다.
4. 연습 폴더에서 `claude`를 실행해 로그인합니다. 폴더 안의 내용을 믿고 작업해도 되는지 묻는 창이 뜨면 `Esc`로 나옵니다. 입력창까지 들어갔다면 `/exit`를 쳐서 나옵니다.

스스로 물어보세요. `claude --version`이 번호를 보여 주나? 그렇다면 다음 장에서 첫 일을 시켜 볼 수 있습니다.

## 정리

- 설치 명령은 공식 문서와 같은지 확인하고 붙입니다.
- 맥·리눅스는 `curl` 줄을 씁니다. Windows는 PowerShell의 `irm` 줄을 씁니다. 진행 표시가 없어도 기다립니다.
- 확인은 새 창에서 `claude --version`으로 합니다.
- `command not found`가 나오면 새 창부터 열어 봅니다. 그래도 안 되면 PATH 줄을 더합니다.
- 연습 폴더에서 `claude`를 실행합니다. 브라우저에서 한 번만 로그인합니다.
- 기본 설치는 자동으로 새 버전으로 바뀝니다.

## 용어 정리

| 용어 | 읽는 법 | 한 줄 뜻 |
|---|---|---|
| PATH | 패스 | 터미널이 프로그램을 찾는 폴더 목록 |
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
