"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Clock3,
  Leaf,
  Package,
  RefreshCw,
  ShoppingBag,
  Sprout,
  Truck,
} from "lucide-react";
import { api } from "@/lib/api";

type DashboardStats = {
  totalBatches: number;
  openBatches: number;
  confirmedOrders: number;
  totalKgSold: number;
};

type Profile = {
  role?: string;
  isVerified?: boolean;
  farmName?: string;
  name?: string;
};

type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

const initialStats: DashboardStats = {
  totalBatches: 0,
  openBatches: 0,
  confirmedOrders: 0,
  totalKgSold: 0,
};

export default function OperatorDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [dashboardResponse, profileResponse] = await Promise.all([
        api<ApiResponse<DashboardStats>>("/api/operator/dashboard"),
        api<ApiResponse<Profile>>("/api/profile/me"),
      ]);

      setStats(dashboardResponse.data ?? initialStats);
      setProfile(profileResponse.data ?? null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your operator dashboard.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const statCards = [
    {
      label: "Total batches",
      value: stats.totalBatches,
      icon: Boxes,
      description: "All your harvest batches",
    },
    {
      label: "Open batches",
      value: stats.openBatches,
      icon: Sprout,
      description: "Available for pre-order",
    },
    {
      label: "Confirmed orders",
      value: stats.confirmedOrders,
      icon: ShoppingBag,
      description: "Paid customer orders",
    },
    {
      label: "Harvest sold",
      value: `${stats.totalKgSold} kg`,
      icon: Package,
      description: "Total quantity sold",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f8f3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-700">
              <Leaf size={16} />
              KRISHIHAAT OPERATOR PORTAL
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Operator dashboard
            </h1>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Manage your harvest batches and keep track of customer orders.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadDashboard()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {profile && (
          <section className="mb-8 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Welcome back
                </p>
                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  {profile.farmName || profile.name || "Farm operator"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your farm management workspace
                </p>
              </div>

              <div>
                {profile.isVerified ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm font-semibold text-green-700">
                    <CheckCircle2 size={16} />
                    Verified operator
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
                    <Clock3 size={16} />
                    Verification pending
                  </span>
                )}
              </div>
            </div>

            {!profile.isVerified && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                Your operator account is waiting for admin verification. You can
                review your profile, but you cannot publish harvest batches
                until your account is verified.
              </div>
            )}
          </section>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <p className="font-semibold">Could not load dashboard</p>
            <p className="mt-1">{error}</p>
            <button
              type="button"
              onClick={() => void loadDashboard()}
              className="mt-3 font-semibold underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        )}

        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Your farm overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A quick look at your harvest activity.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-green-50 p-3 text-green-700">
                      <Icon size={21} />
                    </div>
                    <span className="text-xs font-medium text-gray-400">
                      OVERVIEW
                    </span>
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-1 text-3xl font-bold text-gray-900">
                    {loading ? "—" : item.value}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Manage your farm
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Access the tools you need to manage your harvest business.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/dashboard/operator/batches"
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-green-50 p-3 text-green-700">
                  <Sprout size={24} />
                </div>
                <ArrowRight
                  size={20}
                  className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-green-700"
                />
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">
                Harvest batch management
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Publish new harvest batches, update available quantities, edit
                batch information, and manage cancellations.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700">
                Manage batches <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              href="/dashboard/operator/orders"
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-orange-50 p-3 text-orange-700">
                  <Truck size={24} />
                </div>
                <ArrowRight
                  size={20}
                  className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-green-700"
                />
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">
                Customer orders
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Review orders for your harvest batches and update delivery
                progress from confirmed to dispatched and delivered.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700">
                Manage orders <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">
              Keep your farm profile up to date
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Update your contact details and farm information.
            </p>
          </div>
          <Link
            href="/dashboard/profile"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700"
          >
            Edit profile <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
