import base64
import email as email_lib
from googleapiclient.discovery import build
from google.oauth2.credentials import Credentials


def get_gmail_service(creds: Credentials):
    return build("gmail", "v1", credentials=creds)


def list_emails(creds: Credentials, max_results: int = 10, query: str = "is:unread") -> list[dict]:
    service = get_gmail_service(creds)
    result = service.users().messages().list(userId="me", maxResults=max_results, q=query).execute()
    messages = result.get("messages", [])
    emails = []
    for msg in messages:
        detail = service.users().messages().get(userId="me", id=msg["id"], format="full").execute()
        headers = {h["name"]: h["value"] for h in detail["payload"].get("headers", [])}
        body = _extract_body(detail["payload"])
        emails.append({
            "id": msg["id"],
            "subject": headers.get("Subject", "(件名なし)"),
            "from": headers.get("From", ""),
            "date": headers.get("Date", ""),
            "snippet": detail.get("snippet", ""),
            "body": body[:2000],
        })
    return emails


def create_draft(creds: Credentials, to: str, subject: str, body: str) -> dict:
    service = get_gmail_service(creds)
    message_text = f"To: {to}\nSubject: {subject}\n\n{body}"
    encoded = base64.urlsafe_b64encode(message_text.encode("utf-8")).decode("utf-8")
    draft = service.users().drafts().create(
        userId="me",
        body={"message": {"raw": encoded}}
    ).execute()
    return {"draft_id": draft["id"], "message": "下書きを作成しました"}


def send_email(creds: Credentials, to: str, subject: str, body: str) -> dict:
    service = get_gmail_service(creds)
    message_text = f"To: {to}\nSubject: {subject}\n\n{body}"
    encoded = base64.urlsafe_b64encode(message_text.encode("utf-8")).decode("utf-8")
    sent = service.users().messages().send(
        userId="me",
        body={"raw": encoded}
    ).execute()
    return {"message_id": sent["id"], "message": "メールを送信しました"}


def _extract_body(payload: dict) -> str:
    if payload.get("body", {}).get("data"):
        return base64.urlsafe_b64decode(payload["body"]["data"]).decode("utf-8", errors="replace")
    for part in payload.get("parts", []):
        if part.get("mimeType") == "text/plain" and part.get("body", {}).get("data"):
            return base64.urlsafe_b64decode(part["body"]["data"]).decode("utf-8", errors="replace")
    return ""
