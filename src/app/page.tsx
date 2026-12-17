import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Leaf,
  MapPin,
  PackageCheck,
  Sprout,
  Truck,
} from "lucide-react";
import { api } from "@/lib/api";

type Batch = {
  _id: string;
  title: string;
  cropName: string;
  image?: string;
  district: string;
  harvestDate: string;
  availableKg: number;
  pricePerKg: number;
  farmName: string;
};

type ApiResult = {
  success: boolean;
  data: Batch[];
};

const features = [
  {
    icon: BadgeCheck,
    title: "Verified farmer groups",
    description: "Know who grows your food. Every listed operator is verified.",
  },
  {
    icon: CalendarDays,
    title: "Reserve before harvest",
    description: "Plan ahead and secure the quantity your family needs.",
  },
  {
    icon: Truck,
    title: "Farm-to-home journey",
    description: "Follow your order from harvest preparation to delivery.",
  },
];

const steps = [
  ["01", "Discover", "Explore upcoming harvests from farms across Bangladesh."],
  ["02", "Pre-order", "Choose your quantity and reserve your fresh produce."],
  ["03", "Enjoy", "Track your order and receive your harvest."],
];

export default async function Home() {
  let batches: Batch[] = [];

  try {
    const result = await api<ApiResult>("/api/batches");
    batches = result.data || [];
  } catch {
    batches = [];
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#f2f5e9]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4dfc5] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#477044]">
              <Sprout size={15} /> A better way to buy fresh
            </div>
            <h1 className="max-w-xl text-5xl leading-[1.08] font-black tracking-tight text-[#174c35] sm:text-6xl lg:text-7xl">
              The harvest you love.{" "}
              <span className="text-[#d38a3f]">Straight from the source.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-8 text-[#647361]">
              Skip the middlemen. Pre-order seasonal harvests directly from
              verified farmer groups and know exactly where your food begins.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/batches"
                className="inline-flex items-center gap-3 rounded-full bg-[#174c35] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#174c35]/15 transition hover:-translate-y-1 hover:bg-[#236446]"
              >
                Explore harvests <ArrowRight size={17} />
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-[#cbd8c4] bg-white px-7 py-4 text-sm font-bold text-[#174c35] transition hover:bg-[#e8efdf]"
              >
                Join as a farmer
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#587052]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} /> Verified operators
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} /> Fair farm pricing
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#e6c98b]/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-4xl bg-[#dfe9d0] p-4 shadow-2xl shadow-[#174c35]/10">
              <div className="relative flex min-h-97.5 flex-col justify-between overflow-hidden rounded-3xl bg-[linear-gradient(145deg,#315e3e,#8da76b_55%,#d7dca8)] p-7 text-white sm:min-h-[460px]">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 20%, white 1px, transparent 2px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative flex items-start justify-between">
                  <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold backdrop-blur">
                    FROM BANGLADESH'S FARMS
                  </span>
                  <Leaf size={30} />
                </div>
                <div className="relative">
                  <div className="mb-4 text-7xl">🌾 🥭</div>
                  <p className="text-sm font-semibold tracking-widest text-white/80">
                    FRESHNESS HAS AN ADDRESS
                  </p>
                  <p className="mt-2 max-w-sm text-3xl leading-tight font-black">
                    Good food begins with good people.
                  </p>
                </div>
                <div className="relative flex items-center justify-between rounded-2xl border border-white/20 bg-white/15 p-4 backdrop-blur">
                  <div>
                    <p className="text-xs text-white/75">Your next harvest</p>
                    <p className="mt-1 font-bold">Closer than you think.</p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#174c35]">
                    <ArrowUpRight />
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-xs text-[#81907b]">A more direct connection</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-black text-[#174c35]">
                <Sprout size={17} /> Farm to home
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-black tracking-[0.2em] text-[#b47b39] uppercase">
              Coming from the fields
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#174c35] sm:text-4xl">
              Explore upcoming harvests
            </h2>
            <p className="mt-3 text-sm text-[#788474]">
              Reserve fresh produce before it reaches the market.
            </p>
          </div>
          <Link
            href="/batches"
            className="flex items-center gap-2 text-sm font-bold text-[#174c35] hover:text-[#b47b39]"
          >
            View all harvests <ArrowRight size={17} />
          </Link>
        </div>

        {batches.length ? (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.slice(0, 6).map((batch) => (
              <Link
                key={batch._id}
                href={`/batches/${batch._id}`}
                className="group overflow-hidden rounded-3xl border border-[#e9ecdf] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-52 items-center justify-center bg-[#edf2e5] text-7xl">
                  {batch.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={batch.image}
                      alt={batch.cropName}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    "🌱"
                  )}
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-[#b47b39]">
                    {batch.cropName}
                  </p>
                  <h3 className="mt-2 text-lg font-black text-[#174c35]">
                    {batch.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-1 text-sm text-[#788474]">
                    <MapPin size={14} /> {batch.district}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#edf0e8] pt-4">
                    <p className="font-black text-[#174c35]">
                      ৳{batch.pricePerKg}
                      <span className="text-xs font-medium text-[#879184]">
                        {" "}
                        / kg
                      </span>
                    </p>
                    <span className="text-xs font-semibold text-[#73816d]">
                      {batch.availableKg} kg available
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-9 rounded-3xl border border-dashed border-[#cdd9c5] bg-[#f7f8f2] px-6 py-14 text-center">
            <div className="text-4xl">🌱</div>
            <h3 className="mt-4 text-lg font-bold text-[#174c35]">
              Fresh harvests are on their way
            </h3>
            <p className="mt-2 text-sm text-[#788474]">
              New batches will appear here as farmer groups list their harvests.
            </p>
            <Link
              href="/batches"
              className="mt-5 inline-flex items-center gap-2 font-bold text-[#174c35]"
            >
              Browse harvests <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      <section className="bg-[#f5f6ef] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black tracking-[0.2em] text-[#b47b39] uppercase">
              Why KrishiHaat
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#174c35] sm:text-4xl">
              A harvest built on trust
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#788474]">
              We bring farmers and buyers closer with transparency at every
              step.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-3xl border border-[#e7ebdf] bg-white p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf1e3] text-[#397044]">
                  <Icon size={23} />
                </span>
                <h3 className="mt-6 text-lg font-black text-[#174c35]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#788474]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-black tracking-[0.2em] text-[#b47b39] uppercase">
              Simple by design
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#174c35] sm:text-4xl">
              From the field to your table in three steps.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#788474]">
              A simple pre-order journey that helps farmers plan their harvest
              and helps you shop with confidence.
            </p>
            <Link
              href="/batches"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#174c35] px-6 py-3 font-bold text-white"
            >
              Start exploring <ArrowRight size={16} />
            </Link>
          </div>
          <div className="space-y-4">
            {steps.map(([number, title, description]) => (
              <div
                key={number}
                className="flex gap-5 rounded-2xl border border-[#e9ecdf] p-5"
              >
                <span className="text-2xl font-black text-[#d39a58]">
                  {number}
                </span>
                <div>
                  <h3 className="font-black text-[#174c35]">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#788474]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-4xl bg-[#174c35] p-8 text-white sm:p-12 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#d7e9a5] uppercase">
              Grow with us
            </p>
            <h2 className="mt-3 max-w-xl text-3xl leading-tight font-black">
              Are you growing something good?
            </h2>
            <p className="mt-3 text-sm text-white/65">
              Bring your harvest closer to the people who value it.
            </p>
          </div>
          <Link
            href="/register"
            className="flex shrink-0 items-center gap-3 rounded-full bg-[#e6c98b] px-7 py-4 text-sm font-black text-[#174c35] hover:bg-[#f0d9a7]"
          >
            Become an operator <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
