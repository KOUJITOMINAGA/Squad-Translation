# SAT-CAT/JP — 衛星コンポーネント・カタログ 日本語版

衛星コンポーネントを日本語で「探し、比べ、選ぶ」ための静的Webカタログです。
サーバ・データベース・ログイン不要で、このフォルダをそのまま静的ホスティングに置くだけで動作します。

> **免責**: 本サイトは社内検討用のリファレンスカタログです。掲載スペック・価格帯はすべて参考値であり、正式な仕様は各メーカーの最新データシートをご確認ください。

---

## 1. 構成

```
satcat-jp/
├── index.html            トップ(検索ヒーロー・統計・サブシステム一覧)
├── catalog.html          カタログ検索(ファセット検索・比較・CSV)
├── designer.html         ミッションデザイナ(質量・電力バジェット集計)
├── vendors.html          ベンダーディレクトリ
├── calc.html             計算ツール(軌道・ΔV・推進薬・FSPL)
├── 404.html              Not Foundページ(GitHub Pages対応)
├── robots.txt            社内利用前提でクロール拒否(Disallow: /)に設定済み
├── assets/
│   ├── style.css         全スタイル(印刷用スタイル含む)
│   ├── catalog-data.js   コンポーネントデータ(★編集はここ)
│   ├── app.js            カタログ検索・比較・RFQ・CSV・URL同期
│   ├── designer.js       ミッションデザイナ
│   ├── vendors.js        ベンダーディレクトリ生成
│   ├── art.js            種別別SVGサムネイル生成
│   ├── favicon.svg
│   └── icons/            PNGファビコン・Apple touch icon・OGP共有画像
└── tools/
    └── build-single.py   単一ファイル版のビルドスクリプト
```

## 2. ローカルでの利用

- **PC**: `index.html` をブラウザで開くだけで全機能が動作します。
- **iPhone/iPad**: `file://` の制約があるため、単一ファイル版(後述)を「Documents by Readdle」等で開くか、下記の方法で公開してSafariからアクセスするのが確実です。
- 補足: `file://` で開いた場合、検索条件のURL同期(アドレスバーへの反映)のみ自動的に無効化されます。ホスティング公開時は有効です。

## 3. 公開方法A: 社内サーバ・社内ネットワーク(推奨)

社内限定で使うことを前提にした構成です(`robots.txt` はクロール拒否、各ページに `noindex` を設定済み)。

1. `satcat-jp` フォルダ一式を社内のファイルサーバ / イントラWebサーバ / 社内Wikiの添付領域などに配置
2. 任意の静的ファイルサーバで配信(例: `python3 -m http.server` や Nginx の `root` 指定、社内の共有ドライブ経由の `file://` アクセスでも可)
3. 社内ネットワーク・VPN経由でのみアクセスできる場所に置き、外部公開はしないことを推奨します

外部のインターネットからアクセス可能な場所に置く場合は、社内限定であっても
アクセス制限(IP制限・BASIC認証など)を別途かけることを検討してください。

## 4. 公開方法B: Netlify Drop / GitHub Pages(社外と共有したい場合)

社外の協力会社などと共有する目的で一時的に公開したい場合の手段です。
この場合、`robots.txt` の `Disallow: /` と各ページの `noindex` を外さないと検索エンジンには載りませんが、
URLを知っている人は誰でも閲覧できる点に注意してください。

**Netlify Drop(最速・アカウント任意)**
1. ブラウザで `https://app.netlify.com/drop` を開く
2. `satcat-jp` フォルダを**フォルダごと**ドラッグ&ドロップ
3. 数十秒でURL(`https://～.netlify.app`)が発行される

**GitHub Pages(無料・URL固定)**
1. GitHubで新規リポジトリを作成(社外秘データを含む場合はPrivateを推奨)
2. `satcat-jp` フォルダの**中身一式**をリポジトリ直下にアップロード
   (`index.html` がリポジトリのルートに来るようにする)
