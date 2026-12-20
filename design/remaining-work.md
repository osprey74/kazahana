# Remaining Work Items

## Spec Phase 2 (Core)
- [x] Image lightbox (Phase 2 item 6)
- [x] Virtual scrolling with react-virtuoso for timeline (memory optimization)
  - 適用済み（8画面）: TimelineView, FeedView, NotificationList, ProfileView (Posts/Likes/Media), FollowersList, FollowingList, SearchView (PostResults/UserResults)
  - 未適用（2画面、対応不要）: ThreadView（スレッドは通常数十件以下のツリー構造で仮想化の恩恵が少ない）、PostListModal（モーダル内 max-h-[70vh] 制約付きリストで「もっと読む」ボタン方式のため一度に表示される件数が少ない）
- [x] "N new posts" bar at top of timeline (※ 既読位置マーカーで同等機能実装済みのため対応不要)
- [x] Pull-to-refresh (→ Beyond Spec「手動リロード」に統合済み: タブクリック / F5 / ヘッダーリロードボタン)
- [x] Link card (OGP preview) for `app.bsky.embed.external`
- [x] Quote post embed display for `app.bsky.embed.record`

## Spec Phase 3 (Post/Notification)
- [x] Image attachment in posts (with alt text)
- [x] Rich text input: auto-detect mentions, URLs, hashtags and generate facets (実装済み: usePost.ts で detectFacets 実行)
- [x] Mention click → navigate to profile, hashtag click → search
- [x] Mention auto-complete: `@` input triggers `searchActorsTypeahead` dropdown with keyboard navigation

## Spec Phase 4 (Profile/Search/Polish)
- [x] OS notifications via `tauri-plugin-notification` (background system notifications)
- [x] Auto-start on OS boot via `tauri-plugin-autostart` (optional setting)

## Spec Section 9 (Build/Distribution)
- [x] Production build (`npm run tauri build`) — v1.0.0 Windows x64 (NSIS / MSI)
- [x] CI/CD with GitHub Actions (Section 9.3) — `.github/workflows/release.yml`
- [ ] Auto-update via `tauri-plugin-updater` — コード署名導入後に実装

## Bluesky API Features (kazahana scope)
- [x] List feed viewing (`getListFeed`)
- [x] Follower / following lists (`getFollowers` / `getFollows`)
- [x] Custom feed viewing (`getFeed` / `getFeedGenerator` / `getSuggestedFeeds`)
- [x] Liked posts list (`getActorLikes`)
- [x] Liked-by users on a post (`getLikes`)
- [x] Reposted-by users on a post (`getRepostedBy`)
- [x] Quotes list on a post (`getQuotes`)
- [x] Post deletion (`deleteRecord` for posts)
- [x] Quote post embed display (`app.bsky.embed.record`)
- [x] Quote post creation (compose with `app.bsky.embed.record`)
- [x] Video posting (`uploadVideo` / `app.bsky.embed.video`)
- [x] Thread gate (reply restriction settings)
- [x] Post gate (quote restriction settings)
- [x] Hide individual posts (Preferences hidden posts)
- [x] Mute thread notifications (`muteThread` / `unmuteThread`)
- [x] Bookmarks (`createBookmark` / `deleteBookmark` / `getBookmarks`)
- [x] Direct messages (`chat.bsky.convo.*`)
- [x] Report posts/users (`com.atproto.moderation.createReport`)
- [x] Mute/Block users (`muteActor` / `unmute`, `app.bsky.graph.block`)
- [x] Copy post link / share
- [x] Starter Packs viewing (profile tab + detail view)
- [x] Post language tag auto-assignment (`langs` field from app language setting)
- [x] Pinned post display on profile (`getAuthorFeed` with `includePins`, `reasonPin` UI indicator)
- [ ] Starter Packs search tab in search view (`searchStarterPacks`) — API未提供 (Bluesky側で404、lexiconのみ存在)

## i18n (Additional Languages)
- [x] Portuguese (pt)
- [x] German (de)
- [x] Traditional Chinese (zh-TW)
- [x] Simplified Chinese (zh-CN)
- [x] French (fr)
- [x] Korean (ko)
- [x] Spanish (es)
- [x] Russian (ru)
- [x] Indonesian (id)

## Multi-Account Support (v2.4.0 で実装完了)
> iOS v1.1.0 で先行実装完了 → Desktop v2.4.0 で横展開完了
> Note: OAuth対応は後日。現段階ではアプリパスワード方式でのマルチアカウント

### データ層
- [x] `constants.ts`: 新ストアキー追加（`ACCOUNTS_KEY`, `ACTIVE_ACCOUNT_DID_KEY`）
- [x] `session.ts`: 複数セッション対応（DIDキー付き保存・全件取得・個別削除・旧形式マイグレーション）
- [x] `agent.ts`: セッション入替（`agent.resumeSession(newSession)`、chatAgent リセット連動）

### 状態管理
- [x] `authStore.ts`: マルチアカウント状態管理（`savedAccounts[]`, `activeAccountDID`, `switchAccount(did)`, `removeAccount(did)`）
- [x] `feedStore.ts`: DID スコープ化（フィード順序・非表示設定をアカウントごとに保持）
- [x] `searchHistoryStore.ts`: DID スコープ化（検索履歴をアカウントごとに保持）

### UI
- [x] `AccountPickerView.tsx`（新規）: 起動時アカウント選択画面
- [x] `App.tsx`: 3ウェイ分岐 + `key={activeAccountDID}` で全子コンポーネント再生成 + `queryClient.clear()`
- [x] `LoginForm.tsx`: 追加ログインフロー対応 + パスワード表示切替
- [x] `AppLayout.tsx`: ヘッダーに `@handle` 表示 + クリックでアカウント切替ドロップダウン
- [x] `SettingsView.tsx`: アカウント管理セクション（一覧・切替・削除・追加）

### i18n
- [x] 全11言語に翻訳キー追加（`auth.accountPicker.*`, `settings.accounts`, `settings.addAccount`）

## BSAF Reference Client Integration
- [x] Bot Definition JSON import (parse, validate schema, auto-follow bot account)
- [x] Bot registration via URL fetch and local file dialog
- [x] Bot unregistration with auto-unfollow
- [x] Dynamic filter settings UI generation from `filters` array (multi-select per type/value/target)
- [x] Tag-based filtering logic (`tags` field parsing, match against user-enabled options)
- [x] Duplicate detection and collapsing (type + value + time + target match across bots)
- [x] `self_url` update check on app startup (compare `updated_at`, refresh filter UI)
- [x] BSAF settings screen (master toggle, registered bots list, per-bot accordion filter config)
- [x] BSAF store with localStorage persistence (bsafEnabled, registeredBots, filterSettings)
- [x] i18n strings for BSAF features (全11言語)
- Spec: https://github.com/osprey74/bsaf-protocol/blob/main/docs/bsaf-spec.md
- Implementation plan: `design/bsaf-client-implementation-plan.md`
- Branch: `feature/bsaf-client`

## Completed Fixes (2025-02-25)
Collaborator: よつぎnん / @yotsugin.bsky.social

- [x] AT Protocol reply record root参照修正 — composeStore.ts, PostActions.tsx, ComposeModal.tsxでreplyTo.rootを正しく伝播。過去の投稿でroot===parentとなっていた問題を今後の投稿で解消
- [x] ThreadView型ガード修正 — $type文字列比較からisThreadViewPost() SDK型ガードに変更
- [x] スレッド親投稿チェーンの収集と表示
- [x] React Hooks順序違反の修正 — useRef/useLayoutEffectが条件分岐後にあり白画面クラッシュしていた問題を修正
- [x] 通知タブからのポスト遷移修正 — reply/mention/quoteはnotification.uri、like/repostはreasonSubjectを使用
- [x] スレッド内投稿のクリック遷移 — 非ハイライト投稿クリックでそのスレッドビューに遷移可能に
- [x] 通知タブ「戻る」ボタン修正 — history.backからlocation.state.fromによる厳密な通知タブ遷移に変更

