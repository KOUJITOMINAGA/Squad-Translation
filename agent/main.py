import os
import uuid
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import HTMLResponse, RedirectResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

load_dotenv()

from agent import run_agent
from auth.google_auth import get_google_credentials, create_oauth_flow, save_credentials_from_flow

app = FastAPI(title="業務代行AIエージェント")

# 会話履歴をセッションごとに管理（本番ではRedis等を使用）
_sessions: dict[str, list[dict]] = {}

STATIC_DIR = Path(__file__).parent / "static"
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


class ChatRequest(BaseModel):
    message: str
    session_id: str


@app.get("/", response_class=HTMLResponse)
async def index():
    html_path = STATIC_DIR / "index.html"
    return HTMLResponse(html_path.read_text(encoding="utf-8"))


@app.post("/api/chat")
async def chat(req: ChatRequest):
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="メッセージが空です")

    history = _sessions.get(req.session_id, [])
    creds = get_google_credentials()

    try:
        reply, updated_history = await run_agent(req.message, history, creds)
        _sessions[req.session_id] = updated_history[-40:]  # 直近20往復を保持
        return {"reply": reply, "google_connected": creds is not None}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/status")
async def status():
    creds = get_google_credentials()
    return {"google_connected": creds is not None}


@app.get("/api/new-session")
async def new_session():
    session_id = str(uuid.uuid4())
    _sessions[session_id] = []
    return {"session_id": session_id}


@app.get("/auth/google")
async def auth_google():
    if not os.environ.get("GOOGLE_CLIENT_ID"):
        return JSONResponse(
            status_code=503,
            content={"error": ".env に GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET を設定してください"}
        )
    flow = create_oauth_flow()
    auth_url, _ = flow.authorization_url(prompt="consent", access_type="offline")
    return RedirectResponse(auth_url)


@app.get("/auth/callback")
async def auth_callback(request: Request):
    code = request.query_params.get("code")
    if not code:
        raise HTTPException(status_code=400, detail="認証コードがありません")
    flow = create_oauth_flow()
    save_credentials_from_flow(flow, code)
    return RedirectResponse("/?auth=success")


if __name__ == "__main__":
    import uvicorn
    host = os.environ.get("APP_HOST", "0.0.0.0")
    port = int(os.environ.get("APP_PORT", "8000"))
    uvicorn.run("main:app", host=host, port=port, reload=True)
