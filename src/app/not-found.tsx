import Link from "next/link";
import { Sprout } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="max-w-lg text-center">
        <Sprout className="mx-auto h-16 w-16 text-green-700" />
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-green-700">
          KrishiHaat
        </p>
        <h1 className="mt-3 text-7xl font-extrabold text-green-900">404</h1>
        <h2 className="mt-3 text-2xl font-bold">This field is empty!</h2>
        <p className="mt-3 text-gray-600">
          We couldn't find the page you're looking for. It may have moved or the
          link may be incorrect.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-green-700 px-7 py-3 font-semibold text-white hover:bg-green-800"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
