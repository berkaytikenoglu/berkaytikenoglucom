"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Ana Sayfa", href: "/" },
    { name: "Projeler", href: "/projects" },
    { name: "Hakkımda", href: "/about" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center py-6 md:py-8 gap-6 md:gap-0 relative z-50">
      <Link href="/" className="text-2xl md:text-3xl font-extrabold tracking-tighter hover:text-blue-400 transition-colors cursor-pointer no-underline text-white">
        BT.
      </Link>
      <div className="flex gap-4 md:gap-8 text-[10px] md:text-sm font-semibold uppercase tracking-widest items-center">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "transition-colors hover:text-white",
              pathname === link.href ? "text-white underline decoration-blue-500 decoration-2 underline-offset-4" : "text-white/50"
            )}
          >
            {link.name}
          </Link>
        ))}
        <div className="flex gap-2 ml-2">
          <Link href="/login" className="px-3 md:px-5 py-1.5 md:py-2 glass rounded-xl hover:bg-white/5 transition-all text-white border border-white/5 no-underline text-[9px] md:text-xs">Giriş</Link>
          <Link href="/register" className="px-3 md:px-5 py-1.5 md:py-2 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all text-white no-underline text-[9px] md:text-xs glow-blue">Kayıt</Link>
        </div>
      </div>
    </nav>
  );
}
