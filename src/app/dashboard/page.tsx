"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

type Profile = {
  name: string;
  email: string;
  role: "user" | "operator" | "admin";
  isVerified: boolean;
  farmName?: string;
};

type ProfileResponse = {
  success: boolean;
  data: Profile;
};

const dashboardLinks = {
  user: [
    {
      title: "My orders",
      description: "Track your harvest orders.",
      href: "/dashboard/orders",
    },
    {
      title: "Payment history",
      description: "Review your completed and pending payments.",
      href: "/dashboard/payments",
    },
    {
      title: "Harvest assistant",
      description: "Get help choosing and caring for fresh produce.",
      href: "/dashboard/assistant",
    },
    {
      title: "My profile",
      description: "Manage your personal information.",
      href: "/dashboard/profile",
    },
    {
      title: "Browse harvests",
      description: "Explore available farm batches.",
      href: "/batches",
    },
  ],
  operator: [
    {
      title: "Operator overview",
      description: "View your farm activity.",
      href: "/dashboard/operator",
    },
    {
      title: "Manage batches",
      description: "Manage your harvest batches.",
      href: "/dashboard/operator/batches",
    },
    {
      title: "Orders",
      description: "Review orders for your batches.",
      href: "/dashboard/operator/orders",
    },
    {
      title: "My profile",
      description: "Manage your operator profile.",
      href: "/dashboard/profile",
    },
  ],
  admin: [
    {
      title: "Admin overview",
      description: "View platform statistics.",
      href: "/dashboard/admin",
    },
    {
      title: "Manage crops",
      description: "Manage the crop catalogue.",
      href: "/dashboard/admin/crops",
    },
    {
      title: "Manage operators",
      description: "Review operator verification.",
      href: "/dashboard/admin/operators",
    },
    {
      title: "Manage batches",
      description: "Review harvest listings across the platform.",
      href: "/dashboard/admin/batches",
    },
    {
      title: "Manage orders",
      description: "Review platform orders.",
      href: "/dashboard/admin/orders",
    },
  ],
};

export default function DashboardPage() {
  const { data: session, isPending } = authClient.useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending || !session) return;

    let active = true;

    async function loadProfile() {
      try {
        const result = await api<ProfileResponse>("/api/profile/me");

        if (active) {
          setProfile(result.data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load your profile.",
          );
        }
      } finally {
        if (active) setProfileLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [session, isPending]);

  if (isPending || (session && profileLoading)) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-20">
        <p className="text-center text-muted-foreground">
          Loading your dashboard...
        </p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">Sign in required</h1>
        <p className="mt-3 text-muted-foreground">
          Please sign in to access your KrishiHaat dashboard.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          Sign in
        </Link>
      </main>
    );
  }

  if (error || !profile) {
    return (
      <main className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Unable to load dashboard</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {error || "Your profile could not be found."}
        </p>
        <Link
          href="/dashboard/profile"
          className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          View profile
        </Link>
      </main>
    );
  }

  const role = profile.role;
  const links = dashboardLinks[role];

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          {role === "admin"
            ? "Administration"
            : role === "operator"
              ? "Farm workspace"
              : "Buyer workspace"}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome, {profile.name}
        </h1>
        <p className="mt-2 text-muted-foreground">{profile.email}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium capitalize text-primary">
            {role}
          </span>

          {role === "operator" && (
            <span className="rounded-full bg-muted px-3 py-1 text-sm font-medium">
              {profile.isVerified
                ? "Verified operator"
                : "Verification pending"}
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-md"
          >
            <h2 className="text-lg font-semibold group-hover:text-primary">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {item.description}
            </p>
            <span className="mt-5 inline-block text-sm font-semibold text-primary">
              Open →
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
