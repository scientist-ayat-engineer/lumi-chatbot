from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from .routes import router

ROOT = Path(__file__).resolve().parent.parent


async def invalid_request(request, exc):
    return JSONResponse({"error": "Invalid message"}, status_code=400)


def create_app():
    load_dotenv()
    app = FastAPI(title="Lumi AI")
    app.add_exception_handler(RequestValidationError, invalid_request)
    app.include_router(router)
    # Local static files. On Vercel, public/ is served by the CDN.
    app.mount("/", StaticFiles(directory=ROOT / "public", check_dir=False), name="public")
    return app
