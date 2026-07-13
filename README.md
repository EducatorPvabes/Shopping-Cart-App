# 🛒 ShopCart — React + Express Shopping Cart App

Full-stack responsive shopping cart application.
- **Frontend:** React 19 (Vite) + React Router + Context API
- **Backend:** Express.js (acts as an API layer over dummyjson.com — no database)
- **Product data:** Fetched live from [https://dummyjson.com/products](https://dummyjson.com/products)
- **Cart data:** Stored in-memory on the backend (resets on server restart)

---

## 📁 Project Structure

```
shopping-cart-app/
├── backend/                 # Express API server
│   ├── data/cartStore.js    # In-memory cart logic
│   ├── routes/products.js   # Product endpoints (proxy to dummyjson)
│   ├── routes/cart.js       # Cart endpoints
│   ├── server.js            # App entry point
│   └── package.json
│
└── frontend/                 # React (Vite) client
    ├── src/
    │   ├── api/               # axios calls to backend
    │   ├── components/        # Navbar, ProductCard, Spinner
    │   ├── context/           # CartContext (global cart state)
    │   ├── pages/              # Home, ProductDetail, Cart, SearchResults
    │   └── styles/global.css   # Responsive design system
    └── package.json
```

---

## ✅ Prerequisites

- Node.js v18+ installed (check with `node -v`)
- npm (comes with Node)

---

## 🚀 How to Run (Step by Step)

### 1. Unzip the project
Extract `shopping-cart-app.zip` into any folder, then open that folder in **VS Code**.

### 2. Start the Backend (Terminal 1)

```bash
cd backend
npm install
npm start
```

You should see:
```
✅ Server running on http://localhost:5000
```

Backend runs on **http://localhost:5000**. Test it by opening `http://localhost:5000` in your browser — you should see a JSON welcome message.

> Optional: for auto-restart during development, use `npm run dev` instead (uses nodemon).

### 3. Start the Frontend (Terminal 2 — open a NEW terminal)

```bash
cd frontend
npm install
npm run dev
```

You should see something like:
```
  ➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser — the app will load.

> Keep BOTH terminals running at the same time (backend on 5000, frontend on 5173).

---

## 🔌 API Endpoints (Backend)

| Method | Endpoint                      | Description                          |
|--------|--------------------------------|---------------------------------------|
| GET    | `/api/products`                | Get all products (supports `?limit&skip&category`) |
| GET    | `/api/products/categories`     | Get all product categories           |
| GET    | `/api/products/search?q=phone` | Search products                      |
| GET    | `/api/products/:id`            | Get single product by ID             |
| GET    | `/api/cart`                    | View current cart                    |
| GET    | `/api/cart/summary`            | Cart summary (totals, discount, grand total) |
| POST   | `/api/cart`                    | Add item to cart `{ productId, quantity }` |
| PUT    | `/api/cart/:productId`         | Update quantity `{ quantity }`       |
| DELETE | `/api/cart/:productId`         | Delete single item from cart         |
| DELETE | `/api/cart`                    | Clear entire cart                    |

---

## ✨ Features

- 📦 Product listing with pagination + category filter chips
- 🔍 Live product search (dummyjson `/search`)
- 🖼️ Product detail page with image gallery + quantity selector
- 🛒 Full cart operations: add, update quantity, delete item, clear cart
- 💰 Auto-calculated cart summary (subtotal, discount, grand total)
- 📱 Fully responsive design (mobile / tablet / desktop)
- 🔔 Toast notifications for cart actions
- ⚡ No database — everything fetched live from dummyjson.com; cart kept in-memory on the Express server

---

## 🛠️ Tech Stack

**Frontend:** React, React Router DOM, Axios, React Icons, React Toastify, Vite
**Backend:** Node.js, Express, Axios, CORS, Morgan

---

## 📌 Notes

- Since cart data is in-memory, **restarting the backend server will clear the cart**. This is expected — the task explicitly said no database.
- If you want the cart to persist, you can later add MongoDB/PostgreSQL — the `cartStore.js` file is structured so swapping in a real DB is straightforward (just replace the functions with DB calls).
- `frontend/.env` holds `VITE_API_BASE_URL` — change this if you deploy the backend somewhere else.

---

## 🩹 Troubleshooting

- **"Failed to load products" / network error** → Make sure the backend is running on port 5000 first, then start the frontend.
- **Port already in use** → Change `PORT` in `backend/.env` (create one from `.env.example`) or kill the process using that port.
- **CORS error** → Backend already has `cors()` enabled for all origins — shouldn't happen, but confirm you're calling `http://localhost:5000/api/...` from the frontend.
