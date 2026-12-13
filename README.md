<div align="center">

# ✨ Lumi AI Chatbot

**A futuristic AI chat assistant powered by FastAPI and Groq**

![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-LLM-F55036?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-Markup-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS-3D_UI-663399?style=for-the-badge&logo=css&logoColor=white)

![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Pytest](https://img.shields.io/badge/Pytest-11_tests-0A9EDC?style=for-the-badge&logo=pytest&logoColor=white)
[![CI/CD](https://img.shields.io/github/actions/workflow/status/scientist-ayat-engineer/lumi-chatbot/ci-cd.yml?branch=main&style=for-the-badge&label=CI%2FCD&logo=githubactions&logoColor=white)](https://github.com/scientistayat-engineer/lumi-chatbot/actions)

<img src="docs/screenshot.png" alt="Lumi chat interface" width="900">

[Features](#-features) • [Architecture](#-architecture) • [Quick Start](#-quick-start) • [API](#-api) • [Deployment](#-deployment) • [Author](#-author)

</div>

---

## 🌌 Overview

Lumi is a web chatbot with a space-themed interface, a FastAPI backend and replies from the Groq API. The API key stays on the server, every request is validated, and GitHub Actions tests the code before deploying it.

## 🚀 Features

| | Feature | Description |
|---|---|---|
| 🪐 | **3D interface** | Animated orb, neon rings and starfield |
| 💬 | **Chat history** | Switch between chats until the page reloads |
| 🎙️ | **Voice input** | Speak your question in supported browsers |
| 📋 | **Copy and export** | Keep one reply or a whole chat |
| ⌨️ | **Shortcuts** | `Enter` sends, `Ctrl + K` starts a new chat |
| 🛡️ | **Validation** | Pydantic checks and clear error messages |
| 🔥 | **Chat log** | Optional storage in Firestore |
| 📱 | **Responsive** | Works on desktop and mobile |

## 🧭 Architecture

```mermaid
flowchart LR
    U([👤 User]) --> F[🖥️ HTML / CSS / JS]
    F -->|POST /chat| A[⚡ FastAPI]
    A -->|messages| G[🧠 Groq API]
    G -->|reply| A
    A -.->|optional| D[(🔥 Firestore)]
    A -->|JSON| F
```

## 📁 Project Structure

```text
lumi-chatbot/
├── app.py                  # Entry point
├── lumi/
│   ├── __init__.py         # FastAPI app factory
│   ├── routes.py           # Endpoints
│   ├── schemas.py          # Request validation
│   └── services.py         # Groq and Firestore
├── templates/
│   └── index.html
├── public/
│   ├── css/                # variables, base, layout, hero, chat, animations, responsive
│   └── js/                 # main, api, ui, state, voice, effects, dom
├── tests/
│   └── test_app.py
├── docs/
│   └── screenshot.png
├── .github/workflows/
│   └── ci-cd.yml
├── requirements.txt
├── requirements-dev.txt
├── vercel.json
├── firebase.json
└── firestore.rules
```

## ⚡ Quick Start

**You need:** Python 3.12 and a [Groq API key](https://console.groq.com).

```bash
git clone https://github.com/scientistayat-engineer/lumi-chatbot.git
cd lumi-chatbot
python -m venv .venv
.venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
copy .env.example .env          # macOS/Linux: cp .env.example .env
python app.py
```

Open **http://127.0.0.1:8000**.

### 🔐 Environment variables

| Name | Required | Description |
|---|:---:|---|
| `GROQ_API_KEY` | ✅ | Your Groq key |
| `GROQ_MODEL` | ❌ | Defaults to `openai/gpt-oss-20b` |
| `FIREBASE_CREDENTIALS` | ❌ | Service account JSON on one line |

> ⚠️ Never commit `.env` or a service account file.

## 🔌 API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | Chat interface |
| `GET` | `/health` | Health check |
| `POST` | `/chat` | Get a reply |
| `GET` | `/docs` | Interactive API docs |

```json
{ "messages": [{ "role": "user", "content": "Hello!" }] }
```

The reply is `{ "response": "..." }`. A request can hold 1 to 20 messages of up to 8,000 characters each.

## 🧪 Testing

```bash
ruff check .
pytest -v
```

## 🚢 Deployment

1. Run `npx vercel link` to create the Vercel project.
2. Add the environment variables in Vercel.
3. Add `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` to GitHub Actions secrets.
4. Push to `main`. The pipeline runs **lint → test → deploy**.

For Firestore, create a database, publish `firestore.rules` and set `FIREBASE_CREDENTIALS`.

## 🗺️ Roadmap

- [ ] Reload saved chats from Firestore
- [ ] Login and rate limiting
- [ ] Streaming replies

## 👩‍💻 Author

<div align="center">

**Anushay Ayat**
*Artificial Intelligence and Data Science student at SMIT*

[![GitHub](https://img.shields.io/badge/GitHub-scientistayat--engineer-181717?style=for-the-badge&logo=github)](https://github.com/scientistayat-engineer)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Anushay_Ayat-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/anushay-ayat-adnan-7732663a7)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ayatk8503@gmail.com)

Based on a starter chatbot by [Haziqa Shakir Khan](https://github.com/haziqashakirkhan/chatbot).

⭐ **If you like Lumi, give the repo a star!**

</div>