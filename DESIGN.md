---
version: alpha
name: jukiya-nakazawa.com
description: 中小企業の社長に向けた、AI導入パートナーの事業サイト。文字が主役で、濃紺1色と灰色の地で落ち着いて見せる。文字・余白・形の決まりは野村総合研究所のサイトをお手本にする。
colors:
  primary: "#323F5D"        # 濃紺。見出し・ボタン・ヘッダーとフッターの帯
  primary-sub: "#5C6A8C"    # くすみ青。小見出し・番号・ボタンを押す前に重ねた時・フォーカスの枠
  text: "#3D3D3D"           # 本文
  text-sub: "#5F6673"       # 注記・補足
  on-primary: "#FFFFFF"     # 濃紺の上の文字
  on-primary-sub: "#D5DAE5" # フッターの文字
  surface: "#FFFFFF"        # カード・パネル・相談の入口の面
  page: "#F5F6F8"           # ページの地・入力欄の面
  border: "#E3E6EC"         # カードの枠・一覧の区切り線
  required: "#B42318"       # フォームの「必須」だけ
typography:
  sans: "Noto Sans JP, sans-serif"   # 可変フォント 400..700 を Google Fonts から1本で読む
  hero:
    fontFamily: "Hiragino Mincho ProN, Noto Serif JP, Yu Mincho, serif"  # 最初の画面の見出しだけ明朝（今のまま）
    fontSize: 40px          # スマホは 28px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
  page-title:
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.047em
  section-title:
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.047em
  card-title:
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.04em
  lead:                     # 見出しの下の一言（section-copy・card-copy・cta-copy）
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.0125em
  body:
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.9         # 長い段落（今のまま）
    letterSpacing: normal
  body-card:                # カード・ステップの本文（3行前後）
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: normal
  button:
    fontSize: 16px
    fontWeight: 700
    letterSpacing: 0.04em
  nav:
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.02em
  label:                    # カードの番号・STEP 番号・日付・フッター
    fontSize: 13px
    fontWeight: 400
    letterSpacing: 0.02em
rounded:
  card: 12px                # カード・パネル・ステップ
  control: 8px              # ボタン・入力欄・ナビのお問い合わせ枠
elevation:
  card: "0 1px 2px rgba(0, 0, 0, 0.06)"
  card-raised: "0 1px 3px rgba(0, 0, 0, 0.1)"
  button: "0 1px 4px rgba(0, 0, 0, 0.2)"
spacing:
  unit: 8px                 # 8 の倍数が基本。細かい調整だけ 4px
  scale: [4px, 8px, 12px, 16px, 24px, 32px, 40px, 80px]
  gutter: 24px
  section-gap: 80px
  block-gap: 40px           # セクションの中のかたまりどうし
  card-pad: 24px
  card-inner-gap: 16px
  grid-gap: 32px
  max-width: 960px          # 今のまま（配置を変えない）
  read-width: 720px
components:
  button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    border: 1px solid primary（面と同じ色）
    rounded: "{rounded.control}"
    shadow: "{elevation.button}"
    padding: 12px 40px
  card:
    backgroundColor: "{colors.surface}"
    border: 1px solid border
    rounded: "{rounded.card}"
    shadow: "{elevation.card}"
    padding: "{spacing.card-pad}"
  input:
    backgroundColor: "{colors.page}"
    border: 1px solid border
    rounded: "{rounded.control}"
    focus: 2px solid primary-sub
  section-title:
    textColor: "{colors.primary}"
    border-left: 4px solid primary（今のまま）
---

# jukiya-nakazawa.com の見た目の決まり

文字・余白・形の決まりは、野村総合研究所のサイトをお手本にする（出どころ：GitHub「awesome-design-md-jp」の `design-md/nri/DESIGN.md`、MIT ライセンス）。色・文言・ページの配置は、このサイトのものを変えない。値の本体は `src/styles/global.css` の `:root` に置き、このファイルと合わせる。

## Overview

読み手は中小企業の社長。写真や動きでなく、文字で信頼してもらうサイト。濃紺の帯（ヘッダー・フッター）で上下を挟み、灰色の地に白いカードとパネルを置く。カードは角を 12px に丸め、ごく淡い影と細い枠で輪郭だけを立てる。

## Colors

濃紺 `#323F5D` 1色で組む。ほかの色はくすみ青と灰色の濃淡だけ。赤はフォームの「必須」の表示にしか使わない。お手本の会社の色（青）は持ち込まない。

## Typography

