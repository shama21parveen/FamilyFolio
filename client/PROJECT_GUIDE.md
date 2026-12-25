# FamilyFolio: Project Guide

## Helper ke liye instructions (AI ya insaan)
- Main MERN developer hoon. Mujhe **Hinglish** mein, step by step samjhao.
- Neeche wala stack, structure aur naam hi use karo, bina pooche mat badlo.
- Ek baar mein ek step ka poora code do, file path ke saath, aur batao test kaise karna hai.
- Shuru karne se pehle "Progress" section padho.

## 1. Project kya hai
Ek family investment tracker: family ke saare investments ek dashboard mein.
Purpose: AUM Sampann (wealth management platform) mein apply karne ke liye portfolio project.
Demo data hi use hoga. Unka logo ya UI copy nahi karna. App mein "Not financial advice" likhna hai.

## 2. Features (pehla version)
1. Signup / Login (JWT)
2. Family members add, edit, delete
3. Investments add, edit, delete (mutual fund, stock, FD, gold, bond)
4. Dashboard: total current value, invested amount, profit/loss
5. Allocation pie chart
6. Member-wise aur poori family ka view
7. XIRR

Frontend mein ye bhi ban gaye: CSV import/export, upcoming FD list, Save report as PDF (print), search aur sort.
Baad mein: live NAV, AI summary.

## 3. Tech stack
- Frontend: React (Vite), Tailwind CSS, React Router, Framer Motion, Three.js (charts apne SVG se; Axios backend ke time)
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
- Deploy: Vercel (frontend), Render (backend), MongoDB Atlas

## 4. Folder structure
```
familyfolio/
├── README.md
├── client/
│   ├── .env                  # VITE_API_URL
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx           # routes
│       ├── api/axios.js      # base URL + token
│       ├── context/AuthContext.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── SummaryCard.jsx
│       │   ├── AllocationChart.jsx
│       │   └── HoldingForm.jsx
│       └── pages/
│           ├── Login.jsx
│           ├── Signup.jsx
│           ├── Dashboard.jsx
│           ├── Members.jsx
│           └── Holdings.jsx
└── server/
    ├── .env                  # PORT, MONGO_URI, JWT_SECRET
    ├── server.js
    ├── config/db.js
    ├── models/          User.js, Member.js, Holding.js
    ├── middleware/      auth.js
    ├── controllers/     authController.js, memberController.js,
    │                    holdingController.js, dashboardController.js
    ├── routes/          authRoutes.js, memberRoutes.js,
    │                    holdingRoutes.js, dashboardRoutes.js
    └── utils/           xirr.js
```
`.env` files GitHub par push nahi karni (`.gitignore` mein daalo).

## 5. Database models
| Model | Fields |
|---|---|
| User | name, email (unique), password (hashed) |
| Member | userId, name, relation |
| Holding | userId, memberId, type, name, investedAmount, currentValue, investedDate, maturityDate (FD ke liye) |

Pehle version mein har holding ek hi baar ka investment hai, aur currentValue haath se daali jaati hai.

## 6. API routes
| Method | Route | Kaam |
|---|---|---|
| POST | /api/auth/signup | account banana |
| POST | /api/auth/login | token lena |
| GET, POST | /api/members | list, add |
| PUT, DELETE | /api/members/:id | edit, delete |
| GET, POST | /api/holdings | list, add |
| PUT, DELETE | /api/holdings/:id | edit, delete |
| GET | /api/dashboard?memberId= | totals, allocation, XIRR |

Signup aur login ke alawa sab routes par token zaroori. Har query userId se filter ho, taaki koi doosre ka data na dekh sake.

## 7. Data kaise chalega
React form → Axios (token ke saath) → Express route → auth middleware → controller → MongoDB → response → dashboard update.

## 8. Finance formulas
- Profit/Loss = currentValue − investedAmount
- Return % = Profit / investedAmount × 100
- Allocation % = us type ki currentValue / total currentValue × 100
- XIRR: har investment ko negative cash flow (uski date par) aur total currentValue ko positive cash flow (aaj) maano. Wo rate nikalo jahan NPV = 0 ho.
- Invested amount 0 ho toh divide mat karo.

## 9. Progress (har step ke baad tick karo)
- [ ] 1. Setup, database connection, models
- [ ] 2. Signup / Login
- [ ] 3. Members CRUD
- [ ] 4. Holdings CRUD
- [ ] 5. Dashboard aur chart
- [ ] 6. Member-wise view
- [ ] 7. XIRR
- [ ] 8. Testing, demo data, mobile view
- [ ] 9. Deploy, README, demo video

Last kaam kya hua: Frontend ban gaya (demo data, localStorage). Ab backend banana hai. Frontend ki asli file list client/src mein dekho, upar ka structure sirf plan tha.
Abhi ka error (agar hai): _______
