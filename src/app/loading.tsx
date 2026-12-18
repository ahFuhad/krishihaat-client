import { Sprout } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center">
        <Sprout className="mx-auto h-12 w-12 animate-pulse text-green-700" />
        <p className="mt-4 font-medium text-gray-600">
          Preparing your fresh harvest...
        </p>
        <div className="mx-auto mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-green-100">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-green-700" />
        </div>
      </div>
    </main>
  );
}
