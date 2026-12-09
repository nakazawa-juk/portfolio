---
version: alpha
name: jukiya-nakazawa.com
description: 中小企業の社長に向けた、AI導入パートナーの事業サイト。濃紺1色の濃淡と白・灰色の帯を交互に重ね、図・アイコン・写真で何をする人か分かるように見せる。文字・余白・形の土台は野村総合研究所のサイト、ページの型はたけだ税理士事務所・こやま法務事務所・HyperUI をお手本にする。
colors:
  primary: "#323F5D"        # 濃紺。見出し・ボタン・ヘッダーとフッターの帯・濃紺の帯
  primary-mid: "#3B4867"    # 濃紺の帯のグラデーションの中間
  primary-sub: "#5C6A8C"    # くすみ青。小見出し・番号・ボタンを押す前に重ねた時・フォーカスの枠
  text: "#3D3D3D"           # 本文
  text-sub: "#5F6673"       # 注記・補足
  on-primary: "#FFFFFF"     # 濃紺の上の文字
  on-primary-sub: "#D5DAE5" # フッターの文字
  surface: "#FFFFFF"        # 白い帯・カード・パネル・入力欄の面
  page: "#F5F6F8"           # 灰色の帯・アイコンの丸い地
  border: "#E3E6EC"         # カードの枠・一覧の区切り線
  required: "#B42318"       # フォームの「必須」だけ
typography:
  sans: "Noto Sans JP, sans-serif"   # 可変フォント 400..700 を Google Fonts から1本で読む
  hero:
    fontFamily: "Hiragino Mincho ProN, Noto Serif JP, Yu Mincho, serif"  # 最初の画面の見出しだけ明朝（今のまま）
    fontSize: 44px          # スマホは 28px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: 0.01em
  page-title:                # 下層ページの見出しの帯
    fontSize: 36px          # スマホは 28px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.06em
  section-title:             # 中央寄せ・下に短い線
    fontSize: 28px          # スマホは 24px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.047em
  card-title:
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.04em
  lead:                     # 見出しの下の一言（section-copy・point-copy・cta-copy）
    fontSize: 24px          # スマホは 20px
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
  card: 12px                # カード・パネル・写真の仮置き・料金カード
  control: 8px              # ボタン・入力欄・ナビのお問い合わせ枠・Point 番号
  badge: 4px                # フォームの「必須」「任意」
elevation:
  card: "0 1px 2px rgba(0, 0, 0, 0.06)"
  card-raised: "0 1px 3px rgba(0, 0, 0, 0.1)"
  button: "0 1px 4px rgba(0, 0, 0, 0.2)"
  plan: "0 8px 24px rgba(0, 0, 0, 0.12)"   # 濃紺の帯の上の料金カードだけ
spacing:
  unit: 8px                 # 8 の倍数が基本。細かい調整だけ 4px
  scale: [4px, 8px, 12px, 16px, 24px, 32px, 40px, 80px]
  gutter: 24px
  section-pad: 96px         # 帯の上下の内側。スマホは 64px
  block-gap: 40px           # セクションの中のかたまりどうし
  card-pad: 24px
  card-inner-gap: 16px
  grid-gap: 24px            # カードどうし
  max-width: 960px          # 今のまま（配置を変えない）
  read-width: 720px
components:
  button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    border: 1px solid primary（面と同じ色）
    rounded: "{rounded.control}"
    shadow: "{elevation.button}"
    padding: 14px 40px
    icon: 右向きの矢印（押す前に重ねると少し右へ動く）
  card:
    backgroundColor: "{colors.surface}"
    border: 1px solid border
    rounded: "{rounded.card}"
    shadow: "{elevation.card}"
    padding: "{spacing.card-pad}"
  input:
    backgroundColor: "{colors.surface}"
    border: 1px solid primary-sub
    rounded: "{rounded.control}"
    minHeight: 56px
    focus: 濃紺の枠 + くすみ青の淡い輪
  section-title:
    textColor: "{colors.primary}"
    after: 幅 40px・高さ 3px の濃紺の線（中央）
---

# jukiya-nakazawa.com の見た目の決まり

文字・余白・形の土台は、野村総合研究所のサイトをお手本にする（出どころ：GitHub「awesome-design-md-jp」の `design-md/nri/DESIGN.md`、MIT ライセンス）。ページの型は下の「型の出どころ」の各サイトから借りる。色と文言は、このサイトのものを変えない。値の本体は `src/styles/global.css` の `:root` に置き、このファイルと合わせる。

