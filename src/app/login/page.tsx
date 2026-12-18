"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf, LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      await authClient.signIn.email(
        {
          email: email.trim().toLowerCase(),
          password,
        },
        {
          onSuccess: () => {
            toast.success("Welcome back!");
            router.push("/dashboard");
            router.refresh();
          },
          onError: (ctx) => {
            toast.error(ctx.error.message || "Login failed");
          },
        },
      );
    } catch {
      toast.error("Unable to sign in");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-[#e5eadf] bg-white p-8 shadow-sm">
        <div className="mb-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#174c35] text-white">
            <Leaf size={28} />
          </div>
          <h1 className="mt-5 text-3xl font-black text-[#174c35]">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-[#667466]">
            Sign in to explore and order fresh harvests.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold">
              Email address
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">Password</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174c35] py-3.5 font-bold text-white transition hover:bg-[#236446] disabled:opacity-60"
          >
            {loading && <LoaderCircle className="animate-spin" size={18} />}
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#667466]">
          Don't have an account?{" "}
          <Link href="/register" className="font-bold text-[#174c35]">
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}
