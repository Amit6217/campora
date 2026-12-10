# build_vector_db.py
import argparse
from rag_engine import build_vectordb

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build Chroma vector DB for Campora Chatbot")
    parser.add_argument(
        "--reset",
        action="store_true",
        help="Delete existing notes_db5 before rebuilding",
    )
    args = parser.parse_args()
    build_vectordb(reset=args.reset)
