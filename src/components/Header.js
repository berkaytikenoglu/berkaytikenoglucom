"use client";
import React from "react";

export default function Header() {
  return (
    <nav className="flex flex-col md:flex-row justify-between items-center py-6 md:py-8 gap-6 md:gap-0">
      <div className="text-2xl md:text-3xl font-extrabold tracking-tighter hover:text-blue-400 transition-colors cursor-pointer">
        BT.
      </div>
      <div className="flex gap-6 md:gap-8 text-[10px] md:text-sm font-semibold text-white/50 uppercase tracking-widest items-center">
        <a href="#projeler" className="hover:text-white transition-colors">Projeler</a>
        <a href="#hakkimda" className="hover:text-white transition-colors">Hakkımda</a>
        <a href="mailto:info@berkaytikenoglu.com" className="px-4 md:px-6 py-2 glass rounded-full hover:bg-white/5 transition-all text-white border border-white/10 no-underline">İletişim</a>
      </div>
    </nav>
  );
}
