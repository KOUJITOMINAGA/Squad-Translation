# 業務代行 AI エージェント

ブラウザから操作できる業務代行AIエージェントです。  
Gmail・Google Calendar・Google Docs と連携し、メール管理・スケジュール管理・ドキュメント作成・Web調査を代行します。

## 機能一覧

| 機能 | 内容 |
|------|------|
| 📧 メール管理 | 未読確認・返信草稿作成・送信 (Gmail) |
| 📅 スケジュール管理 | 予定確認・新規作成・削除 (Google Calendar) |
| 📄 ドキュメント作成 | 会議資料・報告書・メール文面の作成 (Google Docs) |
| 🔍 情報収集 | Web検索・ページ内容の要約 |

## セットアップ

### 1. 必要なもの

- Python 3.11 以上
- Anthropic API キー
- Google Cloud プロジェクト（OAuth 2.0 認証情報）

### 2. 依存パッケージのインストール

```bash
cd agent
pip install -r requirements.txt
```

### 3. 環境変数の設定

```bash
cp .env.example .env
```

`.env` を編集して以下を設定します：

```
ANTHROPIC_API_KEY=sk-ant-...       # Anthropic コンソールで取得
GOOGLE_CLIENT_ID=...               # Google Cloud Console で取得
GOOGLE_CLIENT_SECRET=...           # Google Cloud Console で取得
```

### 4. Google Cloud の設定

1. [Google Cloud Console](https://console.cloud.google.com/) でプロジェクトを作成
2. 以下のAPIを有効化：
   - Gmail API
   - Google Calendar API
   - Google Docs API
   - Google Drive API
3. 「認証情報」→「OAuth 2.0 クライアント ID」を作成
   - アプリケーション種別：**ウェブアプリケーション**
   - 承認済みリダイレクト URI：`http://localhost:8000/auth/callback`
4. クライアントIDとシークレットを `.env` に貼り付け

### 5. 起動

```bash
cd agent
python main.py
```

ブラウザで http://localhost:8000 を開き、サイドバーの「Google連携」ボタンから認証を完了してください。

## 使い方の例

```
未読メールを確認して

今週の予定を教えて

明日10時〜11時に「週次MTG」を追加して

先週の営業報告書をGoogle Docsに作成して

AIの最新トレンドを調べてまとめて
```

## ファイル構成

```
agent/
├── main.py              # FastAPI アプリ本体
├── agent.py             # AI エージェントのコアロジック
├── tools/
│   ├── gmail_tool.py    # Gmail 操作
│   ├── calendar_tool.py # Google Calendar 操作
│   ├── docs_tool.py     # Google Docs 操作
│   └── search_tool.py   # Web 検索
├── auth/
│   └── google_auth.py   # Google OAuth 認証
├── static/
│   └── index.html       # Web UI
├── requirements.txt
└── .env.example
```
