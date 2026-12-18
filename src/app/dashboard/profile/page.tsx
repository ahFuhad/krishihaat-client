"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <main className="p-10 text-center">Loading profile...</main>;
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">
          Please sign in to view your profile
        </h1>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 text-white"
        >
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p className="font-medium text-green-700">Account</p>
      <h1 className="mt-1 text-3xl font-bold">My Profile</h1>
      <p className="mt-2 text-gray-600">View your account information.</p>

      <section className="mt-8 rounded-2xl border bg-white p-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="mt-1 font-semibold">{session.user.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Email Address</p>
            <p className="mt-1 break-all font-semibold">{session.user.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Account ID</p>
            <p className="mt-1 break-all text-sm">{session.user.id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Authentication</p>
            <p className="mt-1 font-semibold">Email account</p>
          </div>
        </div>

        <p className="mt-6 rounded-xl bg-green-50 p-4 text-sm text-green-800">
          Profile editing and additional buyer/operator details can be managed
          through the account settings when those backend features are enabled.
        </p>
      </section>

      <Link
        href="/dashboard/orders"
        className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
      >
        View My Orders
      </Link>
    </main>
  );
}

