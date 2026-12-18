"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Loader2,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Sprout,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { api } from "@/lib/api";

type Crop = {
  _id: string;
  name: string;
  category: string;
  isActive: boolean;
};

type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";

type Batch = {
  _id: string;
  cropId: string;
  cropName: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
};

type Profile = {
  role: string;
  isVerified: boolean;
  farmName: string;
};

type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

type BatchForm = {
  cropId: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: string;
  pricePerKg: string;
  minOrderKg: string;
  deliveryCharge: string;
};

const EMPTY_FORM: BatchForm = {
  cropId: "",
  title: "",
  description: "",
  image: "",
  district: "",
  harvestDate: "",
  totalKg: "",
  pricePerKg: "",
  minOrderKg: "",
  deliveryCharge: "0",
};

function getTomorrowDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(value: string): string {
  if (!value) return "Not set";

  return new Date(value).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusClass(status: BatchStatus): string {
  switch (status) {
    case "open":
      return "bg-green-50 text-green-700";
    case "dispatched":
      return "bg-blue-50 text-blue-700";
    case "delivered":
      return "bg-purple-50 text-purple-700";
    case "cancelled":
      return "bg-red-50 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function OperatorBatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BatchForm>(EMPTY_FORM);

  const canManage = Boolean(
    profile?.role === "operator" &&
    profile.isVerified &&
    profile.farmName?.trim(),
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [batchResult, cropResult, profileResult] = await Promise.all([
        api<ApiResponse<Batch[]>>("/api/operator/batches"),
        api<ApiResponse<Crop[]>>("/api/crops"),
        api<ApiResponse<Profile>>("/api/profile/me"),
      ]);

      setBatches(Array.isArray(batchResult.data) ? batchResult.data : []);

      setCrops(
        (Array.isArray(cropResult.data) ? cropResult.data : []).filter(
          (crop) => crop.isActive !== false,
        ),
      );

      setProfile(profileResult.data ?? null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load your harvest batches.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  function updateField(field: keyof BatchForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function openCreateForm() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      cropId: crops[0]?._id ?? "",
    });
    setError("");
    setSuccess("");
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openEditForm(batch: Batch) {
    setEditingId(batch._id);

    setForm({
      cropId: batch.cropId,
      title: batch.title,
      description: batch.description ?? "",
      image: batch.image ?? "",
      district: batch.district,
      harvestDate: batch.harvestDate.slice(0, 10),
      totalKg: String(batch.totalKg),
      pricePerKg: String(batch.pricePerKg),
      minOrderKg: String(batch.minOrderKg),
      deliveryCharge: String(batch.deliveryCharge),
    });

    setError("");
    setSuccess("");
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!canManage) {
      setError("Your operator account must be verified and have a farm name.");
      return;
    }

    const totalKg = Number(form.totalKg);
    const pricePerKg = Number(form.pricePerKg);
    const minOrderKg = Number(form.minOrderKg);
    const deliveryCharge = Number(form.deliveryCharge);

    if (!form.cropId) {
      setError("Please select a crop.");
      return;
    }

    if (!form.title.trim() || !form.district.trim()) {
      setError("Please enter a batch title and district.");
      return;
    }

    if (!form.harvestDate || form.harvestDate < getTomorrowDate()) {
      setError("Harvest date must be at least tomorrow.");
      return;
    }

    if (
      !Number.isInteger(totalKg) ||
      totalKg < 1 ||
      !Number.isInteger(minOrderKg) ||
      minOrderKg < 1 ||
      minOrderKg > totalKg
    ) {
      setError(
        "Total quantity and minimum order must be positive whole numbers. Minimum order cannot exceed total quantity.",
      );
      return;
    }

    if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
      setError("Price per kg must be greater than zero.");
      return;
    }

    if (!Number.isFinite(deliveryCharge) || deliveryCharge < 0) {
      setError("Delivery charge cannot be negative.");
      return;
    }

    const payload = {
      cropId: form.cropId,
      title: form.title.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      district: form.district.trim(),
      harvestDate: form.harvestDate,
      totalKg,
      pricePerKg,
      minOrderKg,
      deliveryCharge,
    };

    setSaving(true);

    try {
      if (editingId) {
        await api(`/api/batches/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });

        setSuccess("Harvest batch updated successfully.");
      } else {
        await api("/api/batches", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        setSuccess("Harvest batch published successfully.");
      }

      closeForm();
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not save this batch.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleCancel(batch: Batch) {
    const confirmed = window.confirm(
      `Cancel "${batch.title}"? Paid orders may require manual refunds through Stripe.`,
    );

    if (!confirmed) return;

    setActionId(batch._id);
    setError("");
    setSuccess("");

    try {
      await api(`/api/operator/batches/${batch._id}/cancel`, {
        method: "PATCH",
      });

      setSuccess("Harvest batch cancelled successfully.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not cancel this batch.",
      );
    } finally {
      setActionId(null);
    }
  }

  async function handleDelete(batch: Batch) {
    const confirmed = window.confirm(
      `Permanently delete "${batch.title}"? The backend will reject deletion if orders are linked to this batch.`,
    );

    if (!confirmed) return;

    setActionId(batch._id);
    setError("");
    setSuccess("");

    try {
      await api(`/api/operator/batches/${batch._id}`, {
        method: "DELETE",
      });

      setSuccess("Harvest batch deleted successfully.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete this batch.",
      );
    } finally {
      setActionId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard/operator"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-green-700"
        >
          <ArrowLeft size={16} />
          Operator dashboard
        </Link>

        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-bold tracking-wide text-green-700">
              <Sprout size={17} />
              FARM MANAGEMENT
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Harvest batches
            </h1>

            <p className="mt-2 text-gray-600">
              Publish, update, and manage your available harvest.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <button
              type="button"
              onClick={openCreateForm}
              disabled={!canManage || crops.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />
              Add new batch
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <CircleAlert size={19} className="mt-0.5 shrink-0" />
            <p className="flex-1">{error}</p>
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {success && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            <p className="flex-1">{success}</p>
            <button
              type="button"
              onClick={() => setSuccess("")}
              aria-label="Dismiss success message"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {!loading && profile && !canManage && (
          <div className="mb-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
            <CircleAlert size={21} className="mt-0.5 shrink-0" />
            <div>
              <h2 className="font-bold">Operator verification required</h2>
              <p className="mt-1 text-sm leading-6">
                You need an approved operator account and a farm name before
                publishing or editing harvest batches. Update your profile or
                contact an administrator if verification is pending.
              </p>
              <Link
                href="/dashboard/profile"
                className="mt-3 inline-block text-sm font-bold underline underline-offset-4"
              >
                Check your profile
              </Link>
            </div>
          </div>
        )}

        {!loading && crops.length === 0 && (
          <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
            No active crops are available. Contact an administrator to add or
            activate crops before publishing a batch.
          </div>
        )}

        {formOpen && (
          <section className="mb-8 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-wider text-green-700">
                  {editingId ? "EDIT HARVEST" : "NEW HARVEST"}
                </p>
                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  {editingId ? "Update batch details" : "Create a batch"}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                aria-label="Close form"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-gray-700">
                  Crop
                  <select
                    required
                    value={form.cropId}
                    onChange={(event) =>
                      updateField("cropId", event.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  >
                    <option value="">Select crop</option>
                    {crops.map((crop) => (
                      <option key={crop._id} value={crop._id}>
                        {crop.name} — {crop.category}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-gray-700">
                  Batch title
                  <input
                    required
                    value={form.title}
                    onChange={(event) =>
                      updateField("title", event.target.value)
                    }
                    placeholder="Fresh seasonal tomatoes"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </label>

                <label className="text-sm font-semibold text-gray-700">
                  District
                  <input
                    required
                    value={form.district}
                    onChange={(event) =>
                      updateField("district", event.target.value)
                    }
                    placeholder="e.g. Sylhet"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </label>

                <label className="text-sm font-semibold text-gray-700">
                  Harvest date
                  <input
                    required
                    type="date"
                    min={getTomorrowDate()}
                    value={form.harvestDate}
                    onChange={(event) =>
                      updateField("harvestDate", event.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                  <span className="mt-1 block text-xs font-normal text-gray-500">
                    Select a future date.
                  </span>
                </label>

                <label className="text-sm font-semibold text-gray-700">
                  Total quantity (kg)
                  <input
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={form.totalKg}
                    onChange={(event) =>
                      updateField("totalKg", event.target.value)
                    }
                    placeholder="500"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </label>

                <label className="text-sm font-semibold text-gray-700">
                  Minimum order (kg)
                  <input
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={form.minOrderKg}
                    onChange={(event) =>
                      updateField("minOrderKg", event.target.value)
                    }
                    placeholder="5"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </label>

                <label className="text-sm font-semibold text-gray-700">
                  Price per kg (৳)
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.pricePerKg}
                    onChange={(event) =>
                      updateField("pricePerKg", event.target.value)
                    }
                    placeholder="65"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </label>

                <label className="text-sm font-semibold text-gray-700">
                  Delivery charge (৳)
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.deliveryCharge}
                    onChange={(event) =>
                      updateField("deliveryCharge", event.target.value)
                    }
                    placeholder="0"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-gray-700">
                Description
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Describe the harvest and its quality."
                  className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </label>

              <label className="block text-sm font-semibold text-gray-700">
                Image URL (optional)
                <input
                  type="url"
                  value={form.image}
                  onChange={(event) => updateField("image", event.target.value)}
                  placeholder="https://example.com/harvest.jpg"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </label>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Close
                </button>

                <button
                  type="submit"
                  disabled={saving || !canManage}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <CheckCircle2 size={17} />
                  )}
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save changes"
                      : "Publish batch"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">Your batches</h2>
            <p className="mt-1 text-sm text-gray-500">
              {batches.length} batch{batches.length === 1 ? "" : "es"}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center rounded-2xl border border-gray-100 bg-white p-12 text-sm text-gray-500">
              <Loader2 size={20} className="mr-3 animate-spin" />
              Loading batches...
            </div>
          ) : batches.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                <Package size={28} />
              </div>

              <h3 className="mt-4 text-lg font-bold text-gray-900">
                No batches yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                Publish your first harvest batch to make your produce available
                for pre-order.
              </p>

              {canManage && crops.length > 0 && (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
                >
                  <Plus size={17} />
                  Create first batch
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {batches.map((batch) => (
                <article
                  key={batch._id}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-green-700">
                        {batch.cropName}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-gray-900">
                        {batch.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {batch.district}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${getStatusClass(batch.status)}`}
                    >
                      {batch.status}
                    </span>
                  </div>

                  {batch.description && (
                    <p className="mt-4 text-sm leading-6 text-gray-600">
                      {batch.description}
                    </p>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-4">
                    <div>
                      <p className="text-xs text-gray-500">Total</p>
                      <p className="mt-1 font-bold text-gray-900">
                        {batch.totalKg} kg
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Available</p>
                      <p className="mt-1 font-bold text-green-700">
                        {batch.availableKg} kg
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Price / kg</p>
                      <p className="mt-1 font-bold text-gray-900">
                        ৳{batch.pricePerKg}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Min. order</p>
                      <p className="mt-1 font-bold text-gray-900">
                        {batch.minOrderKg} kg
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={15} />
                      {formatDate(batch.harvestDate)}
                    </span>
                    <span>Delivery: ৳{batch.deliveryCharge}</span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                    {batch.status === "open" && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditForm(batch)}
                          disabled={!canManage || actionId === batch._id}
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleCancel(batch)}
                          disabled={actionId === batch._id}
                          className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          {actionId === batch._id ? (
                            <Loader2 size={15} className="animate-spin" />
                          ) : (
                            <XCircle size={15} />
                          )}
                          Cancel batch
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => void handleDelete(batch)}
                      disabled={actionId === batch._id}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