3. リポジトリの **Settings → Pages** を開く
4. **Source: Deploy from a branch / Branch: main / フォルダ: /(root)** を選択して Save
5. 数分後 `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開される

更新はファイルを差し替えてコミットするだけです。

## 5. 単一ファイル版のビルド

CSS・データ・JSをすべて1つのHTMLに埋め込んだ配布用ファイルを生成できます
(AirDrop・メール添付・チャット共有に便利)。

```bash
# satcat-jpフォルダの1つ上の階層で実行
python3 satcat-jp/tools/build-single.py
# → satcatalog-jp-single.html が生成される
```

Python 3 のみで動作し、外部ライブラリは不要です。

## 6. データの追加・編集(catalog-data.js)

`assets/catalog-data.js` の `COMPONENTS` 配列にオブジェクトを追加するだけで、
カタログ・検索・比較・デザイナ・ベンダー・統計のすべてに自動反映されます。

### フィールド仕様

| フィールド | 型 | 必須 | 説明 |
|---|---|---|---|
| `id` | string | ✔ | 一意なID(英数字とハイフン。例: `rw-sinclair-003`) |
| `sub` | string | ✔ | サブシステムキー: `adcs` `cdh` `comm` `prop` `power` `mech` `payload` `bus` `gse` |
| `type` | string | ✔ | 種別名(例: `リアクションホイール`)。新しい種別も自由に追加可 |
| `name` | string | ✔ | 製品名 |
| `maker` | string | ✔ | メーカー名(ベンダーディレクトリに自動集計) |
| `region` | string | ✔ | `jp`(日本)/ `na`(北米)/ `eu`(欧州ほか) |
| `mass` | number/null | ✔ | 質量[g]。不明・非該当は `null`(パラメトリック絞り込み時は除外される) |
| `power` | number/null | ✔ | 消費電力[W]。不明・非該当は `null` |
| `trl` | number | ✔ | 技術成熟度 1〜9 |
| `price` | string | ✔ | 価格帯の目安: `低` / `中` / `高` |
| `heritage` | string | ✔ | 実績の一言説明 |
| `desc` | string | ✔ | 概要(1〜2文) |
| `specs` | array | ✔ | `[["項目","値"], ...]` 形式の主要スペック(2〜4行推奨) |
| `link` | string | 任意 | 検証済みの公式製品ページURL。設定すると詳細モーダルに「公式ページ・製品写真 ↗」ボタンが表示される |

### 記入例

```js
{ id:"rw-example-01", sub:"adcs", type:"リアクションホイール",
  name:"RW-EX 小型リアクションホイール", maker:"Example Space", region:"eu",
  mass:250, power:1.5, trl:8, price:"中",
  heritage:"複数の小型衛星で飛行実績",
  desc:"小型衛星向けのリアクションホイール。",
  specs:[["角運動量","0.05 N·m·s"],["最大トルク","5 mN·m"]] },
```

### 新しいサブシステムを追加する場合

`SUBSYSTEMS` にキーを追加します。`budget: false` を付けると
ミッションデザイナの質量集計から除外されます(GSEで使用)。

```js
gse: { label: "地上支援装置", en: "GSE", desc: "...", budget: false }
```

### 種別アイコンについて

`assets/art.js` の `RULES` が種別名のキーワードからアイコンを自動選択します。
新種別が既存キーワードに一致しない場合は汎用アイコン(構体)になります。
専用アイコンにしたい場合は `ART` に描画を追加し `RULES` にキーワードを足してください。

## 7. カスタマイズ

- **配色**: `assets/style.css` 冒頭の `:root` のCSS変数(`--gold` 等)を変更
- **アニメーション**: OSの「視差効果を減らす」設定で自動停止します(`prefers-reduced-motion` 対応)
- **印刷**: そのままブラウザの印刷機能でライトテーマの資料として出力できます
- **ファビコン・共有画像**: `assets/icons/` にPNGファビコン・Apple touch icon・Slack/Teams等のリンクプレビュー用OGP画像(`og-image.png`)を同梱。差し替える場合は同名・同サイズで上書きしてください
- **検索エンジンへの公開可否**: 既定では社内限定を想定し `robots.txt` を `Disallow: /`、各ページの `<meta name="robots">` を `noindex, nofollow` にしています。外部公開して検索にも載せたい場合は、両方を削除・変更してください

## 8. 機能一覧

- ファセット検索(サブシステム / 種別 / 地域 / TRL9 / 質量・消費電力上限 / キーワード)
- 検索条件のURL同期(検索結果をURLで共有可能)
- 最大3件の並列比較 + 最良値ハイライト
- 比較表・検索結果のCSVエクスポート(Excel対応・UTF-8 BOM付き)
- 製品詳細のRFQ(見積依頼)文面ジェネレータ + データシート検索リンク
- ミッションデザイナ(質量・電力・TRLバジェット集計、構成URL共有)
- ベンダーディレクトリ(国産優先ソート)
- 種別別SVGサムネイル・アニメーションヒーロー(全ベクター・画像ファイル不使用)