## Peripheral Tools (Browser Integration)
- [x] Custom URI protocol (`kazahana://compose?title=...&url=...`) via `tauri-plugin-deep-link`
  - OS にプロトコルハンドラを登録、ブックマークレットからワンクリックで投稿画面にページタイトル+URLを事前入力
  - 対象: ComposeModal / composeStore への初期テキスト注入、deep-link プラグイン導入、tauri.conf.json スキーム登録
- [x] ブックマークレット設置手順のユーザーガイド記載（EN/JA 両方）
  - `docs/en/guide/index.html`, `docs/ja/guide/index.html` にセクション追加
  - 内容: ブックマークレットのコード、ブラウザごとの設置手順、使い方

## Beyond Spec (Potential Improvements)

- [x] Keyboard shortcut to open compose dialog from timeline view (`N` key — AppLayout keydown handler)
- [x] Session auto-refresh robustness (401 error retry)
- [x] Rate limit handling (429 response backoff with `ratelimit-reset` header)
- [x] Follow/unfollow functionality verification
- [x] Image lightbox swipe gestures (touch/trackpad)
- [x] Notification tab: clickable user icon/name to navigate to profile
- [x] Thread detail view: show "liked by" and "reposted by" lists
- [x] Replace reply/RT/like text icons with icon font
- [x] Settings: add "timeline reload interval" options (30/60/90/120秒の4オプション。取得件数オプションは取り下げ)
- [x] Home/Notifications/Profile tabs: add manual reload/refresh (Pull-to-refresh統合。リロードボタン / タブクリック / キーボードショートカット等)
- [x] Home/Notifications/Profile tabs: infinite scroll to load older posts
- [x] Profile: add "Likes" and "Media" tabs (liked posts list, media-only timeline)
- [x] Profile: add "Lists" tab (リストフィードはフィードセレクターで閲覧可能のため完了)
- [x] Fix dark mode text color (black text unreadable, change to white/light)
- [x] Notification tab: show source post for like/reply/repost notifications
- [x] Compose: link card generation from URL in post text (manual trigger via "リンクカード生成" button, OGP fetch via tauri-plugin-http)
- [x] Compose: Alt+Enter keyboard shortcut to submit post
- [x] Compose: auto-generate link card on paste when pasted text contains URL
- [x] Profile: loading/error states for likes tab on other users' profiles
- [x] Profile: followers/following page title shows target user's handle instead of "あなた"
- [x] Login: custom handle history with individual delete (Tauri Store, autoComplete="off")
- [x] Search history: persist up to 200 entries across app restarts (localStorage/Zustand persist), individual delete and clear all buttons
- [x] Official website via GitHub Pages
- [x] Settings: フィードの並べ替え機能 — 「表示するフィードを設定」画面で上下ボタンによる並べ替え、表示/非表示グループ分け表示 (要望者: あやがね / @ayagane.magical-pritt.jp)
- [x] ウィンドウサイズ・位置の保存と復元 — 終了時にウィンドウサイズと画面上の配置位置を保存し、次回起動時に復元 (tauri-plugin-window-state) (要望者: あやがね / @ayagane.magical-pritt.jp)
- [x] タスクトレイアイコン操作改善 — 左クリックでウィンドウ復元／最前面配置、右クリックメニューに「Open Window」「Minimize」「Exit」を実装 (要望者: あやがね / @ayagane.magical-pritt.jp)
- [x] 閉じるボタン動作設定 — 設定画面に「閉じるボタンで終了」「閉じるボタンで最小化」オプションを追加。最小化選択時の注意書き表示 (要望者: あやがね / @ayagane.magical-pritt.jp)
- [x] macOS Dockアイコンからのウィンドウ復元 — タスクトレイ最小化時にDockアイコンをクリックしてもウィンドウが復元されない問題を修正 (バグ報告者: あやがね / @ayagane.magical-pritt.jp)
- [x] OS別の閉じるボタン設定テキスト — macOSでは「Dockに格納する」、Windows/Linuxでは「タスクトレイに最小化する」と表示するようOS判定を追加
- [x] 通知スレッド表示時の下部余白 — 最新スレッドの下にウィンドウ高さの半分の余白を挿入し、ポストがアプリ中心までスクロールアップできるようにする
- [x] ブックマークレット連携時のOGP画像サイズエラー — Chromeブックマークレットから記事（例: https://www.gizmodo.jp/2026/02/rokid-smart-ai-glass.html ）を連携し投稿ボタンをクリックすると「投稿に失敗しました This file is too large. It is 1.2MB but the maximum size is 976.56KB.」エラーが発生する
- [x] ブックマークレット投稿後に設定画面を開くと投稿フォームが再表示される — ブックマークレットから投稿後、設定画面を開くと直前にブックマークレットから送信された記事がペーストされた投稿フォームが開く
- [x] nキーで開いた投稿フォームをEscキーで閉じられるようにする
- [x] 操作マニュアルのキーバインド表記修正 — 「Alt+エンターキーの押下でも投稿を実行できます」を「Alt+エンターキー（Windows版）／Option+エンターキー（macOS版）の押下でも投稿を実行できます」に変更する
- [x] プロフィールのピン留め投稿表示 — `getAuthorFeed` に `includePins: true` を渡し、`reasonPin` 付き投稿をピンアイコン＋ラベルで先頭表示。全11言語対応

- [x] 検索ページのスティッキーヘッダー — 検索フィールド＋投稿/ユーザータブをsticky top-0でラップ
- [x] プロフィールページのスティッキーヘッダー — 投稿/いいね/メディア等のタブにsticky top-0を追加
- [x] 画像添付の圧縮ロジック改善 — 全入力経路（ペースト/ドラッグ＆ドロップ/ファイル選択）で圧縮を統一、圧縮中インジケータ表示、エラーメッセージ追加
- [x] 画像編集機能（回転） — 添付画像のプレビューに編集ボタン追加、90度単位の左右回転をCanvas APIで実装、全11言語対応
- [x] 画像編集機能（クロップ） — 元の比率/正方形/自由比率の3モードでクロップ、ドラッグ操作による選択領域指定、全11言語対応

## User Feedback (あやがね / @ayagane.magical-pritt.jp) — 2026-02-28

### 通知欄

- [x] いいね通知の♥マークに色をつけて、返信といいねの区別をつけやすくする
- [x] 通知欄のハンドルネーム以外の文字色を濃くして視認性を向上させる
- [x] 通知されたポストから返信・リポスト・いいね等のアクションボタンを操作できるようにする — NotificationActionsコンポーネント追加、reply/mention/quote通知のポストデータも取得対応
- [x] リポスト経由のいいね/リポスト通知で元ポストが表示されない問題の修正 — 他者のpostをいいね/リポスト後、フォロワーが同様のアクションをした際に「投稿が見つかりません」と表示される（リポスト元ポストのURI解決が必要）

### 投稿フォーム

- [x] 画像ファイルのドラッグ＆ドロップによる添付に対応する — ComposeModal全体にdrop/dragOverハンドラ追加、Tauri dragDropEnabled:false設定
- [x] クリップボードからのスクリーンショット画像ペーストに対応する — 1MB超画像の自動圧縮（OffscreenCanvas JPEG段階的品質低下）付き

### トップ画面UI

