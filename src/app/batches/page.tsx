"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MapPin, Search, CalendarDays, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";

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
  status: string;
};

type BatchResponse = {
  success: boolean;
  data: Batch[];
};

export default function BatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [district, setDistrict] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<BatchResponse>("/api/batches")
      .then((result) => setBatches(result.data || []))
      .catch((err) => setError(err.message || "Unable to load harvests"))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(batches.map((b) => b.category).filter(Boolean))],
    [batches],
  );

  const districts = useMemo(
    () => ["All", ...new Set(batches.map((b) => b.district).filter(Boolean))],
    [batches],
  );

  const filtered = batches.filter((batch) => {
    const matchesSearch =
      batch.title.toLowerCase().includes(search.toLowerCase()) ||
      batch.cropName.toLowerCase().includes(search.toLowerCase()) ||
      batch.farmName.toLowerCase().includes(search.toLowerCase());

    return (
      matchesSearch &&
      (category === "All" || batch.category === category) &&
      (district === "All" || batch.district === district)
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <section className="rounded-3xl bg-[#174c35] px-7 py-12 text-white md:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d7e9a5]">
          Harvest marketplace
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-black md:text-5xl">
          Fresh harvests, straight from the farm.
        </h1>
        <p className="mt-4 max-w-xl leading-7 text-white/75">
          Discover upcoming harvests from verified farmer groups and reserve
          what you need before harvest day.
        </p>
      </section>

      <section className="mt-8 grid gap-4 rounded-2xl border border-[#e5eadf] bg-white p-5 md:grid-cols-3">
        <div className="relative">
          <Search
            className="absolute left-3 top-3.5 text-[#839083]"
            size={18}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crops or farms"
            className="w-full rounded-xl border border-[#dce5d8] py-3 pl-10 pr-3 outline-none focus:border-[#174c35]"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#174c35]"
        >
          {districts.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </section>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-2xl font-black text-[#174c35]">
          Available harvests
        </h2>
        <p className="text-sm text-[#667466]">{filtered.length} batches</p>
      </div>

      {loading && (
        <p className="py-16 text-center text-[#667466]">Loading harvests...</p>
      )}

      {error && <p className="py-12 text-center text-red-600">{error}</p>}

      {!loading && !error && filtered.length === 0 && (
        <div className="py-16 text-center">
          <h3 className="text-xl font-bold">No harvests found</h3>
          <p className="mt-2 text-[#667466]">
            Try changing your search or filters.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((batch) => (
          <article
            key={batch._id}
            className="overflow-hidden rounded-2xl border border-[#e5eadf] bg-white transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="h-52 bg-[#eef3e8]">
              {batch.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={batch.image}
                  alt={batch.cropName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-5xl">
                  🌱
                </div>
              )}
            </div>

            <div className="p-5">
              <span className="rounded-full bg-[#edf4e6] px-3 py-1 text-xs font-bold text-[#174c35]">
                {batch.category}
              </span>
              <h3 className="mt-3 text-xl font-black text-[#174c35]">
                {batch.title}
              </h3>
              <p className="mt-1 text-sm text-[#667466]">
                {batch.cropName} · {batch.farmName}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-[#667466]">
                <MapPin size={16} /> {batch.district}
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm text-[#667466]">
                <CalendarDays size={16} />
                {new Date(batch.harvestDate).toLocaleDateString()}
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-black text-[#174c35]">
                    ৳{batch.pricePerKg}
                    <span className="text-sm font-medium">/kg</span>
                  </p>
                  <p className="mt-1 text-xs text-[#667466]">
                    {batch.availableKg} kg available
                  </p>
                </div>

                <Link
                  href={`/batches/${batch._id}`}
                  className="flex items-center gap-2 rounded-full bg-[#174c35] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#236446]"
                >
                  Details <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
