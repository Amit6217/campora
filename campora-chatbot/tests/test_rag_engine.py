import importlib
import os
import sys
import tempfile
import types
import unittest

CHATBOT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if CHATBOT_ROOT not in sys.path:
    sys.path.insert(0, CHATBOT_ROOT)


def _install_stubs():
    dotenv_mod = types.ModuleType("dotenv")
    dotenv_mod.load_dotenv = lambda *a, **k: True
    sys.modules["dotenv"] = dotenv_mod

    lg_mod = types.ModuleType("langchain_google_genai")

    class FakeGeminiLLM:
        def __init__(self, model=None, google_api_key=None, **kw):
            self.model = model
            self.google_api_key = google_api_key

        def invoke(self, prompt):
            return types.SimpleNamespace(
                content=[
                    {"type": "thinking", "thinking": "internal"},
                    {
                        "type": "text",
                        "text": "Welcome to Campora! How can I help you?",
                        "extras": {"signature": "sig"},
                    },
                ]
            )

    class FakeGeminiEmbeddings:
        def __init__(self, model=None, google_api_key=None, **kw):
            self.model = model
            self.google_api_key = google_api_key

    lg_mod.ChatGoogleGenerativeAI = FakeGeminiLLM
    lg_mod.GoogleGenerativeAIEmbeddings = FakeGeminiEmbeddings
    sys.modules["langchain_google_genai"] = lg_mod

    lc_doc = types.ModuleType("langchain_community.document_loaders")

    class FakeTextLoader:
        def __init__(self, path, encoding="utf-8"):
            self.path = path

        def load(self):
            return [types.SimpleNamespace(page_content=f"Loaded {os.path.basename(self.path)}")]

    lc_doc.TextLoader = FakeTextLoader

    lc_vs = types.ModuleType("langchain_community.vectorstores")

    class FakeChroma:
        def __init__(self, persist_directory=None, embedding_function=None):
            self.persist_directory = persist_directory

        def add_documents(self, docs):
            self._docs = docs

        def similarity_search(self, q, k=8):
            return [types.SimpleNamespace(page_content="MNIT Jaipur Campora info")]

    lc_vs.Chroma = FakeChroma

    lc_root = types.ModuleType("langchain_community")
    lc_root.document_loaders = lc_doc
    lc_root.vectorstores = lc_vs
    sys.modules["langchain_community"] = lc_root
    sys.modules["langchain_community.document_loaders"] = lc_doc
    sys.modules["langchain_community.vectorstores"] = lc_vs

    ts_mod = types.ModuleType("langchain_text_splitters")

    class FakeSplitter:
        def __init__(self, chunk_size=900, chunk_overlap=120):
            pass

        def split_documents(self, docs):
            return docs

    ts_mod.RecursiveCharacterTextSplitter = FakeSplitter
    sys.modules["langchain_text_splitters"] = ts_mod


class TestRagEngine(unittest.TestCase):
    def setUp(self):
        self._orig_env = dict(os.environ)
        _install_stubs()
        os.environ["GEMINI_API_KEY"] = "test_gemini_key"
        import rag_engine
        self.rag = importlib.reload(rag_engine)

    def tearDown(self):
        os.environ.clear()
        os.environ.update(self._orig_env)

    def test_extract_text_handles_string_and_blocks(self):
        self.assertEqual(
            self.rag._extract_text(types.SimpleNamespace(content="Plain text")),
            "Plain text",
        )
        self.assertEqual(
            self.rag._extract_text(
                types.SimpleNamespace(
                    content=[
                        {"type": "thinking", "thinking": "hidden"},
                        {"type": "text", "text": "Hello", "extras": {"signature": "x"}},
                    ]
                )
            ),
            "Hello",
        )

    def test_missing_api_key_raises(self):
        os.environ["GEMINI_API_KEY"] = "your_gemini_api_key_here"
        os.environ.pop("GOOGLE_API_KEY", None)
        with self.assertRaises(RuntimeError):
            self.rag._get_api_key()

    def test_answer_question_rebuilds_and_replies(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            self.rag.PERSIST_DIR = os.path.join(tmpdir, "vector_db")
            self.rag.PROVIDER_MARKER = os.path.join(self.rag.PERSIST_DIR, ".provider")
            self.rag._vectordb = None
            res = self.rag.answer_question("hi")
            self.assertEqual(res, {"answer": "Welcome to Campora! How can I help you?"})
            self.assertFalse(self.rag._needs_rebuild())


if __name__ == "__main__":
    unittest.main()