- [x] フィードやリストへのクイックジャンプ機能 — ヘッダー設定ボタン左横にリストアイコン追加、ドロップダウンでホーム/フィード/リスト一覧から直接切替
- [x] 公式ピン留め以外のフィードも表示できるようにする — 非ピン留めフィードをフィード一覧に表示、クイックジャンプに「全て表示/表示中のみ」切替設定追加
- [x] 画像クリック時の表示方法選択オプション — 設定画面に「アプリ内で表示」/「ブラウザで開く」ラジオボタン追加（11言語対応）
- [x] リストやフィードの並べ替えをドラッグ操作に対応する — @dnd-kit導入、ドラッグハンドル付きSortableFeedRowコンポーネント、表示/非表示グループ内並べ替え
- [x] 翻訳ボタンまたは翻訳メニューの追加 — PostMenuに翻訳ボタン追加、Google翻訳ウェブサイトへポストテキストを渡して翻訳（openUrl使用）
- [x] ホーム・フィードのタイムラインスクロール時にタブタイトルを固定表示（スティッキーヘッダー） — FeedSelectorをsticky top-0でラップ

### プロフィール

- [x] プロフィール画面から投稿フォームを開く（ボタン／Nキー）と表示中ユーザーへのメンションを自動挿入する — Nキー＋FABボタン両対応、自分のプロフィールでは通常投稿

### 検索

- [x] プロフィールタブで表示中ユーザーのポスト検索に対応する — 投稿タブに検索バー追加、`app.bsky.feed.searchPosts` の `author` パラメータ使用、300msデバウンス

### チャット

- [x] リアクションボタン（絵文字スタンプ）の追加 — クイック絵文字ピッカー（❤️👍😂😮😢🎉）、リアクション表示（グループ化・カウント・自分のリアクションハイライト）、トグル操作対応
- [x] メッセージの時系列を昇順に変更 — API返却順を.reverse()で時系列昇順化、スティッキーヘッダー、入力欄下に50vh余白、過去メッセージ読み込み時のスクロール位置補正

## Bug Reports (あやがね / @ayagane.magical-pritt.jp) — 2026-03-01

- [x] リポスト経由の通知クリックで「投稿が見つかりません」と表示される — reasonSubjectがリポストレコードURI（app.bsky.feed.repost）の場合、ThreadViewに渡す前に解決済み元ポストURIを使用するよう修正（NotificationItem.tsx handleClick）
- [x] 通知のアクションボタン（返信・リポスト・いいね）が一部の通知で表示されない — reply/mention/quote通知でsubjectPost lookupがreasonSubject（親ポスト）で検索していたが、fetchはnotification.uriで行っていたためミスマッチ発生。reason種別に応じたlookupキー分岐に修正（NotificationList.tsx）

## Improvements (2026-03-02)

- [x] like-via-repost / repost-via-repost 通知の表示対応 — Bluesky公式設定「リポストへのいいね」「リポストのリポスト」有効時の通知reason（`like-via-repost` / `repost-via-repost`）に対応。アイコン・ラベル・色・displayText・URI解決・デスクトップ通知カウント・i18n（EN/JA）を追加（NotificationItem.tsx, useNotifications.ts, notifications.ts, en.json, ja.json）
- [x] デバッグコード除去 — `lib.rs` open_devtools無条件呼び出し、`useThread.ts` console.log/warn/error、`NotificationItem.tsx` console.log/warnを除去
- [x] DMリアクションボタンの常時表示化 — チャットメッセージのリアクション追加ボタン・削除ボタンをホバー時のみ表示から常時表示に変更（MessageBubble.tsx）
- [x] ポスト詳細画面のテキスト選択コンテキストメニューに「Webで検索」を追加 — 既存メニュー（コピー/全て選択/再読み込み）に選択テキストをブラウザで検索する機能を追加
- [x] DMメッセージ内のURL文字列をクリッカブルにする — メッセージテキスト内のURLを検出しリンク化、クリックで外部ブラウザを開く
- [x] DMメッセージ内のハッシュタグをクリッカブルにする — TLのポストと同様にハッシュタグを検出しリンク化、クリックでそのハッシュタグの検索結果を表示
- [x] デモページへのリンクを日本語README・日本語ドキュメントに設置 — `README.ja.md` と `docs/ja/guide/index.html` からデモページへたどれるようリンクを追加

## Improvements (2026-03-17) — v2.2.1

- [x] 画像保存フォーマット検出修正 — Bluesky CDNが返す画像のContent-Typeヘッダー・URL拡張子が実際のフォーマットと一致しない問題を修正。マジックバイト検出（PNG/GIF/WebP/JPEG）に切り替え、正しい拡張子で保存ダイアログを表示
- [x] 画像保存が実行されない問題の修正 — Tauri v2の`fs:default`パーミッションに書き込み権限が含まれていないため、`fs:allow-write-file`を`capabilities/default.json`に追加
- [x] 画像コピー時のPNG判定もマジックバイト検出に統一 — `blob.type`ではなく実バイナリからフォーマットを判定
- [x] ALTテキスト編集ダイアログ — 画像添付のインラインALT入力をダイアログ形式に変更。画像プレビュー付きテキストエリアで視認性向上
- [x] Claude API によるALTテキスト自動生成 — Claude Haiku 4.5を使用して添付画像のALTテキストをAI生成。アプリの言語設定に応じた言語で生成。APIキー未設定時はボタン無効化
- [x] Claude APIキー管理（設定画面） — 設定画面にClaude APIキー登録/削除セクションを追加。マスク表示（`sk-ant-...{末尾8文字}`）、表示/非表示トグル、Zustand + localStorage永続化
- [x] 全11言語i18n対応 — ALTテキスト関連・Claude API設定の翻訳キーを全ロケールに追加

## Improvements (2026-03-21)

- [x] Bot自動化ラベル（Bot Badge）表示 — Bluesky公式の自動化ラベル（`val: "bot"` セルフラベル）に対応。投稿カード・プロフィールヘッダー・ユーザーリスト・引用埋め込み・通知に表示名横にロボットアイコンを表示。ツールチップ付き。全11言語i18n対応

## Upcoming Features

- [x] LANG設定の取得元変更 — 現状の優先順位（1.ユーザー手動設定 → 2.Bluesky投稿言語推定 → 3.ブラウザ/OS言語 → 4.フォールバック英語）で適切と判断し対応完了
- [x] 通知タブのグルーピング表示 — 同一ポストへの同種アクション（いいね・リポスト等）をreasonSubject+reasonでグルーピング、「〇〇ほかN人がいいねしました」形式で表示、複数アバター重ね表示、10グループずつバッチ読み込み、画像64pxサムネイル・動画サムネイルのみ表示、全11言語i18n対応
- [x] 画像・動画の一括保存メニュー — 画像／動画を含むポストの三点メニュー「翻訳する」の下に「画像・動画を保存」を追加。画像はマジックバイト検出で正しい拡張子で保存、動画はAT Protocol getBlob API経由でPDSから取得・保存。保存中はポスト全体にローディングオーバーレイ表示。タイムライン表示・スレッド表示の両方に対応。全11言語i18n対応
- [x] 投稿カードへのALTテキスト表示 — 画像にALTテキストがある場合、投稿カード上に先頭128文字までを表示。128文字を超過する場合は画像タップ後の詳細画面で全文を表示
- [x] 下書き機能（20件） — 投稿の下書きを最大20件まで保存・管理できる機能を実装
- [x] DM新規会話作成履歴 — 新規メッセージ作成時の宛先履歴を最大20件保存、検索未入力時に「最近の宛先」として表示、個別削除対応（dmRecipientHistoryStore）

## Bluesky Image Spec 2026-04 対応 Phase 1 (2026-04-23)

> 参照: `g:/dev/HANDOFF_kazahana-bsky-image-spec.md`（全3プラットフォーム共通 Handoff）
> 対象: atproto PR #4823（2MB拡張、2026-04-08 merge済み）への追従。Phase 2（`app.bsky.embed.gallery` 10枚対応）は PR #4827 merge 待ち。

