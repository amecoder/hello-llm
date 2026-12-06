# 第6章 ターミナルで使う — `agy -p`と静かな拒否

<Badge type="info" text="選択" /> 必要なときに読んでください。読み飛ばしても、後の章についていけます。

> **一言まとめ**: `agy`はAntigravityのターミナルプログラムで、`agy -p "やること"`は1回実行して終わります。
> `-p`では、許可が必要な作業が**静かに拒否**されます。それでも**終了コード**（プログラムが終わるときに残す番号）は**0（成功）**なので、空の結果を成功と勘違いしやすくなります。

**ターミナル** は、コマンドを文字で打ってパソコンを操作する画面です。**ターミナルが初めてなら、この章は飛ばしても大丈夫です。** ターミナルについてもっと知りたいなら、[Claude Code 第10章](../20-claude-code/10-terminal.md)を見てください（選択）。

この章の結果は、このガイドが2026年11月にmacOSで`agy` 1.4.12を、12月6日にLinuxで`agy` 1.5.25を実際に動かしてみたものです。12月に使ったコンピューターはautoモードが使えなかったので、autoモードの結果はありません（下の「落とし穴」の節）。自分のコンピューターでは結果が変わることがあります。真似するときは、**ターミナルで`agy`を直接**実行してください。[^howrun]

## インストールして始める

macOS・Linuxのインストールコマンドは次のとおりです。[^install]

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

このコマンドは、インターネットからダウンロードしたインストールプログラムをすぐに実行します。そのため、**公式ドキュメント（antigravity.google/docs）に書かれているとおりか確認してから実行してください。** Windows用のコマンドも公式ドキュメントにあります。

整理ツールフォルダに移動して`agy`と打つと、対話画面が開きます。[^tui] 下の1行目の`cd`は、そのフォルダに移動するコマンドです。アプリですでにログインしていれば、ブラウザなしですぐにログインされます。[^keyring]

初めて実行するときは、**このフォルダを信頼するか**を聞かれます（Workspace trust、フォルダを信頼すると登録する手続き）。[^trust] 整理ツールのフォルダは自分で作ったフォルダなので、信頼すると答えれば大丈夫です。

```bash
cd ~/hello-ai-practice/organizer
agy
```

<Quiz id="ch606-install" />

## 実行モード

対話型の`agy`では、Shift+Tabで実行モードを切り替えます。[^cycle]

| モード | ファイルの変更 | コマンドの実行 |
|---|---|---|
| `default` | 変更内容を見せて確認 | 聞く |
| `accept-edits` | 作業フォルダの中は自動 | 聞く |
| `auto` | 作業フォルダの中は自動 | 柵の中は自動、外は自分で判断 |

出典: Antigravity公式ドキュメント（一部のみ抜粋）[^modes]

`agy` 1.5.7からは、自分のアカウントとパソコンが対応していれば、**`auto`モードで始まります。**[^auto-default] autoモードは、コマンドを囲い込む柵を自動でオンにします。柵の外に出る必要があるコマンドは、安全で元に戻せるものなら聞かずに実行し、そうでなければ聞きます。[^auto-row]

autoが使えない場合は、`default`モードで始まります。このときは、ファイルの書き込み・コマンド・ウェブツールの前に聞き、柵はオフです（[第4章](04-permissions-undo.md)）。このガイドが12月に使ったLinuxのコンピューターも柵をオンにできず、autoが使えませんでした。[^noauto]

<Quiz id="ch606-modes" />

## `agy -p` — 1回聞いて終わらせる

`-p`は、依頼を1つ送って答えを受け取ったら終わる方式です。聞く画面がないので、許可が必要な作業は、決めておいたルールのとおりに処理します。[^headless] プログラムが出す文字は、2つの経路に分かれます。[^stdout]

- **標準出力**（stdout、スタンダード・アウト）: 答えそのもの。たとえば、自分が頼んだファイル一覧の表。
- **別の経路**（stderr、スタンダード・エラー）: 進行状況とエラー。たとえば、シェルコマンドが拒否されたことを知らせる案内。

ターミナルの画面では、ふつう両方がいっしょに見えます。答えと案内が混ざって見えても、驚かないでください。

