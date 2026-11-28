"use client";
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
    { name: "İletişim", href: "/contact" },
  ];

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center py-6 md:py-8 gap-6 md:gap-0 relative z-50">
      <Link href="/" className="text-2xl md:text-xl font-extrabold tracking-tighter hover:text-blue-400 transition-colors cursor-pointer no-underline text-white flex items-center gap-2">
        <span>BT.</span>
      </Link>

      <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-[10px] md:text-sm font-semibold uppercase tracking-widest items-center">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "transition-colors hover:text-white",
              pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href)) ? "text-white underline decoration-blue-500 decoration-2 underline-offset-4" : "text-white/50"
            )}
          >
            {link.name}
          </Link>
        ))}

      </div>
    </nav>
  );
}
