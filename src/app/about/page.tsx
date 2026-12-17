import type { Metadata } from "next";
import { HeartHandshake, Leaf, ShieldCheck, Sprout } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-20">
      <p className="text-xs font-black tracking-[0.2em] text-[#b47b39] uppercase">
        Our story
      </p>
      <h1 className="mt-4 max-w-3xl text-5xl leading-tight font-black text-[#174c35]">
        A closer connection between the people who grow and the people who eat.
      </h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-[#71806d]">
        KrishiHaat is a farm-to-home harvest pre-order platform built to help
        verified farmer groups connect directly with buyers across Bangladesh.
        We believe the people who grow our food deserve a fair opportunity, and
        the people who buy it deserve to know where it comes from.
      </p>

      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {[
          {
            icon: Sprout,
            title: "For farmers",
            text: "Plan harvests around real demand and reach more buyers.",
          },
          {
            icon: ShieldCheck,
            title: "Built on trust",
            text: "Verified operators and transparent harvest information.",
          },
          {
            icon: HeartHandshake,
            title: "For communities",
            text: "A more direct relationship between farms and homes.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-3xl border border-[#e7ebdf] bg-white p-7"
          >
            <Icon className="text-[#4d8050]" size={28} />
            <h2 className="mt-5 font-black text-[#174c35]">{title}</h2>
            <p className="mt-2 text-sm leading-7 text-[#788474]">{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-14 rounded-3xl bg-[#f1f4e9] p-8 sm:p-12">
        <Leaf className="text-[#4d8050]" size={32} />
        <h2 className="mt-5 text-2xl font-black text-[#174c35]">Our promise</h2>
        <p className="mt-3 max-w-2xl leading-8 text-[#71806d]">
          Make every harvest more transparent, every connection more meaningful,
          and every purchase a little closer to the source.
        </p>
      </div>
    </div>
  );
}
