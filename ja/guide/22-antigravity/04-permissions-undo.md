# 第4章 権限と元に戻す — プリセットは4つ、破棄は慎重に

<Badge type="tip" text="必須" /> この段階を進めるなら、必ず読んでください。

> **一言まとめ**: アプリの権限は**4つのプリセット**（Request Review・Default・Auto・Turbo）から選びます。最初は**Request Review**か**Default**で始めましょう。
> Reviewウィンドウの**破棄は、確認なしですぐに**適用されます。ターミナルには`/rewind`がありますが、いちばん確実な安全網は、やはりGitの記録です。

**権限** は、エージェントが自分の許可なしにやってもいい仕事の範囲です。たとえば「フォルダの中のファイルを直すのは聞かなくていいけど、プログラムのインストールは必ず聞いて」のような約束です。権限がなぜ必要なのかは、[Claude Code 第4章](../20-claude-code/04-permissions-undo.md)でもっと詳しく説明しました（選択）。

このガイドは、まだアプリの画面では実習できていません。自分の画面と違うときは、画面に合わせてください。この章は、個人のGoogleアカウントを前提に書きました。[^tested]

## 権限のプリセット4種類

| プリセット | コマンドの実行 | いつ使う |
|---|---|---|
| Request Review | すべてのコマンドで許可を求める | 最初、慎重にしたい仕事 |
| Default | 柵の中では聞かず、外に出るときに聞く | 慣れてから |
| Auto | 安全なコマンドは任せ、危険なコマンドだけ聞く | 慣れてから |
| Turbo | 制限なしにすべて実行する | ほとんど使わない |

出典: Antigravity公式ドキュメント（一部のみ抜粋）[^presets]

Autoは、以前は「Auto (Preview)」と表示されていた試験的な機能でした。アプリ2.30.0から、この表示はなくなりました。[^auto] 柵（下の節）が使えるパソコンでだけ選べて、会社・企業のアカウントではまだ使えません。[^auto-where]

**Turbo**は、柵なしでパソコン全体を読み書きできます。[^turbo] メモの整理には要りません。

切り替える場所は3か所あります。[^where]

- すべてのプロジェクト: **Settings → General → Global Permissions → Permission Preset**
- プロジェクトひとつ: **Settings → Projects**
- 今の会話: 入力欄の権限セレクター

プロジェクトは初期設定で全体の設定に従い（**Inherit Global**）、プロジェクトごとに別々に決めることもできます。[^inherit] 信頼できるプロジェクトは緩く、信頼できないフォルダは厳しくしておける、ということです。[^per-project] 最初は **Default** が選ばれています。柵が使えないパソコンでは、Request Reviewで始まります。[^start]

![4つの権限プリセットを厳しい順に: Request Reviewはすべてのコマンドで許可を求める、Defaultは柵の中では聞かず外に出るときに聞く（最初に選ばれている）、Autoは安全なコマンドは任せて危険なコマンドだけ聞く、Turboは柵なしで制限なしにすべて実行する](assets/ch604-presets.svg)

<Quiz id="ch604-presets" />

## 柵と基本のルール

アプリには**ターミナルの柵**（サンドボックス、Sandbox）があります。エージェントが実行するコマンドが手を出せる範囲を限っておく仕組みです。公式ドキュメントは**初期設定でオン**だと説明しています。[^sandbox]

ただし、プリセットによって違います。[^by-preset]

- **オン**: Default・Auto
- **オフ**: Request Review・Turbo

柵がオンのとき、コマンドはこのように制限されます。

- 作業フォルダと一時フォルダだけを使います。
- **インターネットには出られません。**[^no-net]
- `~/.ssh`や`.env`のような機密性の高いファイル（パスワードや鍵が入ったファイル）も、ブロックされます。[^sensitive]

たとえば、エージェントがインターネットから何かをダウンロードするコマンドを使おうとすると、柵の外に出る必要があります。Defaultでは、このとき止まって自分の許可を求めます。[^outside] Autoでは、アプリがそのコマンドを自分で判断します。安全で元に戻せるコマンドは聞かずに進めます。危険なコマンドや元に戻せないコマンドは止まって、自分の許可を求めます。[^presets]

