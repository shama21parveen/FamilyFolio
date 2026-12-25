# FamilyFolio

Family investment tracker (MERN). Built by Shama Parveen. Demo data only, not financial advice.

## Chalane ka tarika

Do terminal chahiye. Node.js 20.19 ya naya.

**Terminal 1 (backend)**
```
cd server
npm install
copy .env.example .env      (Mac/Linux: cp .env.example .env)
```
`.env` mein apni MONGO_URI aur JWT_SECRET daalo, phir `npm run dev`.

JWT_SECRET banane ke liye:
`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

**Terminal 2 (frontend)**
```
cd client
npm install
npm run dev
```
Browser: http://localhost:5173

## MongoDB Atlas
1. Free cluster banao
2. Database Access mein user aur password banao
3. Network Access mein apna current IP add karo
4. Connect > Drivers se connection string copy karo, `<password>` badlo aur `.net/` ke baad `familyfolio` likho

## Deploy
- Backend (Render): root `server`, build `npm install`, start `npm start`. Env mein MONGO_URI, JWT_SECRET, CLIENT_URL (Vercel URL, bina aakhri slash).
- Frontend (Vercel): root `client`, env VITE_API_URL = `https://<render-url>/api`
- Atlas Network Access mein Render ke liye access dena padega.

`.env` kabhi GitHub par push nahi karna.
