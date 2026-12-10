# Campora Frontend (`campora-frontend`)

React 19 web application for **Campora** (MNIT Jaipur Student Hub), built with React Router v7, Bootstrap 5, `@react-oauth/google`, Axios, and an integrated **Ask Genie** chatbot drawer.

---

## Directory Structure

```text
campora-frontend/
├── public/
│   ├── css/                     # Feature stylesheets (styles.css, chatbot.css, shop.css, etc.)
│   ├── images/                  # Static logos, Jaipur spots, team photos, genie.png, magic-lamp.png
│   ├── index.html
│   ├── manifest.json            # PWA manifest
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── AdminLayout.js       # Wrapper with AdminNavbar + Outlet
│   │   ├── Chatbot.js           # Genie chat widget calling POST /bot/chatbot
│   │   ├── ChatbotWithLauncher.js
│   │   ├── Layout.js            # Main navbar, flash alerts, Outlet, footer
│   │   ├── ProductCard.js       # Reusable card component
│   │   ├── ProtectedRoute.js    # Role-based route guard
│   │   └── ScrollToTop.js
│   ├── contexts/
│   │   ├── AuthContext.js       # Cookie auth state, login, register, OTP, Google OAuth
│   │   └── CartContext.js       # Per-user localStorage shopping cart
│   ├── data/
│   │   └── libraryDepartments.js # Department/semester subject & link catalog
│   ├── pages/
│   │   ├── Admin/               # Admin & Shop Owner dashboards
│   │   │   ├── Controller/AdminMarketplaceListingItem.js
│   │   │   ├── pages/           # AdminMarketplaceBook, OurProduct, Resell
│   │   │   ├── AdminAllUsers.js
│   │   │   ├── AdminFreelancer.js
│   │   │   ├── AdminMarketPlace.js
│   │   │   ├── AdminNavbar.js
│   │   │   ├── AdminPendingFreelancers.js
│   │   │   └── AdminShop.js     # Shop inventory + Orders management
│   │   ├── AboutUs.js
│   │   ├── AddBookAndResellItem.js
│   │   ├── AllBook.js
│   │   ├── AllOurProduct.js
│   │   ├── AllResellItem.js
│   │   ├── Cart.js
│   │   ├── Clubs.js
│   │   ├── ForgotPassword.js
│   │   ├── Freelancer.js
│   │   ├── FreshersGuide.js
│   │   ├── Home.js
│   │   ├── Library.js
│   │   ├── Login.js
│   │   ├── Marketplace.js
│   │   ├── NotFound.js
│   │   ├── ProductDetail.js
│   │   ├── Register.js
│   │   ├── Shop.js
│   │   └── Surprise.js
│   ├── App.js                   # Route definitions
│   └── index.js                 # GoogleOAuthProvider + React root
├── .env.example
└── package.json
```

---

## Scripts

| Command | Description |
|---|---|
| `npm start` (or `npm run dev`) | Start React dev server on `http://localhost:3000` |
| `npm run build` | Create production build in `build/` |
| `npm test` | Run test runner |

---

## Environment Variables

Copy `.env.example` to `.env`:

```env
REACT_APP_BACKEND_URL=http://localhost:5000
REACT_APP_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

- All authenticated requests send HTTP-only cookies (`credentials: "include"` / `withCredentials: true`).
- Make sure `http://localhost:3000` (and your production domain) is added to **Authorized JavaScript Origins** in Google Cloud Console for Google Sign-In.

---

## Route Map

| Route | Access | Page |
|---|---|---|
| `/` | Public | `Home` |
| `/login`, `/register`, `/forgot-password` | Public | Authentication & OTP verification |
| `/clubs`, `/freshersguide`, `/freshers-guide`, `/aboutus`, `/surprise` | Public | Campus info & guides |
| `/cart` | Public (`checkout` requires login) | `Cart` |
| `/marketplace/product/:id` | Public | `ProductDetail` |
| `/shop`, `/library`, `/freelancer` | `user`, `shopowner`, `admin` | Protected student modules |
| `/marketplace`, `/marketplace/our-products`, `/marketplace/book`, `/marketplace/resell-item`, `/marketplace/add` | `user`, `shopowner`, `admin` | Student marketplace |
| `/admin/shop` | `shopowner`, `admin` | `AdminShop` (Products & Orders) |
| `/admin/all-users`, `/admin/marketplace*`, `/admin/freelancer`, `/admin/pending-freelancers` | `admin` | Admin management dashboards |
