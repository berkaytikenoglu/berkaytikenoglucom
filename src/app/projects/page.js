"use client";
import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProjectCard from "../../components/ProjectCard";
import { motion } from "framer-motion";

export default function ProjectsPage() {
  const projects = [
    {
      tag: "Web & Backend",
      title: "Yoklama Ecosystem",
      desc: "Kampüs yönetiminde dijital bir çözüm. Binlerce öğrencinin anlık senkronizasyonunu yöneten, Dockerized mikroservis mimarisiyle ölçeklenen, kapsamlı bir yazılım ekosistemi.",
      techs: ["Next.js 14", "Docker", "Node.js", "PostgreSQL"],
      color: "blue",
      image: "/projects/yoklama.berkaytikenoglu.png",
      link: "yoklama.berkaytikenoglu.com"
    },
    {
      tag: "Mobile & Social",
      title: "ARMOYU Mobile",
      desc: "On binlerce kullanıcıyı bir araya getiren topluluk platformu. Flutter tabanlı hibrit mimariyle tasarlanmış, real-time etkileşimleri ve topluluk dinamiklerini barındıran bir platform.",
      techs: ["Flutter", "Socket.IO", "Redis", "Nginx"],
      color: "teal",
      image: "/projects/aramizdakioyuncu.png",
      link: "aramizdakioyuncu.com"
    },
    {
      tag: "Backend & Systems",
      title: "ARMOYU Core Engine",
      desc: "Sunucu ve web platformları arasında veri akışını sağlayan Java tabanlı gelişmiş API sistemi. Yüksek performanslı veri senkronizasyonu altyapısı.",
      techs: ["Java", "API Design", "System Integration"],
      color: "blue",
      image: "/projects/armoyu_server.png"
    },
    {
      tag: "Game Development",
      title: "SpaceWar Physics",
      desc: "Saf Java ile geliştirilmiş, fizik motoru ve mermi mekaniklerini barındıran SpaceWar oyunu. Matematiksel düşünce ve render optimizasyonlarının odak noktası.",
      techs: ["Java SE", "Physics Engine", "Math"],
      color: "teal"
    },
    {
      tag: "Utility Tool",
      title: "Feedback Station",
      desc: "Kullanıcı geri bildirimlerini işleyen, çapraz platform esnekliğiyle tasarlanmış feedback yönetim aracı. Modern UI/UX mimarisinin temiz kodla buluşma noktası.",
      techs: ["Dart", "Flutter", "Clean Architecture"],
      color: "blue"
    },
    {
      tag: "UI Library",
      title: "ARMOYU Widgets",
      desc: "Farklı platformlarda kullanılabilen, tekrar kullanılabilir (reusable) modern widget kütüphanesi. Modüler tasarım sistemlerinin bir örneği.",
      techs: ["Dart", "Flutter", "Modular UI"],
      color: "teal"
    }
  ];

  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px]"></div>
      </div>

      <Header />

      <section className="py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase">İkonik <span className="text-blue-500 italic underline decoration-teal-500/30">Projeler</span></h2>
          <p className="text-white/40 text-xl md:text-2xl font-medium max-w-3xl">Geleceği şekillendiren, teknik sınırları zorlayan ve kullanıcı deneyimini zirveye taşıyan projelerimden bazıları.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
