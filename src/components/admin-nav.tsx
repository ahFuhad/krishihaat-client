"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Boxes, ClipboardList, LayoutDashboard, Leaf, Users } from "lucide-react";

const items = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/crops", label: "Crops", icon: Leaf },
  { href: "/dashboard/admin/operators", label: "Operators", icon: Users },
  { href: "/dashboard/admin/batches", label: "Batches", icon: Boxes },
  { href: "/dashboard/admin/orders", label: "Orders", icon: ClipboardList },
];

export default function AdminNav() {
  const pathname = usePathname();
  return <nav aria-label="Admin navigation" className="mb-7 flex gap-2 overflow-x-auto rounded-2xl border border-green-100 bg-white p-2 shadow-sm">{items.map(({ href, label, icon: Icon }) => { const active = pathname === href || (href !== "/dashboard/admin" && pathname.startsWith(`${href}/`)); return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${active ? "bg-green-700 text-white shadow-sm" : "text-gray-600 hover:bg-green-50 hover:text-green-800"}`}><Icon size={16}/>{label}</Link>; })}</nav>;
}
