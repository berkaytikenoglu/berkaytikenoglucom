"use client";
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { 
  Database, 
  Cpu, 
  Globe, 
  Smartphone, 
  Layers, 
  Zap,
  Terminal,
  ShieldCheck
} from "lucide-react";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px] animate-slow-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px] animate-slow-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <Header />

      {/* Hero Section - Refined */}
      <section className="pt-24 pb-40 flex flex-col items-center text-center relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border-white/10 text-xs font-bold uppercase tracking-[0.2em] mb-12"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
          </span>
          Sistem Mimarı & Yazılım Mühendisi
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-[10rem] font-black mb-10 tracking-tighter leading-[0.9] lg:max-w-6xl"
        >
          Kodla <br /> 
          <span className="text-gradient">Dünyayı Şekillendir</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-white/50 text-lg md:text-xl lg:text-3xl max-w-4xl mb-12 lg:mb-16 leading-tight font-medium tracking-tight px-4"
        >
          Sınırları zorlayan projeler, hatasız mimariler ve kullanıcıyı büyüleyen deneyimler. 
          Geleceği sadece beklemiyorum, onu her satırda yeniden inşa ediyorum.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row justify-center gap-6 lg:gap-8 w-full md:w-auto px-6"
        >
          <a href="#projeler" className="px-8 lg:px-12 py-5 lg:py-6 bg-blue-600 rounded-2xl font-black hover:bg-blue-700 transition-all glow-blue text-lg lg:text-xl tracking-tight uppercase no-underline">Portföyümü Gör</a>
          <a href="mailto:info@berkaytikenoglu.com" className="px-8 lg:px-12 py-5 lg:py-6 glass rounded-2xl font-black hover:bg-white/5 transition-all text-lg lg:text-xl tracking-tight uppercase border border-white/10 no-underline">İletişime Geç</a>
        </motion.div>
      </section>

      {/* Stats Section - NEW */}
      <section className="pb-24 lg:pb-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {[
          { label: "Yıllık Deneyim", value: "8+" },
          { label: "Başarılı Proje", value: "50+" },
          { label: "Aktif Kullanıcı", value: "10K+" },
          { label: "Satır Temiz Kod", value: "1M+" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center glass p-6 lg:p-8 rounded-3xl"
          >
            <div className="text-5xl lg:text-6xl font-black text-gradient mb-2">{stat.value}</div>
            <div className="text-white/40 text-[10px] lg:text-xs font-bold uppercase tracking-widest">{stat.label}</div>
          </motion.div>
        ))}
      </section>

      {/* Technical Expertise - NEW */}
      <section className="py-32 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase">Teknik <span className="text-blue-500">Cephanelik</span></h2>
            <p className="text-white/40 text-xl font-medium">En son teknolojileri, en verimli mimariyle birleştiriyorum.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <TechCard icon={<Database />} title="Backend & DB" list={["Node.js", "Go", "PostgreSQL", "Redis"]} />
          <TechCard icon={<Globe />} title="Frontend" list={["Next.js 14", "React", "Tailwind", "Framer"]} />
          <TechCard icon={<Layers />} title="DevOps" list={["Docker", "Nginx", "CI/CD", "AWS"]} />
          <TechCard icon={<Smartphone />} title="Mobile" list={["Flutter", "GetX", "Android", "iOS"]} />
        </div>
      </section>

      {/* Projeler - Elevated */}
      <section id="projeler" className="py-32">
        <div className="mb-24">
          <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase">İkonik <span className="text-blue-500 italic underline decoration-teal-500/30">Projeler</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ProjectCard 
            id="01" 
            tag="Amiral Gemisi" 
            title="Yoklama Ecosystem" 
            desc="Kampüs yönetiminde dijital bir devrim. Binlerce öğrencinin anlık senkronizasyonunu yöneten, Dockerized mikroservis mimarisiyle saniyeler içinde ölçeklenen, rektörlük onay mekanizmalı devasa bir yazılım ekosistemi."
            techs={["Next.js 14", "Docker", "Node.js", "PostgreSQL"]}
            color="blue"
          />
          <ProjectCard 
            id="02" 
            tag="Kurucu & Lider" 
            title="ARMOYU Mobile & Social" 
            desc="2017'den beri süregelen, on binlerce oyuncuyu tek bir çatı altında toplayan dev topluluk platformu. Flutter tabanlı hibrit mimariyle tasarlanmış, real-time etkileşimleri ve topluluk dinamiklerini zirveye taşıyan bir başyapıt."
            techs={["Flutter", "Socket.IO", "Redis", "Nginx"]}
            color="teal"
          />
          <ProjectCard 
            id="03" 
            tag="Backend & Integration" 
            title="ARMOYU Server & Plugin" 
            desc="Minecraft sunucuları ve web platformları arasında köprü kuran, Java tabanlı gelişmiş plugin ve API sistemi. Veri senkronizasyonu ve oyun içi ekonomileri yöneten yüksek performanslı bir altyapı."
            techs={["Java", "API Design", "Game Integration"]}
            color="blue"
          />
          <ProjectCard 
            id="04" 
            tag="Game Dev & Physics" 
            title="SpaceWar & Game Core" 
            desc="Saf Java ile geliştirilmiş, fizik motoru ve mermi mekaniklerini sıfırdan barındıran SpaceWar oyunu. Matematiksel düşünce ve render optimizasyonlarının harmanlandığı teknik bir meydan okuma."
            techs={["Java SE", "Physics Engine", "Math"]}
            color="teal"
          />
          <ProjectCard 
            id="05" 
            tag="Professional Tool" 
            title="Feedback Station" 
            desc="Kullanıcı geri bildirimlerini saniyeler içinde işleyen, çapraz platform esnekliğiyle tasarlanmış profesyonel bir feedback yönetim istasyonu. Modern UI/UX mimarisinin temiz kodla buluşma noktası."
            techs={["Dart", "Flutter", "Clean Architecture"]}
            color="blue"
          />
          <ProjectCard 
            id="06" 
            tag="Core Components" 
            title="ARMOYU Widgets" 
            desc="Yüzlerce farklı platformda kullanılabilen, tekrar kullanılabilir (reusable) modern widget kütüphanesi. Tasarım sistemlerinin ve modüler mimarinin en uç örneği."
            techs={["Dart", "Flutter", "Modular UI"]}
            color="teal"
          />
        </div>
      </section>

      {/* Education - Elevated */}
      <section id="hakkimda" className="py-32 mb-32">
        <div className="glass p-12 md:p-24 rounded-[4rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[60%] h-full bg-blue-600/5 blur-[120px] -z-10 group-hover:bg-blue-600/10 transition-all duration-700"></div>
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none">Mühendislik <br /> <span className="text-blue-500">Temelleri</span></h2>
              <p className="text-white/50 text-xl leading-relaxed font-medium mb-12">
                Bilgi arayışım hiçbir zaman bitmedi. Cumhuriyet Üniversitesi'nde başlayan yolculuğum, 
                GOP'ta uzmanlaşarak devam ediyor.
              </p>
              <div className="flex gap-4">
                <div className="p-4 glass rounded-2xl glow-blue"><Terminal className="w-8 h-8 text-blue-500" /></div>
                <div className="p-4 glass rounded-2xl glow-teal"><ShieldCheck className="w-8 h-8 text-teal-400" /></div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="glass-hover glass p-10 rounded-[2.5rem] border-l-8 border-l-blue-600">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-blue-500 font-black italic">GS</div>
                  <span className="text-blue-500 text-sm font-black uppercase tracking-widest">Yüksek Lisans</span>
                </div>
                <h4 className="text-3xl font-bold mb-2">GOP Üniversitesi</h4>
                <p className="text-white/40 font-bold italic text-lg leading-none">Bilgisayar Mühendisliği (Devam Ediyor)</p>
              </div>
              <div className="glass-hover glass p-10 rounded-[2.5rem] border-l-8 border-l-teal-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-teal-400 font-black italic">CU</div>
                  <span className="text-teal-400 text-sm font-black uppercase tracking-widest">Lisans</span>
                </div>
                <h4 className="text-3xl font-bold mb-2">Cumhuriyet Üniversitesi</h4>
                <p className="text-white/40 font-bold italic text-lg leading-none">Bilgisayar Mühendisliği</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function TechCard({ icon, title, list }) {
  return (
    <div className="glass-hover glass p-8 rounded-3xl border border-white/5 group">
      <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center mb-8 text-blue-500 group-hover:glow-blue transition-all">
        {React.cloneElement(icon, { size: 32 })}
      </div>
      <h3 className="text-2xl font-black mb-6 uppercase tracking-tight">{title}</h3>
      <div className="space-y-3">
        {list.map((item) => (
          <div key={item} className="flex items-center gap-3 text-white/50 group-hover:text-white/80 transition-colors">
            <Zap className="w-4 h-4 text-blue-500/50" />
            <span className="font-bold text-sm tracking-wide">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ id, tag, title, desc, techs, color }) {
  const accentColor = color === "blue" ? "text-blue-500" : "text-teal-400";
  const borderColor = color === "blue" ? "bg-blue-600" : "bg-teal-500";
  const glowClass = color === "blue" ? "glow-blue" : "glow-teal";

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`glass-hover glass p-8 lg:p-12 rounded-[2.5rem] lg:rounded-[3.5rem] relative overflow-hidden group cursor-default`}
    >
      <div className="absolute top-0 right-0 p-8 lg:p-12 opacity-5 text-7xl lg:text-[12rem] font-black italic pointer-events-none group-hover:opacity-10 transition-opacity">{id}</div>
      <div className={`flex items-center gap-4 ${accentColor} mb-8 lg:mb-12 font-black tracking-[0.3em] uppercase text-[10px] lg:text-xs`}>
        <span className={`w-10 lg:w-12 h-[3px] ${borderColor} ${glowClass}`}></span>
        {tag}
      </div>
      <h3 className="text-3xl lg:text-5xl font-black mb-6 lg:mb-8 tracking-tighter uppercase whitespace-normal leading-[1.1]">{title}</h3>
      <p className="text-white/50 mb-8 lg:mb-12 text-lg lg:text-xl leading-relaxed font-medium line-clamp-4 lg:line-clamp-3 group-hover:text-white/80 transition-colors">{desc}</p>
      <div className="flex flex-wrap gap-2 lg:gap-4">
        {techs.map((t) => (
          <span key={t} className="text-[10px] lg:text-xs px-3 lg:px-5 py-2 rounded-xl bg-white/5 border border-white/10 font-black tracking-widest uppercase text-white/70">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
