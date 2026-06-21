from googleapiclient.discovery import build
from google.oauth2.credentials import Credentials


def get_docs_service(creds: Credentials):
    return build("docs", "v1", credentials=creds)


def get_drive_service(creds: Credentials):
    return build("drive", "v3", credentials=creds)


def create_document(creds: Credentials, title: str, content: str) -> dict:
    docs_service = get_docs_service(creds)
    doc = docs_service.documents().create(body={"title": title}).execute()
    doc_id = doc["documentId"]

    requests = [{
        "insertText": {
            "location": {"index": 1},
            "text": content,
        }
    }]
    docs_service.documents().batchUpdate(documentId=doc_id, body={"requests": requests}).execute()

    return {
        "document_id": doc_id,
        "title": title,
        "url": f"https://docs.google.com/document/d/{doc_id}/edit",
        "message": f"ドキュメント「{title}」を作成しました",
    }


def read_document(creds: Credentials, document_id: str) -> dict:
    docs_service = get_docs_service(creds)
    doc = docs_service.documents().get(documentId=document_id).execute()
    title = doc.get("title", "")
    content = _extract_text(doc)
    return {"document_id": document_id, "title": title, "content": content}


def list_documents(creds: Credentials, max_results: int = 10) -> list[dict]:
    drive_service = get_drive_service(creds)
    result = drive_service.files().list(
        q="mimeType='application/vnd.google-apps.document'",
        pageSize=max_results,
        fields="files(id, name, modifiedTime, webViewLink)",
        orderBy="modifiedTime desc",
    ).execute()
    return [
        {
            "id": f["id"],
            "name": f["name"],
            "modified": f.get("modifiedTime", ""),
            "url": f.get("webViewLink", ""),
        }
        for f in result.get("files", [])
    ]


def _extract_text(doc: dict) -> str:
    text_parts = []
    for elem in doc.get("body", {}).get("content", []):
        for pe in elem.get("paragraph", {}).get("elements", []):
            text_parts.append(pe.get("textRun", {}).get("content", ""))
    return "".join(text_parts)