- [x] **[D-1] 画像アップロード上限を 2MB へ引き上げ + 1MB フォールバック** — `IMAGE_MAX_BYTES` を `1_000_000` → `2_000_000`。PDS が古い atproto サーバコードを動かしている場合の `BlobTooLarge` / 413 検出時に `IMAGE_FALLBACK_BYTES` (1MB) で再圧縮して一度だけリトライ (`src/hooks/usePost.ts` の `uploadImageBlobWithFallback`)
- [x] **[D-2] 公式互換ダウンサイジング** — social-app PR #10117 と同じアルゴリズムを移植: 最大寸法 `min(longerSide, 4000)` スタート、`×0.8` で反復、最大5段。解像度を維持できるならJPEG品質下げ優先、不可なら解像度を落とす内外二重ループ (`src/lib/imageCompress.ts` 新規)
- [x] **[D-3] `aspectRatio` を画像 embed に付与** — 従来 video のみだった `aspectRatio` を `app.bsky.embed.images` にも送信。`src/components/post/ComposeModal.tsx` の `submitPost` で `getImageDimensions` により各画像の寸法を取得し、`src/hooks/usePost.ts` の image embed 組み立てで含める。`app.bsky.embed.gallery` では必須フィールドになる予定のため先行対応
- [x] 圧縮ユーティリティの共通化 — ComposeModal / usePost / 今後のDM画像送信からも使えるよう `src/lib/imageCompress.ts` に抽出。公開関数: `compressImage` / `compressImageFile` / `getImageDimensions` / `isBlobTooLargeError`、定数: `IMAGE_MAX_BYTES` / `IMAGE_FALLBACK_BYTES`
- [x] ComposeModal: D&D で画像ドロップ後にオーバーレイが消えないバグ修正 — 内側 `ImageUpload` ドロップゾーンが `stopPropagation` するため外側モーダルの `setIsDragging(false)` が発火しない問題を、全入力経路が通る `compressAndAddImages` 先頭で解消
- [x] 投稿メニューに「原本サイズを表示」項目を追加 — 画像付きポストの三点メニューから原本バイト数・寸法・MIME Type を確認できるダイアログを表示。AT Protocol の BlobRef が record 内に `size` / `mimeType` / `ref.$link` を持つためネットワーク不要（`com.atproto.sync.getBlob` 経由の HEAD などは呼ばない）。`recordWithMedia`（引用＋画像）embed にも対応。CDN が再圧縮する旨の注記付き。全11言語i18n対応

## 長文投稿サービス連携（standard.site） (2026-05-09)

> 参照: `g:/dev/HANDOFF_kazahana-standard-site.md`（全3プラットフォーム共通 Handoff）
> 元要望: https://bsky.app/profile/tkusano.jp/post/3mleytulml22g
> 方針: kazahana 自身は standard.site の Lexicon を実装せず、ユーザが事前登録した URL を外部ブラウザで開くだけの軽量ハンドオフ機能。

- [x] **[D-1] 設定ストアに `longFormServiceUrl` を追加** — `src/stores/settingsStore.ts` に文字列フィールドと setter を追加。localStorage キーは `kazahana-long-form-service-url`。`https://` 始まりのみ許可、空文字＝機能 OFF
- [x] **[D-2] 設定画面 UI に入力欄追加** — `src/components/settings/SettingsView.tsx` に「長文投稿サービス URL」セクションを追加（Claude API 設定の直後、最初の `<hr>` の前）。テキスト入力＋ヘルプテキスト＋standard.site への外部リンクボタン。`https://` バリデーション・削除ボタン付き
- [x] **[D-3] コンポーザに「長文を書く」ボタン追加** — `src/components/post/ComposeModal.tsx` ヘッダー左側のドラフトアイコン横に `article` アイコンボタンを追加。`longFormServiceUrl` が空でないときのみ表示。押下で `openUrl` (`@tauri-apps/plugin-opener`) で OS 既定ブラウザに渡す。コンポーザ本文は引き継がない
- [x] **[D-4] i18n** — 全11言語に `compose.longForm` / `settings.longFormServiceUrl` / `settings.longFormServiceUrlPlaceholder` / `settings.longFormServiceUrlHint` / `settings.longFormServiceUrlError` を追加
- [x] **[D-5] PLATFORM_MATRIX.md 更新** — 「4. 投稿作成」セクションに「長文投稿サービス連携（standard.site）」行を追加。Desktop=✅、iOS/Android=⬜（後追い実装予定）

## 独自 PDS 対応（v2.7.0） (2026-05-26)

> 背景: macOS版 kazahana で独自 PDS アカウントがログインできないとの問い合わせ。現状 `agent.ts` は `service: "https://bsky.social"` ハードコードで、ハンドル → DID → PDS endpoint の解決ロジック未実装
> 方針: ハンドルから自動で PDS を解決して `AtpAgent` の service を切り替える。既存 bsky.social ユーザーへの非破壊更新

- [x] **[D-1] ハンドル → DID 解決ユーティリティ** — `src/lib/pdsResolver.ts` 新規。DNS-over-HTTPS（Cloudflare）と HTTPS well-known を並列試行
- [x] **[D-2] DID → PDS endpoint 解決** — `did:plc:*` は `plc.directory`、`did:web:*` は `/.well-known/did.json` から取得、`#atproto_pds` を抽出
- [x] **[D-3] `agent.ts` リファクタ** — `getAgent(pdsUrl?)` を導入。引数なし時は既存 agent 維持、指定時は service 差異で再生成
- [x] **[D-4] セッション永続化スキーマ拡張** — `session.ts` の `AccountsData` に `pdsUrls` マップ追加、`saveSession(session, pdsUrl?)` / `getPdsUrlForDID(did)` 新設、レガシーは `bsky.social` フォールバック
- [x] **[D-5] `authStore.login` 流れの拡張** — identifier 正規化 → email 判定 → resolver で PDS 解決 → 当該 PDS で createSession → pdsUrl 付きで保存
- [x] **[D-6] `authStore.switchAccount` / `restoreSession` の対応** — `getPdsUrlForDID` から取得した pdsUrl で agent を再生成、`removeAccount` の deleteSession も対象 PDS へ
- [x] **[D-7] Tauri CSP / 権限見直し** — `capabilities/default.json` の `http:default` が `https://*:*` 全許可済みで追加変更不要を確認
- [x] **[D-8] エラーハンドリング / i18n** — `auth.pdsResolutionFailed` を全11言語に追加、`LoginForm.tsx` のエラー表示に分岐追加
- [x] **[D-9] テスト** — Dev モードで実機検証。porcini（独自 PDS 相当）/ gomphidius（別 PDS）でログイン・タイムライン・通知・DM・複数アカウント切替動作確認。AppView は `configureProxy(api.bsky.app#bsky_appview)`、chat は `withProxy(bsky_chat)` で正常ルーティング
- [x] **[D-10] ドキュメント更新** — `README.md` / `README.ja.md` の機能リストに独自 PDS ログイン追加、`docs/en/guide/index.md` / `docs/ja/guide/index.md` のログイン手順に注記追加
- [x] **[D-11] PLATFORM_MATRIX.md 更新** — セクション 13「アカウント管理」に「独自 PDS ログイン」行追加（Desktop=✅、iOS/Android=⬜）、差異サマリーに Desktop 先行サブセクション新設

## Bluesky 認証マーク表示対応 (2026-06-03)

> 背景: Bluesky が 2025-04-21 にローンチした認証システム（trusted verifiers が他アカウントに認証レコードを発行する仕組み）に対応する。kazahana 公式アカウント（@kazahana.app、旧 @app-kazahana.bsky.social）が公式から認証マークを付与されたが、kazahana 自体に表示機能がなかったため実装。
> Lexicon: `app.bsky.actor.defs#verificationState`（`verifiedStatus` / `trustedVerifierStatus` を含む）

