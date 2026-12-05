---
version: alpha
name: jukiya-nakazawa.com
description: 中小企業の社長に向けた、AI導入パートナーの事業サイト。文字が主役で、濃紺1色と灰色の地で落ち着いて見せる。
colors:
  primary: "#323F5D"        # 濃紺。見出し・ボタン・ヘッダーとフッターの帯
  primary-sub: "#5C6A8C"    # くすみ青。小見出し・番号・ボタンを押す前に重ねた時
  text: "#3D3D3D"           # 本文
  text-sub: "#5F6673"       # 注記・補足
  on-primary: "#FFFFFF"     # 濃紺の上の文字
  on-primary-sub: "#D5DAE5" # フッターの文字
  surface: "#FFFFFF"        # カード・パネル・相談の入口の面
  page: "#F5F6F8"           # ページの地
  border: "#E3E6EC"         # 一覧の区切り線・入力欄の枠
  required: "#B42318"       # フォームの「必須」だけ
typography:
  hero:
    fontFamily: "Hiragino Mincho ProN, Noto Serif JP, Yu Mincho, serif"
    fontSize: 40px          # スマホは 28px
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: 0.06em
  page-title:
    fontFamily: "Hiragino Sans, Hiragino Kaku Gothic ProN, Noto Sans JP, Yu Gothic, sans-serif"
    fontSize: 32px
    fontWeight: 600
    letterSpacing: 0.06em
  section-title:
    fontSize: 22px
    fontWeight: 600
  card-title:
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.6
  body:
    fontFamily: "Hiragino Sans, Hiragino Kaku Gothic ProN, Noto Sans JP, Yu Gothic, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.9
    letterSpacing: 0.02em
  body-sm:
    fontSize: 15px          # カードの本文・ステップの本文
  note:
    fontSize: 14px          # 注記・ナビ
  label:
    fontSize: 13px          # カードの番号・STEP 番号・フッター
    letterSpacing: 0.1em
rounded:
  default: 2px              # ボタン・入力欄・ナビのお問い合わせ枠。カードは角なし
spacing:
  scale: [4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 40px]
  gutter: 24px
  section-gap: 96px
  card-pad: 28px
  grid-gap: 16px
  max-width: 960px
  read-width: 720px
components:
  button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.default}"
    padding: 14px 40px
  card:
    backgroundColor: "{colors.surface}"
    padding: "{spacing.card-pad}"
  section-title:
    textColor: "{colors.primary}"
    border-left: 4px solid primary
---

# jukiya-nakazawa.com の見た目の決まり

今のサイトの値を書き出したもの。値の本体は `src/styles/global.css` の `:root` にあり、このファイルと食い違ったら CSS を正とする。

## Overview

読み手は中小企業の社長。写真や動きでなく、文字で信頼してもらうサイト。濃紺の帯（ヘッダー・フッター）で上下を挟み、灰色の地に白いカードとパネルを置く。トップの最初の画面だけ見出しを明朝にし、ほかは全部ゴシック。

## Colors

濃紺 `#323F5D` 1色で組む。ほかの色はくすみ青と灰色の濃淡だけ。赤はフォームの「必須」の表示にしか使わない。

## Typography

本文は 16px・行間 1.9・字間 0.02em。見出しは太さ 600 で、字間を本文より広く取る（0.06em）。トップの最初の画面の見出しだけ明朝 40px（スマホ 28px）。

## Layout

幅は最大 960px、読ませる文章とフォームは 720px。セクションの間は 96px。カードは横に3枚（スマホで1枚）。画面幅 720px で、スマホの並びに切り替える。

## Elevation & Depth

影は使っていない。奥行きは、灰色の地と白い面の色の差だけで出している。

## Shapes

ボタン・入力欄の角は 2px。カード・パネルは角なし・枠なし。セクションの見出しは、左に濃紺の線（4px）を引く。

## Components

- ヘッダー：濃紺の帯。左に名前、右にナビ。「お問い合わせ」だけ枠で囲む
- 下層ページの見出し：大見出し 32px と、くすみ青の説明文1行
- セクション：左線付きの見出しと中身
- カード：白い面、番号（01〜03）・見出し・本文
- 一覧：白いパネルの中で、左に項目名、右に説明。行は細い線で区切る
- 進め方：STEP 1〜3 のカード
- 相談の入口：白い帯の中央に、一言とボタン
- フッター：濃紺の帯に名前とプライバシーポリシー

## Do's and Don'ts

- 余計な動き（ページを開いた時やスクロールの演出）を入れない
- サイト独自のレイアウトやルールを作らない
- 最初の画面に大きな画像を置かない
- 文言は変えない
- 色は濃紺1色の濃淡で組み、新しい色を足さない
- 値は `:root` の変数を使い、その場で数値を直書きしない
- 画面幅の区切り（720px）を新しく足さない
