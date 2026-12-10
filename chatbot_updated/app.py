from flask import Flask, request, jsonify
from flask_cors import CORS
from agents_and_vector import answer_question
import os

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return "✅ MNIT Chatbot API is running! Use POST /query"

@app.route('/query', methods=['POST'])
def query():
    try:
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({'error': 'Invalid JSON body. Expected {"question": "..."}'}), 400

        question = (data.get('question') or '').strip()
        if not question:
            return jsonify({'error': 'No question provided'}), 400

        result = answer_question(question)
        # result is already a dict like: {"answer": answer}
        return jsonify(result)
    except Exception as e:
        print("[ERROR]:", str(e))
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5001))
    app.run(host='0.0.0.0', port=port)
