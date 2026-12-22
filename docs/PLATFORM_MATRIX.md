# kazahana Platform Feature Matrix

> **Last updated:** 2026-12-22 (iOS / Catalyst v3.10.0 公開 — 「ハッシュタグメニュー」「引用一覧の並び替え」「投稿を画像として保存・コピー」「動画の長さ 10 分の事前検査」「代名詞表示」「Web 版プロフィールを開く」「プロフィールリンク」「会話一覧の検索」「絵文字リアクション」の備考の「次期リリース」を「v3.10.0」に更新。ステータス変更なし)
> **Previously:** 2026-12-20 (iOS / Catalyst 次期リリース — 「ハッシュタグメニュー」「引用一覧の並び替え」「投稿を画像として保存・コピー」「動画の長さ 10 分の事前検査」「代名詞表示」「Web 版プロフィールを開く」「プロフィールリンク」「会話一覧の検索」を iOS / Catalyst ⬜→✅（実装済み、iOS / macOS とも画面確認済み。ハッシュタグメニューは既存メニューにタグごとの項目を足す方式）。クイックリアクションを 😭 に変更。差異サマリーの「Desktop 先行実装（iOS / macOS (Catalyst) 未実装）」を削除)
> **Previously:** 2026-12-20 (iOS / Catalyst — Desktop v3.6.4 で追加された機能との乖離確認。「ハッシュタグメニュー」「引用一覧の並び替え」「投稿を画像として保存・コピー」「動画の長さ 10 分の事前検査」「代名詞表示」「Web 版プロフィールを開く」「プロフィールリンク」「会話一覧の検索」、および実装予定の「編集済み表示・編集履歴」「投稿の編集」「通知タブ分割」「投稿アラート購読」を iOS / Catalyst ❓→⬜（v3.9.5 のソースで未実装を確認）。「知り合いのいいね表示」「モデレーション受信箱」は Desktop に倣い iOS / Catalyst ❓→N/A。「絵文字リアクション」の備考に、iOS / Catalyst のクイックリアクションが 😢 のままである旨を追記)
> **Previously:** 2026-12-20 (Android — Desktop v3.6.4 で追加された機能との乖離確認。「ハッシュタグメニュー」「引用一覧の並び替え」「投稿を画像として保存・コピー」「動画の長さ 10 分の事前検査」「代名詞表示」「Web 版プロフィールを開く」「プロフィールリンク」「会話一覧の検索」、および実装予定の「編集済み表示・編集履歴」「投稿の編集」「通知タブ分割」「投稿アラート購読」を Android ❓→⬜（v3.7.1 のソースで未実装を確認）。「知り合いのいいね表示」「モデレーション受信箱」は Desktop に倣い Android ❓→N/A。「絵文字リアクション」の備考に、Android のクイックリアクションが 😢 のままである旨を追記)
> **Previously:** 2026-12-20 (公式 social-app v1.139.1 との乖離確認 — 実装予定として「編集済み表示・編集履歴」「投稿の編集」「通知タブ分割（通知 v2）」「投稿アラート購読（プロフィールのベル）」を追加（Desktop ⬜、iOS / Catalyst / Android ❓）。Desktop では実装しない項目として「知り合いのいいね表示」「モデレーション受信箱」を追加（Desktop N/A、公式 Web 版で確認する方針）。Desktop — 「ハッシュタグメニュー」「引用一覧の並び替え」「投稿を画像として保存・コピー」「動画の長さ 10 分の事前検査」「代名詞表示」「会話一覧の検索」を追加（Desktop ✅、iOS / Catalyst / Android ❓）。「絵文字リアクション」の備考にクイックリアクションの変更を追記)
> **Previously:** 2026-11-05 (Desktop — 「プロフィールリンク（`app.bsky.actor.link`）」⬜→✅（表示のみ）。差異サマリーの「Desktop 未実装」から削除。「6. プロフィール」に「Web 版プロフィールを開く（bsky.app）」を追加（Desktop ✅、iOS / Catalyst / Android ❓）)
> **Previously:** 2026-11-05 (公式 social-app v1.138.0 の「プロフィールリンク（`app.bsky.actor.link`）」を「6. プロフィール」に追加。Desktop ⬜、iOS / Catalyst / Android ❓)
> **Previously:** 2026-10-26 (iOS/Catalyst v3.9.1・v3.9.2 公開 — 「リストフィード表示」「リプライ」「グループシステムメッセージ表示」「ディープリンク（profile/post/hashtag）」の備考に v3.9.1・v3.9.2 の不具合修正を追記。ステータス変更なし)
> **Previously:** 2026-10-20 (Desktop — 「Desktop 固有」に「Windows ハイコントラストモード（強制カラー）対応」を追加。選択状態を `aria-pressed` / `aria-current` で明示し、強制カラー時にシステム色で描画)
> **Previously:** 2026-10-13 (iOS v3.9.0 公開 — 「iPhone Duo 対応」「iPhone Duo のツールバー・タブバー側面縦配置」「グループシステムメッセージ表示」の備考の「次期リリース」を「iOS v3.9.0」に更新（Catalyst は v3.9.0 未リリースのため unlockConvo 修正は次回 Catalyst リリースで反映）。ステータス変更なし)
> **Previously:** 2026-10-11 (iOS/Catalyst v3.8.1 公開 — 「被フォロー表示」「グループチャットの送信者表示」の備考の「次期リリースで対応」を「v3.8.1 で対応」に更新。ステータス変更なし)
> **Previously:** 2026-10-10 (iOS — 「iPhone Duo 対応」の備考に、シミュレータで内側・外側の全画面確認と開閉時のスクロール位置保持を確認した旨、実機未検証である旨を追記。ステータス変更なし)
> **Previously:** 2026-10-10 (iOS 次期リリース — 「iPhone Duo のツールバー・タブバー側面縦配置」の備考に、外側ディスプレイでプロフィールのタブ帯が側面のステータスバー下にはみ出す不具合の修正を追記（kazahana-ios#6）。ステータス変更なし)
> **Previously:** 2026-10-10 (iOS/Catalyst 次期リリース — 「グループシステムメッセージ表示」の備考に unlockConvo が lockConvo と表示される不具合の修正を追記（kazahana-ios#5）。ステータス変更なし)
> **Previously:** 2026-10-10 (iOS — 「iOS 固有」の Share Extension 行の備考を更新（v3.7.1 のクロップ・ALT テキスト対応を追記、App Group 共有を明記、フォルダ整理後にシミュレータで動作確認）。ステータス変更なし)
> **Previously:** 2026-10-10 (iOS — iPhone Duo 対応を「iOS 固有」に追加。Xcode 27.1 RC / iOS 27.1 シミュレータで外側・内側ディスプレイ（縦横）・一部折りたたみを確認し、外側/内側ディスプレイのリサイズ ✅、ツールバー・タブバーの側面縦配置 ✅。フィードタブ帯が縦配置バーの下にはみ出す不具合を修正（次期リリース）。折りたたみ領域（ReservedRegion）を避ける個別レイアウトは未対応（縦スクロールのため HIG 上許容）)
> **Previously:** 2026-10-10 (iOS/Catalyst 次期リリース — 被フォロー表示 ❓→✅（ハンドル横バッジ、`profile.followsYou` 11 言語）、グループチャットの送信者表示 ❓→✅（`getConvoMembers` マージ、連続投稿の先頭のみ送信者名、タップでプロフィール、表示名 → ハンドル → 短縮 DID。システムメッセージの参照ユーザー（DID のみ）のデコード失敗で該当メッセージが表示されなかった不具合も修正。アバター・5 分ブロック化は Android と同じく見送り）)
> **Previously:** 2026-10-09 (Android v3.7.0 — グループチャットの送信者表示 ❓→✅（送信者名表示 + `getConvoMembers` マージ。アバター・連続ブロック化は要件緩和により見送り、kazahana#22）、被フォロー表示「あなたをフォローしています」❓→✅（v2.0.3 時点で実装済み。表示位置は統計行下のテキストで Desktop のハンドル横バッジとは差異あり。位置統一は不要と判断）)
> **Previously:** 2026-10-09 (Desktop v3.6.1 — グループチャットの送信者名・アバター表示、プロフィールの「あなたをフォローしています」バッジを追加。iOS/Android/Catalyst は parity 要確認)
> **Previously:** 2026-09-05 (iOS/Catalyst v3.8.0 — 動画 ALT テキスト表示 ❓→✅（サムネ ALT バッジ + テキスト本文、引用投稿内メディア描画含む全表示面）、OP スレッド番号付けバッジ ⬜→✅（FeedViewPost.opThreadPostIndex/opThreadPostCount、タイムライン著者行）)
> **Previously:** 2026-09-05 (Android v3.6.0 — 動画 ALT テキスト表示 ❓→✅（引用投稿内・通知を含む全表示面）、OP スレッド番号付けバッジ ⬜→✅。あわせて Android v3.5.0 リリース済み項目の「次期リリース」表記を解消)
> **Previously:** 2026-09-05 (棚卸 — 廃止済みの macOS (Tauri) 列を全表から削除し、macOS は Mac App Store 配信の Catalyst 版へ一本化。各 Claude Code は自リポジトリ担当列のみ更新するルールを明記。Windows 列を v3.6.0 時点へ棚卸)
> **Previously:** 2026-09-05 (Desktop — 引用投稿内の動画 embed 描画 + ALT テキスト表示に対応。従来は引用カード内で画像のみ表示し動画を破棄していた不具合を修正。iOS/Android/Catalyst は parity 要確認)
> **Previously:** 2026-08-23 (Desktop — OP スレッド番号付けバッジ ⬜→✅。同一著者連続スレッドの位置表示。iOS/Android/Catalyst は parity 対象)
> **Previously:** 2026-06-24 (v3.7.0 — macOS Catalyst: クリップボード画像ペースト ⬜→✅。Share Extension URL 取得・OGP・表示名修正。差異サマリー更新)
> **Source:** Compiled from the following repositories
> - Desktop (Windows / Tauri build): https://github.com/osprey74/kazahana
> - macOS (Catalyst) — generated from kazahana-ios: https://github.com/osprey74/kazahana-ios
> - iOS: https://github.com/osprey74/kazahana-ios
> - Android: https://github.com/osprey74/kazahana-android

> **macOS 提供形態:** 旧 Tauri 版 macOS ビルドは廃止済みのため、本マトリクスから「macOS (Tauri)」列を削除しました（2026-09-05）。macOS は Mac App Store で配信する **macOS (Catalyst)** 版に一本化されています。Windows は引き続き Tauri デスクトップビルドで提供します。

> **⚠️ 更新スコープの厳守:** 各プラットフォームの Claude Code は、**自分のリポジトリが担当する列のみ**を更新すること。
> - Desktop リポジトリ（kazahana）の Claude Code → **Windows** 列のみ
> - kazahana-ios の Claude Code → **iOS** 列 および **macOS (Catalyst)** 列
> - kazahana-android の Claude Code → **Android** 列のみ
>
> 担当外プラットフォームのセルは、ソースを直接確認できない限り変更しないこと。実装状況を確認せずに他列の記号（✅ / ⬜ / 🚧）を書き換えることを禁止する。不明な場合は `❓`（要確認）のままにし、担当リポジトリの Claude Code による確認を待つ。

## Legend

| Symbol | Meaning |
|--------|---------|
| ✅ | 実装済み |
| 🚧 | 対応中 / 部分実装 |
| ⬜ | 未実装（対応予定） |
| N/A | プラットフォーム非対象（仕様上不要） |
| ❓ | 要確認（ソースから判定不能） |

> **Windows** は Tauri デスクトップビルドで提供されます（本マトリクスの唯一の Tauri 列）。
> **macOS (Catalyst)** は kazahana-ios コードベースから生成されるネイティブ Mac Catalyst アプリで、Mac App Store にて配信中です。

---

## 1. タイムライン・閲覧

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| ホームタイムライン | ✅ | ✅ | ✅ | ✅ | |
| 自動更新（ポーリング間隔設定） | ✅ | ✅ | ✅ | ✅ | |
| 無限スクロール | ✅ | ✅ | ✅ | ✅ | |
| Pull-to-Refresh | N/A | N/A | ✅ | ✅ | Desktop はタブクリック/F5/ヘッダーボタンで代替 |
| 手動リロード | ✅ | ✅ | ✅ | ✅ | |
| 既読位置マーカー | ✅ | ✅ | N/A | N/A | Desktop 独自実装 / Catalyst は HANDOFF Phase 3 で移植予定 |
| スティッキーフィードタブヘッダー | ✅ | ✅ | ✅ | ✅ | |
| ホームタブ再タップでスクロール先頭＋再読み込み | N/A | ✅ | ✅ | ✅ | |
| カスタムフィード切り替え | ✅ | ✅ | ✅ | ✅ | |
| リストフィード表示 | ✅ | ✅ | ✅ | ✅ | **iOS / Catalyst:** v3.7.1〜v3.9.1 では、新規作成しただけのリスト（preferences の `savedFeedsPrefV2` に未保存）がフィード選択に表示されない不具合あり。`getLists` で取得した自分のリストを重複除去してマージするよう修正（Desktop `useMyLists` と同じ方式、v3.9.2 で修正済み） |
| フィードクイックジャンプメニュー | ✅ | ✅ | ✅ | ✅ | |
| 非ピン留めフィード表示 | ✅ | ✅ | ✅ | ✅ | |
| フィード並び替え（ドラッグ） | ✅ | ✅ | ✅ | ✅ | |
| フィード表示/非表示設定 | ✅ | ✅ | ✅ | ✅ | |
| 全フィード表示 / 表示中のみ切り替え | ✅ | ✅ | ✅ | ✅ | |

---

## 2. 投稿表示

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| リッチテキスト（メンション/URL/ハッシュタグ） | ✅ | ✅ | ✅ | ✅ | |
| OP スレッド番号付けバッジ | ✅ | ✅ | ✅ | ✅ | 同一著者の連続スレッド内の位置（例 2/3）。AppView 提供の `opThreadPostIndex`/`opThreadPostCount`（social-app PR #11472・公式 v1.130 互換）を局所アクセサで読み取り表示。Desktop で先行実装。Android v3.6.0：`FeedViewPost.opThreadNumbering`（count≥2 かつ 1≤index≤count のときのみ表示）+ 著者行のバッジ。iOS/Catalyst v3.8.0：`FeedViewPost.opThreadPostIndex`/`opThreadPostCount` を読み取り `OpThreadBadge` で著者行に表示（count≥2 かつ 1≤index≤count） |
| 画像グリッド表示（≤4枚、`app.bsky.embed.images`） | ✅ | ✅ | ✅ | ✅ | |
| 画像カルーセル表示(5〜10枚、`app.bsky.embed.gallery`) | ✅ | ✅ | ✅ | ✅ | 2026-06-06 Bluesky v1.123 で正式リリース（atproto #4827 / social-app #10707）。5 枚以上で横スクロールカルーセル + 枚数バッジ。Android v3.3.0 / iOS v3.3.0 で対応 |
| 画像ライトボックス（フルスクリーン） | ✅ | ✅ | ✅ | ✅ | Desktop: キーボードナビ対応 |
| 画像表示モード設定（アプリ内/ブラウザ） | ✅ | ✅ | N/A | N/A | |
| 動画再生（HLS） | ✅ | ✅ | ✅ | ✅ | |
| リンクカード（OGP） | ✅ | ✅ | ✅ | ✅ | 文字コード自動判定: Desktop v3.4.2 / iOS v3.5.0 / Android v3.5.0 で Content-Type / `<meta charset>` を優先する HTML living standard 準拠の検出に対応（Shift_JIS / EUC-JP 等の非 UTF-8 サイト文字化け解消）。iOS は `CFStringConvertIANACharSetNameToEncoding`、Android は `Charset.forName` で全 IANA charset 名に対応 |
| Standard Site 拡張リンクカード（受信） | ✅ | ✅ | ✅ | ✅ | 公開日 / 読了時間 / パブリケーション情報・著者・テーマカラー表示。iOS v3.0.0 / Catalyst 同時対応。3 パターン描画（document / publication / 両方）。`LinkCardView.swift` / `LinkPreviewService.swift` |
| 引用投稿表示 | ✅ | ✅ | ✅ | ✅ | |
| スレッド表示（親チェーン＋返信一覧） | ✅ | ✅ | ✅ | ✅ | |
| ALT テキスト表示（投稿カード、128文字） | ✅ | ✅ | ✅ | ✅ | |
| 動画 ALT テキスト表示（タイムライン/スレッド/通知/引用内） | ✅ | ✅ | ✅ | ✅ | Desktop: `app.bsky.embed.video#view.alt` を動画下に表示 + サムネに ALT バッジ。2026-09-05 に引用投稿内（`QuoteEmbed`）の動画描画 + ALT を追加し全表示面で網羅。Android v3.6.0：`PostEmbedView.displayVideo` で `video#view` / `recordWithMedia#view.media` を正規化し、`VideoPlayer` の ALT バッジ + ALT 本文を本文・スレッド・引用カード・通知の全面で表示（引用投稿内の動画描画も同時に追加）。iOS/Catalyst v3.8.0：`VideoPlayerView` にサムネ左下 ALT バッジ + 動画下 ALT テキスト本文（128文字、2行）を追加。`EmbedRecordView.embeds` を追加し `QuoteEmbedView` で引用投稿内の動画描画 + ALT を表示。thumbnailOnly モード（通知）では ALT バッジのみ表示 |
| ピン留め投稿表示 | ✅ | ✅ | ✅ | ✅ | |
| Bot 自動化ラベルバッジ | ✅ | ✅ | ✅ | ✅ | |
| Bluesky 認証マーク（verifiedStatus / trustedVerifierStatus） | ✅ | ✅ | ✅ | ✅ | `app.bsky.actor.defs#verificationState` を読み取り、認証済み / 信頼された認証機関を表示名横にバッジ表示 |
| VIA（投稿元アプリ）表示 | ✅ | ✅ | ✅ | ✅ | |
| ハッシュタグメニュー（このタグで投稿 / タグをコピー） | ✅ | ✅ | ⬜ | ✅ | 公式 social-app v1.139.1（social-app PR #12637）。Desktop: 投稿本文・プロフィールの自己紹介・DM 内のハッシュタグを右クリックすると、「このタグで投稿」（タグを入れた状態で投稿作成欄を開く）と「タグをコピー」を表示（`ContextMenu.tsx`、`data-hashtag` 属性で判定）。**Android:** v3.7.1 時点で未実装（`RichTextContent` はハッシュタグをタップすると検索へ遷移するのみで、タグ専用のメニューなし）。次期リリースで対応予定。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。本文を SwiftUI の `Text` で描いておりタグ単位のメニューを付けられないため、投稿の「…」メニューと長押しメニュー、スレッドのフォーカス投稿のメニュー、DM メッセージの長押しメニューに、本文内のタグごとの項目（最大 10 件）を表示（`HashtagMenuItems.swift`）。タグのタップで検索へ移る動作は従来どおり。プロフィールの自己紹介内のタグは対象外 |
| 翻訳ボタン（Google翻訳） | ✅ | ✅ | ✅ | ✅ | |
| 通知からのポスト表示（画像/動画/リンクカード） | ✅ | ✅ | ✅ | ✅ | |
| 編集済み表示・編集履歴（`postView.editedAt` / `getPostVersions`） | ⬜ | ⬜ | ⬜ | ⬜ | **実装予定（公式の正式公開後）。** 公式 social-app v1.139.1 ではベータ機能（social-app PR #12551）。編集された投稿に鉛筆アイコンを表示し、`app.bsky.feed.getPostVersions` で編集履歴を表示する。「3. 投稿アクション」の「投稿の編集」と合わせて実装する。**Android:** v3.7.1 時点で未実装（`editedAt` / `getPostVersions` とも未使用）。Desktop と同じく公式の正式公開後に実装する。**iOS / Catalyst:** v3.9.5 時点で未実装（`editedAt` / `getPostVersions` とも未使用）。Desktop と同じく公式の正式公開後に実装する |
| 知り合いのいいね表示（`viewer.knownLikers`） | N/A | N/A | N/A | N/A | 公式ではゲート付き（social-app PR #11595）。**Desktop では実装しない**（2026-12-20 決定。公式 Web 版で確認する）。**Android でも実装しない**（2026-12-20 決定。Desktop に倣う）。**iOS / Catalyst でも実装しない**（2026-12-20 決定。Desktop に倣う） |

---

## 3. 投稿アクション

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| いいね / いいね解除 | ✅ | ✅ | ✅ | ✅ | |
| リポスト / リポスト解除 | ✅ | ✅ | ✅ | ✅ | |
| 引用リポスト | ✅ | ✅ | ✅ | ✅ | |
| リプライ | ✅ | ✅ | ✅ | ✅ | **iOS / Catalyst:** v3.9.1 より前は、返信先が返信のときも返信先の投稿を `reply.root` にしていたため、2 段目以降への返信がスレッドにつながらない不具合あり。返信先の `record.reply.root` を引き継ぐよう修正（Desktop `PostActions.tsx` と同じ方式、v3.9.1 で修正済み。修正前に投稿した返信のレコードは直らない） |
| 投稿削除 | ✅ | ✅ | ✅ | ✅ | |
| 投稿の編集（投稿後 5 分以内・1 回） | ⬜ | ⬜ | ⬜ | ⬜ | **実装予定（公式の正式公開後）。** 公式 social-app v1.139.1 ではベータ機能（`post_editing:enable`、social-app PR #12551）。PDS の `putRecord`（`swapRecord` で競合防止）で書き換え、`getPosts` で AppView の受理を確認する方式。条件は投稿から 5 分以内・1 回のみ・アカウント作成から 7 日以上。変更できるのは本文・言語・ALT テキスト・コンテンツ警告の追加のみ。**Android:** v3.7.1 時点で未実装。Desktop と同じく公式の正式公開後に実装する。**iOS / Catalyst:** v3.9.5 時点で未実装。Desktop と同じく公式の正式公開後に実装する |
| ブックマーク | ✅ | ✅ | ✅ | ✅ | |
| スレッドゲート（返信制限） | ✅ | ✅ | ✅ | ✅ | |
| ポストゲート（引用制限） | ✅ | ✅ | ✅ | ✅ | |
| 投稿非表示（preferences hiddenPosts） | ✅ | ✅ | ✅ | ✅ | |
| スレッド通知ミュート | ✅ | ✅ | ✅ | ✅ | |
| リンクコピー | ✅ | ✅ | ✅ | ✅ | |
| 引用一覧の並び替え（人気順 / 新着順） | ✅ | ✅ | ⬜ | ✅ | 公式 social-app の引用一覧 Top / Latest タブ（social-app PR #11771、公式ではゲート付き）。`app.bsky.feed.getQuotes` の `sort`（`top` = いいね数順 / `latest` = 新着順）。Desktop: 引用一覧モーダルにタブを追加（既定は人気順）、ページをまたいだ重複は先頭を残して除去。**Android:** v3.7.1 時点で未実装（`PostRepository.getQuotes` のパラメータは `uri` / `cursor` / `limit` のみ）。次期リリースで対応予定。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。引用一覧の上部に切り替えを追加（既定は人気順）、ページをまたいだ重複は先頭を残して除去 |
| 投稿を画像として保存・コピー | ✅ | ✅ | ⬜ | ✅ | 公式 social-app v1.139.0 の「Share a post as an image」（social-app PR #12493）に相当。Desktop: 投稿メニューの「画像として保存」「画像としてコピー」。Canvas で投稿カード（著者・本文・画像/動画サムネイル・リンクカード・引用・日時）を PNG に描画（`src/lib/postImage.ts`）。モデレーションでぼかされるメディアは描画しない。公式の空の背景と Instagram ストーリー連携は対象外。**Android:** v3.7.1 時点で未実装（投稿メニューに該当項目なし）。次期リリースで対応予定。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。投稿メニュー（タイムライン・スレッド）の「画像として保存」（写真に保存）「画像としてコピー」。SwiftUI の `ImageRenderer` で投稿カードを PNG に描画（`PostImageRenderer.swift`）。画像は 4 枚まで描き、5 枚以上は「+N」で示す。モデレーションでぼかされるメディアは描画しない |
| 外部ブラウザで開く | ✅ | ✅ | ✅ | ✅ | |
| 画像・動画の一括保存 | ✅ | ✅ | ✅ | ✅ | ポストの三点メニューから全メディアを端末に保存 |

---

## 4. 投稿作成

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| テキスト投稿 | ✅ | ✅ | ✅ | ✅ | |
| 画像添付（≤4枚、`app.bsky.embed.images`） | ✅ | ✅ | ✅ | ✅ | |
| 画像添付(5〜10枚、`app.bsky.embed.gallery` 送信) | ✅ | ✅ | ✅ | ✅ | 5 枚以上選択で自動的に `embed.gallery` 種別へ昇格、≤4 で `embed.images` に降格。alt / aspectRatio 必須付与。Android v3.3.0 / iOS v3.3.0 で対応 |
| 動画添付 | ✅ | ✅ | ✅ | ✅ | |
| 動画上限 300MB（Bluesky v1.123 拡張） | ✅ | ✅ | ✅ | ✅ | social-app #10497/#10683 で feature gate 解除。lexicon `video.maxSize` は 100MB のまま（サーバ受容範囲＝トランスコード前提）。iOS は `getUploadLimits` API 連携 + 300MB クライアントガード。Android v3.3.0 / iOS v3.3.0 で対応 |
| 動画の長さ 10 分の事前検査 | ✅ | ✅ | ⬜ | ✅ | 公式の上限 10 分（`VIDEO_MAX_DURATION_MS`、social-app PR #11528 でゲート解除）。Desktop: 動画を選んだ時点でメタデータから長さを読み、10 分超はエラー表示。300MB 超も同様にエラー表示（従来は無言で無視）。WebView が長さを読めない形式はサーバー側の判定に任せる。**Android:** v3.7.1 時点ではサイズ（300MB）のみ検査し、長さは未検査（`ComposeViewModel.addVideo`）。次期リリースで対応予定。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。動画を選んだ時点で長さを読み、10 分超はエラー表示。写真ピッカー・カメラ・Finder（Catalyst）の 3 経路とも検査。長さを読めない形式はサーバー側の判定に任せる |
| 画像クロップ（オリジナル/正方形/自由） | ✅ | ✅ | ✅ | ✅ | |
| 画像回転（90度単位） | ✅ | ✅ | ✅ | ✅ | |
| ALT テキスト入力 | ✅ | ✅ | ✅ | ✅ | |
| ALT テキスト自動生成（Claude API） | ✅ | ✅ | ✅ | ✅ | |
| 画像自動圧縮 | ✅ | ✅ | ✅ | ✅ | |
| リンクカード自動生成（URL貼り付け） | ✅ | ✅ | ✅ | ✅ | |
| Standard Site 拡張リンクカード（送信） | ✅ | ✅ | ✅ | ✅ | `getEmbedExternalView` 経由でプレビュー取得、`associatedRefs` を投稿レコードに含める。iOS v3.0.0 / Catalyst 同時対応 |
| メンションオートコンプリート（`@`） | ✅ | ✅ | ✅ | ✅ | |
| ハッシュタグ/URL ファセット自動検出 | ✅ | ✅ | ✅ | ✅ | |
| ドラッグ＆ドロップ画像添付 | ✅ | ⬜ | N/A | N/A | Desktop 固有 / Catalyst は macOS のドラッグ＆ドロップ対応要確認 |
| クリップボード画像ペースト | ✅ | ✅ | N/A | N/A | Catalyst: v3.7.0 で `CatalystTextEditor`（`UITextView` サブクラス）の `paste:` をオーバーライドし `UIPasteboard.general.images` をインターセプト |
| 下書き保存（最大20件） | ✅ | ✅ | ✅ | ✅ | |
| キーボードショートカット（Ctrl+N / Ctrl+Return / Ctrl+R） | ✅ | ✅ | N/A | N/A | Windows は Ctrl 系。Catalyst は Cmd+N / Cmd+Return / Cmd+R |
| プロフィールページからの自動メンション挿入 | ✅ | ✅ | ✅ | ✅ | |
| ウォーターマーク合成（画像） | ✅ | ✅ | ✅ | ✅ | 投稿前に著作権・AI拒否文言を画像に合成。Canvas API / CoreGraphics / Android Canvas。iOS: `WatermarkService.swift`（8 方向 + タイル、11 言語対応） |
| ウォーターマーク — プリセット文言（6種） | ✅ | ✅ | ✅ | ✅ | 無断転載禁止 / AI学習禁止(JP) / No AI Training / AI+JP / 撮影・編集 / カスタム入力 |
| ウォーターマーク — 位置・不透明度・サイズ設定 | ✅ | ✅ | ✅ | ✅ | 8 方向（6 方向＋ランダム＋タイル）/ 不透明度 20〜100% / フォントサイズ 8〜20px / W3C 16 色＋HEX 入力 |
| ウォーターマーク — 投稿前確認モーダル | ✅ | ✅ | ✅ | ✅ | `confirmBeforePost` 設定。合成結果を確認してから送信。WMなし投稿ボタンあり |
| ウォーターマーク — 動画スキップ設定 | ✅ | ✅ | ✅ | ✅ | `skipVideo` 設定。Phase 1 は動画本体へは非適用 |
| 長文投稿サービス連携（standard.site） | ✅ | ✅ | ✅ | ✅ | 設定済み URL を OS 既定ブラウザ（Android: Custom Tabs / iOS: SFSafariViewController）で開く軽量ハンドオフ。iOS v2.3.0 / Catalyst 同時対応 |
---

## 5. 通知

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| 通知一覧 | ✅ | ✅ | ✅ | ✅ | |
| 未読バッジ | ✅ | ✅ | ✅ | ✅ | |
| 通知タイプ別アイコン・カラー | ✅ | ✅ | ✅ | ✅ | |
| like / repost / follow / mention / reply / quote | ✅ | ✅ | ✅ | ✅ | |
| like-via-repost / repost-via-repost | ✅ | ✅ | ✅ | ✅ | |
| verified / unverified（認証通知） | ✅ | ✅ | ✅ | ✅ | アカウント認証付与・解除通知の表示対応 |
| 通知アクションボタン（返信/RT/いいね） | ✅ | ✅ | ✅ | ✅ | |
| 通知画像サムネイル | ✅ | ✅ | ✅ | ✅ | |
| 通知グルーピング表示（同種アクションまとめ） | ✅ | ✅ | ✅ | ✅ | 「〇〇ほかN人が…」形式・複数アバター表示 |
| OS ネイティブ通知（バックグラウンド） | ✅ | ✅ | ✅ | ✅ | Desktop: tauri-plugin-notification / iOS: BGAppRefreshTask + UNUserNotificationCenter / Android: WorkManager |
| 通知ポスト内容プログレッシブ読み込み | ✅ | ✅ | ✅ | ✅ | 10件ずつバッチ分割＋バッチ内via-repost並列解決でUI段階描画 |
| 通知タブ分割（通知 v2、`getGroupedNotifications`） | ⬜ | ⬜ | ⬜ | ⬜ | **実装予定（API の安定化後）。** 公式 social-app v1.135.0 以降の通知 v2（すべて / 会話 / フォロワー / 投稿アラート等のタブ、social-app PR #11933）。公式が使う `app.bsky.notification.getGroupedNotifications` は lexicon に「UNSTABLE - DO NOT USE THIS ENDPOINT」と明記されているため、この注記が外れてから「投稿アラート購読」と合わせて実装する。それまでは `listNotifications` + クライアント側グルーピングを継続。**Android:** v3.7.1 時点で未実装（`getGroupedNotifications` 未使用）。Desktop と同じく API の安定化後に実装する。**iOS / Catalyst:** v3.9.5 時点で未実装（`getGroupedNotifications` 未使用）。Desktop と同じく API の安定化後に実装する |
| 投稿アラート購読（プロフィールのベル、`putActivitySubscription`）と `subscribed-post` 通知 | ⬜ | ⬜ | ⬜ | ⬜ | **実装予定（通知タブ分割と同時）。** 特定アカウントの新規投稿を通知する購読。プロフィールのベルで設定し、通知の「投稿アラート」タブに表示される。**Android:** v3.7.1 時点で未実装（`putActivitySubscription` 未使用）。Desktop と同じく通知タブ分割と同時に実装する。**iOS / Catalyst:** v3.9.5 時点で未実装（`putActivitySubscription` 未使用）。Desktop と同じく通知タブ分割と同時に実装する |

---

## 6. プロフィール

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| プロフィール表示（バナー/アバター/統計） | ✅ | ✅ | ✅ | ✅ | |
| フォロー / フォロー解除 | ✅ | ✅ | ✅ | ✅ | |
| **被フォロー表示（「あなたをフォローしています」バッジ）** | ✅ | ✅ | ✅ | ✅ | `getProfile` の `viewer.followedBy` が存在する場合にハンドル横へバッジ表示（自分のプロフィール・ブロック中は非表示）。文言は既存 i18n キー `profile.followsYou` を流用。Desktop v3.6.1。**Android は v2.0.3 時点で実装済み**（`ProfileScreen.kt` / `R.string.profile_follows_you`、全 11 言語リソースあり）。表示位置は統計行の下のテキストで Desktop のハンドル横バッジとは異なるが、**表示位置の統一は不要と判断**（2026-10-09）。**iOS/Catalyst v3.8.1 で対応**：`ProfileHeaderView` のハンドル横に `viewer.followedBy` 由来のバッジを表示（自分のプロフィール・ブロック中は非表示）。文言は `profile.followsYou`（11 言語）。あわせて「フォロー中」一覧（自分・他人とも）ではフォローボタンに代えて各アカウントの「あなたをフォローしています / あなたをフォローしていません」を表示（Desktop `FollowingList` 準拠、`profile.notFollowsYou` 11 言語） |
| 投稿タブ | ✅ | ✅ | ✅ | ✅ | |
| 返信タブ | ✅ | ✅ | ✅ | ✅ | |
| メディアタブ | ✅ | ✅ | ✅ | ✅ | |
| いいねタブ | ✅ | ✅ | ✅ | ✅ | |
| スターターパックタブ | ✅ | ✅ | ✅ | ✅ | |
| フォロワー / フォロー中一覧 | ✅ | ✅ | ✅ | ✅ | |
| ピン留め投稿表示 | ✅ | ✅ | ✅ | ✅ | |
| ブックマークタブ（自分のプロフィール） | ✅ | ✅ | ✅ | ✅ | 自分のプロフィールでのみ表示 |
| プロフィール内検索 | ✅ | ✅ | ✅ | ✅ | |
| 代名詞表示（`app.bsky.actor.profile` の `pronouns`） | ✅ | ✅ | ⬜ | ✅ | 公式 social-app v1.138.0（social-app PR #12334）。Desktop: プロフィールのハンドル横、返信作成欄の返信先、1:1 DM のヘッダーに表示（`src/lib/pronouns.ts`）。互いにブロックしている場合は非表示。**表示のみ**（編集は公式 Web 版で行う方針）。**Android:** v3.7.1 時点で未実装。次期リリースで対応予定（Desktop と同じく表示のみ）。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。プロフィールのハンドル横、返信作成欄の返信先、1:1 DM のヘッダー（相手のプロフィールを `getProfile` で読む）に表示。プロフィールと DM では互いのどちらかがブロックしている場合は非表示。表示のみ |
| Web 版プロフィールを開く（bsky.app） | ✅ | ✅ | ⬜ | ✅ | Desktop: プロフィールヘッダー右上のボタン（自分・他人とも）で `https://bsky.app/profile/{handle}` を外部ブラウザで開く（`handle.invalid` は DID）。**Android:** v3.7.1 時点で未実装（プロフィールのメニューはリスト追加・ミュート・ブロック・通報のみ）。次期リリースで対応予定。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。自分のプロフィールはヘッダーのボタン、他人のプロフィールは「…」メニューの先頭 |
| **プロフィールリンク（`app.bsky.actor.link`）** | ✅ | ✅ | ⬜ | ✅ | 公式 social-app v1.138.0 で確認（`src/features/profileLinks`）。プロフィールに外部リンクを最大 10 件表示（タイトル 30 文字まで）。リンクは別レコード `app.bsky.actor.link` に保存され、`getProfile` の `links`（`ProfileLinkView`）で返る。短縮 URL・非 HTTPS・重複は非表示、ラベルでぼかし／非表示になるリンクは表示しない。Ko-fi・GitHub 等の対応サイトは緑のサポートボタンとして表示。自分のプロフィールでの追加・編集・削除、他者のリンクの通報あり。**Desktop は表示のみ対応**（編集は公式 Web 版で行う方針）：自己紹介の下に favicon + タイトル（無ければドメイン名）のピルで表示し、クリックで外部ブラウザ。除外規則とラベル判定は公式と同じ。サポートサイトのロゴは同梱せず favicon に統一（`src/lib/profileLinks.ts` / `ProfileLinks.tsx`）。**Android:** v3.7.1 時点で未実装。次期リリースで対応予定（Desktop と同じく表示のみ）。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。自己紹介の下にアイコン + タイトル（無ければドメイン名）のピルで表示し、タップで外部ブラウザ。除外規則は Desktop と同じ（`ProfileLinks.swift`）。表示のみ |
| **プロフィール QR コード生成・共有** | N/A | N/A | ✅ | ✅ | Bluesky v1.124 同梱機能。自分のプロフィールから QR シートを開き `bsky.app/profile/{handle}` を符号化。リンクのコピー / 共有 / QR 画像のギャラリー保存。iOS / Android のみ（Desktop・macOS Catalyst はスコープ外）。HANDOFF_kazahana-profile-qr.md。Android v3.4.0：ZXing で生成、`MediaStore` 保存。iOS v3.4.0：CIFilter.qrCodeGenerator で生成 |

---

## 7. 検索

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| 投稿検索 | ✅ | ✅ | ✅ | ✅ | |
| ユーザー検索 | ✅ | ✅ | ✅ | ✅ | |
| 検索履歴（永続化） | ✅ | ✅ | ✅ | ✅ | Desktop: 200件 / iOS・Android: 20件 |
| スティッキー検索ヘッダー | ✅ | ✅ | ✅ | ✅ | |

---

## 8. ダイレクトメッセージ・グループチャット

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| 会話一覧 | ✅ | ✅ | ✅ | ✅ | |
| メッセージ送受信 | ✅ | ✅ | ✅ | ✅ | |
| **チャット内メッセージ返信表示（受信、`replyTo`）** | ✅ | ✅ | ✅ | ✅ | Bluesky social-app v1.125.0（2026-06-17 リリース）対応。`chat.bsky.convo.defs#replyRef` / `messageView.replyTo` 受信 → 返信元バブルプレビュー＋削除済み (`deletedMessageView`) フォールバック表示。返信元タップで元バブルへ平滑スクロール + フラッシュ。Desktop v3.5.0 / iOS v3.5.0 / Android v3.5.0 |
| **チャット内メッセージ返信送信（`messageInput.replyTo`）** | ✅ | ✅ | ✅ | ✅ | コンテキストメニュー（Android は長押し）から「返信」→ composer 上部に返信先チップ（キャンセル可）→ `sendMessage` で `replyTo: { messageId }` 付与。`ReplyTargetNotFound` をローカライズ表示。Desktop v3.5.0 / iOS v3.5.0 / Android v3.5.0 |
| 絵文字リアクション | ✅ | ✅ | ✅ | ✅ | Desktop: クイックリアクションは ❤️ 👍 😂 😮 😭 🎉（公式 v1.139.0 の既定変更に合わせ 😢 を 😭 に変更、social-app PR #12565）。**Android:** クイックリアクションは v3.7.1 時点で ❤️ 👍 😂 😮 😢 🎉（😢 のまま）。次期リリースで 😭 に変更予定。**iOS / Catalyst:** v3.9.5 までは 😢。v3.10.0 で 😭 に変更 |
| 新規会話作成 | ✅ | ✅ | ✅ | ✅ | |
| メッセージ削除 | ✅ | ✅ | ✅ | ✅ | |
| ミュート / 退出 | ✅ | ✅ | ✅ | ✅ | |
| メッセージリクエスト承認 | ✅ | ✅ | ✅ | ✅ | |
| URL / ハッシュタグのリンク化 | ✅ | ✅ | ✅ | ✅ | |
| DM 自動更新（ポーリング） | ✅ | ✅ | ✅ | ✅ | iOS・Android: 15秒 |
| DM 新規会話作成履歴 | ✅ | ✅ | ✅ | ✅ | |
| 会話一覧の検索（相手の名前・ハンドル / グループ名） | ✅ | ✅ | ⬜ | ✅ | 公式 social-app v1.139.0 のグループ名検索（social-app PR #12469）に相当。Desktop: 会話一覧の上部に検索欄。読み込み済みの会話を絞り込み、検索中は続きのページを最大 10 ページまで自動で読み込む。**Android:** v3.7.1 時点で未実装（`MessagesScreen` に検索欄なし）。次期リリースで対応予定。**iOS / Catalyst:** v3.10.0 で対応（2026-12-20 に iOS / macOS とも画面確認）。会話一覧に検索欄を追加。読み込み済みの会話を絞り込み、検索中は続きのページを最大 10 ページまで自動で読み込む |
| **グループ会話表示（`groupConvo` kind）** | ✅ | ✅ | ✅ | ✅ | Bluesky v1.124 グループチャット受信対応。グループ名 + メンバー数 + ロック状態を会話一覧およびスレッドヘッダに表示。Android v3.4.0 / iOS v3.4.0 / Catalyst 同時対応 |
| **グループシステムメッセージ表示** | ✅ | ✅ | ✅ | ✅ | 全 14 種（addMember / removeMember / memberJoin / memberLeave / lockConvo / unlockConvo / lockConvoPermanently / editGroup / createJoinLink / editJoinLink / enableJoinLink / disableJoinLink ほか）を中央寄せ italic で表示。Android v3.4.0 / iOS v3.4.0。**iOS / Catalyst:** v3.8.1 まで unlockConvo が lockConvo として表示される不具合あり（`…UnlockConvo` が `lockConvo` の末尾一致に先に掛かっていた）。判定順を修正（iOS v3.9.0・Catalyst v3.9.1 で修正済み、kazahana-ios#5） |
| **グループチャットの送信者表示（名前・アバター）** | ✅ | ✅ | ✅ | ✅ | 他者メッセージを「同一送信者・5 分以内」の連続ブロックにまとめ、先頭吹き出しの上に表示名（なければハンドル→短縮 DID）、末尾吹き出しの左にアバターを表示（公式アプリ準拠）。名前・アバターはタップでプロフィールへ。送信者は `convo.members` に `getConvoMembers` の結果をマージして解決（`convo.members` は部分集合のことがあるため）。同じマップをシステムメッセージの名前解決にも使用し、DID 生表示を解消。1:1 DM は対象外。Desktop v3.6.1。**Android v3.7.0 で対応**（kazahana#22）：`getConvoMembers` を `convo.members` にマージして `ChatUiState.members` に保持し、グループ会話の他者メッセージに送信者名を吹き出し上へ表示（同一送信者の連続投稿は先頭のみ、タップでプロフィールへ）。名前解決は表示名 → ハンドル → 短縮 DID。同じマップをシステムメッセージと返信プレビューにも使用。受け入れ要件の緩和（2026-10-09）により、アバター表示と「同一送信者・5 分以内」の連続ブロック化は Android では見送り。**iOS/Catalyst v3.8.1 で対応**：`ChatThreadViewModel.loadMembers()` で `getConvoMembers` を `convo.members` にマージし、同一送信者の連続投稿の先頭のみ送信者名を表示（タップでプロフィール）。名前解決は表示名 → ハンドル → 短縮 DID。同じリストをシステムメッセージ・返信プレビュー・会話一覧のプレビューにも使用。システムメッセージの参照ユーザー（`systemMessageReferredUser` = DID のみ）を `ChatMember` としてデコードしていたため該当メッセージが破棄されていた不具合も修正。アバター・連続ブロック化は Android と同じく見送り |
| **招待リンク embed 受信表示（`chat.bsky.embed.joinLink`）** | ✅ | ✅ | ✅ | ✅ | チャットメッセージ内の招待リンクカード描画。有効 / 無効化 / 無効リンクの 3 状態。Android v3.4.0 / iOS v3.4.0：`JoinLinkEmbedView.swift` |
| **グループロック中の入力抑止** | ✅ | ✅ | ✅ | ✅ | `lockStatus: locked` / `locked-permanently` 時は入力欄を非表示にロック通知を表示。Android v3.4.0 / iOS v3.4.0 |
| **参加リクエスト一覧（`listConvoRequests`）** | ✅ | ✅ | ⬜ | ✅ | incoming 招待 + outgoing 参加申請を統合取得。iOS v3.4.0：`GroupSettingsView.swift` で実装。Android：既存のメッセージリクエスト（`status`）流用のため `listConvoRequests` 統合は未実装 |
| グループ作成（`createGroup`） | ✅ | ✅ | ✅ | ✅ | Desktop: `CreateGroupModal`。iOS v3.4.0：`CreateGroupView.swift` で名前 ≤50 文字 + メンバー ≤49 名選択。Android v3.4.0：`CreateGroupScreen` |
| グループメンバー管理（追加・削除） | ✅ | ✅ | 🚧 | ✅ | Desktop / iOS: `GroupSettingsView` 内で `addMembers` / `removeMembers`。`getConvoMembers` でページング表示。Android v3.4.0：削除（kick）のみ UI 実装。追加 UI は未実装（`addMembers` は repository 実装済み） |
| グループ名編集（`editGroup`） | ✅ | ✅ | ✅ | ✅ | owner のみ。Desktop: 設定画面の編集ボタン。iOS v3.4.0：`GroupSettingsView.swift`。Android v3.4.0：設定画面の編集ダイアログ |
| 招待リンク生成・無効化（owner） | ✅ | ✅ | ✅ | ✅ | Desktop: `createJoinLink` / `editJoinLink`（joinRule + requireApproval）/ `enableJoinLink` / `disableJoinLink`。iOS v3.4.0：`GroupSettingsView.swift` + `ChatService.swift`。Android v3.4.0：生成 / 有効・無効トグル / コピー / 共有 |
| **招待 URL `bsky.app/chat/<code>` の in-app 解決** | ✅ | ✅ | 🚧 | ✅ | Desktop: `lib/externalLink.ts` ヘルパー。iOS v3.4.0：ディープリンク対応。Android v3.4.0：DM メッセージ内リンクのみ対応。投稿内リンクは未対応 |
| **招待リンク参加プレビュー画面（`getJoinLinkPreviews`）** | ✅ | ✅ | ✅ | ✅ | `/chat/:code` で `JoinLinkView` を表示。グループ名 / メンバー数 / オーナー / 参加 CTA / pending・joined・disabled・invalid 状態。iOS v3.4.0 / Android v3.4.0 |
| **招待リンクからの参加（`requestJoin`）** | ✅ | ✅ | ✅ | ✅ | `joined` 時は会話画面へ自動遷移、`pending` 時はバナー表示。エラーをローカライズ表示。iOS v3.4.0 / Android v3.4.0 |
| **参加申請の取り下げ（`withdrawJoinRequest`）** | ✅ | ✅ | ⬜ | ✅ | プレビュー画面で `viewer.requestedAt` が存在する場合に取り下げボタンを表示。iOS v3.4.0：実装済み。Android：repository のみ実装、取り下げ UI 未実装 |
| 参加申請承認 / 拒否 | ✅ | ✅ | ✅ | ✅ | Desktop: `JoinRequestsView`。iOS v3.4.0：`GroupSettingsView.swift` 内に申請一覧 + 承認 / 拒否。Android v3.4.0：`GroupSettingsScreen` 内に申請一覧 + 承認 / 拒否、`updateJoinRequestsRead` 自動既読化 |
| グループロック操作（owner） | ✅ | ✅ | ✅ | ✅ | Desktop / iOS: 設定画面のトグル。`lockConvo` / `unlockConvo`。`locked-permanently` 状態は解除 UI 非表示。Android v3.4.0：設定画面のトグル |
| 招待リンク embed のチャット送信（owner→他 DM への共有） | 🚧 | ⬜ | ⬜ | ⬜ | `useSendJoinLinkMessage` フックのみ実装。チャット選択ピッカー UI は未着手。当面は URL を通常テキストとして貼る運用で代替 |
| グループ招待プライバシー設定（`allowGroupInvites`） | ✅ | ✅ | ✅ | ✅ | Desktop / iOS: 設定画面 > チャット セクションのラジオ選択（全員 / フォロー中 / 誰からも）。`chat.bsky.actor.declaration/self` レコードへ `putRecord`、`allowIncoming` 既存値を保持しつつ更新。Android v3.4.0：設定 > チャット |
| **未読参加申請バッジ + アプリ内通知（owner）** | ⬜ | ⬜ | ✅ | ⬜ | Android v3.4.0 独自：`unreadJoinRequestCount` を会話一覧・チャットヘッダ・メッセージタブのバッジに表示。新規申請をアプリ起動中ローカル通知で通知（サーバープッシュは push backend 制約で不可。HANDOFF [A-8]/[I-9]） |

---

## 9. コンテンツモデレーション

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| ラベルフィルタリング（hide/warn/ignore） | ✅ | ✅ | ✅ | ✅ | |
| 投稿ブラー表示 | ✅ | ✅ | ✅ | ✅ | |
| メディアブラー表示 | ✅ | ✅ | ✅ | ✅ | |
| 成人向けコンテンツ設定 | ✅ | ✅ | ✅ | ✅ | |
| 通報機能（投稿/ユーザー） | ✅ | ✅ | ✅ | ✅ | |
| ミュート / ブロック | ✅ | ✅ | ✅ | ✅ | |
| モデレーション受信箱（通報の状況・運営からの通知・異議申し立て、`tools.ozone.inbox.*`） | N/A | N/A | N/A | N/A | 公式 social-app v1.136.0 以降（social-app PR #11915）。**Desktop では実装しない**（2026-12-20 決定。公式 Web 版で確認する）。通報の送信は「通報機能」で対応済み。**Android でも実装しない**（2026-12-20 決定。Desktop に倣う）。**iOS / Catalyst でも実装しない**（2026-12-20 決定。Desktop に倣う） |

---

## 10. BSAF（Bluesky Structured Alert Feed）

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| BSAF マスタートグル | ✅ | ✅ | ✅ | ✅ | |
| Bot 定義 JSON 登録（URL） | ✅ | ✅ | ✅ | ✅ | |
| Bot 登録解除（自動アンフォロー） | ✅ | ✅ | ✅ | ✅ | |
| 動的フィルタ UI（type/value/target） | ✅ | ✅ | ✅ | ✅ | |
| AND 条件フィルタリング | ✅ | ✅ | ✅ | ✅ | |
| 重複投稿検出・折りたたみ | ✅ | ✅ | ✅ | ✅ | |
| 深刻度カラーボーダー | ✅ | ✅ | ✅ | ✅ | |
| BSAF タグバッジ表示 | ✅ | ✅ | ✅ | ✅ | |
| Bot 定義自動更新チェック | ✅ | ✅ | ✅ | ✅ | |
| ローカル JSON ファイルからの登録 | ✅ | ✅ | N/A | N/A | Desktop: ファイルダイアログ対応 / Catalyst：`.fileImporter` で実装済み（`BsafBotsView.swift`） |

---

## 10.5. 避難誘導補助（Evacuation Assist）

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| 避難誘導マスタートグル | N/A | N/A | ✅ | ✅ | 設定画面で ON/OFF、bsaf-kikikuru-bot 自動登録 |
| 避難所データ同梱（オフライン対応） | N/A | N/A | ✅ | ✅ | 国土地理院 指定緊急避難場所データ 115,447件、zlib 圧縮 |
| 最寄り避難所検索 | N/A | N/A | ✅ | ✅ | 測位（Android: FusedLocation / iOS: CoreLocation）+ Haversine、災害種別フィルタ |
| 警報バナー表示（BSAF 自動検知） | N/A | N/A | ✅ | ✅ | レベル3/4/5 色分け、タップで避難所一覧 |
| コンパス簡易ナビ（オフライン） | N/A | N/A | ✅ | ✅ | 方位角 + 直線距離リアルタイム更新 |
| OS 地図アプリ委譲 | N/A | N/A | ✅ | ✅ | Apple Maps / Google Maps |
| オンボーディングダイアログ（初回案内） | N/A | N/A | ✅ | ✅ | |
| 免責文言・出典表示 | N/A | N/A | ✅ | ✅ | 気象庁危険度情報・国土地理院データ |

---

## 11. 設定

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| テーマ（ライト/ダーク/システム） | ✅ | ✅ | ✅ | ✅ | |
| 多言語対応（11言語） | ✅ | ✅ | ✅ | ✅ | ja/en/pt/de/zh-TW/zh-CN/fr/ko/es/ru/id |
| Claude API キー管理 | ✅ | ✅ | ✅ | ✅ | |
| 自動更新間隔設定（30/60/90/120秒） | ✅ | ✅ | ✅ | ✅ | |
| VIA 表示設定 | ✅ | ✅ | ✅ | ✅ | |
| 投稿言語（Bluesky アカウント設定から優先取得） | ⬜ | ✅ | ✅ | ✅ | アプリ設定 → Bluesky設定 → 端末ロケールの優先順 |
| ログインハンドル履歴（オートコンプリート） | ✅ | ✅ | N/A | N/A | |
| ウォーターマーク設定画面 | ✅ | ✅ | ✅ | ✅ | ON/OFF、プリセット選択、位置・不透明度・サイズ・文字色（W3C 16 色＋HEX）、確認モーダル設定。リアルタイムプレビュー付き。各 OS 標準のストレージに永続化 |

---

## 12. プラットフォーム固有機能

### Desktop 固有（Tauri 版）

| 機能 | Windows | 備考 |
|------|:-------:|------|
| システムトレイアイコン | ✅ | 左クリック復元・右クリックメニュー |
| OS 起動時自動スタート | ✅ | tauri-plugin-autostart |
| ウィンドウサイズ/位置の保存・復元 | ✅ | tauri-plugin-window-state |
| 閉じるボタン動作設定（終了/最小化） | ✅ | |
| ブックマークレット連携 | ✅ | kazahana://compose |
| カスタム URI スキーム（compose） | ✅ | |
| 自動更新（tauri-plugin-updater） | ⬜ | コード署名導入後に実装 |
| Windows ハイコントラストモード（強制カラー）対応 | ✅ | `@media (forced-colors: active)`。ボタン枠線・選択状態の `Highlight` 描画・色見本の色保持。iOS/Android の OS 標準コントラスト設定は各リポジトリで別途確認 |

### macOS (Catalyst) 固有

| 機能 | macOS (Catalyst) | 備考 |
|------|:----------------:|------|
| Mac App Store 経由の自動更新 | ✅ | App Store による自動配信 |
| システムトレイアイコン（AppKit ブリッジ） | ⬜ | HANDOFF Phase 3 で実装予定（NSStatusItem） |
| OS 起動時自動スタート | ✅ | SMAppService 実装済み |
| 閉じるボタン動作設定（終了/最小化） | ✅ | 設定画面で実装済み |
| メニューバー（標準 macOS メニュー） | ✅ | Cmd+N, Cmd+R, Cmd+Return, Cmd+1-5 |
| キーボードショートカット（macOS 標準） | ✅ | Cmd+N, Cmd+R, Cmd+Return, Cmd+1-5 |
| ローカル JSON ファイル登録（BSAF Bot） | ✅ | `.fileImporter` で実装済み（`BsafBotsView.swift`） |
| サポーターバッジ（StoreKit IAP） | ✅ | iOS と同一の IAP プロダクトを利用 |

### iOS 固有

| 機能 | iOS | 備考 |
|------|:---:|------|
| Share Extension（他アプリからの共有受信） | ✅ | KeyChain accessGroup + App Group 共有。URL の OGP リンクカード、画像のクロップ・ALT テキスト（v3.7.1）。2026-10-10 フォルダ整理後にシミュレータで Safari からの共有を確認 |
| 共有シート（他アプリへの共有送信） | ✅ | UIActivityViewController |
| ディープリンク（profile/post/hashtag） | ✅ | kazahana://profile/{} 等。v3.9.1 より前は `kazahana://post/` にパーセントエンコードした AT-URI を渡すと開けない不具合あり（v3.9.1 で修正済み。未エンコードの AT-URI も受け付ける） |
| バックグラウンドポーリング（BGAppRefreshTask） | ✅ | |
| ローカルプッシュ通知 | ✅ | |
| スワイプバック対応（ナビバー非表示時） | ✅ | |
| マルチアカウント（切替/追加/削除） | ✅ | v1.1.0 で実装 |
| サポーターバッジ（IAP 30日） | ✅ | StoreKit 2 |
| iPhone Duo 対応（外側/内側ディスプレイのリサイズ） | ✅ | iOS v3.9.0 で対応（Xcode 27.1 ビルド）。Xcode 27 ビルドで全画面。外側（縦横）・内側（縦横）とも全幅表示、内側横画面は iPad 版と同じく全幅。折りたたみ領域（ReservedRegion）を避ける個別レイアウトは未対応（縦スクロールのため HIG 上許容）。2026-10-10 シミュレータ（Xcode 27.1 RC / iOS 27.1）で内側・外側ディスプレイの全画面を目視確認し問題なし、開閉時もスクロール位置はほぼ保持。実機は未検証（入手後に確認予定） |
| iPhone Duo のツールバー・タブバー側面縦配置 | ✅ | システム標準の TabView / toolbar で自動対応。横スクロールのタブ帯が側面のステータスバー下にはみ出す不具合を修正（ホームのフィードタブ帯: kazahana-ios#3、プロフィールのタブ帯: kazahana-ios#6。いずれも iOS v3.9.0 で修正済み） |

### Android 固有

| 機能 | Android | 備考 |
|------|:-------:|------|
| WorkManager バックグラウンドポーリング | ✅ | |
| プッシュ通知 | ✅ | |
| 共有シート受信（Intent Filter） | ✅ | |
| App Links（ディープリンク） | ✅ | |

---

## 13. アカウント管理

| 機能 | Windows | macOS (Catalyst) | Android | iOS | 備考 |
|------|:-------:|:----------------:|:-------:|:---:|------|
| ログイン（アプリパスワード） | ✅ | ✅ | ✅ | ✅ | |
| セッション永続化・自動リフレッシュ | ✅ | ✅ | ✅ | ✅ | |
| レート制限ハンドリング（429 バックオフ） | ✅ | ✅ | ✅ | ✅ | |
| マルチアカウント | ✅ | ✅ | ✅ | ✅ | |
| 独自 PDS ログイン（DNS/well-known からの PDS 自動解決） | ✅ | ✅ | ⬜ | ✅ | Desktop v2.7.0 / iOS v3.1.0 で実装。Android は後追い |

---

## 差異サマリー（要対応）

### iOS / Android 先行実装（Desktop 未実装）

| 機能 | Windows | 備考 |
|------|:-------:|------|
| 投稿言語（Bluesky アカウント設定から優先取得） | ⬜ | iOS / Android 実装済み |

### Desktop 先行実装（Android 未実装）

| 機能 | Android | 備考 |
|------|:-------:|------|
| 独自 PDS ログイン（DNS/well-known からの PDS 自動解決） | ⬜ | Desktop v2.7.0 / iOS v3.1.0 で実装。Android は did:plc の DID ドキュメントからの PDS 解決のみ対応（ハンドル解決は bsky.social 固定） |
| 代名詞表示（`pronouns`） | ⬜ | Desktop v3.6.4 で実装。Android は次期リリースで対応予定（表示のみ） |
| プロフィールリンク（`app.bsky.actor.link`） | ⬜ | Desktop v3.6.3 で実装。Android は次期リリースで対応予定（表示のみ） |
| Web 版プロフィールを開く（bsky.app） | ⬜ | Desktop v3.6.3 で実装。Android は次期リリースで対応予定 |
| ハッシュタグメニュー（このタグで投稿 / タグをコピー） | ⬜ | Desktop v3.6.4 で実装。Android は次期リリースで対応予定（長押しメニュー） |
| 引用一覧の並び替え（人気順 / 新着順） | ⬜ | Desktop v3.6.4 で実装。Android は `getQuotes` の `sort` 未対応。次期リリースで対応予定 |
| 投稿を画像として保存・コピー | ⬜ | Desktop v3.6.4 で実装。Android は次期リリースで対応予定 |
| 動画の長さ 10 分の事前検査 | ⬜ | Desktop v3.6.4 で実装。Android はサイズ（300MB）のみ検査。次期リリースで対応予定 |
| 会話一覧の検索（相手の名前・ハンドル / グループ名） | ⬜ | Desktop v3.6.4 で実装。Android は次期リリースで対応予定 |

### Desktop 未実装

| 機能 | Desktop |
|------|:-------:|
| 自動更新（tauri-plugin-updater） | ⬜ |
| 投稿言語（Bluesky アカウント設定から優先取得） | ⬜ |
| 投稿の編集 + 編集済み表示・編集履歴（公式の正式公開後に実装） | ⬜ |
| 通知タブ分割（通知 v2）+ 投稿アラート購読（API の安定化後に実装） | ⬜ |

### macOS (Catalyst) 未実装

| 機能 | macOS (Catalyst) | 備考 |
|------|:----------------:|------|
| システムトレイアイコン | ⬜ | HANDOFF Phase 3 で実装予定（NSStatusItem） |
| ドラッグ＆ドロップ画像添付 | ⬜ | SwiftUI `.onDrop` が macOS Catalyst でボタンクリックを奪うため削除済み。`NSDropTargetView` 等の別実装を将来検討 |

---

## 更新ルール

1. 新機能追加・バグ修正 PR のマージ時は **このファイルを必ず更新** する
2. ステータスは `✅ → ⬜ → 🚧 → ✅` の順で遷移させる
3. `❓` は次回の確認時に `✅` か `⬜` に解消する（放置しない）
4. `N/A` の再分類は プラットフォーム仕様変更時のみ行う
5. **更新スコープの厳守**: 各 Claude Code は自リポジトリ担当列のみ更新する（Desktop→Windows / kazahana-ios→iOS・macOS (Catalyst) / kazahana-android→Android）。担当外の列はソース確認なしに書き換えず、不明時は `❓` のままにする
6. **将来のリネーム候補**: macOS は Catalyst 版に一本化済み。将来 UI 上の表記を「macOS (Catalyst)」から「macOS」へ簡略化する場合は、全表のヘッダーを一括更新する（現時点では Catalyst 表記を維持）
