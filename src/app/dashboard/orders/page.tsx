"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
  Package,
  RefreshCw,
  ShoppingBag,
  CreditCard,
  Truck,
  CalendarDays,
  MapPin,
} from "lucide-react";

type Order = {
  _id: string;
  batchTitle: string;
  cropName: string;
  image?: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  tranId: string;
  createdAt: string;
  harvestDate: string;
  deliveryDistrict: string;
};

type OrdersResponse = {
  success: boolean;
  data: Order[];
};

function formatStatus(status: string) {
  return status.replace(/_/g, " ");
}

function statusStyle(status: string) {
  const normalized = status.toLowerCase();

  if (["confirmed", "paid", "delivered", "valid"].includes(normalized)) {
    return "bg-green-100 text-green-800";
  }

  if (
    ["failed", "cancelled", "refund_pending", "unpaid"].includes(normalized)
  ) {
    return "bg-red-100 text-red-800";
  }

  if (["dispatched", "processing"].includes(normalized)) {
    return "bg-blue-100 text-blue-800";
  }

  return "bg-amber-100 text-amber-800";
}

function formatDate(value?: string) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatMoney(value: number) {
  return `৳${Number(value || 0).toLocaleString("en-BD")}`;
}

export default function MyOrdersPage() {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const result = await api<OrdersResponse>("/api/orders/my-orders");
      setOrders(result.data || []);
      setError("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not load your orders.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;

    if (session) {
      void loadOrders();
    } else {
      setLoading(false);
    }
  }, [session, isPending, loadOrders]);

  if (isPending || loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-20 text-center">
        <div className="inline-flex items-center gap-3 text-muted-foreground">
          <RefreshCw className="h-5 w-5 animate-spin" />
          Loading your orders...
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Sign in to view your orders</h1>
        <p className="mt-2 text-muted-foreground">
          Your harvest orders will appear here after you sign in.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          Sign In
        </Link>
      </main>
    );
  }

  const totalSpent = orders.reduce(
    (total, order) =>
      order.paymentStatus.toLowerCase() === "paid"
        ? total + Number(order.totalAmount || 0)
        : total,
    0,
  );

  const activeOrders = orders.filter((order) =>
    ["confirmed", "dispatched"].includes(order.status.toLowerCase()),
  ).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold uppercase tracking-widest text-primary">
            Buyer dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            My Orders
          </h1>
          <p className="mt-2 text-muted-foreground">
            Track your harvest pre-orders and payment status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadOrders(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition hover:bg-muted disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total orders</p>
            <ShoppingBag className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-3 text-3xl font-bold">{orders.length}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Active orders</p>
            <Truck className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-3 text-3xl font-bold">{activeOrders}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Paid amount</p>
            <CreditCard className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-3 text-3xl font-bold">{formatMoney(totalSpent)}</p>
        </div>
      </div>

      {error && orders.length === 0 ? (
        <div className="rounded-2xl border border-destructive/30 bg-card p-10 text-center">
          <h2 className="text-xl font-semibold">Unable to load orders</h2>
          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
          <button
            type="button"
            onClick={() => void loadOrders()}
            className="mt-5 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
          >
            Try again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-12 text-center">
          <Package className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 text-xl font-semibold">No orders yet</h2>
          <p className="mt-2 text-muted-foreground">
            Discover fresh harvests and place your first pre-order.
          </p>
          <Link
            href="/batches"
            className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Browse Harvests
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <article
              key={order._id}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 p-5 sm:p-6">
                <div>
                  <h2 className="text-xl font-semibold">
                    {order.batchTitle || "Harvest batch"}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {order.cropName} · {order.quantityKg} kg
                  </p>
                  <p className="mt-2 break-all text-xs text-muted-foreground">
                    Reference: {order.tranId || order._id}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(order.status)}`}
                  >
                    {formatStatus(order.status)}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(order.paymentStatus)}`}
                  >
                    Payment: {formatStatus(order.paymentStatus)}
                  </span>
                </div>
              </div>

              <div className="grid gap-4 border-t border-border bg-muted/30 p-5 sm:grid-cols-3 sm:p-6">
                <div className="flex items-start gap-3">
                  <CalendarDays className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Harvest date
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {formatDate(order.harvestDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Delivery district
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {order.deliveryDistrict || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShoppingBag className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Order date</p>
                    <p className="mt-1 text-sm font-medium">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border p-5 sm:px-6">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {order.quantityKg} kg × {formatMoney(order.pricePerKg)} ·
                    Delivery {formatMoney(order.deliveryCharge)}
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    {formatMoney(order.totalAmount)}
                  </p>
                </div>

                <span className="text-xs text-muted-foreground">
                  KrishiHaat order
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