プリセットに関係なく、基本のルールもあります。

- プロジェクトフォルダの**中**のファイルの読み書きは、聞かれません。**外**のファイルには許可が必要です。[^files]
- Webページの読み込みと操作は、初期設定が「聞く」です。[^web]
- ルールが重なったときは、ブロック（Deny）> 確認（Ask）> 許可（Allow）の順で決まります。[^order] たとえば「Webページの読み込みは許可」と「このサイトはブロック」を両方決めておくと、そのサイトではブロックが勝ちます。今すぐルールを作る必要はありません。

会話の中で許可したことは残ることがあり、エージェントが信頼できる動作を少しずつ覚えていきます。[^persist] 便利ですが、何を許可したかは覚えておいてください。

**ターミナル（`agy`）は別に決まります。** `agy` 1.5.7からは、自分のアカウントとパソコンが対応していれば **autoモード** で始まり、autoモードは柵を**自動でオンにします。**[^cli-auto] autoが使えない場合は、ファイルの書き込み・コマンド・Webツールの前に聞く方式で始まり[^cli-ask]、このとき柵はオフです。[^cli-sandbox] 第6章で扱います。

<Quiz id="ch604-sandbox" />

## 元に戻す

**Reviewウィンドウの破棄には気をつけてください。**「Discard unstaged changes」は、まだ`git add`で記録するリストに載せていない変更を捨てるボタンです。このボタンは**確認なしですぐに**適用され、一度も記録されていない新しいファイルまで消します。[^discard]

初期の表示には、自分で直したものも入っています（[第2章](02-first-task.md)）。そのため、このボタンを押すと、エージェントが直したものだけでなく、自分で直したものまで消えることがあります。破棄する前に、何が入っているかを必ず見てください。

いちばん確実な元に戻す方法は、**Gitの記録** です。この段階でもCodex 第4章と同じ習慣を使います。

1. 任せる前: Gitで今の状態を記録しておく。
2. 任せる。
3. ReviewウィンドウのAgent Editsで、変わったものだけを見る。
4. よければまた記録し、そうでなければ元に戻す。

Gitのコマンドを知らなくても大丈夫です。エージェントに「今の状態をGitで記録して」と頼めばOKです（Claude Codeで確認した方法です。Antigravityでは、このガイドはまだ確認できていません）。

ほかにも元に戻す機能はありますが、ファイルまで戻るのかはまだ確認されていません。

::: details 詳しく（クリックして開く）
- ターミナルには、会話をひとつ前の安定した状態に戻す`/rewind`（または`/undo`）があります。[^rewind] 名前はClaude Codeの巻き戻しと似ていますが、公式ドキュメントは「会話」を戻すとしか説明していません。ファイルまで戻るのかは、書かれていません。
- アプリにも元に戻す機能があるようです。公式の変更履歴に、「Confirm Undo」の確認ウィンドウに、会話だけを戻す選択肢が加わったという内容があります。[^undo] ただし、**使い方を説明したドキュメントは見つかりませんでした**し、このガイドもアプリで確認できていません。
:::

<Quiz id="ch604-undo" />

## やってみましょう

1. Settings → General → Global Permissionsで、今のプリセットを確認する。初めてなら、Request ReviewかDefaultにしておく。
2. 整理ツールのフォルダの今の状態を、Gitで記録する。
3. 第2章の議事録に「一番上に『作成日: 今日の日付』を一行追加して」と頼む。
4. ReviewウィンドウをAgent Editsで見て、変わった行を確認する。

**続きの課題**: 第5章では、計画（`/plan`）、予約（`/schedule`・Automations）、ブラウザ（`/browser`）、目標（`/goal`）を見ていきます。

## まとめ

