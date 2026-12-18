"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, PackageCheck, RefreshCw, Truck } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Order = {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image?: string;
  farmName?: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone?: string;
  deliveryAddress?: string;
  deliveryDistrict?: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status:
    | "pending"
    | "confirmed"
    | "dispatched"
    | "delivered"
    | "failed"
    | "cancelled";
  paymentStatus: "unpaid" | "paid" | "refund_pending";
  tranId?: string;
  createdAt: string;
};

type OrdersResponse = {
  success: boolean;
  data: Order[];
};

type FilterStatus = "all" | Order["status"];

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  dispatched: "bg-violet-100 text-violet-800",
  delivered: "bg-emerald-100 text-emerald-800",
  failed: "bg-rose-100 text-rose-800",
  cancelled: "bg-slate-100 text-slate-700",
};

function formatDate(value: string) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function money(value: number) {
  return `৳${Number(value || 0).toLocaleString("en-BD")}`;
}

export default function OperatorOrdersPage() {
  const { data: session, isPending } = authClient.useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [filter, setFilter] = useState<FilterStatus>("all");

  const loadOrders = useCallback(async () => {
    setLoading(true);

    try {
      const result = await api<OrdersResponse>("/api/operator/orders");
      setOrders(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to load orders.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      setLoading(false);
      return;
    }

    void loadOrders();
  }, [session, isPending, loadOrders]);

  const visibleOrders = useMemo(
    () =>
      filter === "all"
        ? orders
        : orders.filter((order) => order.status === filter),
    [orders, filter],
  );

  const confirmedCount = orders.filter(
    (order) => order.status === "confirmed",
  ).length;

  const dispatchedCount = orders.filter(
    (order) => order.status === "dispatched",
  ).length;

  const deliveredCount = orders.filter(
    (order) => order.status === "delivered",
  ).length;

  const totalKg = orders
    .filter((order) =>
      ["confirmed", "dispatched", "delivered"].includes(order.status),
    )
    .reduce((sum, order) => sum + Number(order.quantityKg || 0), 0);

  async function updateStatus(
    order: Order,
    nextStatus: "dispatched" | "delivered",
  ) {
    const message =
      nextStatus === "dispatched"
        ? "Mark this order as dispatched?"
        : "Mark this order as delivered?";

    if (!window.confirm(message)) return;

    setUpdatingId(order._id);

    try {
      await api(`/api/operator/orders/${order._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });

      toast.success(
        nextStatus === "dispatched"
          ? "Order marked as dispatched."
          : "Order marked as delivered.",
      );

      await loadOrders();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to update order.",
      );
    } finally {
      setUpdatingId("");
    }
  }

  if (isPending || loading) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-20 text-center">
        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#174c35] border-t-transparent" />
        <p className="mt-4 text-sm text-slate-500">Loading your orders...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Sign in required</h1>
        <p className="mt-3 text-slate-600">
          Sign in to manage orders for your harvest batches.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-xl bg-[#174c35] px-6 py-3 font-semibold text-white"
        >
          Sign in
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Link
        href="/dashboard/operator"
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#174c35] hover:underline"
      >
        <ArrowLeft size={16} />
        Operator dashboard
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#64816d]">
            Farm management
          </p>
          <h1 className="mt-2 text-3xl font-black text-[#173d2b] sm:text-4xl">
            Customer orders
          </h1>
          <p className="mt-2 text-slate-600">
            Review buyer details and keep each order's delivery status updated.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadOrders()}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh orders
        </button>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total orders", value: orders.length, icon: "📦" },
          { label: "Awaiting dispatch", value: confirmedCount, icon: "🧾" },
          { label: "On the way", value: dispatchedCount, icon: "🚚" },
          { label: "Delivered", value: deliveredCount, icon: "✅" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
              <span className="text-xl">{item.icon}</span>
            </div>
            <p className="mt-3 text-3xl font-black text-[#173d2b]">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <div className="mt-5 rounded-2xl bg-[#edf4e9] px-5 py-4">
        <p className="text-sm text-[#41634b]">
          Total fulfilled or active quantity
        </p>
        <p className="mt-1 text-2xl font-black text-[#174c35]">
          {totalKg.toLocaleString("en-BD")} kg
        </p>
      </div>

      <section className="mt-9">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-bold text-slate-900">Order list</h2>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value as FilterStatus)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[#174c35]"
            aria-label="Filter orders by status"
          >
            <option value="all">All orders</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="dispatched">Dispatched</option>
            <option value="delivered">Delivered</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {visibleOrders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
            <PackageCheck className="mx-auto text-slate-400" size={38} />
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No orders found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              {filter === "all"
                ? "Orders for your harvest batches will appear here."
                : "There are no orders with this status."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleOrders.map((order) => {
              const canDispatch =
                order.status === "confirmed" && order.paymentStatus === "paid";
              const canDeliver =
                order.status === "dispatched" && order.paymentStatus === "paid";
              const isUpdating = updatingId === order._id;

              return (
                <article
                  key={order._id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex flex-col gap-4 p-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-[#173d2b]">
                          {order.batchTitle ||
                            order.cropName ||
                            "Harvest order"}
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[order.status] || "bg-slate-100 text-slate-700"}`}
                        >
                          {order.status}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            order.paymentStatus === "paid"
                              ? "bg-emerald-100 text-emerald-800"
                              : order.paymentStatus === "refund_pending"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {order.paymentStatus === "refund_pending"
                            ? "Refund pending"
                            : order.paymentStatus === "paid"
                              ? "Paid"
                              : "Unpaid"}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-slate-500">
                        {order.cropName || "Crop"} · Order{" "}
                        {order._id.slice(-8).toUpperCase()}
                      </p>

                      <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                            Buyer
                          </p>
                          <p className="mt-1 font-semibold text-slate-800">
                            {order.buyerName || "Buyer"}
                          </p>
                          <p className="mt-1 break-all text-sm text-slate-500">
                            {order.buyerEmail}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {order.buyerPhone || "Phone not provided"}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                            Delivery address
                          </p>
                          <p className="mt-1 text-sm leading-6 text-slate-700">
                            {order.deliveryAddress || "Address not provided"}
                          </p>
                          <p className="text-sm text-slate-500">
                            {order.deliveryDistrict || "District not provided"}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                            Order details
                          </p>
                          <p className="mt-1 text-sm text-slate-700">
                            Quantity: <strong>{order.quantityKg} kg</strong>
                          </p>
                          <p className="mt-1 text-sm text-slate-700">
                            Price: {money(order.pricePerKg)}/kg
                          </p>
                          <p className="mt-1 text-sm text-slate-700">
                            Delivery: {money(order.deliveryCharge)}
                          </p>
                          <p className="mt-2 text-lg font-black text-[#174c35]">
                            {money(order.totalAmount)}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-xs text-slate-400">
                        Placed {formatDate(order.createdAt)}
                        {order.tranId ? ` · Transaction: ${order.tranId}` : ""}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col gap-2 lg:w-48">
                      {canDispatch && (
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => void updateStatus(order, "dispatched")}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174c35] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#103b28] disabled:opacity-50"
                        >
                          <Truck size={16} />
                          {isUpdating ? "Updating..." : "Mark dispatched"}
                        </button>
                      )}

                      {canDeliver && (
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => void updateStatus(order, "delivered")}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                        >
                          <PackageCheck size={16} />
                          {isUpdating ? "Updating..." : "Mark delivered"}
                        </button>
                      )}

                      {!canDispatch && !canDeliver && (
                        <p className="rounded-xl bg-slate-50 px-3 py-3 text-center text-xs leading-5 text-slate-500">
                          {order.status === "confirmed" &&
                          order.paymentStatus !== "paid"
                            ? "Dispatch is available after payment."
                            : order.status === "delivered" ||
                                order.status === "cancelled" ||
                                order.status === "failed"
                              ? "This order is in its final status."
                              : "No status action available."}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
