import Link from "next/link";
import { Leaf, MapPin, Mail, ArrowUpRight } from "lucide-react";

const exploreLinks = [
  { href: "/batches", label: "Explore harvests" },
  { href: "/about", label: "About KrishiHaat" },
  { href: "/register", label: "Join KrishiHaat" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#123b2b] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:px-8 lg:py-16">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-2xl font-black tracking-tight"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#d7e9a5]">
              <Leaf size={23} />
            </span>
            KrishiHaat
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            A fairer harvest starts here. Connect directly with verified farmer
            groups and bring fresh produce from farms to homes across
            Bangladesh.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#d7e9a5]">
            Explore
          </h3>

          <div className="mt-5 flex flex-col gap-4">
            {exploreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex w-fit items-center gap-2 text-sm text-white/70 transition hover:text-white"
              >
                {link.label}
                <ArrowUpRight
                  size={14}
                  className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#d7e9a5]">
            Get in touch
          </h3>

          <div className="mt-5 space-y-4 text-sm text-white/70">
            <p className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0 text-[#d7e9a5]" />
              Bangladesh
            </p>

            <a
              href="mailto:support@krishihaat.com"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <Mail size={17} className="shrink-0 text-[#d7e9a5]" />
              support@krishihaat.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 text-center">
        <p className="text-xs leading-6 text-white/50">
          © {new Date().getFullYear()} KrishiHaat. Growing trust, one harvest at
          a time.
        </p>
      </div>
    </footer>
  );
}
