"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Leaf, Menu, ShoppingBasket, User, X, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const links = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Explore Harvest" },
  { href: "/about", label: "About Us" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  async function handleLogout() {
    setMenuOpen(false);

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

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6eadf] bg-[#fffefb]/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="KrishiHaat home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174c35] text-white shadow-sm">
            <Leaf size={22} />
          </span>

          <span className="text-xl font-black tracking-tight text-[#174c35]">
            Krishi<span className="text-[#e28b37]">Haat</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`relative py-2 text-sm font-semibold transition ${
                isActive(link.href)
                  ? "text-[#174c35] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#e28b37]"
                  : "text-[#657365] hover:text-[#174c35]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!isPending &&
            (session ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-full border border-[#dce5d8] px-4 py-2.5 text-sm font-semibold text-[#174c35] transition hover:border-[#174c35] hover:bg-[#f2f7ed]"
                >
                  <User size={16} />
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full bg-[#174c35] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#236446]"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-bold text-[#174c35] transition hover:text-[#e28b37]"
                >
                  Log in
                </Link>

                <Link
                  href="/register"
                  className="flex items-center gap-2 rounded-full bg-[#174c35] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#236446]"
                >
                  <ShoppingBasket size={16} />
                  Get Started
                </Link>
              </>
            ))}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#174c35] transition hover:bg-[#edf3e8] md:hidden"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#e6eadf] bg-white px-5 py-5 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  isActive(link.href)
                    ? "bg-[#edf3e8] text-[#174c35]"
                    : "text-[#526052] hover:bg-[#f6f8f3] hover:text-[#174c35]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {!isPending && (
              <>
                {session ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-[#174c35] hover:bg-[#f6f8f3]"
                    >
                      <User size={17} />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-2 rounded-lg px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="mt-2 grid grid-cols-2 gap-3 border-t border-[#e6eadf] pt-4">
                    <Link
                      href="/login"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-full border border-[#dce5d8] px-4 py-3 text-center text-sm font-bold text-[#174c35]"
                    >
                      Log in
                    </Link>

                    <Link
                      href="/register"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-full bg-[#174c35] px-4 py-3 text-center text-sm font-bold text-white"
                    >
                      <ShoppingBasket size={16} />
                      Get Started
                    </Link>
                  </div>
                )}
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
