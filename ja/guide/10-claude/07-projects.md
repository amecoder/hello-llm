# 第7章 プロジェクト — 資料と指示をひとつに

<Badge type="info" text="選択" /> 必要なときに読んでください。読み飛ばしても、後の章についていけます。

> **一言まとめ**: 同じ仕事で使う資料や指示は**プロジェクト**にまとめておきましょう。その中で始める会話は、毎回その資料と指示を知った状態で始まります。

画面は2026年10月のWeb版を基準にしています。チャットとCowork（Claudeに仕事を丸ごと任せる機能、[第9章](09-cowork.md)）を統合した新しい画面が順次配布されているため、メニューの位置や名前は画面によって異なる場合があります。
この章の画像は無料プランのWeb画面です。メニュー名は画像に表示されている名前を使います。ヘルプに出てくる別の名前は脚注にまとめました。

この章で使うのは、左メニューの「プロジェクト（프로젝트）」です。[^screen] 下の図では③で示しています。

## プロジェクト — 資料と指示をひとつに

**プロジェクト**（project）は、ひとつの仕事のための作業スペースです。プロジェクトごとに会話履歴と**ナレッジ**（knowledge、参考資料を入れておく場所）が分かれています。[^projects]
たとえば「会社の週報」プロジェクトに報告書のフォーマットファイルを入れておきましょう。その中で開く会話は、毎回そのフォーマットを知った状態で始まります。

