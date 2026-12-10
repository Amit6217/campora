import os
import shutil
import threading
import time
from dotenv import load_dotenv
from langchain_community.document_loaders import TextLoader
from langchain_community.vectorstores import Chroma
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings

try:
    from langchain_text_splitters import RecursiveCharacterTextSplitter
except ImportError:
    from langchain.text_splitter import RecursiveCharacterTextSplitter

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
KNOWLEDGE_BASE_DIR = os.path.join(BASE_DIR, "knowledge_base")
PERSIST_DIR = os.path.join(BASE_DIR, "vector_db")
PROVIDER_MARKER = os.path.join(PERSIST_DIR, ".provider")
EMBEDDING_MODEL = os.environ.get("GEMINI_EMBEDDING_MODEL", "gemini-embedding-001").strip()
CHAT_MODEL = os.environ.get("GEMINI_CHAT_MODEL", "gemini-3.5-flash-lite").strip()
EXPECTED_PROVIDER = f"gemini:{EMBEDDING_MODEL}"

# ✅ Load Gemini API key from campora-chatbot/.env (supports GEMINI_API_KEY or GOOGLE_API_KEY)
load_dotenv(os.path.join(BASE_DIR, ".env"))

_init_lock = threading.RLock()
_llm = None
_embeddings = None
_vectordb = None


def _get_api_key():
    api_key = (
        os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or ""
    ).strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        raise RuntimeError(
            "GEMINI_API_KEY is missing! Get a free key from Google AI Studio and add it to campora-chatbot/.env."
        )
    return api_key


def get_llm():
    global _llm
    if _llm is None:
        with _init_lock:
            if _llm is None:
                _llm = ChatGoogleGenerativeAI(
                    model=CHAT_MODEL,
                    google_api_key=_get_api_key(),
                )
    return _llm


def get_embeddings():
    global _embeddings
    if _embeddings is None:
        with _init_lock:
            if _embeddings is None:
                _embeddings = GoogleGenerativeAIEmbeddings(
                    model=EMBEDDING_MODEL,
                    google_api_key=_get_api_key(),
                )
    return _embeddings


def build_vectordb(reset=False):
    """Build (or rebuild) the Chroma vector DB from knowledge_base/*.txt using Gemini embeddings."""
    with _init_lock:
        if reset and os.path.exists(PERSIST_DIR):
            print(f"[INFO] Removing old vector DB at {PERSIST_DIR}...")
            shutil.rmtree(PERSIST_DIR)

        documents = []
        for filename in sorted(os.listdir(KNOWLEDGE_BASE_DIR)):
            if filename.endswith(".txt"):
                path = os.path.join(KNOWLEDGE_BASE_DIR, filename)
                print(f"[+] Loading: {filename}")
                loader = TextLoader(path, encoding="utf-8")
                documents.extend(loader.load())

        splitter = RecursiveCharacterTextSplitter(chunk_size=900, chunk_overlap=120)
        docs = splitter.split_documents(documents)

        print(f"[INFO] Building Gemini vector DB ({len(docs)} chunks)...")
        db = Chroma(
            persist_directory=PERSIST_DIR,
            embedding_function=get_embeddings(),
        )

        # Batch inserts and retry on 429 rate limits (Gemini Free Tier = 100 embed items/min)
        batch_size = 40
        for start in range(0, len(docs), batch_size):
            batch = docs[start : start + batch_size]
            for attempt in range(4):
                try:
                    db.add_documents(batch)
                    break
                except Exception as exc:
                    if "429" in str(exc) or "RESOURCE_EXHAUSTED" in str(exc):
                        wait_s = 45 if attempt == 0 else 60
                        print(f"[WARN] Gemini embed rate limit hit; retrying in {wait_s}s...")
                        time.sleep(wait_s)
                    else:
                        raise

        os.makedirs(PERSIST_DIR, exist_ok=True)
        with open(PROVIDER_MARKER, "w", encoding="utf-8") as f:
            f.write(EXPECTED_PROVIDER)

        print("✅ Vector DB built successfully.")
        return db


def _needs_rebuild():
    if not os.path.exists(PERSIST_DIR) or not os.path.exists(PROVIDER_MARKER):
        return True
    try:
        with open(PROVIDER_MARKER, "r", encoding="utf-8") as f:
            return f.read().strip() != EXPECTED_PROVIDER
    except OSError:
        return True


def load_vectordb():
    global _vectordb
    if _vectordb is None:
        with _init_lock:
            if _vectordb is None:
                if _needs_rebuild():
                    print("[INFO] Vector DB missing or built with older embeddings; rebuilding for Gemini...")
                    _vectordb = build_vectordb(reset=True)
                else:
                    print(f"[INFO] Loading vector DB from {PERSIST_DIR}...")
                    _vectordb = Chroma(
                        persist_directory=PERSIST_DIR,
                        embedding_function=get_embeddings(),
                    )
    return _vectordb


def _extract_text(response):
    """Extract clean plain text from LangChain/Gemini string or multi-part block responses."""
    content = getattr(response, "content", response)
    if isinstance(content, str):
        return content.strip()
    if isinstance(content, list):
        parts = []
        for block in content:
            if isinstance(block, str):
                parts.append(block)
            elif isinstance(block, dict):
                if block.get("type") in (None, "text") and "text" in block:
                    parts.append(str(block["text"]))
        if parts:
            return "\n".join(parts).strip()
    text_attr = getattr(response, "text", None)
    if isinstance(text_attr, str) and text_attr.strip():
        return text_attr.strip()
    return str(content).strip()


# ✅ Main function: answer question briefly & directly
def answer_question(question):
    vectordb = load_vectordb()
    docs = vectordb.similarity_search(question, k=8)
    context = "\n\n".join(doc.page_content for doc in docs)

    prompt = (
        f"You are an academic assistant. "
        f"Context:\n{context}\n\n"
        f"Question: {question}\n"
        "Give a clear, short, direct answer in English (3-4 sentences). "
        "Don't hallucinate. "
        "If the user sends a short greeting (hi/hello/hey/namaste), always respond with: "
        "'Welcome to Campora! How can I help you?' Do not philosophize."
    )

    print("[INFO] Asking Gemini LLM...")
    response = get_llm().invoke(prompt)
    return {"answer": _extract_text(response)}
