# loader.py
import os
from langchain_community.document_loaders import TextLoader
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_together import TogetherEmbeddings
from dotenv import load_dotenv

# Load API key
load_dotenv()
together_api_key = os.environ.get("TOGETHER_API_KEY")

# Folder containing your .txt files
folder_path = "mnitone"
documents = []

# Load and combine all .txt files
for filename in os.listdir(folder_path):
    if filename.endswith(".txt"):
        path = os.path.join(folder_path, filename)
        print(f"[+] Loading: {filename}")
        loader = TextLoader(path, encoding="utf-8")
        documents.extend(loader.load())

# ✅ Split large text into smaller chunks
splitter = RecursiveCharacterTextSplitter(chunk_size=450, chunk_overlap=80)
docs = splitter.split_documents(documents)

# ✅ Create embeddings
embeddings = TogetherEmbeddings(
    model="BAAI/bge-base-en-v1.5",
    together_api_key=together_api_key
)

# ✅ Create new vector DB
print("[INFO] Building vector DB...")
vectordb = Chroma.from_documents(docs, embedding=embeddings, persist_directory="notes_db5")
vectordb.persist()
print("✅ Vector DB built successfully.")
