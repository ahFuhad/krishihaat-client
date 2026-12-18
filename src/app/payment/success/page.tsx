"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2, PackageCheck } from "lucide-react";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
      <div className="w-full rounded-3xl border bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto mb-5 h-16 w-16 text-green-600" />
        <h1 className="text-3xl font-bold text-green-800">
          Payment Submitted!
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-gray-600">
          Thank you for ordering from KrishiHaat. Your payment has been
          submitted successfully. Your order will be confirmed after our payment
          system verifies it.
        </p>

        {sessionId && (
          <p className="mt-4 break-all rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
            Payment session: {sessionId}
          </p>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard/orders"
            className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            View My Orders
          </Link>
          <Link
            href="/batches"
            className="rounded-xl border px-6 py-3 font-semibold hover:bg-gray-50"
          >
            Browse Harvests
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="p-16 text-center">Loading payment result...</main>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