## Overview

読み手は中小企業の社長。濃紺の帯（ヘッダー・フッター）で上下を挟み、その間を白い帯と灰色の帯を交互に重ねて区切る。山場（私の強み・料金・ビジョン）だけ濃紺のグラデーションの帯にする。文字だけで並べず、何をする人か分かる図・線のアイコン・写真の枠でページを組む。カードは角を 12px に丸め、ごく淡い影と細い枠で輪郭だけを立てる。

## Colors

濃紺 `#323F5D` 1色の濃淡で組む。ほかの色はくすみ青・濃紺の中間色（グラデーション用）と灰色の濃淡、白の透かしだけ。赤 `#B42318` はフォームの「必須」の表示にしか使わない。お手本の会社の色は持ち込まない。

## Typography

- ゴシックは Noto Sans JP の可変フォント1本（太さ 400〜700）。トップの最初の画面の見出しだけ明朝
- 太さは 400 / 500 / 600 / 700 の4段で使い分ける。見出し・見出しの下の一言・項目名は 600、ナビは 500、ボタン・番号・金額は 700
- 見出しを 500 にしない（600 の項目名より細く見えて太さの順が逆になる）
- 行間は要素ごとに比率で書く。長い段落は 1.9、カード・ステップの本文は 1.75〜1.8、1〜2行の一言（見出しの下の太字）は 1.5、見出しは 1.4、金額は 1.2
- 3行前後の本文を 1.5 にしない。太字の一言とくっついて一塊に見え、窮屈になる
- 字間は本文に配らず、要素ごとに em で当てる。大きい文字ほど狭くする（最初の画面の見出し 0.01em、セクションの見出し 0.047em、ページの見出し 0.06em、カードの見出しとボタン 0.04em、ナビ 0.02em、ページの見出しの下の説明 0.12em）

## Layout

幅は最大 960px、読ませる文章と表は 720px。余白は 8 の倍数（細かい調整だけ 4px）。帯の上下の内側は 96px（スマホ 64px）、見出しと中身の間は 48px、カードどうしは 24px、カードの内側は 24〜28px。画面幅 720px の1か所でスマホの並びに切り替える。

## Elevation & Depth

影は「ほぼ真下に 1px、ぼかし 2〜4px、ごく淡く」が基本。カードは `0 1px 2px rgba(0,0,0,0.06)`、ボタンは `0 1px 4px rgba(0,0,0,0.2)`。例外は濃紺の帯の上の料金カードだけで、濃い地から白い面を起こすため `0 8px 24px rgba(0,0,0,0.12)` にする。奥行きは、帯の色の切り替え・白い面・この淡い影で出す。

## Shapes

カード・パネル・写真の枠・料金カードの角は 12px。ボタン・入力欄・ナビのお問い合わせ枠・Point 番号は 8px。「必須」「任意」の札は 4px。セクションの見出しは中央寄せで、下に幅 40px・高さ 3px の濃紺の線を引く。

## Components

- ヘッダー：濃紺の帯。左に名前、右にナビ。「お問い合わせ」だけ枠で囲む。いま開いているページは下線（お問い合わせは白く塗る）
- 下層ページの見出しの帯：最初の画面の飾りを小さくした背景に、見出し 36px と、くすみ青の説明文1行。説明文がない時は見出しの下に短い線を引く
- 帯の切り替え：白・灰色の帯を交互に重ねる。灰色の帯の一部は上辺をゆるい弧にする（`.band-arc`）。弧の外側には、前の帯の色が見えるよう外側を包む色（`.wrap-white` / `.wrap-gray`）を敷く
- 濃紺の帯（`.band-navy`）：濃紺→中間色→くすみ青の斜めのグラデーションに、白の透かしで斜めの光の帯を2本重ねる。上辺は浅いV字に切る（PC 40px・スマホ 24px）。上の帯の色が V 字の外に見えるよう、外側を包む色を敷く
- 最初の画面の薄い円の背景：白→灰色の縦のグラデーションに、右上と左下にくすみ青の透かしの大きな円、右上にふわっとした光を重ねる
- 何をする人か分かる図：最初の画面に「頭の中にある知恵 → 手順書・画面 → ほかの人にも」の3つの丸い図を矢印でつなぐ
- 実績のビルのシルエット：灰色の帯の右下に、濃紺の透かし（5%）のビルの影を、左から消えていくように敷く
- 写真の仮置き（`.ph`、`Photo` 部品）：淡い灰色のグラデーションの面に写真のアイコンだけ（文字なし）。何の写真を入れるかは直前の HTML コメントと `data-photo` に残す
- できること（トップ）：写真を上に、紺の透かしの帯に見出しを重ねたカード。上2枚は大きく、下3枚は小さく
- 私の強み（トップ）：濃紺の帯の上で、白い透かしの丸に線のアイコンと「Point 01」の札、横に見出し・点線の下線付きの一言・本文。左右を交互に入れ替える
- 料金カード：濃紺の帯の上に白いカード3枚（アイコン・名前・大きな金額）。プロジェクトは横長のカードで、左に名前、右に例と金額の表
- 番号をつなぐステップ（進め方）：濃紺の丸の番号を細い線でつなぐ。スマホでは縦の線
- 相談の入口：灰色の帯（上辺は弧）の中央に、吹き出しのアイコン・一言・ボタン
- お問い合わせの2列：左に返信する本人の写真と名前・一言・案内・電話の白いカード、右にフォームの白いパネル。スマホは縦に1列
- 入力欄：白い面・くすみ青の枠・角 8px・高さ 56px 以上。フォーカスは濃紺の枠とくすみ青の淡い輪。枠を外さない
- 「必須」は赤い札、「任意」はくすみ青の枠の札
- フッター：濃紺の帯に名前とプライバシーポリシー

