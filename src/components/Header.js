"use client";
import React from "react";

export default function Header() {
  return (
    <nav className="flex justify-between items-center py-8">
      <div className="text-2xl font-extrabold tracking-tighter hover:text-blue-400 transition-colors cursor-pointer">
        BT.
      </div>
      <div className="flex gap-8 text-sm font-semibold text-white/50 uppercase tracking-widest">
        <a href="#projeler" className="hover:text-white transition-colors">Projeler</a>
        <a href="#hakkimda" className="hover:text-white transition-colors">Hakkımda</a>
        <a href="mailto:info@berkaytikenoglu.com" className="px-5 py-2 glass rounded-full hover:bg-white/5 transition-all">İletişim</a>
      </div>
    </nav>
  );
}
