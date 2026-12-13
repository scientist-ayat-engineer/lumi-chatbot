"""Entry point used locally and by Vercel."""
from lumi import create_app

app = create_app()

if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app:app", reload=True)
