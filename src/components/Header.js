"use client";
import React from "react";

export default function Header() {
  return (
    <nav className="flex flex-col md:flex-row justify-between items-center py-6 md:py-8 gap-6 md:gap-0">
      <div className="text-2xl md:text-3xl font-extrabold tracking-tighter hover:text-blue-400 transition-colors cursor-pointer">
        BT.
      </div>
      <div className="flex gap-4 md:gap-8 text-[10px] md:text-sm font-semibold text-white/50 uppercase tracking-widest items-center">
        <a href="/" className="hover:text-white transition-colors">Ana Sayfa</a>
        <a href="#projeler" className="hover:text-white transition-colors">Projeler</a>
        <a href="/blog" className="hover:text-white transition-colors">Blog</a>
        <div className="flex gap-2">
          <a href="/login" className="px-3 md:px-5 py-1.5 md:py-2 glass rounded-xl hover:bg-white/5 transition-all text-white border border-white/5 no-underline text-[9px] md:text-xs">Giriş</a>
          <a href="/register" className="px-3 md:px-5 py-1.5 md:py-2 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all text-white no-underline text-[9px] md:text-xs glow-blue">Kayıt</a>
        </div>
      </div>
    </nav>
  );
}
