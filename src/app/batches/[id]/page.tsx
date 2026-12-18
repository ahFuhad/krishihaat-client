"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, MapPin, CalendarDays, LoaderCircle } from "lucide-react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type Batch = {
  _id: string;
  title: string;
  cropName: string;
  category: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  farmName: string;
  operatorName: string;
  status: string;
};

type BatchResponse = {
  success: boolean;
  data: Batch;
};

type OrderResponse = {
  success: boolean;
  data: { _id: string };
};

type CheckoutResponse = {
  success: boolean;
  data: { url: string };
};

export default function BatchDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [batch, setBatch] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [quantityKg, setQuantityKg] = useState(1);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [district, setDistrict] = useState("");

  useEffect(() => {
    api<BatchResponse>(`/api/batches/${params.id}`)
      .then((result) => {
        setBatch(result.data);
        setQuantityKg(result.data.minOrderKg);
        setDistrict(result.data.district);
      })
      .catch((err) => toast.error(err.message || "Unable to load batch"))
      .finally(() => setLoading(false));
  }, [params.id]);

  async function handleOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!session) {
      toast.error("Please sign in to place an order");
      router.push("/login");
      return;
    }

    if (!batch) return;

    if (!Number.isInteger(quantityKg) || quantityKg < batch.minOrderKg) {
      toast.error(`Minimum order is ${batch.minOrderKg} kg`);
      return;
    }

    if (quantityKg > batch.availableKg) {
      toast.error("Requested quantity exceeds available harvest");
      return;
    }

    setSubmitting(true);

    try {
      const order = await api<OrderResponse>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          batchId: batch._id,
          buyerPhone: phone,
          deliveryAddress: address,
          deliveryDistrict: district,
          quantityKg,
        }),
      });

      const checkout = await api<CheckoutResponse>(
        `/api/payments/checkout/${order.data._id}`,
        { method: "POST" },
      );

      if (checkout.data.url) {
        window.location.href = checkout.data.url;
      } else {
        toast.error("Checkout link was not returned");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to place order");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="py-20 text-center">Loading harvest details...</div>;
  }

  if (!batch) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Harvest batch not found</h1>
        <Link href="/batches" className="mt-4 inline-block text-[#174c35]">
          Back to harvests
        </Link>
      </div>
    );
  }

  const total = quantityKg * batch.pricePerKg + batch.deliveryCharge;

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <Link
        href="/batches"
        className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-[#174c35]"
      >
        <ArrowLeft size={16} /> Back to harvests
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl bg-[#eef3e8]">
            {batch.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={batch.image}
                alt={batch.cropName}
                className="min-h-80 w-full object-cover"
              />
            ) : (
              <div className="flex min-h-80 items-center justify-center text-7xl">
                🌾
              </div>
            )}
          </div>

          <div className="mt-7">
            <span className="rounded-full bg-[#edf4e6] px-3 py-1 text-xs font-bold text-[#174c35]">
              {batch.category}
            </span>
            <h1 className="mt-4 text-3xl font-black text-[#174c35] md:text-4xl">
              {batch.title}
            </h1>
            <p className="mt-2 text-[#667466]">
              {batch.cropName} · {batch.farmName}
            </p>
            <p className="mt-5 leading-7 text-[#526052]">
              {batch.description ||
                "Fresh harvest supplied directly by a farmer group."}
            </p>

            <div className="mt-6 space-y-3 text-sm text-[#526052]">
              <p className="flex items-center gap-2">
                <MapPin size={18} /> {batch.district}
              </p>
              <p className="flex items-center gap-2">
                <CalendarDays size={18} /> Harvest date:{" "}
                {new Date(batch.harvestDate).toLocaleDateString()}
              </p>
              <p>
                Farmer group: <strong>{batch.farmName}</strong>
              </p>
              <p>
                Available quantity: <strong>{batch.availableKg} kg</strong>
              </p>
              <p>
                Minimum order: <strong>{batch.minOrderKg} kg</strong>
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-3xl border border-[#e5eadf] bg-white p-7 shadow-sm">
            <p className="text-sm font-bold text-[#667466]">
              Price per kilogram
            </p>
            <p className="mt-2 text-4xl font-black text-[#174c35]">
              ৳{batch.pricePerKg}
              <span className="text-base font-semibold"> / kg</span>
            </p>
            <p className="mt-2 text-sm text-[#667466]">
              Delivery charge: ৳{batch.deliveryCharge}
            </p>

            <div className="my-6 border-t border-[#e5eadf]" />

            {!isPending && session ? (
              <form onSubmit={handleOrder} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Quantity (kg)
                  </label>
                  <input
                    type="number"
                    min={batch.minOrderKg}
                    max={batch.availableKg}
                    step={1}
                    required
                    value={quantityKg}
                    onChange={(e) => setQuantityKg(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Phone number
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Delivery district
                  </label>
                  <input
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Delivery address
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, road, area and other delivery details"
                    className="w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
                  />
                </div>

                <div className="rounded-xl bg-[#f3f6ed] p-4">
                  <div className="flex justify-between text-sm">
                    <span>Produce ({quantityKg} kg)</span>
                    <span>৳{quantityKg * batch.pricePerKg}</span>
                  </div>
                  <div className="mt-2 flex justify-between text-sm">
                    <span>Delivery</span>
                    <span>৳{batch.deliveryCharge}</span>
                  </div>
                  <div className="mt-4 flex justify-between border-t border-[#dce5d8] pt-4 font-black">
                    <span>Total</span>
                    <span>৳{total}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || batch.status !== "open"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174c35] py-3.5 font-bold text-white hover:bg-[#236446] disabled:opacity-60"
                >
                  {submitting && (
                    <LoaderCircle size={18} className="animate-spin" />
                  )}
                  {submitting ? "Preparing checkout..." : "Pre-order and pay"}
                </button>
              </form>
            ) : (
              <div>
                <p className="mb-4 text-sm text-[#667466]">
                  Sign in to reserve this harvest and proceed to secure
                  checkout.
                </p>
                <Link
                  href="/login"
                  className="block rounded-xl bg-[#174c35] py-3.5 text-center font-bold text-white hover:bg-[#236446]"
                >
                  Sign in to pre-order
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
