from agents_and_vector import answer_question

if __name__ == "__main__":
    print("📌 Testing Chatbot...")
    
    while True:
        question = input("❓ Ask a question (or type 'exit'): ").strip()
        if question.lower() == "exit":
            break

        try:
            response = answer_question(question)
            print("\n🧠 Answer:\n", response["answer"], "\n")
        except Exception as e:
            print("❌ Error:", e)