プロジェクトは無料プランでも作成できます。無料プランでは5個までです。[^projects-how][^projects-limit]
Pro・Max・Ultraプランでは、プロジェクトが新バージョン（ベータ）に切り替わりつつあります。[^projects]「プロジェクト」画面に「プロジェクトを始めてみましょうか？（프로젝트를 시작해 볼까요?）」が表示されていれば新バージョンです。下の[「新バージョンのプロジェクト」](#新バージョンのプロジェクト-—-仕事を分けて任せる)をご覧ください。[^screen-new-project]

### 作り方と中身の入れ方

1. 左メニュー③「プロジェクト」（claude.ai/projects）を開きます。右上①「新しいプロジェクト（새 프로젝트）」を押します。[^screen][^projects-how][^new-project-name]
2. 名前と説明を書きます。名前と説明は**Claudeには読めません。** 仕事に必要な内容は、ナレッジや指示に入れてください。[^projects-how]
3. プロジェクト画面右側の**プロジェクトナレッジ**の「+」から、ファイルや文章をアップロードします。ここに入れたものは、そのプロジェクトのすべての会話で使われます。[^projects-how]
4. 「プロジェクトの指示を設定（프로젝트 지침 설정）」にこのプロジェクトで守るルールを書き、「指示を保存（지침 저장）」を押します。[^projects-how]
5. すでにある会話は、会話名の横の矢印 →「プロジェクトに追加（프로젝트에 추가）」で移動できます。[^projects-how]

今回の会話だけで見る資料は、プロジェクトナレッジには入れず、その会話に直接アップロードしてください。ナレッジが散らかりません。[^academy-projects]

![「プロジェクト」画面。①右上の「新しいプロジェクト（새 프로젝트）」ボタン、②中央のプロジェクト一覧（一部に「サンプルプロジェクト（예제 프로젝트）」表示）、③左メニューの「プロジェクト（프로젝트）」に赤い番号がついている](../../../guide/10-claude/assets/shot-10-projects-marked.png)

プロジェクト名と会話のタイトルは例に置き換えた画面です（無料プラン）。**赤い番号は下の一覧の番号と同じ場所です。**

- ①「新しいプロジェクト（새 프로젝트）」 — 新しいプロジェクトを作ります
- ②プロジェクト一覧 — 作成したプロジェクトが日付とともに並びます
- ③左メニュー「プロジェクト（프로젝트）」 — この画面を開く場所です

一覧には「サンプルプロジェクト（예제 프로젝트）」という表示がついたものもあります。[^screen] 自分が作っていないプロジェクトが見えても驚かないでください。

<!-- スクリーンショット必要: プロジェクト画面。右側の「プロジェクトナレッジ（프로젝트 지식）」欄と「+」、「プロジェクトの指示を設定（프로젝트 지침 설정）」ボタン -->

[第5章](05-memory.md)の指示はすべての会話に適用されます。プロジェクトの指示は**そのプロジェクト内の会話だけに**適用されます。[^personal][^project-instr-free]

### 同じプロジェクトでも会話の内容はそのまま共有されない

同じプロジェクトの中であっても、**会話の内容が次の会話にまるごと引き継がれるわけではありません。** 別の会話でも知っておいてほしい内容は、プロジェクトナレッジに入れてください。[^projects-how]
たとえば昨日の会話で決めた「表は3列で」というルールは、メモリがオンになっていれば今日の新しい会話でも覚えているかもしれません。しかし、必ず守ってほしいルールなら指示やナレッジに書いておきましょう。そうすればすべての会話に伝わります。

メモリはプロジェクトごとに分かれています。プロジェクトの中では、そのプロジェクトのメモリと、プロジェクト外の会話のメモリを合わせて使います。他のプロジェクトのメモリは使いません。[^projects-how]
プロジェクトを完全に切り離したい場合は、プロジェクト画面のメモリ設定で「アカウントのメモリを使用（계정 메모리 사용）」をオフにしてください。[^projects-how] メモリ自体については[第5章](05-memory.md)で扱います。

### 資料が増えたら — RAG

資料が多いときは、次のようにしてみてください。ファイル名をわかりやすくつけ、質問するときに文書名を具体的に指定します。そうするとClaudeがどこを探せばいいか絞り込めます。[^rag]

```
「2026年第3四半期売上報告書」ファイルから、地域別の売上だけを表にまとめて。
```

有料プランでは、ナレッジが上限に近づくと、自動的に**必要な部分だけを探して読む方式**（RAG、Retrieval Augmented Generation）に切り替わります。自分でオン・オフを切り替える必要はありません。[^rag]

::: details 詳しく（クリックして開く）
RAGに切り替わると、プロジェクトに入れられる量が最大10倍まで増えます。[^rag]
:::

### 整理するときのコツ

- **ひとつの仕事から始めましょう。** すべての仕事を詰め込んだひとつのプロジェクトより、「週報」のようにテーマを絞ったプロジェクトから始めてください。資料は使いながら足していけば大丈夫です。[^academy-projects]
- **古い資料はときどき入れ替えましょう。** プロジェクトナレッジに古い資料が残っていると、回答も古い内容になることがあります。ときどきナレッジの一覧を見直して更新してください。[^academy-projects]

::: details そのほかに知っておくこと（クリックして開く）
- **スター（星印）**をつけると、左メニューからすぐに見つけられます。[^projects-how]
- 終わったプロジェクトは**アーカイブ（保管）**できます。アーカイブしたプロジェクトはすぐには削除できません。「アーカイブを解除（보관 해제）」してから削除してください。[^projects-how]
- プロジェクトを他の人と共有する機能は、Team・Enterprise（法人向けプラン）にのみあります。[^projects]
:::

### 繰り返し使うテンプレートを指示に入れる

[ステップ1 第8章](../00-common/08-meta-prompting.md#_4-使い回すひな形にする)で、うまくいった依頼文を空欄だけ変えて使い回せる**テンプレート（型）**にしました。そのテンプレートをプロジェクトの指示に入れてみましょう。会話のたびにテンプレートを貼り付ける手間が省けます。

```
このプロジェクトの会話では、私が送る業務メモを週報にまとめて。
- 「完了 / 進行中 / 来週の予定」の3列の表にすること
- 各項目は1行で書くこと
- メモにない内容は勝手に作らず、[要確認]と表示すること
```

::: details 返ってくる回答のだいたいのイメージ（例 — クリックして開く）（クリックして開く）
このガイドが作成した例です。実際の回答はサービスやその時々によって異なります。

たとえば今週のメモが「見積書を2社に送付。ホームページの写真を差し替え中。来週は取引先とミーティング」なら、このような回答が返ってきます。

> | 完了 | 進行中 | 来週の予定 |
> |---|---|---|
> | 見積書を2社に送付 | ホームページの写真を差し替え | 取引先とミーティング（日付 [要確認]） |

**うまく返ってきたか確認してみましょう**: 3列の表になっているか？各項目は1行か？メモにない内容が紛れ込んでいないか？メモになかった日付などの空欄に `[要確認]` がついているか？

:::

これで、プロジェクト内の新しい会話には今週のメモを貼り付けるだけで済みます。

<Quiz id="ch207-projects" />

## 新バージョンのプロジェクト — 仕事を分けて任せる

Pro・Max・Ultraプランでは、**新バージョンのプロジェクト**（ベータ）が順番に公開されています。無料プランは、まだ上で見たプロジェクトのままです。[^projects]

新バージョンでは、**1つのプロジェクトが1つの会話**です。やりたいことを思いつくままに伝えると、Claudeが仕事をいくつもの流れに分けます。この流れを**スレッド**（thread）といい、スレッドはクラウド（インターネットの向こう側にあるコンピュータ）で同時に動きます。[^projects]
ノートパソコンを閉じても、スレッドは作業を続けます。Claudeは、何が終わって何が自分の返事を待っているのかを知らせてくれます。[^projects] そのため、1日以上かかる大きな仕事を任せるのに向いています。

![新バージョンの「プロジェクト」画面で「新しいプロジェクト（새 프로젝트）」を押したところ。背後に「プロジェクトを始めてみましょうか？（프로젝트를 시작해 볼까요?）」の案内が見え、中央のウィンドウに①「名前（이름）」、②「どんな作業をしたいですか？（選択）（어떤 작업을 하고 싶으신가요? (선택 사항)）」、③「コンテキスト（選択）（컨텍스트 (선택 사항)）」の欄と「プロジェクトを作成（프로젝트 생성）」ボタンがある](../../../guide/10-claude/assets/shot-new-project-marked.png)

*UltraプランのWeb画面です（2026-12-08）。プロジェクトは作らず、ウィンドウだけを開いて撮影しました。*[^screen-new-project]

- ①「名前（이름）」 — プロジェクトの名前
- ②「どんな作業をしたいですか？（어떤 작업을 하고 싶으신가요?）」 — 任せる仕事を書く欄。空欄のままでも大丈夫です
- ③「コンテキスト（컨텍스트）」 — ファイルやフォルダを入れる場所。自分が入れたファイルと、Claudeが作ったファイルがここに集まります[^projects]

旧バージョンとの違いです。

- **指示とファイルはそのまま使えます。** すべてのスレッドが、プロジェクトの指示を知った状態で始まります。[^projects]
- **旧プロジェクトは順番に移行されます。** 指示、ファイル、会話履歴、予約タスクがすべて一緒に移り、失われるものはありません。最近30日以内に使ったプロジェクトは、移行の前にメールで知らせてくれます。[^projects]
- **他の人と共有できません。**[^projects]
- **使用量が早く減ります。** 複数のスレッドを同時に動かすためです。最初は小さな仕事1つから始めてみてください。[^projects]

<Quiz id="ch207-new-version" />

## 動画でもっと見る

公式が作成した紹介動画です。画面や機能名はこの章の説明と異なる場合があります。

> 下の動画はすべて**英語**です。YouTube動画の設定（歯車アイコン）→ 字幕 → **自動翻訳 → 日本語**を選ぶと、日本語字幕で見ることができます。動画はこのページ内でそのまま再生されます。

**[Projects are now a conversation with Claude](https://www.youtube.com/watch?v=5qt_aGyAsKk)** · Claude · プロジェクトが変わった様子を見たい方（2026年9月、1分）

<YouTube id="5qt_aGyAsKk" title="Projects are now a conversation with Claude" />

この動画では、一部のユーザーに先に公開された新しい方式、つまり1つのプロジェクトを「ひとつの会話」として使う様子を紹介しています。自分の画面が動画と違う場合は、この章の説明に従ってください。

## やってみよう

1. 「新しいプロジェクト」で「週報」プロジェクトを作り、上のテンプレートをプロジェクトの指示に入れます。指示欄がない場合は、テンプレートを文章として書いてプロジェクトナレッジにアップロードします。
2. プロジェクトの中で新しい会話を開き、今週やったことを適当に5行書いて送ります。表が指示どおりに出てくるか確認します。
3. プロジェクトの中で新しい会話をもうひとつ開き、最初のメッセージを送る前に「+」→「メモリ」（Memory）をオフにします（[第5章](05-memory.md#_1つのチャットだけメモリをオフにする)）。そのあと「さっきの会話で何て言ったっけ？」と聞いてみます。メモリをオフにした会話は、前の会話の内容を知らないことを確認します。

**発展課題**（[読書会の準備をする](../00-common/practice-kit.md)）: アップロードする前に `members.csv` を開き、名前や連絡先などの個人情報が入っていないか確認します。次に「読書会」プロジェクトを作って「プロジェクトナレッジ」にサンプルファイル4つ（`memo-next-month.txt`、`minutes-last-meeting.txt`、`members.csv`、`fees.csv`）をアップロードし、第5章の1行の指示をプロジェクトの指示に入れます。プロジェクト内の新しい会話で「11月の案内文の下書きを書いて」とだけ送り、メモと議事録の内容が盛り込まれるか確認します。

## まとめ

- プロジェクトは会話・ナレッジ・指示をまとめる作業スペースです。無料プランでは5個まで作れます（ヘルプ基準）。
- プロジェクトの名前と説明はClaudeには読めません。同じプロジェクトでも会話の内容がまるごと引き継がれるわけではないため、共通して知っておくべきことはナレッジや指示に入れます。
- 有料プランでは資料が増えると自動的にRAGに切り替わります。ファイル名はわかりやすくつけましょう。

## 用語まとめ
| 用語 | 読み方 | 一言でいうと |
|---|---|---|
| Project | プロジェクト | 会話履歴とナレッジを別々に持つ作業スペース |
| Project knowledge | プロジェクトナレッジ | プロジェクトのすべての会話が共通で使う参考資料 |
| RAG | ラグ | 資料全体ではなく必要な部分だけを探して読む方式 |

<ChapterDone :chapter="207" />

次の章: [第8章 コネクタ・スキル・プラグイン — 他のアプリと仕事のやり方をつなぐ](08-connectors-skills.md)

[^screen]: Claude Web画面（無料プラン、韓国語）で直接確認。左メニュー「프로젝트」・「사용자 지정」 / 「프로젝트」画面の「새 프로젝트」と「예제 프로젝트」表示 / 「+」メニューの「Skills」・「커넥터 추가」・「플러그인 추가」 / 「사용자 지정」画面の「Skills」・「커넥터」・「플러그인」タブ、「내 항목」・「탐색」、「+ 추가」、「체험」（確認日 2026-10-26）
[^projects]: Anthropic ヘルプ、「What are projects?」。"Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases." / "For users on Team and Enterprise plans, projects can be shared with other members of your organization" / "Nothing is lost or deleted in the move." / "The new version of projects is rolling out in beta on Pro, Max, and Ultra plans in chat, Cowork, and Claude Code." / "a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud." / "if you close your laptop, the threads keep going." / "Every thread starts with the project's instructions" / "Context collects the files you add and the files Claude produces." / "we’ll email you before we move your projects." / "Projects on the new version (beta) can't be shared with other members." / "running several threads at once uses it faster." https://support.claude.com/en/articles/9517075 （確認日 2026-10-26、新バージョンの内容は 2026-12-08）
[^projects-how]: Anthropic ヘルプ、「How can I create and manage projects?」。"Free users can create a maximum of five projects." / "Click "+ New Project" in the upper right corner." / "Give your project a name and description (note that Claude will not have access to these details)." / "Anything you upload to this space will be used across all of your chats within that project." / "Claude will use these instructions for all the chats within the project." / "Note: Context is not shared across chats within a project unless the information is added into the project knowledge base." / "While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects." / "There is no way to delete archived projects at this time (you must unarchive it first)." https://support.claude.com/en/articles/9519177 （確認日 2026-10-26）
[^personal]: Anthropic ヘルプ、「Understanding Claude's personalization features」。"These instructions only apply to chats within that project." https://support.claude.com/en/articles/10185728 （確認日 2026-10-26）
[^rag]: Anthropic ヘルプ、「Retrieval augmented generation (RAG) for projects」。"RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)." / "When your project knowledge approaches the context window limit, Claude will automatically enable RAG mode to expand your project's capacity by up to 10x while maintaining quality responses." / "When asking questions, you can reference specific documents by name to help Claude focus its search." https://support.claude.com/en/articles/11473015 （確認日 2026-10-26）
[^academy-projects]: Claude Academy「Claude 101」講座「Introduction to projects」。"Simply upload it during the conversation and it stays separate from your project knowledge. It's a perfect way to share context or examples without cluttering the knowledge base." / "Begin with a specific use case rather than trying to create one project for everything. You can always add more content as you go." / "Outdated documents can lead to outdated responses. Review and update your project knowledge periodically." https://academy.claude.com/courses/claude-101/introduction-to-projects （確認日 2026-10-26）
[^projects-limit]: 料金ページの説明とは異なる場合があるため、ご自身の画面で確認してください。
[^new-project-name]: ヘルプには「+ 新しいプロジェクト（+ 새 프로젝트）」と出てきます。
[^project-instr-free]: 無料プランでプロジェクトの指示が使えるかどうかは、ドキュメントによって記載が異なります。
[^screen-new-project]: Claude Web画面（Ultraプラン、韓国語）で直接確認。`claude.ai/projects` と `claude.ai/cowork/projects` のどちらも「프로젝트를 시작해 볼까요?」画面と「Claude에게 더 큰 작업을 맡겨 보세요. Claude가 작업을 나누고, 여러 스레드를 동시에 실행하며, 백그라운드에서 계속 작업합니다.」（Claudeにもっと大きな仕事を任せてみましょう。Claudeが仕事を分け、複数のスレッドを同時に実行し、バックグラウンドで作業を続けます。）という案内が表示される / 「새 프로젝트」ウィンドウの「이름」・「어떤 작업을 하고 싶으신가요? (선택 사항)」・「컨텍스트 (선택 사항)」。ヘルプには、新しいプロジェクトを作るときに「Project coordinator」をオフにすると旧バージョンが作られると書かれていますが、この画面にはそのスイッチがありませんでした（確認日 2026-12-08）
