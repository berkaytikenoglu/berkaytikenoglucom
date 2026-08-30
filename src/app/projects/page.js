"use client";
import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProjectCard from "../../components/ProjectCard";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Database, Layers, Code2, RefreshCw } from "lucide-react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState("loading");
  const [activeFilter, setActiveFilter] = useState("ALL");

  const defaultProjects = [
    {
      id: "0",
      tag: "Filo & IoT Telemetri",
      title: "AraçFilom",
      desc: "Kurumsal filoların canlı GPS telemetrisi, yakıt tüketim analizi, sürücü zimmetleme ve anlaşmalı servis iş emri operasyonlarını tek merkezde toplayan yeni nesil filo yönetim platformu.",
      techs: ["Next.js 16", "TypeScript", "Leaflet.js", "PostgreSQL", "Prisma", "Docker"],
      color: "blue",
      image: "/projects/aracfilom.png",
      link: "aracfilom.berkaytikenoglu.com",
      category: "PROJECT",
      order: 1,
    },
    {
      id: "wt",
      tag: "SaaS & Web Araçları",
      title: "WebToolkit",
      desc: "PDF işleme, Excel çoklu sıralayıcı, video/ses dönüştürücü ve geliştirici yardımcılarını tek çatı altında toplayan mikroservis & RabbitMQ destekli çok amaçlı web araçları ekosistemi.",
      techs: ["Next.js 16", "TypeScript", "RabbitMQ", "PostgreSQL", "FFmpeg", "Docker"],
      color: "teal",
      image: "/projects/webtoolkit.png",
      link: "toolkit.berkaytikenoglu.com",
      category: "PROJECT",
      order: 2,
    },
    {
      id: "ll",
      tag: "EdTech & Dil Analizi",
      title: "LinguaLevel",
      desc: "Avrupa Ortak Dil Kriterleri (CEFR A1-C2) standartlarında yabancı dil seviye tespiti, detaylı beceri analizi ve doğrulanabilir dijital başarı belgesi platformu.",
      techs: ["Next.js 14", "Express.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
      color: "blue",
      image: "/projects/lingualevel.png",
      link: "yourlanguagelevel.com",
      category: "PROJECT",
      order: 3,
    },
    {
      id: "ms",
      tag: "FoodTech & QR Menü",
      title: "MenüdenSeç",
      desc: "Restoran ve kafeler için anlık fiyat/ürün yönetimi, alerjen filtreleme ve interaktif sipariş deneyimi sunan yeni nesil dijital QR Menü platformu.",
      techs: ["Next.js 14", "Express.js", "PostgreSQL", "Prisma", "Docker", "Tailwind CSS"],
      color: "teal",
      image: "/projects/menudensec.png",
      link: "menudensec.berkaytikenoglu.com",
      category: "PROJECT",
      order: 4,
    },
    {
      id: "1",
      tag: "EdTech & Gamification",
      title: "BenimDersim",
      desc: "Ders çalışmayı XP puanlama, seviye atlama, 3D Flashcards ve interaktif quiz arenası ile eğlenceli ve kalıcı bir yarışa dönüştüren yeni nesil oyunlaştırılmış eğitim platformu.",
      techs: ["Next.js 16", "Express.js", "PostgreSQL", "Docker", "Prisma"],
      color: "teal",
      image: "/projects/benimdersim.png",
      link: "benimdersim.berkaytikenoglu.com",
      category: "PROJECT",
      order: 2,
    },
    {
      id: "2",
      tag: "Web & Backend",
      title: "Yoklama Ecosystem",
      desc: "Kampüs yönetiminde dijital bir çözüm. Binlerce öğrencinin anlık senkronizasyonunu yöneten, Dockerized mikroservis mimarisiyle ölçeklenen, kapsamlı bir yazılım ekosistemi.",
      techs: ["Next.js 14", "Docker", "Node.js", "PostgreSQL"],
      color: "blue",
      image: "/projects/yoklama.berkaytikenoglu.png",
      link: "yoklama.berkaytikenoglu.com",
      category: "PROJECT",
      order: 2,
    },
    {
      id: "3",
      tag: "Mobile & Social",
      title: "ARMOYU Mobile",
      desc: "On binlerce kullanıcıyı bir araya getiren topluluk platformu. Flutter tabanlı hibrit mimariyle tasarlanmış, real-time etkileşimleri ve topluluk dinamiklerini barındıran bir platform.",
      techs: ["Flutter", "Socket.IO", "Redis", "Nginx"],
      color: "teal",
      image: "/projects/aramizdakioyuncu.png",
      link: "aramizdakioyuncu.com",
      category: "PROJECT",
      order: 3,
    },
    {
      id: "4",
      tag: "Game Development",
      title: "SpaceWar Physics",
      desc: "Saf Java ile geliştirilmiş, fizik motoru ve mermi mekaniklerini barındıran SpaceWar oyunu. Matematiksel düşünce ve render optimizasyonlarının odak noktası.",
      techs: ["Java SE", "Physics Engine", "Math"],
      color: "teal",
      category: "PROJECT",
      order: 4,
    },
    {
      id: "5",
      tag: "Utility Tool",
      title: "Feedback Station",
      desc: "Kullanıcı geri bildirimlerini işleyen, çapraz platform esnekliğiyle tasarlanmış feedback yönetim aracı. Modern UI/UX mimarisinin temiz kodla buluşma noktası.",
      techs: ["Dart", "Flutter", "Clean Architecture"],
      color: "blue",
      category: "PROJECT",
      order: 5,
    },
    {
      id: "6",
      tag: "Backend & Systems",
      title: "ARMOYU Core Engine",
      desc: "Sunucu ve web platformları arasında veri akışını sağlayan Java tabanlı gelişmiş API sistemi. Yüksek performanslı veri senkronizasyonu ve backend motoru altyapısı.",
      techs: ["Java", "API Design", "System Integration"],
      color: "blue",
      image: "/projects/armoyu_server.png",
      category: "LIBRARY",
      order: 10,
    },
    {
      id: "7",
      tag: "UI Library",
      title: "ARMOYU Widgets",
      desc: "Farklı platformlarda kullanılabilen, tekrar kullanılabilir (reusable) modern widget kütüphanesi. Modüler tasarım sistemlerinin ve UI bileşenlerinin birleşimi.",
      techs: ["Dart", "Flutter", "Modular UI"],
      color: "teal",
      category: "LIBRARY",
      order: 11,
    }
  ];

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/projects");
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setProjects(json.data);
        setDataSource(json.source === "database" ? "PostgreSQL DB" : "Static Fallback");
      } else {
        setProjects(defaultProjects);
        setDataSource("Static Fallback");
      }
    } catch (e) {
      console.warn("API error, using static fallback:", e);
      setProjects(defaultProjects);
      setDataSource("Static Fallback");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const displayedProjects = projects.length > 0 ? projects : defaultProjects;

  const featuredProjects = displayedProjects.filter(p => p.category === "PROJECT");
  const libraryProjects = displayedProjects.filter(p => p.category === "LIBRARY");

  const filterCategories = [
    { key: "ALL", label: "Tümü" },
    { key: "PROJECTS", label: "Projeler & Platformlar" },
    { key: "LIBRARIES", label: "Kütüphaneler & Motorlar" },
  ];

  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px]"></div>
      </div>

      <Header />

      {/* Header Section */}
      <section className="pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-white/10 text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-blue-400">
              <Database size={12} className="text-blue-400" />
              <span>Veritabanı: {dataSource}</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase">
              İkonik <span className="text-blue-500 italic underline decoration-teal-500/30">Projeler</span>
            </h1>
            <p className="text-white/40 text-xl md:text-2xl font-medium max-w-3xl mt-4">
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
            <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">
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

      <Footer />
    </main>
  );
}