`-p`でもモードを決めておかなければ、1.5.7からはautoモードで動き、autoが使えないときだけdefaultモードで動きます。[^headless-auto] どのモードでも、許可が必要なのに許可をもらえない動作は**静かに拒否**（soft-deny）されます。defaultモードでは、シェルコマンドが標準で「聞く」なので、こうして拒否されます。[^policy] 静かな拒否は、実行を止めずに**終了コード0**で終わり、何が止められたかだけをstderrで知らせます。[^soft]

![agy -pの流れ: 依頼 → autoモード（柵が自動でオン）→ 作業フォルダの中の読み書きと柵の中のコマンドは実行 → 柵の外のコマンドは安全で元に戻せれば実行、そうでなければ聞く画面がないので静かに拒否（soft-deny）→ 実行は止まらずに終了コード0で終わり、答えはstdout、拒否の案内はstderrに出る](assets/ch606-agy-p.svg)

<Quiz id="ch606-headless" />

## このガイドが体験した落とし穴

このガイドは`agy -p`を2度（11月・12月）、実際に動かしてみました。2026年11月にはmacOSで`agy` 1.4.12を、2026年12月6日にはLinuxで`agy` 1.5.25を使いました。12月は整理ツールフォルダと同じ形の一時フォルダを作り、実験ごとに1回ずつ動かしました。

先に知っておいてほしいことがあります。12月に使ったLinuxのコンピューターではautoモードが使えず、`default`モードで動きました。`--mode`をつけないと、画面には何の知らせも出ませんでした。`--mode auto`をつけたときだけ、「autoが使えないのでdefaultモードで続ける」という警告がstderrに出ました。[^noauto] そのため、autoモードでどうなるかは測れませんでした。

1. **空の結果なのに成功 — 今も起きる。** フォルダの一覧を見るシェルコマンド（`ls`、ターミナルに打つコマンド）が拒否されると、何も答えずに終了コード0で終わりました。1.4.12では3回、1.5.25では4回すべてでそうなりました。`--mode accept-edits`をつけても同じでした。1.5.25は、「シェルコマンドの許可が必要だったが聞けないので拒否した」という案内をstderrに残しました。[^denied]
   - やること: 結果が空なら、まずstderrの案内を読んでください。結果ファイルが本当にできたかも確かめてください。
2. **昔の解決策が効かない — 変わった。** 1.4.12では、`--mode accept-edits`をつけ、「シェルコマンドは使わずに、ファイルの読み取りだけして」を加えると、すべて成功しました。1.5.25では、同じコマンドでファイル一覧の表が出ませんでした。代わりに「フォルダの一覧を見る道具がない」という理由とともに、`ls`を許可するかファイル名を教えてくれれば表を作る、という答えが返ってきました。`--mode`なしで同じ文で動かしたときも同じ答えでした。2回とも終了コードは0でした。
   - やること: 必要なコマンドを1つだけ、この実行にかぎって許可してください（下のコマンド）。
   - すべてを許可する`--dangerously-skip-permissions`オプションは使わないでください。
3. **信頼していないフォルダで読み書きを拒否 — 今回は起きなかった。** 1.4.12では、練習フォルダでファイルの読み書きまで拒否されたことがありました。1.5.25では、信頼するフォルダとして登録していない一時フォルダでも、ファイルを読んで新しいファイルを書くことに成功しました（1回の測定）。
   - やること: それでも、中身を知らないフォルダでは`agy`を実行しないでください。
4. **答えが抜かしたファイル — 今回は起きなかった。** 1.4.12では、notesフォルダの整理したファイル3つのうち臨時会議の議事録が表から抜け、代わりに空のファイル`.gitkeep`が入りました。1.5.25では、3つとも正しく出ました（1回の測定）。
   - やること: 1回合っていたからといって、いつも合うとはかぎりません。確認の範囲は自分で数えてください。

1.4.12と1.5.25の違いがバージョンのせいなのか、macOSとLinuxの違いのせいなのかは、見分けられませんでした。

