# 🍛 ThakaliBite — थकाली भोजनालय
### Smart Nepali Canteen Management System 🇳🇵

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Install Dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Configure Environment
Edit `server/.env`:
```
MONGO_URI=mongodb://localhost:27017/thakalibite
JWT_SECRET=thakalibite_super_secret_key_2024
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 3. Seed Database (Nepali menu + demo accounts)
```bash
cd server && node seed.js
```

### 4. Start Backend
```bash
cd server && npm run dev
```

### 5. Start Frontend
```bash
cd client && npm run dev
```

### 6. Open App
- **User App**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin

---

## 🔑 Demo Credentials

| Role  | Email                    | Password  |
|-------|--------------------------|-----------|
| Admin | admin@thakalibite.com    | admin123  |
| User  | ram@example.com          | user123   |

---

## 🎟️ Demo Coupons
| Code        | Discount |
|-------------|----------|
| NAMASTE10   | 10% off  |
| DASHAIN20   | 20% off  |
| TIHAR15     | 15% off  |
| NEWUSER30   | 30% off  |

---

## ✨ Features

### 👤 User Side
- Browse authentic Nepali menu (27 items across 6 categories)
- Add to cart with quantity control
- Apply coupon codes (Dashain, Tihar specials!)
- Schedule pickup time
- Real-time order tracking with progress bar
- Token number system
- QR code for each order
- Rate & review orders
- Order history

### 🧑‍🍳 Admin Panel
- Live order management with real-time Socket.io updates
- Accept / Reject / Prepare / Ready / Complete orders
- Add, edit, delete menu items
- Toggle item availability (Out of Stock)
- Create & manage coupon codes
- Analytics dashboard:
  - Daily revenue & orders
  - Weekly revenue chart
  - Peak hours chart
  - Most popular items

---

## 🎨 Nepali Cultural Theme
- 🇳🇵 Nepal flag colors (Crimson Red, Royal Blue, Gold)
- Dhaka fabric stripe patterns
- Himalayan mountain silhouettes
- Devanagari script labels (थकाली भोजनालय)
- Mandala-inspired decorative elements
- Pashmina card textures
- Traditional festival coupon names (DASHAIN20, TIHAR15)

---

## 🛠️ Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS v4
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Real-time**: Socket.io
- **Auth**: JWT + bcryptjs
- **Charts**: Recharts
- **QR Code**: qrcode.react
- **Notifications**: react-hot-toast
