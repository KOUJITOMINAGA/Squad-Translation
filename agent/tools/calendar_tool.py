from datetime import datetime, timedelta, timezone
from googleapiclient.discovery import build
from google.oauth2.credentials import Credentials


def get_calendar_service(creds: Credentials):
    return build("calendar", "v3", credentials=creds)


def list_events(creds: Credentials, days_ahead: int = 7) -> list[dict]:
    service = get_calendar_service(creds)
    now = datetime.now(timezone.utc)
    end = now + timedelta(days=days_ahead)
    result = service.events().list(
        calendarId="primary",
        timeMin=now.isoformat(),
        timeMax=end.isoformat(),
        singleEvents=True,
        orderBy="startTime",
        maxResults=20,
    ).execute()
    events = []
    for item in result.get("items", []):
        start = item["start"].get("dateTime", item["start"].get("date"))
        end_time = item["end"].get("dateTime", item["end"].get("date"))
        events.append({
            "id": item["id"],
            "title": item.get("summary", "(タイトルなし)"),
            "start": start,
            "end": end_time,
            "location": item.get("location", ""),
            "description": item.get("description", ""),
            "attendees": [a.get("email") for a in item.get("attendees", [])],
        })
    return events


def create_event(
    creds: Credentials,
    title: str,
    start: str,
    end: str,
    description: str = "",
    location: str = "",
    attendees: list[str] | None = None,
) -> dict:
    service = get_calendar_service(creds)
    event_body: dict = {
        "summary": title,
        "description": description,
        "location": location,
        "start": {"dateTime": start, "timeZone": "Asia/Tokyo"},
        "end": {"dateTime": end, "timeZone": "Asia/Tokyo"},
    }
    if attendees:
        event_body["attendees"] = [{"email": e} for e in attendees]

    created = service.events().insert(calendarId="primary", body=event_body).execute()
    return {"event_id": created["id"], "link": created.get("htmlLink", ""), "message": "予定を作成しました"}


def delete_event(creds: Credentials, event_id: str) -> dict:
    service = get_calendar_service(creds)
    service.events().delete(calendarId="primary", eventId=event_id).execute()
    return {"message": "予定を削除しました"}