- [x] **[D-1] VerificationBadge コンポーネント新設** — `src/components/common/VerificationBadge.tsx`。`verifiedStatus === "valid"` で青の `verified` アイコン、`trustedVerifierStatus === "valid"` で `workspace_premium` アイコン（trusted verifier が優先表示）。ツールチップ付き、BotBadge と同パターン
- [x] **[D-2] ProfileHeader に展開** — 表示名横（`flex items-center gap-1`）に `VerificationBadge` を BotBadge の前に挿入（size=18）
- [x] **[D-3] UserListItem に展開** — フォロー一覧・フォロワー一覧・検索結果のユーザー行に表示（size=14）
- [x] **[D-4] PostCard に展開** — 投稿カードの著者名横（size=14）、親ポストコンテキストの著者名横（size=12）に表示
- [x] **[D-5] NotificationItem に展開** — 通知一覧のユーザー名横に表示（size=13）
- [x] **[D-6] verified / unverified 通知理由対応** — `NotificationItem.tsx` の REASON_ICONS / REASON_KEYS に追加、`notifications.ts` の `NotificationReasonCounts` 型と `REASON_KEYS` 配列に追加。verified は青の verified アイコン、unverified はオレンジの gpp_bad アイコン。クリックでの遷移は無効（follow と同様）
- [x] **[D-7] i18n** — 全11言語に `verification.verified` / `verification.trustedVerifier`（バッジツールチップ）、`notification.verified` / `notification.unverified`（通知ラベル）、`notification.reason.verified` / `notification.reason.unverified`（カウントサマリー）を追加
- [x] **[D-8] PLATFORM_MATRIX.md 更新** — セクション 2「投稿表示」に「Bluesky 認証マーク」行追加（Desktop=✅、iOS/Android=⬜）、セクション 5「通知」に「verified / unverified」行追加、差異サマリー「Desktop 先行実装」に追記
- [x] **[D-9] design/kazahana-spec.md 更新** — 4.5 通知・4.6 プロフィールに認証関連行を追加
- [ ] **iOS / Android 後追い実装** — kazahana-ios / kazahana-android リポジトリに parity Issue 発行（`platform:ios` / `platform:android` + `parity` ラベル）

## BSAF 視覚スタイル・重複検出の登録 Bot 限定化 (2026-06-03)

> 背景: 未登録 BSAF Bot のポストに対しても縦線（severity border）・タグバッジが表示され、さらに重複検出も登録 Bot 以外を巻き込んでいた。kazahana の BSAF 機能は「登録 = 購読」モデルのため、フィルタリング ([FeedView.tsx](kazahana/src/components/timeline/FeedView.tsx) / [TimelineView.tsx](kazahana/src/components/timeline/TimelineView.tsx)) は登録 Bot 限定だが、視覚スタイルと重複検出のみ全 BSAF 投稿に適用されており非対称だった。
> 方針: A 案（登録 Bot 限定）を採用。未登録 Bot からの BSAF 投稿は通常ポストとして表示する。

- [x] **[D-1] PostCard の BSAF パース条件に登録 Bot チェック追加** — `src/components/timeline/PostCard.tsx`。`registeredBots.some((b) => b.definition.bot.did === author.did)` を `isRegisteredBsafBot` として算出し、`bsafParsed` の算出条件に組み込む。これにより縦線（`bsafBorderColor`）・タグバッジ表示・重複ヒンダーも登録 Bot のみに適用
- [x] **[D-2] useBsafDuplicates の重複検出に登録 Bot チェック追加** — `src/hooks/useBsafDuplicates.ts`。`registeredBots` から DID Set を構築し、グルーピング前に投稿者 DID をチェック。未登録 Bot の投稿は重複検出対象外に
- [ ] **iOS / Android 後追い実装** — 同様の仕様漏れの可能性あり。kazahana-ios / kazahana-android で別途検証・改修（総司様対応）

## Bluesky v1.123 対応 (2026-06-09)

> 設計書: [HANDOFF_kazahana-bsky-v1.123.md](../../HANDOFF_kazahana-bsky-v1.123.md)
> 背景: 2026-06-06 リリースの Bluesky 公式 v1.123 で `app.bsky.embed.gallery`（写真 10 枚 / 5 枚以上カルーセル）が正式リリース、動画 300MB 化の feature gate も解除された
> 一次情報: atproto #4827 (merged 2026-06-03) / social-app #10707 #10497 #10683 / lexicon: `app.bsky.embed.gallery`（`maxLength: 20`、ソフト上限 10、`#image.required = ["image", "alt", "aspectRatio"]`）
> 重要: 動画 lexicon `video.maxSize` は **100MB のまま**。300MB はサーバ受容範囲（トランスコード前提）。`app.bsky.video.getUploadLimits` 応答の尊重を推奨

### Phase A: 受信側 embed.gallery viewer 対応（最優先・3 プラットフォーム同時リリース推奨）

- [x] **[D-G1] `app.bsky.embed.gallery#view` レンダラ追加** — `src/lib/embed/gallery.ts` に `extractImagesFromEmbed()` / `extractImagesFromQuoteEmbeds()` ヘルパを新設。`gallery#viewImage.thumbnail` ↔ legacy `images#viewImage.thumb` のフィールド名差を正規化。`PostCard.tsx` / `ThreadView.tsx` / `NotificationItem.tsx` / `QuoteEmbed.tsx` の 4 callsite を共通ヘルパへ移行
- [x] **[D-G2] ≤4 枚グリッド / ≥5 枚横スクロールカルーセル分岐** — `ImageGrid.tsx` を `MediaImage[]` ベースに作り直し、`CAROUSEL_THRESHOLD = 4` で分岐。≥5 枚は `flex overflow-x-auto snap-x snap-mandatory` の横スクロール + 各サムネに枚数バッジ（"3/7"）
- [x] **[D-G3] `recordWithMedia` 内 gallery 対応** — `extractImagesFromEmbed()` が `recordWithMedia#view.media` を再帰展開、`embed.images` / `embed.gallery` の両方を正規化
- [x] **[D-G4] 未知 union ref のスキップ実装** — `Gallery.isViewImage()` 型ガードで `#viewImage` のみ採用、将来追加 ref は自動スキップ

### Phase B: 送信側 composer 対応 + 動画 300MB

- [x] **[D-G5] `MAX_IMAGES = 4` → `10` に拡張** — `ImageUpload.tsx` の `MAX_IMAGES` を `MAX_GALLERY_ITEMS_CLIENT (=10)` に。`ComposeModal.tsx` のハードコード `4` を `MAX_IMAGES` import へ切り替え（paste / drop 両方）
- [x] **[D-G6] 5 枚以上選択時に `embed.gallery` で送信** — `usePost.ts` で `imageEmbeds.length > CAROUSEL_THRESHOLD` 時に `$type: "app.bsky.embed.gallery"` + `items[]` を組み立て、≤4 は従来通り `embed.images`
- [x] **[D-G7] gallery `#image` に alt / aspectRatio 必須付与** — gallery items は `alt` と `aspectRatio` を必ず送信（lexicon required）、aspectRatio 不在時は `{width:1,height:1}` フォールバック
- [x] **[D-G8] 動画上限 100MB → 300MB** — `VideoUpload.tsx` の `MAX_SIZE` を `300 * 1024 * 1024` に拡張、コメントで lexicon は依然 100MB（トランスコード前提）と明記
- [x] **[D-G9] `app.bsky.video.getUploadLimits` 応答尊重** — `usePost.ts:82-99` で既に実装済（`canUpload` チェック）。300MB 拡張に伴う追加変更は不要

### Phase C: 品質改善（任意）

