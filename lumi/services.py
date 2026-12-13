"""External services: Groq (replies) and Firestore (optional chat log)."""
import json
import os

from groq import Groq

DEFAULT_MODEL = "openai/gpt-oss-20b"
SYSTEM_PROMPT = "You are Lumi, a helpful AI assistant. Reply in simple Markdown."


def generate_response(messages):
    client = Groq(api_key=os.environ.get("GROQ_API_KEY"), timeout=30)
    completion = client.chat.completions.create(
        model=os.environ.get("GROQ_MODEL") or DEFAULT_MODEL,
        messages=[{"role": "system", "content": SYSTEM_PROMPT}, *messages],
    )
    return completion.choices[0].message.content


def save_exchange(question, answer):
    """Does nothing unless FIREBASE_CREDENTIALS (service account JSON) is set."""
    raw = os.environ.get("FIREBASE_CREDENTIALS")
    if not raw:
        return
    import firebase_admin
    from firebase_admin import credentials, firestore

    if not firebase_admin._apps:
        firebase_admin.initialize_app(credentials.Certificate(json.loads(raw)))
    firestore.client().collection("chats").add(
        {"question": question, "answer": answer, "created": firestore.SERVER_TIMESTAMP}
    )