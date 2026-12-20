[English](README.md)

# 🌸 kazahana

**軽量な Bluesky デスクトップクライアント**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=github)](https://github.com/sponsors/osprey74)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?logo=ko-fi)](https://ko-fi.com/osprey74)

---

> [!IMPORTANT]
> **macOS をご利用の方へ**: kazahana の macOS 版は [Mac App Store](https://apps.apple.com/us/app/kazahana/id6761288069) からネイティブの Mac Catalyst アプリとして配信されています。[kazahana-ios](https://github.com/osprey74/kazahana-ios) のコードベースから生成されています。本リポジトリの Tauri 版は **Windows 専用**へ移行しており、2026-06-12 をもって macOS DMG 配布は終了しました。詳細は下記の [macOS 版の移行について](#macos-版の移行について)をご覧ください。

## 概要

kazahana は、[Bluesky](https://bsky.app/) 向けの軽量デスクトップクライアントです。
Tauri v2 を採用し、OS標準の WebView を利用することで、低メモリで快適に動作します。

## 設計思想

kazahana は全機能を網羅するスタンドアロンアプリではなく、**軽快に常駐して日常利用する閲覧・投稿特化クライアント**です。

- **日常操作は kazahana で** — タイムライン閲覧、投稿、通知確認、検索、DM など、頻繁に使う機能を快適なデスクトップ体験で提供します。
- **設定・管理は Bluesky ウェブ版で** — アカウント管理、ブロック/ミュート一覧管理、リスト作成、フィードジェネレーター設定などの管理系操作は [bsky.app](https://bsky.app/) で行う前提です。ウェブ版で行った設定は AT Protocol のサーバーサイド同期を通じて kazahana に自動的に反映されます。

## 特徴

- 🪶 **軽量** — Chromium を内蔵しない Tauri v2 で、メモリ使用量を大幅に削減
- 🖥️ **Windows 中心** — 今後は Windows を主軸とします。macOS 版はネイティブの [Mac App Store 版](https://apps.apple.com/us/app/kazahana/id6761288069)のご利用を推奨します
- ⚡ **高速** — ネイティブアプリならではの起動速度とレスポンス
- 🔓 **オープンソース** — MIT ライセンスで自由に利用可能

### 実装済み機能

- [x] タイムライン（自動更新、間隔設定可能）
- [x] 既読位置マーカー
- [x] 投稿 / 返信
- [x] いいね / リポスト
- [x] 画像添付（最大10枚、ALTテキスト対応 / `app.bsky.embed.gallery` 自動切替）
- [x] 画像ライトボックス（キーボード操作対応）
- [x] 5枚以上の画像投稿は横スクロールカルーセル表示（公式 v1.123 互換、枚数バッジ付き）
- [x] リンクカード（OGPプレビュー）
- [x] スレッド表示
- [x] OP スレッド番号付けバッジ（同一著者の連続スレッド内での投稿位置を表示、例: 2/3 — 公式 v1.130 互換）
- [x] 通知（いいね、リポスト、フォロー、メンション、返信、引用、リポストへのいいね、リポストのリポスト）
- [x] ユーザープロフィール / フォロー / フォロー解除 / いいね・メディアタブ / ピン留め投稿 / 「あなたをフォローしています」バッジ / プロフィールリンク / 代名詞表示 / Web 版プロフィールを開く
- [x] 検索（投稿 & ユーザー）
- [x] ダーク / ライト / システムテーマ
- [x] 多言語対応（日本語 / English）
- [x] コンテンツモデレーション（ラベル判定、ブラー、設定UI）
- [x] カスタムフィード・リストフィード（タブ切り替え）
- [x] スレッドゲート・ポストゲート（返信/引用制限）
- [x] 動画添付（アップロード、HLS再生、音量設定 / 最大 300MB・10 分、公式 v1.123 互換）
- [x] デスクトップ通知（種別表示対応: いいね/リポスト/返信/メンション/フォロー/引用/リポストへのいいね/リポストのリポスト）
- [x] OS起動時の自動起動（オプション）
- [x] ブックマーク
- [x] 引用投稿（引用一覧は人気順 / 新着順で並び替え）
- [x] 投稿を画像として保存・コピー
- [x] ダイレクトメッセージ（送信先履歴によるクイック作成、会話の検索）
- [x] ブックマークレット & カスタム URI プロトコル（`kazahana://compose`）でブラウザからワンクリック共有
- [x] ウィンドウサイズ・位置の保存と復元（終了時に保存、起動時に復元）
- [x] タスクトレイ操作（左クリックで復元、右クリックメニュー: Open Window / Minimize / Exit）
- [x] 閉じるボタン動作設定（アプリ終了 or タスクトレイに最小化）
- [x] 投稿フォームへの画像ドラッグ＆ドロップ（公式互換の自動圧縮: 最大 2MB / 4000px、旧仕様 PDS への 1MB フォールバック対応）
- [x] クリップボード画像ペースト（スクリーンショットのJPEG圧縮対応）
- [x] 画像編集（90度回転、自由/元の比率/正方形クロップ）
- [x] 投稿メニューの翻訳ボタン（Google翻訳連携）
- [x] 通知欄のアクションボタン（通知から直接返信・リポスト・いいね）
- [x] 通知アイコンの色分け（いいね赤、リポスト緑）
- [x] フィード/リストへのクイックジャンプメニュー
- [x] 画像表示方法の設定（アプリ内ライトボックス or ブラウザで表示）
- [x] フィードタブのスティッキーヘッダー
- [x] プロフィール画面からの投稿時にメンション自動挿入（Nキー/FABボタン）
- [x] 非ピン留めフィードの表示 & フィード表示設定（クイックジャンプに全表示/表示中のみ切替）
- [x] リポスト経由の通知で元ポスト表示（リポストへのいいね通知に元投稿を表示）
- [x] プロフィール投稿検索（特定ユーザーの投稿を検索）
- [x] フィード/リストのドラッグ&ドロップ並べ替え
- [x] チャットメッセージリアクション（絵文字スタンプ、クイックピッカー付き）
- [x] 通知欄の画像サムネイル（正方形トリミングで投稿画像をプレビュー表示）
- [x] 画像の ALT テキスト AI 自動生成（Claude API 連携、設定画面で API キー登録）
- [x] 投稿カードへの ALT テキスト表示（128文字まで表示、全文はライトボックスで確認）
- [x] Bluesky 言語設定からのアプリ言語同期（投稿言語から検出、未設定時は端末ロケール）
- [x] 投稿の下書き保存（最大20件、テキスト・画像サムネイル対応）
- [x] Bot 自動化ラベルバッジ（セルフラベル付き Bot アカウントにロボットアイコン表示）
- [x] Bluesky 認証マーク表示（認証済みアカウント・信頼された認証機関の表示名横にバッジ表示、`verified` / `unverified` 通知理由にも対応）
- [x] 通知グルーピング（同種アクションをまとめて表示、複数アバター表示）
- [x] 画像・動画の一括保存
- [x] 投稿メニューから画像の原本サイズを表示（PDS 保存バイト数・寸法・MIME Type、CDN 再エンコード前の実データを確認可能）
- [x] マルチアカウント（アカウント追加・切替・削除、アカウントごとのフィード・検索履歴設定）
- [x] 画像ウォーターマーク（著作権表示・AI学習拒否文言の合成、ランダム・タイリング含む8種の配置モード、不透明度・文字サイズ・文字色設定、焼き込み文言の多言語対応、リアルタイムプレビュー）
- [x] タイムラインのスクロール位置復元（ブラウザ履歴エントリごとに保存し、戻る／進む操作で直前に見ていたポストの位置に戻る）
- [x] 閲覧履歴（設定画面に詳細を開いたポスト一覧、アカウントごとに最大200件、個別削除・全削除に対応）
- [x] 長文投稿サービス連携（[standard.site](https://standard.site) 対応：サービス URL を設定するとコンポーザに「長文を書く」ボタンが表示され、ブラウザでそのページを開く）
- [x] 独自 PDS ログイン（セルフホスト PDS 上のアカウントでログイン可能。ハンドルから DNS / well-known と DID Document 経由で対応 PDS エンドポイントを自動解決）
- [x] クロス PDS DM（`bsky.network` 外の PDS にホストされているアカウントの DM が正常動作。`getServiceAuth` で audience を解決して `api.bsky.chat` 経由でルーティング）
- [x] グループチャット（最大 50 名、招待リンクによる参加、申請ベースの参加と owner 承認、メンバー追加・削除・ロック・退出操作、グループ招待プライバシー設定。`chat.bsky.group.*` 17 endpoint + `chat.bsky.embed.joinLink` 対応、公式 v1.124 互換、吹き出し横に送信者名とアバターを表示）
- [x] [Standard Site](https://standard.site) 拡張リンクカード（公開日・読了時間・パブリケーション情報＋テーマアクセントカラー・著者表記・「公開元を見る」アクション。受信／送信両対応、コンポーザ内プレビュー＋`associatedRefs` 埋め込み）
- [x] BSAF（Bluesky Structured Alert Feed）対応クライアント

### BSAF 対応について

kazahana は [BSAF プロトコル](https://github.com/osprey74/bsaf-protocol)に対応しており、気象警報Botなどの構造化アラート投稿をフィルタリングできます。

> **BSAF 対応 Bot の登録手順**: [登録ガイド（日本語）](https://osprey74.github.io/kazahana/ja/guide/bsaf-bot-registration.html) | [Registration Guide (English)](https://osprey74.github.io/kazahana/en/guide/bsaf-bot-registration.html)
>
> **デモで試す**: [BSAF デモページ](https://osprey74.github.io/kazahana/ja/demo/)で BSAF のパース・フィルタリング機能を体験できます。

- **BSAF対応Botの登録** — URL またはローカルJSONファイルで設定画面から登録
- **Botごとのフィルタ設定** — 情報種別・重み付け・地域など、表示する条件を選択可能
- **AND条件によるフィルタリング** — すべてのフィルタ条件を満たした投稿のみ表示されます（例：種別「地震」＋地域「北海道」を設定した場合、北海道の地震情報のみ表示）
- **フィルタはホームタイムラインとカスタムフィードにのみ適用** — Botのプロフィール画面ではフィルタに関係なくすべての投稿が表示されるため、設定条件外の情報もBotのプロフィールから確認できます
- **深刻度カラーボーダー** — BSAF投稿の左側に深刻度に応じた色のボーダーを表示（例：強い地震は赤、警報は黄色）
- **BSAFタグ表示** — 構造化タグ（type, value, target, source 等）を投稿本文の下に表示
- **重複検出** — 複数のBotが同一イベントを報告した場合、重複投稿を自動的にまとめて表示
- **自動更新** — アプリ起動時にBot定義の更新を自動チェック

## macOS 版の移行について

2026-06 より、kazahana の macOS 版は **Mac App Store** から、[kazahana-ios](https://github.com/osprey74/kazahana-ios) のコードベースから生成されるネイティブの Mac Catalyst アプリとして配信を開始しました。

- **ダウンロード**: [Mac App Store の Kazahana](https://apps.apple.com/us/app/kazahana/id6761288069)
- **移行の理由**: Apple Silicon ネイティブ最適化、App Store 経由の自動更新、サポーターバッジ（StoreKit IAP）統合、iOS 版との継続的な機能パリティを実現できるためです。
- **Tauri 版 macOS ビルドの廃止**:
  - **2026-06-12**: Tauri 版 macOS ビルドを GitHub Actions と Release アセットから除外しました。以降のリリースには macOS DMG は同梱されません。
  - 既存の Tauri 版 macOS をご利用の方は、Mac App Store 版へ移行をお願いします（下書き・設定等のデータ移行機能を別途提供予定）。
- **データ移行**: 下書き・設定・BSAF Bot 登録・既読位置マーカーについては、Tauri 版から Mac App Store 版へ移行できるエクスポート／インポート機能を提供する予定です（ログインアカウントは再ログインが必要となります）。
- **Windows 版への影響はありません**: 本リポジトリは引き続き Tauri 版 Windows ビルドの開発拠点として継続します。

## 技術スタック

| 技術 | 用途 |
|------|------|
| [Tauri v2](https://v2.tauri.app/) | デスクトップアプリフレームワーク |
| [React](https://react.dev/) | UI フレームワーク |
| [TypeScript](https://www.typescriptlang.org/) | 型安全な開発 |
| [Vite](https://vite.dev/) | ビルドツール |
| [TailwindCSS](https://tailwindcss.com/) | スタイリング |
| [@atproto/api](https://www.npmjs.com/package/@atproto/api) | Bluesky 公式 SDK |

## 開発

### 前提条件

- [Rust](https://www.rust-lang.org/tools/install)
- [Node.js](https://nodejs.org/) (LTS)
- [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) (Windows)

詳細は [Tauri v2 Prerequisites](https://v2.tauri.app/start/prerequisites/) を参照してください。

### セットアップ

```bash
# リポジトリのクローン
git clone https://github.com/osprey74/kazahana.git
cd kazahana

# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run tauri dev
```

### ビルド

```bash
# プロダクションビルド
npm run tauri build
```

## ライセンス

[MIT License](LICENSE)

## Support / 開発を応援する

kazahana を気に入っていただけたら、開発の継続を応援してください ☕

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=github)](https://github.com/sponsors/osprey74)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?logo=ko-fi)](https://ko-fi.com/osprey74)
