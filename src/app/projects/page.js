"use client";
import React, { useState } from "react";
import { projects } from "../../data/projects";
import ProjectCard from "../../components/ProjectCard";
import { motion, AnimatePresence } from "framer-motion";
import { Code2 } from "lucide-react";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const displayedProjects = projects;

  const featuredProjects = displayedProjects.filter(p => p.category === "PROJECT");
  const libraryProjects = displayedProjects.filter(p => p.category === "LIBRARY");

  const filterCategories = [
    { key: "ALL", label: "Tümü" },
    { key: "PROJECTS", label: "Projeler & Platformlar" },
    { key: "LIBRARIES", label: "Kütüphaneler & Motorlar" },
  ];

  return (
    <>
      {/* Header Section */}
      <section className="pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">
              İkonik <span className="text-blue-500 italic underline decoration-teal-500/30">Projeler</span>
            </h1>
            <p className="text-white/40 text-lg md:text-xl font-medium max-w-3xl mt-4">
              Geleceği şekillendiren, teknik sınırları zorlayan ve kullanıcı deneyimini zirveye taşıyan projelerim ve açık kaynak kütüphanelerim.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 glass rounded-2xl border-white/10 self-start md:self-auto">
            {filterCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveFilter(cat.key)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                  activeFilter === cat.key
                    ? "bg-blue-600 text-white shadow-lg glow-blue"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      {(activeFilter === "ALL" || activeFilter === "PROJECTS") && (
        <section className="py-8 pb-16">
          {activeFilter === "ALL" && (
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-[2px] bg-blue-500"></div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white/90">Platformlar & Web Uygulamaları</h2>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>
      )}

      {/* Libraries & Core Engines Section */}
      {(activeFilter === "ALL" || activeFilter === "LIBRARIES") && (
        <section className="py-12 pb-32 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border-white/10 text-xs font-bold uppercase tracking-[0.2em] mb-4 text-teal-400">
              <Code2 size={14} className="text-teal-400 animate-pulse" />
              Açık Kaynak & Çekirdek Sistemler
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase">
              Kütüphaneler & <span className="text-teal-400 italic">Motorlar</span>
            </h2>
            <p className="text-white/40 text-lg md:text-xl font-medium max-w-3xl">
              Tekrar kullanılabilir, modüler ve yüksek performanslı açık kaynak kütüphaneler, motorlar ve sistem altyapıları.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {libraryProjects.map((lib) => (
              <ProjectCard key={lib.title} {...lib} />
            ))}
          </div>
        </section>
      )}

    </>
  );
}
