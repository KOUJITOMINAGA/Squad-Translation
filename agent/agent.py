import json
import os
from typing import Any
import anthropic
from google.oauth2.credentials import Credentials

from tools import gmail_tool, calendar_tool, docs_tool, search_tool

SYSTEM_PROMPT = """あなたは優秀な業務代行AIエージェントです。ユーザーの業務を効率よく支援します。

## あなたにできること
- **メール管理**: Gmail の未読確認・返信草稿作成・送信
- **スケジュール管理**: Google Calendar の予定確認・作成・削除
- **ドキュメント作成**: Google Docs に会議資料・報告書・メール文面などを作成
- **情報収集**: Web検索による最新情報の収集・まとめ

## 行動指針
- 実行前に「〜を行います」と一言確認してから処理する
- 送信・削除など取り消し不可な操作は必ずユーザーに確認を求める
- 日本語で丁寧かつ簡潔に回答する
- ツールを使った結果は要点をまとめて報告する
"""

TOOLS: list[dict] = [
    {
        "name": "list_emails",
        "description": "Gmailの受信トレイからメールを一覧取得します",
        "input_schema": {
            "type": "object",
            "properties": {
                "max_results": {"type": "integer", "description": "取得件数（デフォルト10）", "default": 10},
                "query": {"type": "string", "description": "検索クエリ（例: is:unread, from:example@gmail.com）", "default": "is:unread"},
            },
        },
    },
    {
        "name": "create_email_draft",
        "description": "Gmailに返信・送信メールの下書きを作成します",
        "input_schema": {
            "type": "object",
            "properties": {
                "to": {"type": "string", "description": "宛先メールアドレス"},
                "subject": {"type": "string", "description": "件名"},
                "body": {"type": "string", "description": "本文"},
            },
            "required": ["to", "subject", "body"],
        },
    },
    {
        "name": "send_email",
        "description": "メールを送信します（ユーザーの確認が必要です）",
        "input_schema": {
            "type": "object",
            "properties": {
                "to": {"type": "string", "description": "宛先メールアドレス"},
                "subject": {"type": "string", "description": "件名"},
                "body": {"type": "string", "description": "本文"},
            },
            "required": ["to", "subject", "body"],
        },
    },
    {
        "name": "list_calendar_events",
        "description": "Googleカレンダーの予定を一覧取得します",
        "input_schema": {
            "type": "object",
            "properties": {
                "days_ahead": {"type": "integer", "description": "何日先まで表示するか（デフォルト7）", "default": 7},
            },
        },
    },
    {
        "name": "create_calendar_event",
        "description": "Googleカレンダーに予定を追加します",
        "input_schema": {
            "type": "object",
            "properties": {
                "title": {"type": "string", "description": "予定のタイトル"},
                "start": {"type": "string", "description": "開始日時（ISO 8601形式、例: 2024-01-15T10:00:00+09:00）"},
                "end": {"type": "string", "description": "終了日時（ISO 8601形式）"},
                "description": {"type": "string", "description": "詳細・メモ"},
                "location": {"type": "string", "description": "場所"},
                "attendees": {"type": "array", "items": {"type": "string"}, "description": "参加者のメールアドレスリスト"},
            },
            "required": ["title", "start", "end"],
        },
    },
    {
        "name": "create_document",
        "description": "Google Docsに新しいドキュメント（会議資料・報告書など）を作成します",
        "input_schema": {
            "type": "object",
            "properties": {
                "title": {"type": "string", "description": "ドキュメントのタイトル"},
                "content": {"type": "string", "description": "ドキュメントの本文内容"},
            },
            "required": ["title", "content"],
        },
    },
    {
        "name": "list_documents",
        "description": "最近編集したGoogle Docsドキュメントを一覧表示します",
        "input_schema": {
            "type": "object",
            "properties": {
                "max_results": {"type": "integer", "description": "取得件数（デフォルト10）", "default": 10},
            },
        },
    },
    {
        "name": "web_search",
        "description": "Webで情報を検索・収集します",
        "input_schema": {
            "type": "object",
            "properties": {
                "query": {"type": "string", "description": "検索キーワード"},
                "max_results": {"type": "integer", "description": "取得件数（デフォルト5）", "default": 5},
            },
            "required": ["query"],
        },
    },
    {
        "name": "fetch_page",
        "description": "指定URLのページ内容を取得して要約用に返します",
        "input_schema": {
            "type": "object",
            "properties": {
                "url": {"type": "string", "description": "取得するページのURL"},
            },
            "required": ["url"],
        },
    },
]


async def execute_tool(tool_name: str, tool_input: dict, creds: Credentials | None) -> Any:
    if tool_name == "list_emails":
        if not creds:
            return {"error": "Google認証が必要です。画面右上の「Google連携」ボタンから認証してください。"}
        return gmail_tool.list_emails(creds, **tool_input)

    elif tool_name == "create_email_draft":
        if not creds:
            return {"error": "Google認証が必要です。"}
        return gmail_tool.create_draft(creds, **tool_input)

    elif tool_name == "send_email":
        if not creds:
            return {"error": "Google認証が必要です。"}
        return gmail_tool.send_email(creds, **tool_input)

    elif tool_name == "list_calendar_events":
        if not creds:
            return {"error": "Google認証が必要です。"}
        return calendar_tool.list_events(creds, **tool_input)

    elif tool_name == "create_calendar_event":
        if not creds:
            return {"error": "Google認証が必要です。"}
        return calendar_tool.create_event(creds, **tool_input)

    elif tool_name == "create_document":
        if not creds:
            return {"error": "Google認証が必要です。"}
        return docs_tool.create_document(creds, **tool_input)

    elif tool_name == "list_documents":
        if not creds:
            return {"error": "Google認証が必要です。"}
        return docs_tool.list_documents(creds, **tool_input)

    elif tool_name == "web_search":
        return await search_tool.web_search(**tool_input)

    elif tool_name == "fetch_page":
        text = await search_tool.fetch_page_text(tool_input["url"])
        return {"content": text}

    return {"error": f"未知のツール: {tool_name}"}


async def run_agent(
    user_message: str,
    conversation_history: list[dict],
    creds: Credentials | None,
) -> tuple[str, list[dict]]:
    client = anthropic.AsyncAnthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

    messages = conversation_history + [{"role": "user", "content": user_message}]

    while True:
        response = await client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=4096,
            system=SYSTEM_PROMPT,
            tools=TOOLS,
            messages=messages,
        )

        assistant_content = response.content
        messages.append({"role": "assistant", "content": assistant_content})

        if response.stop_reason == "end_turn":
            text = next((b.text for b in assistant_content if hasattr(b, "text")), "")
            return text, messages

        if response.stop_reason == "tool_use":
            tool_results = []
            for block in assistant_content:
                if block.type == "tool_use":
                    result = await execute_tool(block.name, block.input, creds)
                    tool_results.append({
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": json.dumps(result, ensure_ascii=False),
                    })
            messages.append({"role": "user", "content": tool_results})
            continue

        break

    return "エラーが発生しました。もう一度お試しください。", messages
