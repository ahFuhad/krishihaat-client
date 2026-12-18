"use client";

import { useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("KrishiHaat application error:", error);
    toast.error("Something went wrong. Please try again.");
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="max-w-lg text-center">
        <AlertTriangle className="mx-auto h-14 w-14 text-orange-500" />
        <h1 className="mt-5 text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-gray-600">
          An unexpected error occurred while loading this page. Please try
          again.
        </p>
        {error.digest && (
          <p className="mt-3 text-xs text-gray-400">
            Error reference: {error.digest}
          </p>
        )}
        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => reset()}
            className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-xl border px-6 py-3 font-semibold hover:bg-gray-50"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
