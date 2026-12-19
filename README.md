# KrishiHaat – Farm-to-Home Harvest Pre-Order Platform

KrishiHaat is a farm-to-home harvest pre-order platform that connects farmers directly with buyers. It allows farmers to list their harvest batches, buyers to explore and pre-order fresh agricultural products, and administrators to manage the platform.

## Live Website

**Frontend:** https://krishihaat-client-jet.vercel.app

**Backend API:** https://krishihaat-server.onrender.com

## Admin Login Credentials

- **Email:** `admin@krishihaat.demo`
- **Password:** Use the updated admin demo password configured in the backend environment.

> The demo password is intentionally not published in this public repository. Provide it separately to the evaluator.

## Project Purpose

The purpose of KrishiHaat is to make agricultural trading easier and more transparent by connecting farmers and buyers through a digital marketplace. Buyers can discover available harvests and place pre-orders, while farmers can manage their harvest listings and orders.

## Key Features

- **User Authentication:** Secure registration, login, and session management using Better Auth.
- **Role-Based Dashboards:** Separate dashboards for administrators, farmers/operators, and buyers.
- **Harvest Marketplace:** Browse available harvest batches and explore crop details.
- **Search and Filtering:** Find harvest batches based on available marketplace options.
- **Farmer Dashboard:** Create and manage harvest batches.
- **Buyer Dashboard:** Manage orders and track purchases.
- **Pre-Order System:** Place orders for available harvest batches.
- **Payment Integration:** Stripe Checkout integration for online payments.
- **Admin Dashboard:** Manage users, crop catalogue, and platform activities.
- **AI Harvest Assistant:** Gemini-powered assistant for agricultural questions and live harvest information.
- **Responsive Design:** User-friendly interface for desktop, tablet, and mobile devices.
- **Notifications:** Toast notifications for important actions and feedback.
- **Error Handling:** Loading states, validation, and user-friendly error messages.

## Technologies Used

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Better Auth
- Stripe Checkout
- MongoDB (through the backend API)

## NPM Packages

Main packages used in the frontend:

- `next`
- `react`
- `react-dom`
- `typescript`
- `better-auth`
- `lucide-react`
- `sonner`
- `tailwindcss`

Development and styling tools:

- `eslint`
- `postcss`
- `@types/node`
- `@types/react`
- `@types/react-dom`

## Environment Variables

Create a `.env.local` file in the frontend root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For production, configure the appropriate deployed backend API URL in the Vercel environment variables.

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/ahFuhad/krishihaat-client.git
```

Navigate to the project directory:

```bash
cd krishihaat-client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Build for Production

```bash
npm run build
```

## GitHub Repository

https://github.com/ahFuhad/krishihaat-client

## Author

**Muhammad Amir Hamza Fuhad**

Project: KrishiHaat – Farm-to-Home Harvest Pre-Order Platform
