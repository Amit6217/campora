# Campora — MNIT Jaipur Student Hub

Campora is an open-source, full-stack campus platform built for **MNIT Jaipur** students. It brings academic resources, a student marketplace, a campus essentials shop, a student freelancing hub, a freshers guide, clubs directory, and an AI campus assistant (**Genie**) into a single unified application.

---

## Features

- **Academic Library (`/library`)**: Department- and semester-wise notes & previous-year question papers.
- **Uphaar Campus Shop (`/shop`, `/cart`)**: Browse hostel essentials, manage cart, and place orders with WhatsApp checkout & delivery fee logic.
- **Student Marketplace (`/marketplace`)**: Buy/sell used items (`resell`), rent books (`book-rentals`), and browse official campus merchandise (`our-products`) with Cloudinary image uploads.
- **Campus Freelance (`/freelancer`)**: Discover approved student freelancers by skill category and submit new freelancer applications for admin approval.
- **Freshers Zone & Clubs (`/freshersguide`, `/clubs`)**: Campus survival guide, nearby Jaipur spots, and MNIT cultural/technical/sports clubs directory.
- **Genie AI Chatbot**: Floating RAG assistant powered by **Google Gemini** (`gemini-3.5-flash-lite` + `gemini-embedding-001`) and **ChromaDB** answering MNIT and Campora questions.
- **Admin & Shop Owner Dashboards (`/admin/*`, `/admin/shop`)**: Manage users, marketplace listings, pending freelancer approvals, shop inventory, and orders.

---

## Architecture

```text
┌─────────────────────────────┐
│      campora-frontend       │  React 19 SPA (http://localhost:3000)
└──────────────┬──────────────┘
               │ HTTP + HTTP-only JWT Cookie (credentials: include)
               ▼
┌─────────────────────────────┐
│       campora-backend       │  Node.js / Express REST API (http://localhost:5000)
│  Auth · Shop · Market · Bot │  MongoDB Atlas · Cloudinary · SendGrid / SMTP
└──────────────┬──────────────┘
               │ POST /query { question } -> { answer }
               ▼
┌─────────────────────────────┐
│       campora-chatbot       │  Python / Flask RAG Service (http://localhost:5001)
│  Gemini + Chroma Vector DB  │  knowledge_base/*.txt -> vector_db/
└─────────────────────────────┘
```

---

## Repository Structure

```text
campora/
├── campora-backend/     # Express REST API, MongoDB models, auth, uploads, bot proxy
├── campora-frontend/    # React client, contexts, user pages, admin dashboards, Genie UI
├── campora-chatbot/     # Flask RAG microservice, knowledge base, ChromaDB ingestion
├── .gitignore           # Root ignore rules (.env, node_modules, venv, build, vector_db)
├── LICENSE              # MIT License
└── README.md            # Project overview & local setup guide
```