- [x] **[D-G10] カルーセル枚数バッジ表示** — `ImageGrid.tsx` の `CarouselLayout` 内で各サムネ右上に `"{i+1}/{count}"` 形式のバッジを実装（social-app PR #10719 互換）
- [x] **[D-G11] `@atproto/api` を 0.20.11 へアップデート** — `^0.20.5` → `^0.20.11`。`AppBskyEmbedGallery`（`Main` / `Image` / `View` / `ViewImage`）が codegen で追加されたのは 0.20.9（atproto PR #4827）。0.20.11 まで上げて最新 chat lexicons も取り込み済。**注意**: `gallery#viewImage` は `thumbnail` フィールド（legacy `embed.images#viewImage` は `thumb`）、フィールド名が異なるため call site で正規化が必要
- [x] **[D-G12] PLATFORM_MATRIX.md 更新** — セクション 2「投稿表示」に `embed.gallery` カルーセル行追加、セクション 4「投稿作成」に gallery 送信 / 動画 300MB 行追加、差異サマリーに「Desktop 先行実装（iOS / Android 未実装）」セクションを新設

## Bluesky v1.124.0 — グループチャット対応（HANDOFF_kazahana-group-chat.md 参照）

### Phase 1: 受信側対応（Desktop）

- [x] **[D-P1-1] `@atproto/api` を ^0.20.14 へアップデート** — `^0.20.11` → `^0.20.14`。`chat.bsky.group.*` 17 endpoint・`chat.bsky.embed.joinLink`・`listConvoRequests` / `acceptConvo` / `leaveConvo` / `lockConvo` / `unlockConvo`・`groupConvo` / `systemMessageView` 等の新規型をすべて取り込み
- [x] **[D-P1-3] `convoView.kind` 判別** — `ConversationItem.tsx` / `DMThreadView.tsx` で `ChatBskyConvoDefs.isGroupConvo(convo.kind)` により 1:1 と group を分岐
- [x] **[D-P1-4] `groupConvo` 会話一覧表示** — `ConversationItem.tsx` でグループ名 + メンバー数 + ロック状態アイコン + group デフォルトアバター（`Icon name="group"`）。lastMessage の `MessageView` / `DeletedMessageView` / `SystemMessageView` 三種それぞれにプレビュー表示分岐
- [x] **[D-P1-5] システムメッセージ描画** — 新規 `SystemMessage.tsx`。全 12 種（addMember / removeMember / memberJoin / memberLeave / lockConvo / unlockConvo / lockConvoPermanently / editGroup / createJoinLink / editJoinLink / enableJoinLink / disableJoinLink）に対応。中央寄せ italic 表示。member DID は convo.members からの参照で表示名解決、未解決時は短縮 DID 表示
- [x] **[D-P1-6] `chat.bsky.embed.joinLink` 受信側描画** — 新規 `JoinLinkEmbed.tsx`。`joinLinkPreviewView` / `disabledJoinLinkPreviewView` / `invalidJoinLinkPreviewView` 三状態に対応。グループ名 + owner プロフィール + メンバー数を表示。「参加」ボタンは Phase 2 で追加
- [x] **[D-P1-7] `acceptConvo` / `leaveConvo` 対応** — `useAcceptConvo` / `useLeaveConvo` フックを `useConversations.ts` に追加。`DMThreadView.tsx` の leave 確認ダイアログは group 時に「グループから退出しますか？」へ分岐
- [x] **[D-P1-8] `listConvoRequests` 対応** — `useConvoRequests` フックを新設（incoming + outgoing 統合）。旧 `useConversationRequests`（`listConvos status:request`）を廃止
- [x] **[D-P1-9] グループロック表示** — `DMThreadView.tsx` でロック中はメッセージ入力欄を非表示にし「このグループはロックされています」を表示。`locked-permanently` は別文言。`ConversationItem.tsx` でもロックアイコン併記
- [x] **[D-P1-10] PLATFORM_MATRIX.md 更新** — セクション 8 を「ダイレクトメッセージ・グループチャット」に改名し、Phase 1 受信側機能行（groupConvo 表示 / システムメッセージ / joinLink embed / ロック中入力抑止 / listConvoRequests）を追加。Phase 2-4 機能行も枠だけ先行追加（全プラットフォーム ⬜）

### Phase 2: 招待リンクからの参加（Desktop）

- [x] **[D-P2-1] 招待 URL 検出ヘルパー** — `lib/externalLink.ts` 新設。`resolveInAppRoute(url)` で `https://bsky.app/chat/<code>` を `/chat/:code` の内部ルートに解決
- [x] **[D-P2-2] `getJoinLinkPreviews` プレビュー取得フック** — `hooks/useJoinLink.ts` 新設の `useJoinLinkPreview(code)`。`joinLinkPreviewView` / `disabled` / `invalid` の 3 状態を返却
- [x] **[D-P2-3] `requestJoin` 実装** — `useRequestJoin` フック。`status: joined` 時は会話画面へ遷移、`pending` 時はバナー表示。`ConvoLocked` / `FollowRequired` / `InvalidCode` / `LinkDisabled` / `MemberLimitReached` / `UserKicked` のエラーを文言マップ化
- [x] **[D-P2-4] `withdrawJoinRequest` 実装** — `useWithdrawJoinRequest` フック。保留中の参加申請を取り下げ可能
- [x] **[D-P2-5] `JoinLinkView` 画面新設** — `components/messages/JoinLinkView.tsx`。`/chat/:code` ルートに紐付け。グループ名・メンバー数・オーナー表示・参加 CTA・参加状態バナー・エラー表示・取り下げ操作を実装
- [x] **[D-P2-6] `App.tsx` ルート追加** — `<Route path="/chat/:code" element={<JoinLinkView />}>`
- [x] **[D-P2-7] `JoinLinkEmbed` クリックで in-app 遷移** — チャット内招待リンクカードをタップで `/chat/<code>` へ
- [x] **[D-P2-8] 投稿リッチテキスト内の `bsky.app/chat/<code>` を in-app 遷移** — `PostContent.tsx` で facet link の URL を `resolveInAppRoute` で判定
- [x] **[D-P2-9] OGP リンクカードの `bsky.app/chat/<code>` を in-app 遷移** — `LinkCard.tsx` の openExternal / openSource で `resolveInAppRoute` を優先評価
- [x] **[D-P2-10] チャットメッセージのリッチテキストリンクを in-app 遷移** — `MessageBubble.tsx` 内の facet link も同様に介入
- [x] **[D-P2-11] i18n 文言追加** — `messages.joinLink.*`（CTA / ステータス / 6 種のエラーマップ）を ja / en に追加

### Phase 3: グループ作成・owner 操作（Desktop）

