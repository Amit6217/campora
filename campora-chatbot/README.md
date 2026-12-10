# Campora Chatbot (`campora-chatbot`)

Python/Flask RAG (Retrieval-Augmented Generation) microservice powering **Genie**, the Campora AI assistant. It uses **Google Gemini** (`gemini-3.5-flash-lite` for chat + `gemini-embedding-001` for embeddings) and **ChromaDB** over curated MNIT Jaipur and Campora knowledge base documents.

---

## Directory Structure

```text
campora-chatbot/
├── knowledge_base/
│   ├── about_mnit_clean.txt         # MNIT Jaipur campus & general info
│   ├── campora_rag_clean.txt        # Campora features & platform FAQs
│   ├── freshers_faq_rag_clean.txt   # Freshers guide FAQs
│   └── other_faqs_rag_clean.txt     # Additional student FAQs
├── tests/
│   └── test_rag_engine.py           # Offline unit tests for RAG engine & text extraction
├── vector_db/                       # Auto-generated local ChromaDB store (gitignored)
├── app.py                           # Flask HTTP server (GET /, POST /query)
├── rag_engine.py                    # Gemini LLM + Embeddings + ChromaDB retrieval & rebuild logic
├── build_vector_db.py               # CLI script to manually rebuild vector_db/
├── cli_chat.py                      # Interactive terminal chat tester
├── Procfile                         # Production gunicorn start command
├── requirements.txt
└── .env.example
```

---

## Environment Variables

Copy `.env.example` to `.env`:

```env
PORT=5001
GEMINI_API_KEY=your_gemini_api_key_here
```

Optional overrides:
- `GEMINI_CHAT_MODEL` (defaults to `gemini-3.5-flash-lite`)
- `GEMINI_EMBEDDING_MODEL` (defaults to `gemini-embedding-001`)
- `GOOGLE_API_KEY` is also accepted as an alias for `GEMINI_API_KEY`.

---

## Setup & Running Locally (Windows / Linux / macOS)

```powershell
cd campora-chatbot
python -m venv venv
.\venv\Scripts\Activate.ps1    # Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
```

Build the vector database once (recommended) and start the server:

```powershell
python build_vector_db.py --reset
python app.py
```

- Listens on `http://0.0.0.0:5001` by default (so it does not conflict with `campora-backend` on port `5000`).
- If `vector_db/` is missing or built with a different embedding provider, `rag_engine.py` automatically rebuilds it from `knowledge_base/*.txt` on the first query.
- To chat interactively in the terminal without starting Flask:
  ```powershell
  python cli_chat.py
  ```
- To run unit tests:
  ```powershell
  python -m unittest discover -s tests -v
  ```

---

## HTTP API

### `GET /`
Health check returning `200 OK`:
```text
✅ MNIT Chatbot API is running! Use POST /query
```

### `POST /query`
Request body (`application/json`):
```json
{
  "question": "What is Uphaar on Campora?"
}
```

Success response (`200 OK`):
```json
{
  "answer": "..."
}
```

Error responses:
- `400 Bad Request`: Missing or invalid JSON / empty `question`
- `500 Internal Server Error`: `{ "error": "..." }`

---

## Updating the Knowledge Base

1. Add or edit `.txt` files inside [`knowledge_base/`](./knowledge_base).
2. Rebuild the ChromaDB index cleanly:
   ```powershell
   python build_vector_db.py --reset
   ```
   *(Uses `chunk_size=900, chunk_overlap=120` with batched inserts and automatic `429` retry to stay within Gemini Free Tier embedding limits.)*

---

## Production

`Procfile`:
```text
web: gunicorn app:app --workers 2 --timeout 60
```
*(Note: `gunicorn` is POSIX-only; use `python app.py` on Windows.)*
