# Campora — Local Integration & Manual Testing Guide

This workspace combines all three Campora services:

| Service | Folder | Local URL | Purpose |
|---|---|---|---|
| **Frontend (React)** | `campora-frontend/` | `http://localhost:3000` | Student portal UI, Shop, Marketplace, Freelancer, Admin, Ask Genie chat widget |
| **Backend (Node/Express)** | `campora-backend/` | `http://localhost:5000` | REST API, JWT cookie auth, Google OAuth, MongoDB, Cloudinary, `/bot/chatbot` proxy |
| **Chatbot (Python/Flask RAG)** | `chatbot_updated/` | `http://localhost:5001` | MNIT/Campora RAG API (`POST /query`) using Google Gemini (`gemini-3.5-flash-lite` + `gemini-embedding-001`) + Chroma (`notes_db5/`) |

---

## 1. Prerequisites

- **Node.js** (v18+ recommended; verified with v22.16.0) & **npm**
- **Python** (3.11 or 3.12 recommended for `chromadb` wheel compatibility on Windows; 3.14 may require C++ build tools if prebuilt wheels aren't available)
- **Google Gemini API Key** (`GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/apikey)) for `chatbot_updated/.env`
- **MongoDB Atlas Network Access**: Ensure your current IP address is whitelisted in MongoDB Atlas (used by `campora-backend/.env` `MONGO_URI`)
- *(Optional)* **SendGrid API Key** (`SENDGRID_API_KEY` in `campora-backend/.env`; if omitted, `models/mailer.js` automatically falls back to Gmail SMTP using `SMTP_HOST`, `SMTP_PORT`, `EMAIL_USER`, `EMAIL_PASS`)

---

## 2. Environment Configuration (Already Wired for Local Testing)

The three services are connected locally as follows:

1. **`campora-frontend/.env`**
   ```env
   REACT_APP_BACKEND_URL=http://localhost:5000
   REACT_APP_GOOGLE_CLIENT_ID=<your-google-client-id>
   ```
2. **`campora-backend/.env`**
   - `PORT=5000`
   - `NODE_ENV=development`
   - `BACKEND_URL=http://localhost:5000`
   - `CORS_ORIGIN=http://localhost:3000`
   - `CHAT_BOT=http://localhost:5001/query` *(pointed to local Flask chatbot instead of Railway)*
   - *(Optional)* Uncomment and set `SENDGRID_API_KEY=...` if testing email OTP / freelancer application emails.
3. **`chatbot_updated/.env`** *(Action Required)*
   Open `chatbot_updated/.env` and replace `your_gemini_api_key_here` with your Gemini API key (free tier available on Google AI Studio):
   ```env
   PORT=5001
   GEMINI_API_KEY=your_real_gemini_api_key
   ```
   *(On the first query, `chatbot_updated` automatically rebuilds `notes_db5/` from `mnitone/*.txt` using `gemini-embedding-001`. You can also run `python loader.py --reset` manually.)*

> Safe template files (`.env.example`) are also provided inside each folder.

---

## 3. First-Time Dependency Setup

### A. Chatbot (`chatbot_updated`)
Run in PowerShell from `c:\Users\6217a\Desktop\projects\campora\chatbot_updated`:

```powershell
cd chatbot_updated
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

> **Note:** `Procfile` uses `gunicorn`, which does not run on Windows. Locally, always start the chatbot with `python app.py`.

### B. Backend (`campora-backend`) & Frontend (`campora-frontend`)
`node_modules` are already present. If you ever need a clean reinstall:

```powershell
cd campora-backend
npm install

cd ..\campora-frontend
npm install
```

---

## 4. Running All Three Services Locally

Open **3 separate PowerShell terminals** in `c:\Users\6217a\Desktop\projects\campora`.

### Terminal 1 — Start Chatbot Service (`:5001`)
```powershell
cd chatbot_updated
.\venv\Scripts\Activate.ps1
python app.py
```
Expected output:
- Flask listening on `http://0.0.0.0:5001` (`http://127.0.0.1:5001`).

### Terminal 2 — Start Backend API (`:5000`)
```powershell
cd campora-backend
npm run dev
```
*(or `npm start`)*  
Expected output:
- `🚀 Server running on port 5000`
- `✅ Connected to MongoDB`

### Terminal 3 — Start Frontend App (`:3000`)
```powershell
cd campora-frontend
npm start
```
Expected output:
- Browser opens `http://localhost:3000`.

---

## 5. Manual Verification & Testing Checklist

### Step 1: Service Health Checks (Before Using UI)
Run in a 4th terminal:

```powershell
# 1. Chatbot health
Invoke-RestMethod http://localhost:5001/

# 2. Backend health
Invoke-RestMethod http://localhost:5000/ping

# 3. Direct Chatbot query test
Invoke-RestMethod -Uri http://localhost:5001/query -Method POST -ContentType "application/json" -Body '{"question":"What is Campora?"}'

# 4. Backend -> Chatbot proxy test (tests backend + chatbot integration)
Invoke-RestMethod -Uri http://localhost:5000/bot/chatbot -Method POST -ContentType "application/json" -Body '{"message":"hi"}'
```

### Step 2: Frontend + Chatbot UI Test
1. Open `http://localhost:3000`.
2. Click the **"Ask Genie"** magic lamp button in the bottom-right corner.
3. Send `"hi"` and then an MNIT question (e.g. `"Tell me about MNIT hostels"` or `"What is Uphaar on Campora?"`).
4. Verify:
   - Terminal 2 (`campora-backend`) logs `User: ...` and `Genie: ...`.
   - Terminal 1 (`chatbot_updated`) logs `[INFO] Loading vector DB from ...notes_db5...` and `[INFO] Asking LLM...`.
   - Genie replies inside the chat window without errors.

### Step 3: Authentication & Session Cookies
1. **Google Sign-In**: Go to `/login` and click **Sign in with Google** (ensure `http://localhost:3000` is listed under Authorized JavaScript Origins in Google Cloud Console for your `GOOGLE_CLIENT_ID`).
2. **Email/Password Login**: Test `/login` with an existing verified account and verify refresh keeps you logged in (`GET /me` returns `200`).
3. **Register & OTP**: Go to `/register` with an `@mnit.ac.in` email, verify OTP email arrives (sent via SendGrid or Gmail SMTP fallback), and complete step 2.
4. **Logout**: Click user dropdown → **Logout** and confirm protected routes redirect to `/login`.

### Step 4: Core Feature Flows
1. **Uphaar Shop & Cart** (`/shop`, `/cart`):
   - Browse/filter products, add items to cart, fill Name/Hostel/Room, click **Checkout (WhatsApp)**.
   - Verify `POST /shop/orders` succeeds and redirects to a prefilled `https://wa.me/...` link.
2. **Marketplace** (`/marketplace`, `/marketplace/book`, `/marketplace/resell-item`, `/marketplace/add`):
   - View listings and click a card to open `/marketplace/product/:id`.
   - Test adding a Book or Resell item (uploads images to Cloudinary).
3. **Campus Freelance** (`/freelancer`):
   - View approved freelancers by category.
   - Submit an application and verify confirmation/admin notification email (or non-fatal log warning if offline).
4. **Admin & Shop Owner Views** (requires user with `role: "admin"` or `role: "shopowner"` in MongoDB):
   - `/admin/all-users`
   - `/admin/marketplace`
   - `/admin/pending-freelancers`
   - `/admin/shop` *(accessible to both `shopowner` and `admin`, includes Products & Orders tabs)*

---

## 6. Production Reminders Before Deploying

- **Rotate credentials**: Replace the development credentials currently in `campora-backend/.env` (`MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `EMAIL_PASS`, `GOOGLE_CLIENT_ID`) with fresh production secrets before deploying publicly.
- **Set production env vars**: Switch `NODE_ENV=production`, `CORS_ORIGIN=https://campora.co.in`, `BACKEND_URL=<render-url>`, and `CHAT_BOT=<railway-chatbot-url>/query`.

---

## 7. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `GEMINI_API_KEY is missing!` | Key not set in `chatbot_updated/.env` | Add your Gemini API key to `chatbot_updated/.env` and restart `python app.py` |
| `pip install chromadb` fails on Python 3.14 | Missing prebuilt wheels for 3.14 | Use Python 3.11 or 3.12 for `chatbot_updated\venv` |
| `MongoDB connection error` | Local IP not whitelisted or offline | Check internet & MongoDB Atlas Network Access IP allowlist |
| Chatbot returns `"Error contacting Genie."` | Chatbot not running on port `5001` or invalid `GEMINI_API_KEY` | Check Terminal 1 logs and `Invoke-RestMethod http://localhost:5001/query` |
| Login succeeds then resets on refresh | Browser blocking cookie or `NODE_ENV=production` over HTTP | Keep `NODE_ENV=development` in `campora-backend/.env` for `http://localhost` |