- ゴシックは Noto Sans JP の可変フォント1本（太さ 400〜700）。トップの最初の画面の見出しだけ明朝のまま
- 太さは 400 / 500 / 600 / 700 の4段で使い分ける。見出し・見出しの下の一言・項目名は 600、ナビは 500、ボタンは 700
- 見出しを 500 にしない。お手本は見出しが 34px と大きいので 500 でも負けないが、このサイトの見出しは 22px で、600 の項目名より細く見えて太さの順が逆になる
- 行間は要素ごとに比率で書く。長い段落は 1.9、カード・ステップの本文は 1.75、1〜2行の一言（見出しの下の太字）は 1.5、見出しは 1.4、カードの見出しは 1.25
- 3行前後の本文を 1.5 にしない。太字の一言とくっついて一塊に見え、窮屈になる
- 字間は本文に配らず、要素ごとに em で当てる。大きい文字ほど狭くする（最初の画面の見出し 0.01em、ページ・セクションの見出し 0.047em、カードの見出しとボタン 0.04em、ナビと番号 0.02em）

## Layout

幅は最大 960px、読ませる文章とフォームは 720px（今のまま）。余白は 8 の倍数。セクションの間は 80px、セクションの中のかたまりどうしは 40px、カードどうしは 32px、カードの内側は 24px。カードは横に3枚（スマホで1枚）。画面幅 720px でスマホの並びに切り替える（今のまま）。

## Elevation & Depth

影は「ほぼ真下に 1px、ぼかし 2〜4px、ごく淡く」だけ。カードを持ち上げるのでなく、輪郭をわずかに立てる。カードは `0 1px 2px rgba(0,0,0,0.06)`、ボタンは `0 1px 4px rgba(0,0,0,0.2)`。奥行きは、灰色の地・白い面・この淡い影の3つで出す。

## Shapes

カード・パネル・ステップの角は 12px。ボタン・入力欄・ナビのお問い合わせ枠は 8px。セクションの見出しは、左に濃紺の線（4px）を引く（今のまま）。

## Components

- ヘッダー：濃紺の帯。左に名前、右にナビ。「お問い合わせ」だけ枠で囲む
- 下層ページの見出し：大見出し 32px と、くすみ青の説明文1行
- セクション：左線付きの見出しと中身
- カード：白い面・細い枠・淡い影・角 12px。番号（01〜03）・見出し・本文
- 一覧：白いパネルの中で、左に項目名、右に説明。行は細い線で区切る
- 進め方：STEP 1〜3 のカード
- 相談の入口：白い帯の中央に、一言とボタン
- 入力欄：灰色の面・ごく薄い枠・角 8px。フォーカスはくすみ青の枠。枠を外さない（白いパネルの上で欄の端がぼやけ、年配の読み手に入力欄と分かりにくくなる）
- フッター：濃紺の帯に名前とプライバシーポリシー

## Do's and Don'ts

このサイトの決まり:

- 余計な動き（ページを開いた時やスクロールの演出）を入れない
- サイト独自のレイアウトやルールを作らない
- 最初の画面に大きな画像を置かない
- 文言は変えない
- 色は濃紺1色の濃淡で組み、新しい色を足さない
- 値は `:root` の変数を使い、その場で数値を直書きしない
- 画面幅の区切り（720px）を新しく足さない
- 1回に直すのは1つの部品の2〜3点まで

お手本から借りた「やらないこと」:

- `font-feature-settings: "palt"` を足さない（字送りが変わって別物になる）
- 太さ 300 以下・800 以上を使わない（可変フォントの範囲外で出ない）
- 字間を `body` にまとめて書いて全体に継承させない（要素ごとに em で当てる）
- `word-break: break-all` を足さない

このサイトで足した改行の決まり:

- 見出し・見出しの下の一言・「私の強み」カードの文・料金表の項目名には `word-break: auto-phrase`（言葉のかたまりの切れ目で改行。Chrome 系で効く）と `text-wrap: pretty`（最後の行に1〜2文字だけ残さない。Safari でも効く）をかける
- 進め方の STEP カードの本文にはかけない。「見てお断りいただいても、」のような長いかたまりの手前で改行して1行目が極端に短くなるため、普通の改行にする
- 文字の大きさを `vw` や `clamp()` で画面幅に連動させない（px で固定）
- 影のぼかしを 4px より大きくしない（「浮く」影にしない）

## 今との違い（直す時の目安）

| 項目 | 今 | これから |
|---|---|---|
| ゴシックの書体 | ヒラギノ優先（パソコン・スマホに入っている書体） | Noto Sans JP 1本 |
| 本文の字間 | 0.02em を全体に | なし（要素ごとに当てる） |
| カードの本文 / 一言の行間 | 1.9 / 1.9 | 1.75 / 1.5 |
| セクションの間 | 96px | 80px |
| カードの内側 / カードどうし | 28px / 16px | 24px / 32px |
| カードの角・枠・影 | 角なし・枠なし・影なし | 12px・細い枠・ごく淡い影 |
| ボタン・入力欄の角 | 2px | 8px |
| 入力欄 | 白い面に枠・角 2px | 灰色の面に薄い枠・角 8px |
