# KrishiHaat — Frontend

Farm-to-home harvest pre-order platform for Assignment 10 (Category 0008).

## Stack
Next.js App Router, React, TypeScript, Tailwind CSS, BetterAuth React client, Motion, Recharts, Sonner, Lucide.

## Run locally
1. Copy `.env.local.example` to `.env.local`.
2. Set `NEXT_PUBLIC_API_URL=http://localhost:5000` while running the local backend.
3. `npm install`
4. `npm run dev`
5. Open http://localhost:3000

For production, set `API_PROXY_URL=https://krishihaat-server.onrender.com` in the Vercel project environment and redeploy. The Next.js rewrite proxies `/api/*` requests through the frontend origin so session cookies can be sent consistently.

## Authentication
Email/password registration and login, Google OAuth sign-in/sign-up, role-based dashboard routing, and password visibility toggle. Google OAuth requires `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` on the backend and the deployed frontend origin in BetterAuth trusted origins/CORS.

## Demo credentials
- Admin: `admin@krishihaat.demo` / `KrishiAdmin@2026`
- Verified Operator: `farmer@krishihaat.demo` / `KrishiFarmer@2026`
- User/Buyer: `buyer@krishihaat.demo` / `KrishiBuyer@2026`

The backend seed command must be run once against the live database for these credentials to exist.

## Live site
https://krishihaat-client-jet.vercel.app
