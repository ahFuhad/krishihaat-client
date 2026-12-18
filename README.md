# KrishiHaat — Farm-to-Home Harvest Pre-order Platform

KrishiHaat connects buyers with verified farm operators so customers can discover upcoming harvests and place pre-orders directly from the source.

## Live application

- Frontend: https://krishihaat-client-jet.vercel.app/
- Backend API: https://krishihaat-server.onrender.com

## Main features

### Buyers
- Browse harvest batches and view crop, farm, location, harvest date, availability and pricing details.
- Place pre-orders and continue to Stripe Checkout.
- Review order status, profile details and payment history.
- Ask the KrishiHaat AI harvest assistant questions about produce and storage.

### Farm operators
- View operator dashboard statistics.
- Create and manage harvest batches after verification.
- Review orders for their own batches.
- Progress paid orders from confirmed to dispatched to delivered.

### Administrators
- View platform statistics.
- Create and update crop catalogue entries and deactivate crops safely.
- Verify operator accounts.
- Review marketplace batches, orders and payment statuses.

## Tech stack

- Next.js App Router, React, TypeScript and Tailwind CSS
- Express and MongoDB backend
- Better Auth session authentication with role-aware API authorization
- Stripe Checkout for payments
- Gemini-powered harvest assistant (server-side API key)

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` and set the public backend URL:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000.

## Production checks

```bash
npm run build
npm run lint
```

## Submission notes

Add the actual seeded administrator login email and password to this README before submission. Do not commit API keys, database credentials, Stripe secrets, or other environment secrets.
