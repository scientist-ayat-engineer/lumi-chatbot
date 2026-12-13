import logging
from pathlib import Path

from fastapi import APIRouter
from fastapi.responses import FileResponse, JSONResponse

from . import services
from .schemas import ChatRequest

router = APIRouter()
log = logging.getLogger(__name__)
INDEX = Path(__file__).resolve().parent.parent / "templates" / "index.html"


@router.get("/")
def home():
    return FileResponse(INDEX)


@router.get("/health")
def health():
    return {"status": "ok"}


@router.post("/chat")
def chat(payload: ChatRequest):
    messages = [m.model_dump() for m in payload.messages]
    try:
        answer = services.generate_response(messages)
    except Exception:
        log.exception("Groq API error")
        return JSONResponse({"error": "Unable to generate response"}, status_code=502)

    try:
        services.save_exchange(messages[-1]["content"], answer)
    except Exception:
        log.exception("Firestore save failed")
    return {"response": answer}
