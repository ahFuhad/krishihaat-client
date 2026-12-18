"use client";

import AdminNav from "@/components/admin-nav";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { Leaf, Pencil, Plus, RefreshCw, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Crop = { _id: string; name: string; slug?: string; category: string; description?: string; image?: string; unit?: string; isActive: boolean };
type Result = { success: boolean; data: Crop[]; message?: string };
type CropForm = { name: string; slug: string; category: string; description: string; image: string; unit: string };
const emptyForm: CropForm = { name: "", slug: "", category: "Vegetables", description: "", image: "", unit: "kg" };

export default function AdminCropsPage() {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<CropForm>(emptyForm);
  const load = useCallback(async () => { setLoading(true); setError(""); try { const r = await api<Result>("/api/admin/crops"); setCrops(Array.isArray(r.data) ? r.data : []); } catch (e) { setError(e instanceof Error ? e.message : "Unable to load crops."); } finally { setLoading(false); } }, []);
  useEffect(() => { void load(); }, [load]);
  function startEdit(crop: Crop) { setEditing(crop._id); setForm({ name: crop.name, slug: crop.slug || "", category: crop.category, description: crop.description || "", image: crop.image || "", unit: crop.unit || "kg" }); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function reset() { setEditing(null); setForm(emptyForm); }
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSaving(true); try { const body = { ...form, slug: form.slug.trim() || form.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") }; await api(editing ? `/api/crops/${editing}` : "/api/crops", { method: editing ? "PATCH" : "POST", body: JSON.stringify(body) }); toast.success(editing ? "Crop updated." : "Crop added to catalogue."); reset(); await load(); } catch (e) { toast.error(e instanceof Error ? e.message : "Could not save crop."); } finally { setSaving(false); } }
  async function deactivate(crop: Crop) { if (!window.confirm(`Deactivate ${crop.name}? It will no longer be available for new harvest batches.`)) return; try { await api(`/api/admin/crops/${crop._id}`, { method: "DELETE" }); toast.success("Crop deactivated."); await load(); } catch (e) { toast.error(e instanceof Error ? e.message : "Could not deactivate crop."); } }
  return <main className="min-h-screen bg-[#f6f8f3] px-4 py-8 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><AdminNav />
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-sm font-bold tracking-widest text-green-700">ADMIN / CATALOGUE</p><h1 className="text-3xl font-bold text-gray-950">Crop management</h1><p className="mt-2 text-sm text-gray-600">Maintain the crop catalogue used by farm operators when creating batches.</p></div><button onClick={() => void load()} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold text-gray-700"><RefreshCw size={16} className={loading ? "animate-spin" : ""}/> Refresh</button></header>
    <div className="grid gap-6 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.5fr)]">
      <form onSubmit={submit} className="h-fit rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold text-gray-950">{editing ? "Edit crop" : "Add a crop"}</h2><p className="mt-1 text-xs text-gray-500">Fields marked * are required.</p></div><span className="rounded-xl bg-green-50 p-2.5 text-green-700">{editing ? <Pencil size={19}/> : <Plus size={19}/>}</span></div>
        <div className="space-y-4">{([['name','Crop name *'],['slug','URL slug'],['category','Category *'],['unit','Unit']] as const).map(([key,label]) => <label key={key} className="block text-sm font-medium text-gray-700">{label}<input required={key === "name" || key === "category"} value={form[key]} onChange={e => setForm(p => ({...p,[key]:e.target.value}))} placeholder={key === "name" ? "e.g. Tomato" : key === "slug" ? "e.g. tomato" : key === "category" ? "Vegetables" : "kg"} className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"/></label>)}
          <label className="block text-sm font-medium text-gray-700">Image URL<input type="url" value={form.image} onChange={e => setForm(p => ({...p,image:e.target.value}))} placeholder="https://…" className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"/></label>
          <label className="block text-sm font-medium text-gray-700">Description<textarea rows={3} value={form.description} onChange={e => setForm(p => ({...p,description:e.target.value}))} placeholder="A short description of this crop" className="mt-1.5 w-full resize-y rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"/></label>
        </div><div className="mt-5 flex gap-2"><button disabled={saving} className="flex-1 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50">{saving ? "Saving…" : editing ? "Save changes" : "Add crop"}</button>{editing && <button type="button" onClick={reset} className="rounded-xl border px-3 text-gray-600 hover:bg-gray-50" aria-label="Cancel edit"><X size={18}/></button>}</div>
      </form>
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"><div className="flex items-center justify-between border-b px-5 py-4"><div><h2 className="font-semibold text-gray-900">Crop catalogue</h2><p className="mt-1 text-xs text-gray-500">{crops.length} catalogue entries</p></div><span className="rounded-xl bg-green-50 p-2.5 text-green-700"><Leaf size={20}/></span></div>
        {error && <p role="alert" className="m-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}{loading ? <p className="p-10 text-center text-sm text-gray-500">Loading crops…</p> : crops.length === 0 ? <div className="p-12 text-center"><Leaf className="mx-auto text-gray-300" size={34}/><p className="mt-3 font-semibold">No crops found</p><p className="mt-1 text-sm text-gray-500">Add your first crop using the form.</p></div> : <div className="divide-y">{crops.map(crop => <article key={crop._id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex min-w-0 items-center gap-3">{crop.image ? <img src={crop.image} alt="" className="h-12 w-12 rounded-xl object-cover"/> : <span className="grid h-12 w-12 place-items-center rounded-xl bg-green-50 text-green-700"><Leaf size={20}/></span>}<div className="min-w-0"><p className="font-semibold text-gray-900">{crop.name}</p><p className="text-xs text-gray-500">{crop.category} · {crop.unit || "kg"}</p><span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${crop.isActive ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>{crop.isActive ? "Active" : "Inactive"}</span></div></div><div className="flex gap-2"><button onClick={() => startEdit(crop)} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"><Pencil size={14}/> Edit</button>{crop.isActive && <button onClick={() => void deactivate(crop)} className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"><Trash2 size={14}/> Deactivate</button>}</div></article>)}</div>}
      </section>
    </div>
  </div></main>;
}