- [x] **[D-P3-1] グループ作成モーダル** — `CreateGroupModal.tsx` / `createGroupStore.ts` 新設。グループ名（≤50 grapheme）+ メンバー選択（≤49 名、`searchActorsTypeahead`）。`AppLayout` でグローバルマウント。エラー 7 種（`NewAccountCannotCreateGroup` / `UserForbidsGroups` / `NotFollowedBySender` / `RecipientNotFound` / `BlockedActor` / `BlockedSubject` / `AccountSuspended`）をローカライズ表示
- [x] **[D-P3-2] グループ設定画面** — `GroupSettingsView.tsx` 新設。ルート `/messages/:convoId/settings`。グループ名編集（`editGroup`）/ メンバー一覧（`getConvoMembers` ページング）/ メンバー追加（`addMembers`）/ メンバー削除（`removeMembers`）/ ロックトグル（`lockConvo` / `unlockConvo`）/ 退出（`leaveConvo`）。owner 判定は `groupConvo.joinRequestCount` の存在で実施（lexicon spec 通り）
- [x] **[D-P3-3] 招待リンク管理（owner）** — `GroupSettingsView` 内に統合。`createJoinLink` / `editJoinLink`（joinRule + requireApproval）/ `enableJoinLink` / `disableJoinLink`。コピー・ブラウザで開く・有効化/無効化トグルの UI
- [x] **[D-P3-4] ロック機能** — `useLockConvo` / `useUnlockConvo` フック。`locked-permanently` 状態はロック解除 UI 非表示
- [x] **[D-P3-5] 参加申請承認画面** — `JoinRequestsView.tsx` 新設。ルート `/messages/:convoId/requests`。`listJoinRequests` ページング / `approveJoinRequest` / `rejectJoinRequest`。画面オープン時に `updateJoinRequestsRead` で自動既読化。`MemberLimitReached` エラーをローカライズ
- [x] **[D-P3-6] チャット送信時の招待リンク embed 添付（フック）** — `useSendJoinLinkMessage` フック追加。`chat.bsky.embed.joinLink` を `sendMessage.embed` に詰めて送信。**UI（チャット選択ピッカー）は未実装**。当面は招待 URL を通常のテキストとして貼る運用（投稿カード型のリンクカード経由で `/chat/:code` に遷移可能）でカバー
- [x] **[D-P3-7] DMThreadView ヘッダから設定画面への導線** — group の場合グループ名ヘッダをタップで `/messages/:convoId/settings` へ遷移。未読参加申請があれば赤バッジ表示
- [x] **[D-P3-8] 「新規グループ」エントリーポイント** — `AppLayout` のメッセージ画面 FAB にグループ作成ボタンを追加（既存 DM 用 FAB の上に積み重ね）。DMListView 空状態にも「新規グループ」ボタン併設

### Phase 4: プライバシー設定（Desktop）

- [x] **[D-P4] `allowGroupInvites` プライバシー設定 UI** — 設定画面に「チャット」セクションを新設し、`allowGroupInvites: "all" \| "following" \| "none"` のラジオ選択 UI を追加。`useChatDeclaration` / `useUpdateAllowGroupInvites` フックを `useGroup.ts` に追加（`com.atproto.repo.getRecord` / `putRecord` で `chat.bsky.actor.declaration/self` を読み書き、未登録時は `allowIncoming: "all"` を補完して lexicon required を満たす）。11 ロケール（ja/en/de/es/fr/id/ko/pt/ru/zh-CN/zh-TW）に文言追加

## CI/CD 改修（2026-06-12）

- [x] **macOS Tauri バイナリの自動生成を停止** — `.github/workflows/release.yml` のマトリクスを撤去し `runs-on: windows-latest` 単一構成に変更。macOS 版は Mac App Store で配信中の Catalyst 版（kazahana-ios リポジトリ）へ移行済みのため Tauri 経由の macOS リリースは不要

## OGP 取得時の文字コード自動判定対応（2026-06-20） — Issue #12

