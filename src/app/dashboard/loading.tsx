export default function DashboardLoading() {
  return (
    <main className="mx-auto max-w-6xl animate-pulse px-4 py-12">
      <div className="h-4 w-32 rounded bg-gray-200" />
      <div className="mt-3 h-9 w-64 rounded bg-gray-200" />
      <div className="mt-3 h-4 w-80 max-w-full rounded bg-gray-100" />

      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="rounded-2xl border p-6">
            <div className="h-9 w-9 rounded-lg bg-gray-200" />
            <div className="mt-5 h-6 w-32 rounded bg-gray-200" />
            <div className="mt-3 h-4 w-full rounded bg-gray-100" />
            <div className="mt-2 h-4 w-2/3 rounded bg-gray-100" />
          </div>
        ))}
      </div>
    </main>
  );
}

