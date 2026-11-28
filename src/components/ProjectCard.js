"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";

export default function ProjectCard({ slug, tag, title, desc, techs, color, image, link }) {
  const accentColor = color === "blue" ? "text-blue-500" : "text-teal-400";
  const borderColor = color === "blue" ? "bg-blue-600" : "bg-teal-500";
  const glowClass = color === "blue" ? "glow-blue" : "glow-teal";

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`glass-hover glass p-0 rounded-[1.75rem] lg:rounded-[2rem] relative overflow-hidden group cursor-default transition-all duration-500 hover:border-white/20 flex flex-col h-full`}
    >
      {/* Image Section */}
      <div className="relative h-48 lg:h-56 w-full overflow-hidden">
        {image ? (
          <Image 
            src={image} 
            alt={title} 
            fill 
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center">
             <div className="w-12 h-12 glass rounded-full opacity-10"></div>
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
        <div className="absolute top-4 left-4 lg:top-6 lg:left-6">
           <div className={`flex items-center gap-3 ${accentColor} font-black tracking-[0.3em] uppercase text-[9px] lg:text-[10px]`}>
            <span className={`w-8 lg:w-10 h-[2px] ${borderColor} ${glowClass}`}></span>
            {tag}
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8 flex flex-col flex-grow relative">
        <h3 className="text-xl lg:text-2xl font-black mb-4 lg:mb-6 tracking-tighter uppercase whitespace-normal leading-[1.1] z-10">{title}</h3>
        <p className="text-white/50 mb-6 lg:mb-8 text-sm lg:text-base leading-relaxed font-medium line-clamp-4 group-hover:text-white/80 transition-colors z-10">{desc}</p>
        
        <div className="mt-auto z-10">
          <div className="flex flex-wrap gap-2 lg:gap-3 mb-6">
            {techs.map((t) => (
              <span key={t} className="text-[8px] lg:text-[10px] px-3 lg:px-4 py-1.5 rounded-xl bg-white/5 border border-white/10 font-black tracking-widest uppercase text-white/70">
                {t}
              </span>
            ))}
          </div>

          {slug && (
            <Link
              href={`/projects/${slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 mb-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all no-underline text-white w-full justify-center"
            >
              Detayları İncele <ArrowRight size={14} />
            </Link>
          )}
          {link && (
            <a
              href={link.startsWith('http') ? link : `https://${link}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all border border-white/10 no-underline text-white w-full justify-center group/btn"
            >
              Siteyi Ziyaret Et <ExternalLink size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
