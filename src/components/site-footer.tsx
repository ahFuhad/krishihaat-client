import Link from "next/link";
import { Leaf, MapPin, Mail } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-[#123b2b] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-black"
          >
            <Leaf className="text-[#d7e9a5]" />
            KrishiHaat
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
            A fairer harvest starts here. Connect directly with verified farmer
            groups and bring fresh produce from farms to homes.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
            <Link href="/batches">Explore harvests</Link>
            <Link href="/about">About KrishiHaat</Link>
            <Link href="/register">Join as a farmer</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Get in touch</h3>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p className="flex items-center gap-2">
              <MapPin size={16} /> Bangladesh
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} /> support@krishihaat.com
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} KrishiHaat. Growing trust, one harvest at a
        time.
      </div>
    </footer>
  );
}
