# Campora Backend (`campora-backend`)

Node.js and Express REST API powering **Campora** — handling authentication (JWT HTTP-only cookies + Google OAuth + OTP verification), user management, Uphaar shop & orders, student marketplace listings, freelancer applications, Cloudinary image uploads, and the `/bot/chatbot` proxy.

---

## Directory Structure

```text
campora-backend/
├── controllers/
│   ├── adminUserController.js       # Admin user listing
│   ├── BookRentalProductController.js
│   ├── ProductController.js         # Official Campora ("Our Products") listings
│   └── ResellProductController.js
├── middleware/
│   ├── isAdmin.js                   # Requires req.user.role === "admin"
│   ├── isLoggedIn.js                # Verifies JWT cookie `token` -> loads req.user
│   ├── isShopOwner.js               # Allows role "shopowner" or "admin"
│   └── validateProduct.js           # Validates marketplace listing fields
├── models/
│   ├── BookRentalProduct.js
│   ├── Freelancer.js
│   ├── Order.js
│   ├── Product.js                   # Collection: ourproducts
│   ├── ResellProduct.js
│   ├── ShopProduct.js
│   └── User.js                      # passport-local-mongoose + Google OAuth fields
├── routes/
│   ├── adminUsers.js                # /admin/* user management
│   ├── auth.js                      # /register, /login, /logout, /me, OTP, Google OAuth
│   ├── bot.js                       # /bot/chatbot proxy to campora-chatbot
│   ├── freelancer.js                # /freelancer/* & /admin/freelancer/*
│   ├── marketplace.js               # /marketplace/* & /admin/marketplace/*
│   └── shop.js                      # /shop/* products & orders
├── utils/
│   ├── freelancerMail.js            # Freelancer application/approval/rejection emails
│   ├── keepalive.js                 # Production-only /ping keepalive
│   └── mailer.js                    # Unified SendGrid + Nodemailer SMTP fallback
├── tests/
│   └── smoke.test.js                # Offline API & authorization smoke tests
├── .env.example
├── app.js                           # Express entry point
├── package.json
└── seed.js                          # Local dev sample data seeder
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start server with `nodemon app.js` (development) |
| `npm start` | Start server with `node app.js` |
| `npm run seed` | Seed sample users, shop, marketplace, and freelancer records (`--reset` supported; blocked in production) |
| `npm test` | Run offline Express API smoke & authorization tests (`tests/smoke.test.js`) |

---

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default `5000`) |
| `NODE_ENV` | Yes | `development` (HTTP cookies) or `production` (`SameSite=None; Secure` cookies + keepalive) |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret for signing 7-day JWT cookies |
| `CORS_ORIGIN` | Yes | Allowed frontend origin (e.g. `http://localhost:3000` or `https://campora.co.in`) |
| `BACKEND_URL` | Prod | Public backend URL used by `keepalive.js` in production |
| `CHAT_BOT` | Yes | Chatbot `/query` URL (locally `http://localhost:5001/query`) |
| `GOOGLE_CLIENT_ID` | Yes | Google OAuth Web Client ID |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret |
| `ADMIN_EMAIL` | No | Admin email address for notifications / fallback admin check |
| `SHOP_OWNER_WHATSAPP` | For Orders | 10-digit WhatsApp number required for Uphaar `POST /shop/orders` checkout links |
| `SENDGRID_API_KEY` | Optional | SendGrid API key (takes priority if set) |
| `EMAIL_USER` / `EMAIL_PASS` | Optional | Gmail/SMTP credentials used as fallback when `SENDGRID_API_KEY` is unset |
| `SMTP_HOST` / `SMTP_PORT` | Optional | SMTP server (`smtp.gmail.com`, `465`) |
| `EMAIL_FROM` | Optional | Sender email address override |

---

## API Reference

### Health
- `GET /` — API welcome message
- `GET /ping` — Health check (`{ message: "pong" }`)

### Auth (`/`)
- `POST /register` — Register user & send 6-digit verification OTP
- `POST /verify-otp` — Verify account OTP
- `POST /resend-otp` — Resend verification OTP
- `POST /login` — Authenticate with email & password; sets HTTP-only `token` cookie
- `POST /auth/google` — Verify Google ID token (`{ credential }`); sets `token` cookie
- `GET /me` — Get current authenticated user (`isLoggedIn`)
- `POST /logout` / `GET /logout` — Clear `token` cookie
- `POST /forgot-password` — Send password reset OTP
- `POST /reset-password` — Reset password using OTP (minimum 6 characters)

### Chatbot (`/bot`)
- `POST /bot/chatbot` — Accepts `{ message }`, proxies `{ question }` to `CHAT_BOT`, returns `{ reply }` (rate-limited: 60 req/min)

### Uphaar Shop (`/shop`)
- `GET /shop/products?category=` — List active shop products
- `GET /shop/products/:id` — Get single active shop product
- `POST /shop/orders` — Create order (`isLoggedIn`), adds ₹20 delivery if subtotal < ₹100, returns `{ order, whatsappLink }`
- `GET /shop/admin/products` — List all active & inactive products (`isLoggedIn`, `isShopOwner`)
- `POST /shop/admin/products` — Create product with Cloudinary `image` (`isLoggedIn`, `isShopOwner`)
- `PUT /shop/admin/products/:id` — Update product / toggle `isActive` (`isLoggedIn`, `isShopOwner`)
- `DELETE /shop/admin/products/:id` — Delete product (`isLoggedIn`, `isShopOwner`)
- `GET /shop/admin/orders` — List all orders (`isLoggedIn`, `isShopOwner`)
- `PATCH /shop/admin/orders/:id/status` — Update order status (`pending` | `confirmed` | `cancelled`)

### Marketplace (`/marketplace` and admin-gated `/admin/marketplace`)
- `GET /marketplace/product/:id` — Public product detail across all 3 marketplace collections
- `GET /marketplace/resell`, `POST /marketplace/resell`, `DELETE /marketplace/resell/:id`, `PATCH /marketplace/resell/:id/toggle-active` (`isLoggedIn`, owner/admin for delete & toggle)
- `GET /marketplace/book-rentals`, `POST /marketplace/book-rentals`, `DELETE /marketplace/book-rentals/:id`, `PATCH /marketplace/book-rentals/:id/toggle-active` (`isLoggedIn`, owner/admin for delete & toggle)
- `GET /marketplace/our-products` (`isLoggedIn`), `POST /marketplace/our-products` (`isLoggedIn`, `isAdmin`), `DELETE /marketplace/our-products/:id`, `PATCH /marketplace/our-products/:id/toggle-active`
- `/admin/marketplace/*` — Same router mounted behind `isLoggedIn` + `isAdmin`

### Freelancer (`/freelancer` & `/admin/freelancer`)
- `GET /freelancer/approved` — Public list of approved freelancers grouped by category
- `POST /freelancer/apply` — Submit freelancer application with optional `avatar` image
- `GET /freelancer/`, `GET /freelancer/pending`, `PUT /freelancer/approve/:id`, `PUT /freelancer/reject/:id`, `PUT /freelancer/:id`, `DELETE /freelancer/:id` (`isLoggedIn`, `isAdmin`)

### Admin Users (`/admin`)
- `GET /admin/all-users` — List all users without passwords (`isLoggedIn`, `isAdmin`)
- `PUT /admin/user/:id` — Update user fields and validate role (`user` | `shopowner` | `admin`)
- `DELETE /admin/user/:id` — Delete user (`isLoggedIn`, `isAdmin`)