::: details 詳しく（クリックして開く）
- 公式ドキュメントは、自動で動かすときは`--mode`でモードを決めておくように勧めています。[^pin] ただ、12月のLinuxのコンピューターでは、`--mode auto`を決めても警告とともにdefaultモードで動きました。[^noauto]
- 1.5.25で`--mode default`をつけると、「知らない値」という警告が出ました。`--mode`に使える値は`accept-edits`・`auto`・`plan`です。
- すべてを許可する`--dangerously-skip-permissions`は使いませんでした。公式ドキュメントも、範囲をしぼった許可ルールを勧めています。[^skip]
:::

真似するときはこのコマンドを使ってください。12月は同じ依頼を一時フォルダで`agy` 1.5.25で実行しました。

```bash
cd ~/hello-ai-practice/organizer
agy -p "notesフォルダのファイル一覧を見せて、各ファイルがどの様式（templatesのうちどれ）で書かれているかを1行ずつ教えて。ファイルは直さないで。答えは短く、表だけで。" --settings '{"permissions":{"allow":["command(ls)"]}}'
```

- `--`で始まるこういう文字を**オプション**といいます。コマンドの後ろにつけて、実行のしかたを変えます。
- `--settings '…'`は、この実行だけに使う設定をつけるオプションです。設定ファイルには保存されません。[^settings]
- その中の`"allow":["command(ls)"]`は、`ls`で始まるコマンドだけを聞かずに許可するという意味です。[^perm] defaultモードでは、ほかのシェルコマンドには今までどおり許可が必要です（この組み合わせは、このガイドでは別に測っていません）。

結果: [agy -p 出力（1.5.25、Linux）](/practice/ja/notes/results/antigravity/ch6-agy-p-output-1.5.25.txt)（一時フォルダのパスは`<一時フォルダ>`に置き換えました） · [11月の結果（1.4.12、macOS）](/practice/ja/notes/results/antigravity/ch6-agy-p-output.txt)（`--mode accept-edits`と「シェルコマンドは使わずに」の一文で実行、自分のコンピューターのパスは`~`に置き換えました）

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 1回だけ実行 | `claude -p` | `codex exec` | `agy -p` |
| 標準のファイル書き込み | 許可が必要 | 読み取り専用 | 作業フォルダの中は自動（ドキュメント） |
| 止められたら | 拒否 | 停止 | 静かに拒否、終了コード0 |

出典: このガイドのまとめ（各ツールのターミナルの章と実習）

<Quiz id="ch606-pitfalls" />

## 続きから再開することと使用量

ターミナルの会話履歴は、**実行したフォルダごとに**分かれます。[^per-folder] `agy -c`でそのフォルダの最後の会話にすぐ続けるか、`/resume`で選んで続けます。[^resume] `/rewind`（または`/undo`）は、会話を前のメッセージまで戻します（[第4章](04-permissions-undo.md)）。ファイルまで戻るかどうかは公式ドキュメントに書かれていないので、ファイルはGitの記録を頼りにしてください。

使用量は`/usage`で見ます。[^usage]

<Quiz id="ch606-resume" />

## 動画でさらに見る

会社が自分で作った紹介動画です。画面や機能の名前は、この章の説明と異なる場合があります。

> 以下の動画はすべて**英語**です。YouTube動画の設定（歯車）→字幕→**自動翻訳→日本語**を選ぶと、日本語の字幕で見られます。動画はこのページの中でそのまま再生されます。

