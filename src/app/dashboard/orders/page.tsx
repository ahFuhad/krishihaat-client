"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Package, RefreshCw } from "lucide-react";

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

function statusStyle(status: string) {
  if (status === "confirmed" || status === "paid") {
    return "bg-green-100 text-green-800";
  }
  if (status === "failed" || status === "cancelled") {
    return "bg-red-100 text-red-800";
  }
  return "bg-yellow-100 text-yellow-800";
}

export default function MyOrdersPage() {
  const { data: session, isPending } = authClient.useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadOrders() {
    setLoading(true);
    try {
      const result = await api<OrdersResponse>("/api/orders/my-orders");
      setOrders(result.data || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not load orders",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (session) {
      void loadOrders();
    } else if (!isPending) {
      setLoading(false);
    }
  }, [session, isPending]);

  if (isPending || loading) {
    return <main className="p-10 text-center">Loading your orders...</main>;
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Sign in to view your orders</h1>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 text-white"
        >
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-medium text-green-700">Buyer Dashboard</p>
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="mt-2 text-gray-600">
            Track your harvest pre-orders and payment status.
          </p>
        </div>
        <button
          onClick={() => void loadOrders()}
          className="rounded-xl border px-4 py-2 hover:bg-gray-50"
        >
          <RefreshCw className="mr-2 inline h-4 w-4" />
          Refresh
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center">
          <Package className="mx-auto h-12 w-12 text-green-700" />
          <h2 className="mt-4 text-xl font-semibold">No orders yet</h2>
          <p className="mt-2 text-gray-600">
            Browse fresh harvests and place your first pre-order.
          </p>
          <Link
            href="/batches"
            className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 text-white"
          >
            Browse Harvests
          </Link>
        </div>
      ) : (
        <div className="grid gap-5">
          {orders.map((order) => (
            <article
              key={order._id}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">{order.batchTitle}</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {order.cropName} · {order.quantityKg} kg ·{" "}
                    {order.deliveryDistrict}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    Order reference: {order.tranId}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${statusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${statusStyle(order.paymentStatus)}`}
                  >
                    Payment: {order.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <p className="text-lg font-bold">
                  ৳{order.totalAmount.toLocaleString("en-BD")}
                </p>
                <p className="text-sm text-gray-500">
                  Ordered: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
