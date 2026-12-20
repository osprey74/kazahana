# kazahana v3.6.4

## English

### ✨ New Features

#### Save or copy a post as an image

The post menu ("…") has two new items, "Save as image" and "Copy as image". kazahana draws the post as a card with the author, text, images, link card, quoted post, and date, then saves it as a PNG file or copies it to the clipboard.

- The card follows your current theme (light or dark).
- Media that your moderation settings blur is left out of the image.

#### Pronouns on profiles

Profiles now show the pronouns their owners have set on Bluesky. They appear next to the handle on the profile screen, next to the name of the person you are replying to, and in the header of one-to-one chats.

- kazahana shows pronouns but doesn't edit them. Set or change yours in the official Bluesky web app.

#### Hashtag menu

Right-click a hashtag in a post, a profile bio, or a chat message to use two new actions.

- "Post with tag" opens the composer with the hashtag already entered.
- "Copy tag" copies the hashtag to the clipboard.

#### Search your conversations

The chat list has a search box. Type a name, a handle, or a group chat's name to narrow the list.

#### Sort the quote list

The list of posts quoting a post now has "Top" and "Latest" tabs. "Top" shows the quotes with the most likes first.

### 🔧 Improvements

- When you pick a video longer than 10 minutes or larger than 300MB, kazahana now shows an error message. Before, it ignored the file without saying why.
- The quick reactions in chats now include 😭 instead of 😢, matching the official app.

### 🔧 Notes on cross-platform parity

These features are Desktop (Windows) only for now. Support status on other platforms is tracked in `docs/PLATFORM_MATRIX.md`.

---

## 日本語

### ✨ 新機能

#### 投稿を画像として保存・コピー

投稿のメニュー（「…」）に「画像として保存」と「画像としてコピー」を追加しました。著者、本文、画像、リンクカード、引用投稿、日時をまとめた 1 枚のカードを描き、PNG ファイルとして保存するか、クリップボードにコピーします。

- カードの配色は、現在のテーマ（ライト／ダーク）に合わせます。
- モデレーション設定でぼかし表示になるメディアは、画像に含めません。

#### プロフィールの代名詞を表示

Bluesky で設定された代名詞を表示するようにしました。プロフィール画面のハンドルの横、返信先の名前の横、1 対 1 のチャットのヘッダーに表示します。

- kazahana では表示のみに対応しています。代名詞の設定や変更は、公式の Bluesky Web 版で行ってください。

#### ハッシュタグのメニュー

投稿、プロフィールの自己紹介、チャットのメッセージにあるハッシュタグを右クリックすると、次の 2 つを選べます。

- 「このタグで投稿」は、ハッシュタグを入力した状態で投稿の作成画面を開きます。
- 「タグをコピー」は、ハッシュタグをクリップボードにコピーします。

#### 会話の検索

チャットの一覧に検索欄を追加しました。相手の名前、ハンドル、グループチャットの名前を入力すると、一覧を絞り込めます。

#### 引用一覧の並び替え

投稿を引用した投稿の一覧に、「人気順」と「新着順」のタブを追加しました。「人気順」では、いいねの多い引用から順に表示します。

### 🔧 改善

- 10 分を超える動画や 300MB を超える動画を選んだときに、エラーメッセージを表示するようにしました。これまでは、理由を示さずにファイルを無視していました。
- チャットのクイックリアクションの 😢 を、公式アプリに合わせて 😭 に変更しました。

### 🔧 マルチプラットフォーム対応について

これらの機能は現時点では Desktop（Windows）のみが対象です。他のプラットフォームの対応状況は `docs/PLATFORM_MATRIX.md` で管理しています。
