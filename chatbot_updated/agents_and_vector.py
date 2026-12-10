import os
from dotenv import load_dotenv
from langchain_together import ChatTogether, TogetherEmbeddings
from langchain_community.vectorstores import Chroma

# ✅ Load Together API key
load_dotenv()
together_api_key = os.environ.get("TOGETHER_API_KEY")
if not together_api_key:
    raise RuntimeError("TOGETHER_API_KEY missing!")

# ✅ Setup Together LLM (use small fast instruct model)
llm = ChatTogether(
    model="lgai/exaone-3-5-32b-instruct",  # or any small instruct model you like
    together_api_key=together_api_key,
    verbose=True
)

# ✅ Setup embeddings & vector DB
embeddings = TogetherEmbeddings(
    model="BAAI/bge-base-en-v1.5",
    together_api_key=together_api_key
)

_vectordb = None
def load_vectordb():
    global _vectordb
    if _vectordb is None:
        print("[INFO] Loading vector DB...")
        _vectordb = Chroma(
            persist_directory="notes_db5",
            embedding_function=embeddings
        )
    return _vectordb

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
        "If the question is 'hi', reply: 'Welcome to Campora!"
        "If the user sends a short greeting (hi/hello/hey/namaste), always respond with the standard Campora welcome and (how can i help you?). Do not philosophize."
    )

    print("[INFO] Asking LLM...")
    response = llm.invoke(prompt)
    return {"answer": response.content.strip()}