> 報告者: KC-2001MS 様（[#12](https://github.com/osprey74/kazahana/issues/12)）
> 3 プラットフォーム共通の不具合。詳細調査は `HANDOFF_kazahana-bugs-2026-06-20.md` 参照。
> 本セクションは Desktop 対応分。iOS / Android は各リポジトリで順次対応予定。

- [x] **Desktop: `fetchHtml()` の charset 自動判定対応** — `src/lib/ogp.ts` を改修。従来は Web Fetch API の `res.text()` が UTF-8 固定でデコードしていたため、Shift_JIS / EUC-JP 等の非 UTF-8 サイトで OGP メタデータ（`og:title` / `og:description`）が文字化けし、`app.bsky.embed.external` レコードへ永続化されていた。HTML living standard 準拠の優先度（1. Content-Type ヘッダ `charset=...` → 2. HTML 先頭 4096 バイトの `<meta charset>` / `<meta http-equiv>` → 3. UTF-8 フォールバック）で検出し、`TextDecoder` でデコードする実装に変更。`detectCharset()` / `normalizeCharset()` / `decodeBuffer()` を補助関数として切り出し
- [ ] **iOS: 同等の charset 自動判定対応** — kazahana-ios リポジトリで対応。`Services/LinkPreviewService.swift` と `ShareExtension/ShareATProtoClient.swift` の 2 箇所に同一ロジックの重複実装あり
- [ ] **Android: 同等の charset 自動判定対応** — kazahana-android リポジトリで対応。`data/ogp/OgpService.kt` の `fetchHtml()` を Ktor `bodyAsText()` から生バイト取得 + `Charset.forName()` デコードに変更

## 動画 embed ALT テキスト対応（引用投稿内）(2026-09-05)

> 背景: Bluesky 公式 v1.132 の「動画 embed lexicon の ALT テキスト修正」を機に kazahana の動画 ALT 対応状況を点検。送信（VideoUpload の ALT 入力 → usePost の embed 付与）・主要表示面（PostCard / ThreadView / NotificationItem / GroupedNotificationItem）は既に実装済みだったが、**引用投稿カード（QuoteEmbed）内で動画が一切描画されず**（画像のみ表示、動画と ALT を破棄）、これが唯一の実ギャップだった。

- [x] **[D-1] 動画抽出ヘルパー新設** — `src/lib/embed/video.ts` を新規作成。`gallery.ts` の画像抽出パターンに倣い `extractVideoFromEmbed()` / `extractVideoFromQuoteEmbeds()` を実装。`app.bsky.embed.video#view` および `recordWithMedia#view.media` を再帰展開して `VideoEmbedView`（playlist / thumbnail / alt / aspectRatio）を返却
- [x] **[D-2] QuoteEmbed に動画描画 + ALT 表示を追加** — `src/components/common/QuoteEmbed.tsx`。`extractVideoFromQuoteEmbeds(record.embeds)` で動画を取得し、画像グリッドの下に `VideoPlayer` + ALT 本文（`text-[11px]` グレー、他表示面と同一スタイル）を描画
- [x] **[D-3] PLATFORM_MATRIX.md 更新** — セクション 2「投稿表示」に「動画 ALT テキスト表示（タイムライン/スレッド/通知/引用内）」行を追加（Desktop=✅、iOS/Android/Catalyst=❓ parity 要確認）
- [ ] **iOS / Android / Catalyst 後追い確認** — 引用投稿内の動画描画 + ALT 表示の実装状況を各リポジトリで検証（`platform:ios` / `platform:android` + `parity` ラベル）

## Web 版設定の反映対応（2026-10-15）

> 背景: 公式 Bluesky との機能差を棚卸し。kazahana の方針は「日常的に触れる部分を実装し、設定・管理系の操作は公式 Web 版に任せる」。ただし、この割り切りは **Web 版で設定した内容が kazahana にも反映される** ことが前提になる。クライアント側で処理される設定のうち、kazahana が読み取っていないため反映されないもの（コード読解による判断、実機未検証）を以下に登録する。
> 確認済み（対応不要）: ミュートワード（`prefs.moderationPrefs` を `moderatePost` に渡しており反映済み）、フィードのピン留め（`getPreferences` 経由で反映済み）。

- [ ] **[D-1] 購読ラベラーのラベル適用** — Web 版で購読したラベラーのラベルが kazahana に効いていない可能性。`src/lib/agent.ts` で `atproto-accept-labelers` ヘッダを設定していない（`prefs.moderationPrefs.labelers` の DID を `configureLabelersHeader` 等で付与する）。まず Web 版でラベラーを購読し、kazahana の表示で実機確認する
- [ ] **[D-2] Following フィードの絞り込み設定（feedViewPref）の適用** — Web 版の「返信・リポスト・引用を隠す」等が、クライアント側の処理なので kazahana のホームタイムラインに効かない。`getPreferences()` の `feedViewPrefs` を読み、`useTimeline` で絞り込みを適用。あわせてスレッドの並び順設定（`threadViewPrefs`）の適用要否も検討
- [ ] **[D-3] hide reply（`threadgate.hiddenReplies`）の適用** — スレッドの作者が Web 版で非表示にした返信が、kazahana のスレッド表示（`ThreadView`）で見えている可能性。`threadgate` レコードの `hiddenReplies` を参照し、公式と同様に折りたたむか非表示にする。実機確認から始める
- [ ] **[D-4] `subscribed-post` 通知の表示対応** — Web 版でアクティビティ購読（特定ユーザーの投稿を通知）した場合に届く `subscribed-post` reason を `NotificationItem` / `GroupedNotificationItem` / OS 通知で扱っていない。アイコン・文言（11 ロケール）・投稿プレビューを追加
- [ ] **[D-5] PLATFORM_MATRIX.md 更新 + iOS / Android 後追い確認** — 上記 4 件を対応表に追加し、各プラットフォームの対応状況を確認（`parity` ラベル）

## Windows ハイコントラストモード対応（2026-10-20）

> 背景: Windows をハイコントラストモードにすると WebView2 がアプリの背景色を無視してシステム色に置き換える（強制カラー）。ボタンの形と選択状態を背景色だけで表していたため、ボタンが文字だけになり、どれが選択中か分からず操作できなかった。

- [x] **[D-1] 強制カラー用 CSS を追加** — `src/styles/globals.css` に `@media (forced-colors: active)` を追加。角丸ボタンに `ButtonText` の枠線、選択中（`aria-pressed="true"` / `aria-current`）を `Highlight` / `HighlightText` で塗る。`bg-primary` の吹き出し・バッジにも輪郭を付ける
- [x] **[D-2] 選択状態を ARIA 属性で明示** — 切り替えボタンに `aria-pressed`（テーマ、取得タイミング、ラベル設定、ウォーターマーク、BSAF フィルタ、画像クロップ、グループ作成・リスト追加のチェック行）、タブに `aria-current`（プロフィール、検索、フィード）を付与。下部ナビは React Router の `NavLink` が `aria-current="page"` を自動付与。スクリーンリーダーにも選択状態が伝わる
- [x] **[D-3] 色見本の本来の色を保持** — ウォーターマークの文字色見本に `color-swatch` クラスと `data-selected` を付け、`forced-color-adjust: none` で本来の色を表示。選択中は強調色の輪で示す

## プロフィールリンク表示（2026-11-05）

> 背景: 公式 social-app v1.138.0 の「プロフィールリンク」（`app.bsky.actor.link`）に対応。AppView は `getProfile` の `links` で返却済み（本番で確認）。方針により**表示のみ**とし、編集は公式 Web 版で行う。サポートサイトのロゴ（緑のボタン）は同梱せず favicon に統一。

- [x] **[D-1] リンク抽出ヘルパー新設** — `src/lib/profileLinks.ts`。@atproto/api 0.20.16 に型が無いため局所キャストで `links` を読む。公式 `record.ts` と同じ規則（最大 10 件、タイトル 30 書記素、https のみ、短縮 URL・重複除外）。ラベルは `ModerationDecision` の `contentList` で filter / blur なら非表示
- [x] **[D-2] プロフィールヘッダーに表示** — `src/components/profile/ProfileLinks.tsx` を自己紹介の下に配置。favicon（読み込み失敗時は `link` アイコン）+ タイトル（無ければドメイン名）のピル、クリックで `openUrl`。`profile.links`（aria-label）を 11 言語に追加
- [x] **[D-3] PLATFORM_MATRIX.md 更新** — Windows 列を ✅ に変更
- [x] **[D-4] Web 版プロフィールを開くボタン** — `ProfileHeader.tsx` の右上（「…」メニューの左）に `open_in_new` ボタンを追加。自分のプロフィールでも表示。`https://bsky.app/profile/{handle}`（`handle.invalid` は DID）を `openUrl` で開く。`profile.openInWeb` を 11 言語に追加。PLATFORM_MATRIX に行を追加
- [ ] **iOS / Android / Catalyst 後追い確認** — プロフィールリンク表示・Web 版プロフィールを開くボタンの実装状況を各リポジトリで確認（`parity` ラベル）

## 公式 social-app v1.139.1 との乖離確認（2026-12-20）

> 背景: 公式 social-app v1.131.0〜v1.139.1 のリリースノート・主要 PR と Desktop のソースを照合し、乖離を棚卸しした。実装する項目、時期を待つ項目、実装しない項目を以下に記録する。

### 実装する（2026-12-20 実装・開発版で動作確認済み）

- [x] **[D-1] プロフィールの代名詞表示** — `getProfile` の `pronouns`（最大 20 書記素）を、プロフィールのハンドル横・返信作成欄の返信先・DM ヘッダーに表示。ブロック中とぼかし対象では非表示。表示のみ（プロフィール編集は公式 Web 版）
- [x] **[D-2] ハッシュタグメニュー** — ハッシュタグの右クリックメニューに「このタグで投稿」「タグをコピー」を追加
- [x] **[D-3] チャット一覧の検索 + クイックリアクション変更** — 会話一覧に検索欄を新設（相手の名前・ハンドル、グループ名で絞り込み）。クイックリアクションの 😢 を 😭 に変更（公式の既定に合わせる）。検索は読み込み済みの会話が対象で、検索中は最大 10 ページまで自動で読み込む
- [x] **[D-4] 引用一覧の並び替え** — 引用一覧に「人気順 / 新着順」タブを追加し、`getQuotes` に `sort`（`top` / `latest`）を渡す。@atproto/api 0.20.16 の XRPC クライアントは同梱の定義に無いパラメータを `Invalid query parameter` で拒否するため、`agent.fetchHandler` で直接呼び出す
- [x] **[D-5] 動画の長さの事前検査** — 10 分を超える動画を選んだ時点でエラーを表示（300MB 超もエラー表示に変更。従来は無言で無視していた）。あわせて追加ボタンの文言の「100MB」を「300MB」に修正（11 言語）
- [x] **[D-6] 投稿を画像として保存・コピー** — 投稿メニューに「画像として保存」「画像としてコピー」を追加。Canvas で投稿カードを PNG に描画（依存の追加なし）。公式の Instagram ストーリー連携と背景画像は対象外

### 時期を待って実装する

- [ ] **[D-7] 投稿の編集 + 編集済み表示・編集履歴** — 公式ではベータ機能（`post_editing:enable`、social-app PR #12551）。公式の正式公開後に実装する。方式は PDS の `putRecord`（`swapRecord`）+ `getPosts` での受理確認、表示は `postView.editedAt` と `getPostVersions`
- [ ] **[D-8] 通知タブ分割（通知 v2）+ 投稿アラート購読（プロフィールのベル）** — 公式が使う `app.bsky.notification.getGroupedNotifications` は lexicon に「UNSTABLE - DO NOT USE THIS ENDPOINT」と明記されている。この注記が外れてから、`putActivitySubscription` によるベルと合わせて実装する。「Web 版設定の反映対応（2026-10-15）」の [D-4]（`subscribed-post` 通知の表示対応）はこの項目と合わせて扱う

### 実装しない（公式 Web 版で確認する）

- モデレーション受信箱（`tools.ozone.inbox.*`。通報の状況、運営からの通知、異議申し立て）
- 知り合いのいいね表示（`viewer.knownLikers`）

### 確認の結果、対応不要

- 検索履歴の一括消去 — `SearchView` の `clearAll` で実装済み

- [x] **[D-9] PLATFORM_MATRIX.md 更新** — [D-7] [D-8] を実装予定（Windows ⬜）、実装しない 2 件を Windows N/A として追加。[D-1]〜[D-6] を Windows ✅ として追加
- [x] **実機での動作確認** — 2026-12-20 に開発版（`npm run tauri dev`）で [D-1]〜[D-6] を確認。代名詞はプロフィール画面で確認（返信作成欄と DM ヘッダーは個別には未確認）
- [ ] **iOS / Android / Catalyst 後追い確認** — [D-1]〜[D-6] の実装状況を各リポジトリで確認（`parity` ラベル）