## アイコンの線の決まり

- Lucide 風の線のアイコン。viewBox 24、線の太さ 1.5、線の端と角は丸める、塗りなし。色は濃紺（料金カード・チェックはくすみ青）
- 形は `IconSprite.astro` に symbol で1か所にまとめ、使う所では `<Icon name="…" />` で呼ぶ
- 大きく見せる所（私の強みの丸）だけ線の太さを 1 にする。小さなチェックは 2

## 型の出どころ

| 型 | 使った所 | 出どころ |
|---|---|---|
| 左に文・右に写真の略歴、業界ごとのアイコン付きカード | 私について | たけだ税理士事務所（takedacpta.jp） |
| 中央寄せの見出しと下の短い線、写真カード、上辺が弧の帯、Point 番号付きの丸い図 | トップ・各ページ | こやま法務事務所（koyama-houmu.com） |
| アイコン付きの2列一覧（Feature Grid）、料金カード（Pricing）、左右2列のお問い合わせ（Contact Forms） | できること・お問い合わせ | HyperUI（MIT ライセンス） |
| 最初の画面の薄い円の背景、濃紺のグラデーションと斜めの光の帯・上辺のV字、実績のビルのシルエット | トップ・下層ページの見出し・濃紺の帯 | ChatGPT の画像案から借りた飾り |

## Do's and Don'ts

このサイトの決まり:

- 押せる所が押せると分かる動き（`cursor: pointer`、hover・focus-visible の変化）は入れる。開いた時やスクロールの演出など、好みで評価が割れる演出は入れない
- 最初の画面に、雰囲気だけの素材写真を置かない。本人の写真や、何をする人か分かる図は置いてよい
- 写真は本人の写真や、一緒に仕事をした時の様子が浮かぶものにする。知らない人の素材写真で埋めない
- 文言は変えない
- 色は濃紺1色の濃淡で組み、新しい色を足さない。赤は「必須」だけ
- 値は `:root` の変数を使い、その場で数値を直書きしない
- 画面幅の区切り（720px）を新しく足さない
- 1回に直すのは1つの部品の2〜3点まで

お手本から借りた「やらないこと」:

- `font-feature-settings: "palt"` を足さない（字送りが変わって別物になる）
- 太さ 300 以下・800 以上を使わない（可変フォントの範囲外で出ない）
- 字間を `body` にまとめて書いて全体に継承させない（要素ごとに em で当てる）
- `word-break: break-all` を足さない

このサイトで足した改行の決まり:

- 見出し・見出しの下の一言・カードの見出し・料金表の項目名には `word-break: auto-phrase`（言葉のかたまりの切れ目で改行。Chrome 系で効く）と `text-wrap: pretty`（最後の行に1〜2文字だけ残さない。Safari でも効く）をかける
- 進め方の本文にはかけない。「見てお断りいただいても、」のような長いかたまりの手前で改行して1行目が極端に短くなるため、普通の改行にする
- 文字の大きさを `vw` や `clamp()` で画面幅に連動させない（px で固定）
- 影のぼかしを 4px より大きくしない（濃紺の帯の上の料金カードだけ例外）