**[Google Antigravity CLI Full Walkthrough](https://www.youtube.com/watch?v=am0lg5-ofvQ)** · Google Antigravity · ターミナルで使うAntigravity CLIを最初から一通り見たい方（2026年5月、7分）

<YouTube id="am0lg5-ofvQ" title="Google Antigravity CLI Full Walkthrough" />

## 自分でやってみよう

1. 公式ドキュメントのインストールコマンドと上のコマンドが同じか確認してから、インストールする（すでにあれば`agy --version`）。
2. 整理ツールフォルダで対話型の`agy`を一度開き、フォルダを信頼するか聞かれたら答える。
3. 上の`agy -p`（`ls`だけ許可）を実行して、表のファイル数をnotesフォルダと照らして数える。
4. 結果が空なら、stderrの拒否の案内を読んで、何が止められたかを確認する。

**続きの課題**: 第7章では、コスト・データ・安全をまとめ、3つのツールをどう一緒に使うかを決めます。

## まとめ

- `agy`は対話型、`agy -p`は1回実行して終わり。会話履歴はフォルダごと。
- `-p`で許可が必要な作業は静かに拒否され、終了コードは0。結果のファイルを自分で確認する。
- 1.5.7から、標準の実行モードはauto。柵が自動でオンになり、安全なコマンドは聞かない。
- autoが使えないとdefaultモードで動く。このガイドのLinuxのコンピューター（1.5.25）では、`--mode`をつけないと何の知らせもなかった。
- シェルコマンドが止められたら、`--settings`で必要なコマンド1つだけをこの実行にかぎって許可する。答えの範囲は自分で数える。

## 用語まとめ
| 用語 | 読み方 | 一言でいうと |
|---|---|---|
| Headless | ヘッドレス | 対話画面なしで1回だけ実行する方式 |
| Soft-deny | ソフトデナイ | 実行を止めずに、その動作だけを静かに拒否すること |
| Workspace trust | ワークスペーストラスト | このフォルダを信頼すると登録する手続き |
| Exit code | イグジットコード | プログラムが終わるときに残す成功・失敗の番号 |

<ChapterDone :chapter="606" />

次の章: [第7章 コスト・データ・安全、そして3つのツールを選ぶ](07-safety-choose.md)

[^howrun]: この章は、2026年11月1日に確認したAntigravity公式ドキュメントと、macOSで`agy` 1.4.12を実行した結果をもとに書きました。2026年12月6日に公式ドキュメントをもう一度確認して、変わったところを直しました。このガイドは、実習用の別のAIツールの中から`agy`を呼び出して実行しました。2026年11月1日の時点では、公式FAQはこうした使い方を個人向けプランではサポートしていないとしていましたが、12月6日にもう一度見ると、手を加えていない`agy`を別のツールから呼び出すことは許可に変わっていました（[第7章](07-safety-choose.md)）。同じ日に、Linuxで`agy` 1.5.25を使って「落とし穴」の節の実験をやり直しました。
[^install]: Antigravity公式ドキュメント、「Get started」。"curl -fsSL https://antigravity.google/cli/install.sh | bash" https://antigravity.google/docs/getting-started (確認日 2026-11-01)
[^tui]: Antigravity公式ドキュメント、「Get started」。"| `agy` | Launches the interactive TUI in the current directory. |" https://antigravity.google/docs/getting-started (確認日 2026-11-01)
[^keyring]: Antigravity公式ドキュメント、「Authenticate」。"If a valid token profile is found, the CLI authenticates your session silently without opening a browser." https://antigravity.google/docs/install (確認日 2026-11-01)
[^trust]: Antigravity公式ドキュメント、「Get started」。"**Workspace trust**: Confirm that you trust the repository directory before the agent begins file indexing." https://antigravity.google/docs/getting-started (確認日 2026-11-01)
[^cycle]: Antigravity公式ドキュメント、「Choose an execution mode」。"Press Shift + Tab inside the prompt box to cycle through the active sequence: `default` > `accept-edits` > `auto` > `plan` > `default`." https://antigravity.google/docs/cli/modes (確認日 2026-11-01)
[^modes]: Antigravity公式ドキュメント、「Choose an execution mode」。"| `default` | Pauses for interactive diff review before modifying or creating files, and asks before running terminal commands. | Standard development, reviewing sensitive code changes, and careful refactoring. |" / "| `accept-edits` | Automatically approves file creations and edits inside your workspace, but still asks before running terminal commands. | Rapid prototyping, iterating on trusted code, and reducing file-edit interruptions. |" https://antigravity.google/docs/cli/modes (確認日 2026-11-01)
[^auto-default]: Antigravity公式ドキュメント、「Choose an execution mode」。"Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" https://antigravity.google/docs/cli/modes (確認日 2026-12-06)
[^auto-row]: Antigravity公式ドキュメント、「Choose an execution mode」。"Automatically approves workspace file edits" / "`auto` mode enables the terminal sandbox automatically" / "Any command that needs to run outside the terminal sandbox is automatically evaluated before execution." / "Safe, reversible commands (such as workspace build, test, lint, and format commands) run automatically" https://antigravity.google/docs/cli/modes (確認日 2026-12-06)
[^headless]: Antigravity公式ドキュメント、「Headless mode」。"Headless mode (also called print mode) sends a single prompt to the agent, streams or returns the response, and exits." / "There is no interactive prompt in headless mode, so tools that would normally ask for confirmation are handled by policy." https://antigravity.google/docs/cli/headless (確認日 2026-11-01)
[^stdout]: Antigravity公式ドキュメント、「Headless mode」。"Diagnostics—errors, authentication prompts, progress, and permission notices—go to `stderr`." https://antigravity.google/docs/cli/headless (確認日 2026-11-01)
[^policy]: Antigravity公式ドキュメント、「Headless mode」。"In `default` mode, actions such as shell commands default to **Ask**" https://antigravity.google/docs/cli/headless (確認日 2026-12-06)
[^headless-auto]: Antigravity公式ドキュメント、「Headless mode」。"if `agentMode` isn't set, `agy -p` runs in `auto` mode where `auto` mode is available, and in `default` mode otherwise" https://antigravity.google/docs/cli/headless (確認日 2026-12-06)
[^pin]: Antigravity公式ドキュメント、「Headless mode」。"pass `--mode` or set `agentMode` to pin a mode in CI pipelines." https://antigravity.google/docs/cli/headless (確認日 2026-12-06)
[^soft]: Antigravity公式ドキュメント、「Headless mode」。"Any tool action that requires approval it can't obtain in headless mode is soft-denied" / "the run continues, exits `0`, and prints a notice to `stderr`" https://antigravity.google/docs/cli/headless (確認日 2026-12-06)
[^skip]: Antigravity公式ドキュメント、「Headless mode」。"**Warning:** `--dangerously-skip-permissions` approves all tool calls, including file writes and command execution. Prefer scoped `permissions.allow` rules unless you fully trust the prompt and environment." https://antigravity.google/docs/cli/headless (確認日 2026-11-01)
[^per-folder]: Antigravity公式ドキュメント、「Managing conversations」。"When you launch `agy` from a specific directory, the agent only displays and resumes sessions associated with that specific local repository or subdirectory." https://antigravity.google/docs/cli/conversations (確認日 2026-11-01)
[^resume]: Antigravity公式ドキュメント、「Managing conversations」。"Antigravity CLI supports both an interactive **Session Picker** TUI overlay and direct command-line flags (`agy -c` / `agy --continue`) to resume threads instantly based on your active workspace." https://antigravity.google/docs/cli/conversations (確認日 2026-11-01)
[^usage]: Antigravity公式ドキュメント、「Model quotas (/usage)」。"Antigravity CLI provides the `/usage` command (alias `/quota`) to help you monitor your resource consumption." https://antigravity.google/docs/cli/commands/usage (確認日 2026-11-01)
[^noauto]: このガイドが2026年12月6日にLinuxで`agy` 1.5.25を実行した結果です。`--mode auto`をつけると、stderrに`warning: --mode auto is not available: AppArmor restricts unprivileged user namespaces (…); continuing in the default mode.`が出ました。`--mode`をつけなかったときは画面に何も出ず、`agy`の記録ファイルにだけ`auto mode is unavailable because the terminal sandbox is unavailable, falling back to default`が残りました。
[^denied]: このガイドが2026年12月6日にLinuxで`agy` 1.5.25を実行した結果です。stdoutは空で、stderrには`jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied. Add an allow-rule under permissions.allow in settings.json (e.g. command(<target>)).`が出ました。終了コードは0でした。
[^settings]: `agy --help`（1.5.25）の`--settings`の説明。`Settings for this session only, never saved: a JSON object of settings.json keys, inline or as a file path`（確認日 2026-12-06）
[^perm]: Antigravity公式ドキュメント、「Permissions」。"Every sensitive operation the agent performs is represented as a **permission resource** formatted as `action(target)`." / "Matches command prefixes word-by-word literally by default on POSIX shells." https://antigravity.google/docs/permissions （確認日 2026-12-06）
