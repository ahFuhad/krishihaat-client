"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Package, UserRound, Sprout } from "lucide-react";

export default function DashboardPage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <main className="p-10 text-center">Loading dashboard...</main>;
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Sign in to access your dashboard</h1>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 text-white"
        >
          Sign In
        </Link>
      </main>
    );
  }

  const links = [
    {
      title: "My Orders",
      description: "View your harvest orders and payment status.",
      href: "/dashboard/orders",
      icon: Package,
    },
    {
      title: "My Profile",
      description: "View your account details.",
      href: "/dashboard/profile",
      icon: UserRound,
    },
    {
      title: "Browse Harvests",
      description: "Explore available crops and pre-order fresh produce.",
      href: "/batches",
      icon: Sprout,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="font-medium text-green-700">KrishiHaat Account</p>
      <h1 className="mt-1 text-3xl font-bold">Welcome, {session.user.name}!</h1>
      <p className="mt-2 text-gray-600">
        Manage your account and harvest pre-orders from one place.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.title}
              href={link.href}
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Icon className="h-9 w-9 text-green-700" />
              <h2 className="mt-4 text-xl font-semibold">{link.title}</h2>
              <p className="mt-2 text-sm text-gray-600">{link.description}</p>
              <p className="mt-5 font-medium text-green-700">Open →</p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
