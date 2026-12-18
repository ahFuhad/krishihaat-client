"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { toast } from "sonner";

type Profile = {
  name: string;
  email: string;
  role: "user" | "operator" | "admin";
  image?: string;
  phone?: string;
  address?: string;
  farmName?: string;
  isVerified: boolean;
};

type ProfileResponse = {
  success: boolean;
  data: Profile;
};

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [farmName, setFarmName] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadProfile() {
      try {
        const result = await api<ProfileResponse>("/api/profile/me");

        if (!active) return;

        setProfile(result.data);
        setName(result.data.name || "");
        setPhone(result.data.phone || "");
        setAddress(result.data.address || "");
        setFarmName(result.data.farmName || "");
      } catch (error) {
        if (active) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Unable to load your profile.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [session, isPending]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }

    setSaving(true);

    try {
      const result = await api<ProfileResponse>("/api/profile/me", {
        method: "PATCH",
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          farmName: farmName.trim(),
        }),
      });

      setProfile(result.data);
      setName(result.data.name || "");
      setPhone(result.data.phone || "");
      setAddress(result.data.address || "");
      setFarmName(result.data.farmName || "");

      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update your profile.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (isPending || loading) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-muted-foreground">Loading your profile...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">
          Please sign in to view your profile
        </h1>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          Sign In
        </Link>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Profile unavailable</h1>
        <p className="mt-3 text-muted-foreground">
          We could not retrieve your profile. Please try again later.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-block text-primary hover:underline"
        >
          Back to dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <div>
        <p className="font-semibold uppercase tracking-widest text-primary">
          Account settings
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="mt-2 text-muted-foreground">
          Keep your KrishiHaat account information up to date.
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Personal information</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Update the information associated with your account.
            </p>
          </div>

          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium capitalize text-primary">
            {profile.role}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Full name
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email address
              </label>
              <input
                id="email"
                value={profile.email}
                disabled
                className="w-full cursor-not-allowed rounded-lg border border-input bg-muted px-4 py-3 text-sm text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={30}
                placeholder="Your phone number"
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="farmName" className="text-sm font-medium">
                Farm name
              </label>
              <input
                id="farmName"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                maxLength={100}
                placeholder="Your farm name (if applicable)"
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="address" className="text-sm font-medium">
              Address / District
            </label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              maxLength={500}
              placeholder="Enter your delivery address and district"
              className="w-full resize-y rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {profile.role === "operator" && (
            <div className="rounded-xl bg-muted p-4 text-sm">
              <p className="font-semibold">Operator verification</p>
              <p className="mt-1 text-muted-foreground">
                {profile.isVerified
                  ? "Your operator account is verified."
                  : "Your operator account is awaiting administrator verification."}
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-3 border-t border-border pt-5">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving changes..." : "Save changes"}
            </button>

            <Link
              href="/dashboard"
              className="rounded-lg border border-border px-6 py-3 font-semibold transition hover:bg-muted"
            >
              Back to dashboard
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
