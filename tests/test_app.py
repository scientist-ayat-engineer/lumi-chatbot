import pytest
from fastapi.testclient import TestClient

from lumi import create_app, services


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setattr(services, "generate_response", lambda messages: "Hi there")
    app = create_app()
    monkeypatch.delenv("FIREBASE_CREDENTIALS", raising=False)
    return TestClient(app)


def ask(client, content="Hello", role="user", count=1):
    return client.post("/chat", json={"messages": [{"role": role, "content": content}] * count})


@pytest.mark.parametrize("path", ["/", "/health", "/css/layout.css", "/js/main.js"])
def test_pages_and_assets(client, path):
    assert client.get(path).status_code == 200


def test_chat_success(client):
    assert ask(client).json() == {"response": "Hi there"}


@pytest.mark.parametrize(
    "kwargs", [{"count": 0}, {"count": 21}, {"role": "system"}, {"content": " "}]
)
def test_chat_rejects_bad_input(client, kwargs):
    assert ask(client, **kwargs).status_code == 400


def test_non_object_body(client):
    assert client.post("/chat", json=[1]).status_code == 400


def test_groq_failure(client, monkeypatch):
    def boom(messages):
        raise RuntimeError("down")

    monkeypatch.setattr(services, "generate_response", boom)
    assert ask(client).status_code == 502
