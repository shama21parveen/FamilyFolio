<div align="center">

# 📊 FamilyFolio

### Your family's wealth, in one clear view.

*Papa's FD, Mummy's gold, your SIP: see it all on one dashboard. *

![React](https://img.shields.io/badge/React-18-0B1F33?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-0B1F33?logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-0B1F33?logo=mongodb)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-0B1F33?logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-3D-C9A45C?logo=threedotjs)

</div>

**🔗 [Live Demo](https://family-folio-omega.vercel.app/)** · **[API server](https://familyfolio.onrender.com/)**

> Try **demo mode** to explore with sample data, no account needed. If signup or login is slow the first time, the free server may be waking up.

<!-- Screenshot docs/ folder mein daal kar: ![Dashboard](docs/dashboard.png) -->

---

## 💡 The problem

A family's money usually sits in many places: bank deposits, mutual funds, shares, gold, bonds. It is hard to answer a simple question: **how much do we have, and is it growing?**

FamilyFolio brings these records together. It tracks money; it does not buy, sell or move it.

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🔐 | **Secure accounts** | JWT login, bcrypt hashed passwords, strong password rules |
| 👨‍👩‍👧 | **Family profiles** | Add and remove members; view one person or everyone |
| 💰 | **Five asset types** | Mutual funds, shares, fixed deposits, gold, bonds |
| 📈 | **Returns** | Invested amount, current value, profit or loss, XIRR |
| 🍩 | **Allocation chart** | Animated donut showing where the money sits |
| ⏳ | **FD maturities** | Upcoming maturity dates in order |
| 🔎 | **Find quickly** | Search, filter and sort investments |
| 📂 | **CSV import and export** | Add many entries at once |
| 🖨️ | **PDF report** | Save the dashboard through the browser's print window |
| 🎓 | **Guided tour** | Five-step tutorial and a guide page |
| 🧪 | **Demo mode** | Try it with sample data, no account needed |
| 🎨 | **Motion design** | 3D coin stacks, animated backgrounds, responsive layout |

## 🏗️ Architecture

```mermaid
flowchart LR
    U([User]) --> R[React + Vite]
    R -->|REST with JWT| E[Express API]
    E --> M[(MongoDB Atlas)]
    R -.demo mode.-> L[(Browser storage)]
```

## 🧮 How XIRR works here

Money goes in on different dates, so a simple percentage can mislead. FamilyFolio treats each investment as money going out on its date and the total current value as money coming back today. It then finds the yearly rate that balances the two, using the bisection method (`utils/finance.js`).

## ☁️ Deployment

| Part | Hosted on |
|---|---|
| Frontend (React + Vite) | [Vercel](https://family-folio-omega.vercel.app/) |
| Backend (Express API) | [Render](https://familyfolio.onrender.com/) |
| Database | MongoDB Atlas |

## 🚀 Run it locally

You need **Node.js 20.19+** and a free MongoDB Atlas cluster.

```bash
# Terminal 1: backend
cd server
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run dev

# Terminal 2: frontend
cd client
npm install
npm run dev
```

Open http://localhost:5173

| Variable (`server/.env`) | Value |
|---|---|
| `MONGO_URI` | Atlas connection string |
| `JWT_SECRET` | A long random string |
| `CLIENT_URL` | `http://localhost:5173` |
| `PORT` | `5000` |

If the frontend calls a deployed backend, set `VITE_API_URL=https://<your-api>/api` in `client/.env`.

## 🔌 API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup`, `/api/auth/login` | Create account, log in |
| GET, POST | `/api/members` | List and add members |
| PUT, DELETE | `/api/members/:id` | Update and remove |
| GET, POST | `/api/holdings` | List and add investments |
| POST | `/api/holdings/bulk` | CSV import |
| PUT, DELETE | `/api/holdings/:id` | Update and delete |
| GET | `/api/dashboard` | Totals, XIRR, allocation |

Every route except signup and login needs a token, and each user can reach only their own data.

## 🛡️ Security

Password hashing, login rate limiting, Helmet headers, a restricted CORS origin and server-side validation.

## 📁 Structure

```
familyfolio/
├── client/src/    api · components · context · pages · utils
└── server/        config · controllers · middleware · models · routes · utils
```

## 🗺️ Roadmap

- Live mutual fund NAV
- AI portfolio summary
- Edit family member from the screen
- Password reset and email verification

## ⚠️ Note

A portfolio project. Values are entered by hand, sample data is fictional, and nothing here is financial advice.

---

<div align="center">

**Designed and built by Shama Parveen**

[GitHub](https://github.com/shama21parveen) · [LinkedIn](https://linkedin.com/in/shama-parveen-956258229) · [Email](mailto:shama21parveen@gmail.com)

</div>