See each service's dedicated README for detailed APIs, routes, and architecture:
- [`campora-backend/README.md`](./campora-backend/README.md)
- [`campora-frontend/README.md`](./campora-frontend/README.md)
- [`campora-chatbot/README.md`](./campora-chatbot/README.md)

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js** v18+ and **npm**
- **Python** 3.11+ (3.11 or 3.12 recommended for `chromadb` wheel support on Windows)
- **MongoDB** URI (MongoDB Atlas or local MongoDB)
- **Google Gemini API Key** from [Google AI Studio](https://aistudio.google.com/apikey) (`GEMINI_API_KEY`)
- **Cloudinary** account (for marketplace & shop image uploads)
- **Google OAuth Client ID** (for Google Sign-In)
- **Email Provider** (optional for local UI testing): `SENDGRID_API_KEY` or Gmail SMTP (`EMAIL_USER` / `EMAIL_PASS`)

---

### 1. Configure Environment Files

Copy each `.env.example` to `.env` inside its folder and fill in your credentials:

```powershell
Copy-Item campora-backend\.env.example  campora-backend\.env
Copy-Item campora-frontend\.env.example campora-frontend\.env
Copy-Item campora-chatbot\.env.example  campora-chatbot\.env
```

Minimum local values:
- `campora-backend/.env`: `PORT=5000`, `NODE_ENV=development`, `CORS_ORIGIN=http://localhost:3000`, `CHAT_BOT=http://localhost:5001/query`, plus `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `GOOGLE_CLIENT_ID`
- `campora-frontend/.env`: `REACT_APP_BACKEND_URL=http://localhost:5000`, `REACT_APP_GOOGLE_CLIENT_ID=<same Google Client ID>`
- `campora-chatbot/.env`: `PORT=5001`, `GEMINI_API_KEY=<your Gemini key>`

---

### 2. Install Dependencies

**Chatbot (`campora-chatbot`):**
```powershell
cd campora-chatbot
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

**Backend (`campora-backend`) & Frontend (`campora-frontend`):**
```powershell
cd campora-backend
npm install

cd ..\campora-frontend
npm install
```

---

### 3. Run All Three Services

Open **3 separate terminals** from the repository root:

**Terminal 1 — Chatbot (`:5001`)**
```powershell
cd campora-chatbot
.\venv\Scripts\Activate.ps1
python build_vector_db.py --reset   # Run once to pre-build vector_db/
python app.py
```

**Terminal 2 — Backend (`:5000`)**
```powershell
cd campora-backend
npm run dev
```

**Terminal 3 — Frontend (`:3000`)**
```powershell
cd campora-frontend
npm start
```

Open **`http://localhost:3000`** in your browser.

---

## Manual Verification Checklist

```powershell
# Service health checks
Invoke-RestMethod http://localhost:5001/
Invoke-RestMethod http://localhost:5000/ping

# End-to-end Chatbot proxy check (Backend -> Flask -> Gemini + Chroma)
Invoke-RestMethod -Uri http://localhost:5000/bot/chatbot -Method POST -ContentType "application/json" -Body '{"message":"What is Campora?"}'
```

Then verify in the browser:
1. Click **Ask Genie** and send `"hi"` and a campus question.
2. Test **Sign In / Register / Google OAuth** and confirm refresh keeps you logged in (`GET /me`).
3. Browse **Uphaar Shop** (`/shop`), add to **Cart** (`/cart`), and submit checkout to verify WhatsApp link generation.
4. Browse **Marketplace** (`/marketplace`) and list/view a Book or Resell item.
5. Visit **Campus Freelance** (`/freelancer`) and test application submission.
6. Log in with an `admin` or `shopowner` user to test `/admin/marketplace`, `/admin/all-users`, `/admin/pending-freelancers`, and `/admin/shop`.

---

## Deployment Notes

Each folder can be deployed independently from this monorepo by configuring the platform **Root Directory**:
- **Backend (`campora-backend`)** on Render / Railway: set `NODE_ENV=production`, `CORS_ORIGIN`, `BACKEND_URL`, `CHAT_BOT=<chatbot-url>/query`.
- **Frontend (`campora-frontend`)** on Netlify / Vercel: build command `npm run build`, publish directory `build`, `REACT_APP_BACKEND_URL=<backend-url>`.
- **Chatbot (`campora-chatbot`)** on Railway / Render: uses `Procfile` (`web: gunicorn app:app --workers 2 --timeout 60`) and `GEMINI_API_KEY`.

---

## Contributing

Contributions are welcome! See [`CONTRIBUTING.md`](./CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md), and [`SECURITY.md`](./SECURITY.md).
1. Fork the repository and create a feature branch (`git checkout -b feat/your-feature`).
2. Never commit `.env` files, secrets, `node_modules/`, `venv/`, or `vector_db/`.
3. Run the verification suite before opening a Pull Request:
   - `cd campora-backend && npm test`
   - `cd campora-frontend && CI=true npm run build`
   - `cd campora-chatbot && python -m unittest discover -s tests -v`

---

## License

Released under the [MIT License](./LICENSE).
