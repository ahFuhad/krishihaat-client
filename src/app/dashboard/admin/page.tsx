"use client";

import AdminNav from "@/components/admin-nav";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Boxes,
  ClipboardList,
  Leaf,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Users,
} from "lucide-react";
import { api } from "@/lib/api";

type DashboardStats = {
  totalUsers?: number;
  totalBuyers?: number;
  totalOperators?: number;
  pendingOperators?: number;
  verifiedOperators?: number;
  totalCrops?: number;
  totalBatches?: number;
  openBatches?: number;
  totalOrders?: number;
  paidOrders?: number;
  totalRevenue?: number;
  revenue?: number;
};

type ApiResponse<T> = { success: boolean; data: T; message?: string };

const links = [
  { title: "Crop catalogue", description: "Add, update and deactivate crops.", href: "/dashboard/admin/crops", icon: Sprout },
  { title: "Operator verification", description: "Review operator accounts and verification status.", href: "/dashboard/admin/operators", icon: BadgeCheck },
  { title: "All batches", description: "Review harvest batches across the marketplace.", href: "/dashboard/admin/batches", icon: Boxes },
  { title: "Orders & transactions", description: "Monitor orders and payment records.", href: "/dashboard/admin/orders", icon: ClipboardList },
];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api<ApiResponse<DashboardStats>>("/api/admin/dashboard");
      setStats(response.data ?? {});
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load admin statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadDashboard(); }, [loadDashboard]);

  const cards = [
    { label: "Total users", value: stats.totalUsers ?? stats.totalBuyers ?? 0, icon: Users, hint: "Registered marketplace users" },
    { label: "Operators", value: stats.totalOperators ?? 0, icon: ShieldCheck, hint: `${stats.pendingOperators ?? 0} awaiting verification` },
    { label: "Crop varieties", value: stats.totalCrops ?? 0, icon: Leaf, hint: "Available catalogue entries" },
    { label: "Harvest batches", value: stats.totalBatches ?? 0, icon: Boxes, hint: `${stats.openBatches ?? 0} currently open` },
    { label: "Orders", value: stats.totalOrders ?? 0, icon: ShoppingBag, hint: `${stats.paidOrders ?? 0} paid orders` },
    { label: "Recorded revenue", value: `৳${Number(stats.totalRevenue ?? stats.revenue ?? 0).toLocaleString("en-BD")}`, icon: BarChart3, hint: "Payment records total" },
  ];

  return (
    <main className="min-h-screen bg-[#f6f8f3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl"><AdminNav />
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-green-700"><ShieldCheck size={16} /> KRISHIHAAT ADMINISTRATION</p>
            <h1 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">Platform overview</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">Monitor marketplace activity, manage harvest listings and keep the KrishiHaat community healthy.</p>
          </div>
          <button onClick={() => void loadDashboard()} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-green-300 hover:text-green-800 disabled:opacity-60">
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh data
          </button>
        </header>

        {error && <section role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><p className="font-semibold">Dashboard data could not be loaded</p><p className="mt-1">{error}</p><button onClick={() => void loadDashboard()} className="mt-3 font-semibold underline underline-offset-4">Try again</button></section>}

        <section aria-label="Platform statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map(({ label, value, icon: Icon, hint }) => (
            <article key={label} className="rounded-2xl border border-green-100/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
              <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-medium text-gray-500">{label}</p><p className="mt-3 text-3xl font-bold tracking-tight text-gray-950">{loading ? <span className="inline-block h-9 w-20 animate-pulse rounded-lg bg-gray-100" /> : value}</p></div><span className="rounded-xl bg-green-50 p-3 text-green-700"><Icon size={21} /></span></div>
              <p className="mt-3 text-xs text-gray-500">{hint}</p>
            </article>
          ))}
        </section>

        <section className="mt-10">
          <div className="mb-4"><h2 className="text-xl font-bold text-gray-950">Management workspace</h2><p className="mt-1 text-sm text-gray-600">Choose an area to review or manage.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {links.map(({ title, description, href, icon: Icon }) => <Link key={href} href={href} className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md sm:p-6"><span className="rounded-xl bg-green-50 p-3 text-green-700"><Icon size={22} /></span><span className="min-w-0 flex-1"><span className="block font-semibold text-gray-950 group-hover:text-green-800">{title}</span><span className="mt-1 block text-sm leading-6 text-gray-600">{description}</span><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-700">Open workspace <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span></span></Link>)}
          </div>
        </section>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"><ShieldCheck size={18} className="mt-0.5 shrink-0" /><p><strong>Administrator access:</strong> Changes made here affect the live marketplace. Review operator and listing details carefully before approving or changing records.</p></div>
      </div>
    </main>
  );
}
