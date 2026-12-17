"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf, Menu, ShoppingBasket, User, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  async function handleLogout() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out successfully");
          router.push("/");
          router.refresh();
        },
        onError: () => {
          toast.error("Unable to log out");
        },
      },
    });
  }

  const links = [
    { href: "/", label: "Home" },
    { href: "/batches", label: "Explore Harvest" },
    { href: "/about", label: "About Us" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6eadf] bg-[#fffefb]/95 backdrop-blur">
      <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174c35] text-white">
            <Leaf size={22} />
          </span>
          <span className="text-xl font-black tracking-tight text-[#174c35]">
            Krishi<span className="text-[#e28b37]">Haat</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#526052] transition hover:text-[#174c35]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!isPending && session ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-full border border-[#dce5d8] px-4 py-2 text-sm font-semibold text-[#174c35]"
              >
                <User size={16} /> Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-full bg-[#174c35] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#236446]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-bold text-[#174c35]">
                Log in
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-2 rounded-full bg-[#174c35] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#236446]"
              >
                <ShoppingBasket size={16} /> Get Started
              </Link>
            </>
          )}
        </div>

        <button
          className="text-[#174c35] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#e6eadf] bg-white px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-[#174c35]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={session ? "/dashboard" : "/login"}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-[#174c35]"
            >
              {session ? "Dashboard" : "Log in"}
            </Link>
            {session && (
              <button
                onClick={handleLogout}
                className="text-left font-semibold text-red-600"
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
