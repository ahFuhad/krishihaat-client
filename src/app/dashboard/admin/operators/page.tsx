"use client";

import AdminNav from "@/components/admin-nav";
import { useCallback, useEffect, useState } from "react";
import { BadgeCheck, Clock3, RefreshCw, ShieldCheck, UserRound } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Operator = { _id: string; name?: string; email: string; farmName?: string; phone?: string; address?: string; isVerified?: boolean; createdAt?: string };
type Response = { success: boolean; data: Operator[]; message?: string };

export default function AdminOperatorsPage() {
  const [operators, setOperators] = useState<Operator[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const result = await api<Response>("/api/admin/users?role=operator"); setOperators(Array.isArray(result.data) ? result.data : []); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to load operators."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  async function toggle(operator: Operator) {
    const next = !operator.isVerified;
    const action = next ? "verify" : "remove verification from";
    if (!window.confirm(`Are you sure you want to ${action} ${operator.name || operator.email}?`)) return;
    setBusy(operator._id);
    try {
      await api(`/api/admin/operators/${operator._id}/verification`, { method: "PATCH", body: JSON.stringify({ isVerified: next }) });
      toast.success(next ? "Operator verified." : "Operator verification removed.");
      await load();
    } catch (e) { toast.error(e instanceof Error ? e.message : "Could not update verification."); }
    finally { setBusy(null); }
  }
  return <main className="min-h-screen bg-[#f6f8f3] px-4 py-8 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><AdminNav />
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-sm font-bold tracking-widest text-green-700">ADMIN / PEOPLE</p><h1 className="text-3xl font-bold text-gray-950">Operator verification</h1><p className="mt-2 text-sm text-gray-600">Review farm operator accounts and manage their verification status.</p></div><button onClick={() => void load()} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold text-gray-700"><RefreshCw size={16} className={loading ? "animate-spin" : ""}/> Refresh</button></header>
    <div className="mb-5 grid gap-3 sm:grid-cols-3"><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-gray-500">Total operators</p><p className="mt-2 text-3xl font-bold">{operators.length}</p></div><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-gray-500">Verified</p><p className="mt-2 text-3xl font-bold text-green-700">{operators.filter(x => x.isVerified).length}</p></div><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-gray-500">Pending review</p><p className="mt-2 text-3xl font-bold text-amber-700">{operators.filter(x => !x.isVerified).length}</p></div></div>
    {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error} <button onClick={() => void load()} className="ml-2 font-semibold underline">Retry</button></div>}
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"><div className="border-b px-5 py-4"><h2 className="font-semibold text-gray-900">Operator accounts</h2><p className="mt-1 text-xs text-gray-500">Only verified operators can publish harvest batches.</p></div>
      {loading ? <div className="p-10 text-center text-sm text-gray-500">Loading operator accounts…</div> : operators.length === 0 ? <div className="p-12 text-center"><UserRound className="mx-auto text-gray-300" size={34}/><p className="mt-3 font-semibold text-gray-800">No operators found</p><p className="mt-1 text-sm text-gray-500">Operator registrations will appear here.</p></div> : <div className="divide-y">{operators.map(op => <article key={op._id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex min-w-0 gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700"><UserRound size={20}/></span><div className="min-w-0"><p className="truncate font-semibold text-gray-900">{op.name || "Unnamed operator"}</p><p className="truncate text-sm text-gray-500">{op.email}</p><p className="mt-1 text-xs text-gray-500">{op.farmName || "Farm name not provided"}{op.phone ? ` · ${op.phone}` : ""}</p></div></div><div className="flex flex-wrap items-center gap-3">{op.isVerified ? <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700"><BadgeCheck size={14}/> Verified</span> : <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800"><Clock3 size={14}/> Pending</span>}<button disabled={busy === op._id} onClick={() => void toggle(op)} className={`rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50 ${op.isVerified ? "border border-gray-200 text-gray-700 hover:bg-gray-50" : "bg-green-700 text-white hover:bg-green-800"}`}>{busy === op._id ? "Saving…" : op.isVerified ? "Remove verification" : "Verify operator"}</button></div></article>)}</div>}
    </section>
  </div></main>;
}
