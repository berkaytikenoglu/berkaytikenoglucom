"use client";
import React from "react";

export default function Footer() {
  return (
    <footer id="contact" className="py-16 md:py-24 text-center border-t border-white/5">
      <h2 className="text-3xl md:text-5xl lg:text-7xl font-black mb-10 tracking-tighter uppercase px-4 leading-tight">
        Bir Sonraki Büyük <br /> Projeyi <span className="text-blue-500">Birlikte Başlatalım</span>
      </h2>
      <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12 md:mb-16">
        <a href="https://linkedin.com/in/berkaytikenoglu" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors font-bold text-xs md:text-sm tracking-widest uppercase no-underline">LinkedIn</a>
        <a href="https://github.com/berkaytikenoglu" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors font-bold text-xs md:text-sm tracking-widest uppercase no-underline">GitHub</a>
        <a href="mailto:info@berkaytikenoglu.com" className="text-white/40 hover:text-white transition-colors font-bold text-xs md:text-sm tracking-widest uppercase no-underline">Email</a>
      </div>
      <p className="text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
        © 2026 Berkay Tikenoğlu • Sistem Mimarı
      </p>
    </footer>
  );
}
