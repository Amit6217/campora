# Contributing to Campora

Thank you for your interest in contributing to **Campora**! Every contribution—bug fixes, UI improvements, documentation updates, or new features—helps make MNIT Jaipur's student platform better.

---

## Ways to Contribute

- **Report bugs** using the Bug Report issue template.
- **Suggest enhancements** using the Feature Request issue template.
- **Pick up starter tasks** labeled `good first issue` or `help wanted`.
- **Improve documentation** in the root or service READMEs, or add MNIT knowledge base entries in `campora-chatbot/knowledge_base/`.

---

## Development Workflow

1. **Fork** the repository on GitHub and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/campora.git
   cd campora
   ```
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/short-description
   ```
3. **Set up only the services you need** (see [`README.md`](./README.md)):
   - Copy `.env.example` to `.env` in each folder you run.
   - For local backend development without production data, run `npm run seed` inside `campora-backend/` against a local MongoDB instance.
4. **Keep changes focused**:
   - Keep frontend, backend, and chatbot changes cleanly separated in their respective folders.
   - Do not modify unrelated files or commit formatting-only noise.
5. **Run verification checks before opening a PR**:
   - **Frontend**: `cd campora-frontend && CI=true npm run build`
   - **Backend**: `cd campora-backend && npm test`
   - **Chatbot**: `cd campora-chatbot && python -m unittest discover tests`
6. **Commit & Push** with clear commit messages (e.g. `fix: handle empty cart quantity`, `feat: add 2026 admission year`), then open a Pull Request against `main`.

---

## Security & Hygiene Rules

- **Never commit `.env` files**, API keys, MongoDB URIs, JWT secrets, or personal phone numbers/emails.
- **Never commit** `node_modules/`, `venv/`, `campora-frontend/build/`, or `campora-chatbot/vector_db/`.
- Any changes to authentication (`campora-backend/routes/auth.js`), authorization middleware (`campora-backend/middleware/`), dependencies, or CI workflows require maintainer review.