- アプリの権限はプリセット4つ。最初はRequest ReviewかDefault、Turboは使わない。
- アプリの柵は、DefaultとAutoのプリセットでオンになり、インターネットが止まる。最初のプリセットはDefault。ターミナルは1.5.7から、autoモードで柵が自動でオンになる。
- プロジェクトフォルダの中のファイルは聞かれず、外とWebは聞かれる。
- Reviewウィンドウの破棄は、確認なしですぐに消す。任せる前にGitで記録しておく。

## 用語まとめ
| 用語 | 読み方 | 一言でいうと |
|---|---|---|
| Permission preset | パーミッション・プリセット | 権限を一度に決めるセット |
| Sandbox | サンドボックス | コマンドが手を出せる範囲を限る柵 |
| Discard | ディスカード | 変わった内容を捨てること |
| `/rewind` | リワインド | ターミナルで会話をひとつ前の状態に戻すコマンド |

<ChapterDone :chapter="604" />

次の章: [第5章 計画・予約・ブラウザ・目標](05-plan-schedule.md)

[^tested]: この章は、2026年11月1日に確認したAntigravityの公式ドキュメントをもとに書き、2026年12月6日にもう一度確認して、変わったところを直しました。このガイドは、まだアプリの画面では実習できていません。会社・企業のアカウントでは、権限の画面が違います。[^business]
[^business]: Antigravity 公式ドキュメント「Agent settings」。"Business and enterprise accounts use the following settings instead of the permission presets above." https://antigravity.google/docs/agent-settings (確認日 2026-11-01)
[^presets]: Antigravity 公式ドキュメント「Agent settings」。"**Request Review** (_“Every command requires approval.”_): The sandbox is off and every terminal command requires approval." / "**Default** (_“Ask before sensitive operations.”_): Commands run without prompting inside the [Terminal sandbox](https://antigravity.google/docs/sandbox); running outside the sandbox requires approval." / **Auto**: "When a command needs to run outside the sandbox, Antigravity automatically evaluates it so safe, reversible commands proceed without prompting while risky or irreversible actions still pause for your approval." https://antigravity.google/docs/agent-settings (確認日 2026-11-01)
[^turbo]: Antigravity 公式ドキュメント「Agent settings」。"**Turbo** (_“Run all commands without restrictions.”_): All commands run without prompting with no isolation or restrictions, and the agent has full read and write access to your filesystem." https://antigravity.google/docs/agent-settings (確認日 2026-11-01)
[^auto]: Antigravity 公式ドキュメント「Agent settings」。"Auto (shown as Auto (Preview) in version 2.29.0 and earlier)" https://antigravity.google/docs/agent-settings /「Changelog」2.30.0。"The Auto permission preset is no longer marked Preview." https://antigravity.google/docs/changelog (確認日 2026-12-06)
[^auto-where]: Antigravity 公式ドキュメント「Agent settings」。"Auto (shown as Auto (Preview) in version 2.29.0 and earlier) is available in v2.23.0+ on macOS and Linux" / "and v2.26.0+ on Windows when the sandbox is available." / "It isn’t currently available for business or enterprise accounts" https://antigravity.google/docs/agent-settings (確認日 2026-12-06)
[^start]: Antigravity 公式ドキュメント「Agent settings」。"Default is selected by default (Request Review if the Terminal sandbox isn’t available)." https://antigravity.google/docs/agent-settings (確認日 2026-12-06)
[^where]: Antigravity 公式ドキュメント「Agent settings」。"**For all projects**: Open **Settings** > **General** > **Global Permissions** > **Permission Preset**." / "**From the message box** (`v2.23.0+`): Choose a preset from the permissions picker." / "**For a single project**: Override the global preset under **Settings** > **Projects**. Projects default to **Inherit Global**, which follows your global preset." https://antigravity.google/docs/agent-settings (確認日 2026-11-01)
[^inherit]: Antigravity 公式ドキュメント「Agent settings」。"Projects default to **Inherit Global**, which follows your global preset." https://antigravity.google/docs/agent-settings (確認日 2026-11-01)
[^per-project]: Antigravity 公式ドキュメント「Antigravity features」。"This means you can have a more permissive setting for a trusted project and a more restrictive security setting for an untrusted folder." https://antigravity.google/docs/features (確認日 2026-11-01)
[^sandbox]: Antigravity 公式ドキュメント「Terminal sandbox」。"Antigravity includes a **terminal sandbox**, enabled by default, that isolates shell commands executed by agents." https://antigravity.google/docs/sandbox (確認日 2026-11-01)
[^no-net]: Antigravity 公式ドキュメント「Agent permissions」。"**Default** (_“Ask before sensitive operations.”_): Terminal commands run inside the isolated **[Terminal sandbox](https://antigravity.google/docs/sandbox)** with access restricted to your workspace and temp directories and **no network access**." https://antigravity.google/docs/permissions (確認日 2026-11-01)
[^sensitive]: Antigravity 公式ドキュメント「Terminal sandbox」。"Sensitive files such as `~/.ssh` and `.env` are blocked, anything not explicitly mounted is invisible inside the sandbox, and network access is limited to domains you’ve approved." https://antigravity.google/docs/sandbox (確認日 2026-11-01)
[^outside]: Antigravity 公式ドキュメント「Terminal sandbox」。"**Default**: Requests to run outside the sandbox always pause for your approval" https://antigravity.google/docs/sandbox (確認日 2026-12-06)
[^files]: Antigravity 公式ドキュメント「Agent permissions」。"**Workspace files**: Reading and writing files inside your active project directory is allowed without prompting, while non-workspace files require approval." https://antigravity.google/docs/permissions (確認日 2026-11-01)
[^web]: Antigravity 公式ドキュメント「Agent permissions」。"**Web browsing defaults to Ask**: Actions for `read_url` and `execute_url` default to **Ask**." https://antigravity.google/docs/permissions (確認日 2026-11-01)
[^order]: Antigravity 公式ドキュメント「Agent permissions」。"**Precedence rule**: Conflicting rules are strictly evaluated in priority order: **Deny > Ask > Allow**." https://antigravity.google/docs/permissions (確認日 2026-11-01)
[^persist]: Antigravity 公式ドキュメント「Antigravity features」。"Permissions manually granted during a conversation can persist, allowing the agent to learn trusted actions over time." https://antigravity.google/docs/features (確認日 2026-11-01)
[^cli-ask]: Antigravity 公式ドキュメント「Antigravity features」。"The default `request-review` permission asks before the agent writes files, runs shell commands, or uses web tools" https://antigravity.google/docs/features (確認日 2026-12-06)
[^cli-sandbox]: Antigravity 公式ドキュメント「Antigravity features」。"The terminal sandbox is off by default." / "`auto` mode turns it on automatically." https://antigravity.google/docs/features (確認日 2026-12-06)
[^cli-auto]: Antigravity 公式ドキュメント「Choose an execution mode」。"Since `v1.5.7`, `agy` starts in `auto` mode where `auto` mode is available for your account and platform" / "`auto` mode enables the terminal sandbox automatically" https://antigravity.google/docs/cli/modes (確認日 2026-12-06)
[^discard]: Antigravity 公式ドキュメント「Review changes」。"**Discard unstaged changes** takes effect immediately, without asking you to confirm. It also deletes untracked files from disk." https://antigravity.google/docs/review-changes (確認日 2026-11-01)
[^rewind]: Antigravity 公式ドキュメント「CLI best practices」。"Type `/rewind` (or `/undo`) to roll back your conversation thread to a previous stable checkout." https://antigravity.google/docs/cli/best-practices (確認日 2026-11-01)
[^undo]: Antigravity 公式ドキュメント「Changelog」。"The Confirm Undo dialog now offers an option to revert only the conversation." https://antigravity.google/docs/changelog (確認日 2026-11-01)
[^by-preset]: Antigravity 公式ドキュメント「Terminal sandbox」。"| **Default** | On | Allowed in sandbox; ask outside |" / "| **Turbo** | Off | Allowed without prompting, unrestricted |" https://antigravity.google/docs/sandbox (確認日 2026-11-01)
