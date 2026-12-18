import Link from "next/link";
import { CircleX, ShoppingBasket } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
      <div className="w-full rounded-3xl border bg-white p-8 text-center shadow-sm">
        <CircleX className="mx-auto mb-5 h-16 w-16 text-orange-500" />
        <h1 className="text-3xl font-bold">Payment Cancelled</h1>
        <p className="mx-auto mt-4 max-w-lg text-gray-600">
          Your checkout was cancelled. No successful payment was recorded. You
          can return to your orders or browse available harvests and try again.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard/orders"
            className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            My Orders
          </Link>
          <Link
            href="/batches"
            className="rounded-xl border px-6 py-3 font-semibold hover:bg-gray-50"
          >
            <ShoppingBasket className="mr-2 inline h-4 w-4" />
            Browse Harvests
          </Link>
        </div>
      </div>
    </main>
  );
}
