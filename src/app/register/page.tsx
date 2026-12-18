"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf, LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      await authClient.signUp.email(
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        },
        {
          onSuccess: () => {
            toast.success("Account created successfully!");
            router.push("/dashboard");
            router.refresh();
          },
          onError: (ctx) => {
            toast.error(ctx.error.message || "Registration failed");
          },
        },
      );
    } catch {
      toast.error("Unable to create account");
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
            Join KrishiHaat
          </h1>
          <p className="mt-2 text-sm text-[#667466]">
            Create your account and discover fresh harvests.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold">Full name</label>
            <input
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
            />
          </div>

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
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174c35] py-3.5 font-bold text-white transition hover:bg-[#236446] disabled:opacity-60"
          >
            {loading && <LoaderCircle className="animate-spin" size={18} />}
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#667466]">
          Already registered?{" "}
          <Link href="/login" className="font-bold text-[#174c35]">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
