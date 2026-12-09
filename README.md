# jukiya-nakazawa.com

中澤 樹希也（AI導入パートナー）の事業サイト。Astro で静的な HTML/CSS を書き出し、Cloudflare Pages で公開する。お問い合わせフォームの受け口は Pages Functions、通知メールは送信用 Worker（Cloudflare Email Service）で送る。

## 構成

```
.
├── astro.config.mjs        Astro の設定
├── wrangler.toml           Pages の設定（Service binding MAILER）
├── public/
│   ├── _redirects          /card → / の一時転送（307、名刺 QR の行き先）
│   ├── favicon-32.png      ブラウザのタブ用（32px）
│   ├── icon-192.png / icon-512.png  site.webmanifest のアイコン
│   ├── robots.txt          全部許可 + Sitemap の場所
│   └── site.webmanifest
├── src/
│   ├── styles/global.css   スタイル1枚。色・文字・余白は :root の変数
│   ├── layouts/Layout.astro  共通の外枠（head・ヘッダー・フッター・Web Analytics）
│   ├── components/         Header / Footer / Cta（相談の入口）/ Section（帯1本ぶんのセクション）
│   │                       / PageHead（下層ページの見出しの帯）/ Rows（表）/ Steps（進め方）
│   │                       / Icon・IconSprite（線のアイコン）/ Photo（写真の仮置き）/ Skyline（ビルのシルエット）
│   ├── data/site.ts        複数ページで使う文言（できること・実績など）
│   └── pages/              / ・/service ・/about ・/works ・/contact（+ thanks / error）・/privacy
│                           ・sitemap.xml.ts（公開6ページの sitemap）
├── functions/api/contact.ts  POST /api/contact（入力検証 → Turnstile 検証 → MAILER へ）
└── workers/mailer/         送信用 Worker（send_email binding EMAIL で contact@ に送る）
    ├── wrangler.toml
    └── src/index.ts
```

お問い合わせの流れ:

1. `/contact` のフォームが `/api/contact` に通常の POST をする（JS なしでも送れる。ただし Turnstile のウィジェットは JS で動く）
2. Pages Functions が入力を検証し、Turnstile のトークンを検証する（確認結果のホスト名が許可先かも見る。下の「Turnstile のホスト名」参照）
3. Service binding `MAILER` で送信用 Worker を呼ぶ
4. 送信用 Worker が `noreply@mail.jukiya-nakazawa.com` から `contact@jukiya-nakazawa.com` に通知を送る（reply-to は相談者のアドレス）
5. 成功なら `/contact/thanks`、失敗なら `/contact/error` に移る

## ローカルでの起動

Node.js 22.23.4 以上が要る（Astro 7 の要件）。`.node-version` と package.json の `volta` で 22.23.5 に固定している。

```sh
npm install
npm run dev        # http://localhost:4321 で画面の確認
npm run build      # dist/ に書き出し
npm run preview    # 書き出したものを確認
npm run check      # 型チェック（Astro・Pages Functions・送信用 Worker）
```

フォームの受け口まで動かす場合は、ターミナルを2つ使う:

```sh
npm run mailer:dev   # 送信用 Worker（メールは実際には送られず、ローカルに書き出される）
npm run build && npm run pages:dev   # Pages + Functions（MAILER に上の Worker をつなぐ）
```

## 環境変数

| 名前 | 使う場所 | 内容 |
| --- | --- | --- |
| `PUBLIC_CF_ANALYTICS_TOKEN` | ビルド時（Astro） | Web Analytics のトークン。無いときは計測タグを出さない |
| `PUBLIC_TURNSTILE_SITE_KEY` | ビルド時（Astro） | Turnstile のサイトキー。無いときはウィジェットを出さない（その場合フォームは必ず失敗する） |
| `TURNSTILE_SECRET_KEY` | Pages Functions（実行時、Secret） | Turnstile の秘密鍵 |
| `TURNSTILE_EXTRA_HOSTNAMES` | Pages Functions（実行時、任意） | Turnstile のホスト名の許可先に足すもの（カンマ区切り）。ふだんは要らない |

- ビルド時の値は、ローカルでは `.env` に、本番では Pages の「ビルドの環境変数」に入れる
- `TURNSTILE_SECRET_KEY` は、ローカルでは `.dev.vars` に、本番では Pages の Secret に入れる
- ローカルでは Turnstile のテスト用キーが使える（サイトキー `1x00000000000000000000AA`、秘密鍵 `1x0000000000000000000000000000000AA`）。ただし検証は Cloudflare のサーバーに問い合わせる

`.env` / `.dev.vars` はコミットしない（.gitignore 済み）。

### Turnstile のホスト名

Turnstile の確認結果に入っているホスト名（ウィジェットを表示したページのホスト）が、次のどれかでなければ失敗にする。

- `jukiya-nakazawa.com`、`www.jukiya-nakazawa.com`（本番）
- `*.pages.dev`（Pages のプレビュー）
- `localhost`、`127.0.0.1`（ローカル）
- `TURNSTILE_EXTRA_HOSTNAMES` に書いたもの

テスト用の秘密鍵では、確認結果のホスト名が実際のページと違う値で返ることがある。ローカルでそれが原因で失敗したら、ログ（`turnstile hostname not allowed`）に出た値を `.dev.vars` の `TURNSTILE_EXTRA_HOSTNAMES` に足す。

## Cloudflare 側で後でやる設定

1. **Pages プロジェクト**
   - このリポジトリをつないで Pages プロジェクト `portfolio` を作る（名前は `wrangler.toml` の `name` と合わせる）
   - ビルドコマンド `npm run build`、出力先 `dist`。Node のバージョンは `.node-version` から読まれる
   - ビルドの環境変数に `PUBLIC_CF_ANALYTICS_TOKEN` と `PUBLIC_TURNSTILE_SITE_KEY`、Secret に `TURNSTILE_SECRET_KEY` を入れる
   - 先に送信用 Worker を `npx wrangler deploy -c workers/mailer/wrangler.toml` で公開しておく（Service binding の行き先 `portfolio-mailer`）
   - 準備ができたらカスタムドメイン `jukiya-nakazawa.com` を Pages に向ける（それまでは Vercel のまま）
2. **Turnstile**
   - ウィジェットを作り、ホスト名に `jukiya-nakazawa.com`（と確認用の `*.pages.dev`）を入れる
   - サイトキーと秘密鍵を上の環境変数に入れる
3. **Email Sending のサブドメイン登録**
   - Email Service の Email Sending に `mail.jukiya-nakazawa.com` を登録する
   - 追加される DNS（cf-bounce の MX・SPF・DKIM、DMARC が無ければ DMARC）を入れる。ドメイン本体の MX（Google）と SPF には触れない
   - Email Routing は有効にしない（本体の MX が替わり、Google でメールを受けられなくなる）
4. **contact@ を確認済み宛先に登録**
   - 無料プランでは確認済みの宛先にしか送れないので、`contact@jukiya-nakazawa.com` を宛先アドレスとして登録し、届いた確認メールで確認する
5. **Web Analytics**
   - サイト `jukiya-nakazawa.com` を追加してトークンを取り、`PUBLIC_CF_ANALYTICS_TOKEN` に入れて再ビルドする
   - Pages 側の自動挿入（ワンクリックの Web Analytics）も有効にすると、タグが二重になるのでどちらか一方にする
