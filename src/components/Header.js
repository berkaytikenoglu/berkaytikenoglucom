"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clsx } from "clsx";
import { User, LogOut, ShieldCheck } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navLinks = [
    { name: "Ana Sayfa", href: "/" },
    { name: "Projeler", href: "/projects" },
    { name: "Hakkımda", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "İletişim", href: "/contact" },
  ];

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (data.authenticated && data.user) {
        setCurrentUser(data.user);
      } else {
        setCurrentUser(null);
      }
    } catch (e) {
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setCurrentUser(null);
      router.push("/");
      router.refresh();
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center py-6 md:py-8 gap-6 md:gap-0 relative z-50">
      <Link href="/" className="text-2xl md:text-3xl font-extrabold tracking-tighter hover:text-blue-400 transition-colors cursor-pointer no-underline text-white flex items-center gap-2">
        <span>BT.</span>
      </Link>

      <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-[10px] md:text-sm font-semibold uppercase tracking-widest items-center">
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

        <div className="flex items-center gap-2 ml-2">
          {!loading && currentUser ? (
            <div className="flex items-center gap-3">
              <Link
                href="/admin"
                className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-xl border border-teal-500/30 text-teal-400 hover:bg-teal-500/10 transition-all text-[10px] md:text-xs font-black uppercase no-underline"
              >
                <ShieldCheck size={14} className="text-teal-400" />
                <span>Panel</span>
              </Link>
              <div className="flex items-center gap-2 px-3 py-1.5 glass rounded-xl border border-white/10 text-white text-[10px] md:text-xs">
                <User size={14} className="text-blue-400" />
                <span className="font-bold truncate max-w-[100px] md:max-w-[140px]">{currentUser.name || currentUser.email.split('@')[0]}</span>
              </div>
              <button
                onClick={handleLogout}
                title="Çıkış Yap"
                className="p-2 glass rounded-xl hover:bg-red-500/20 hover:text-red-400 transition-all text-white/60 border border-white/5 cursor-pointer"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="px-3 md:px-5 py-1.5 md:py-2 glass rounded-xl hover:bg-white/5 transition-all text-white border border-white/5 no-underline text-[9px] md:text-xs font-bold">
                Giriş
              </Link>
              <Link href="/register" className="px-3 md:px-5 py-1.5 md:py-2 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all text-white no-underline text-[9px] md:text-xs font-bold glow-blue">
                Kayıt
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
