"use client";
import React from "react";

export default function Footer() {
  return (
    <footer id="contact" className="py-24 text-center border-t border-white/5">
      <h2 className="text-5xl font-black mb-10 tracking-tighter">
        Bir Sonraki Büyük <br /> Projeyi <span className="text-blue-500">Birlikte Başlatalım</span>
      </h2>
      <div className="flex justify-center gap-10 mb-16">
        <a href="https://linkedin.com/in/berkaytikenoglu" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors font-bold text-sm tracking-widest uppercase">LinkedIn</a>
        <a href="https://github.com/berkaytikenoglu" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors font-bold text-sm tracking-widest uppercase">GitHub</a>
        <a href="mailto:info@berkaytikenoglu.com" className="text-white/40 hover:text-white transition-colors font-bold text-sm tracking-widest uppercase">Email</a>
      </div>
      <p className="text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
        © 2026 Berkay Tikenoğlu • Sistem Mimarı
      </p>
    </footer>
  );
}
