"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const BASE = "/projects/otoservis";
const tabs = [
  { name: "Ürün", href: BASE },
  { name: "Paketler", href: `${BASE}/paketler` },
  { name: "Sık Sorulan Sorular", href: `${BASE}/sss` },
];

export default function ProductTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="Ürün sayfaları" className="flex flex-wrap gap-3 mb-16">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          aria-current={pathname === t.href ? "page" : undefined}
          className={clsx(
            "px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold uppercase tracking-widest no-underline transition-all border",
            pathname === t.href ? "bg-blue-600 text-white border-blue-500" : "glass text-white/60 border-white/5 hover:text-white"
          )}
        >
          {t.name}
        </Link>
      ))}
    </nav>
  );
}
