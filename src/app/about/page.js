"use client";
import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import TechCard from "../../components/TechCard";
import { motion } from "framer-motion";
import { 
  Database, 
  Globe, 
  Smartphone, 
  Layers, 
  Terminal,
  ShieldCheck
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px]"></div>
      </div>

      <Header />

      {/* Intro Section */}
      <section className="py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter uppercase leading-none">Hakkımda <br /> <span className="text-blue-500">& Vizyon</span></h1>
          <p className="text-white/50 text-xl md:text-3xl leading-relaxed font-medium mb-12">
            Ben Berkay Tikenoğlu. Bir Yazılım Mühendisi olarak karmaşık problemleri zarif çözümlere dönüştürmeye tutkuluyum. 
            Mühendisliğin sadece kod yazmak değil, sürdürülebilir ve ölçeklenebilir dünyalar inşa etmek olduğuna inanıyorum.
          </p>
        </motion.div>
      </section>

      {/* Technical Expertise */}
      <section className="py-32 border-t border-white/5">
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase">Teknik <span className="text-blue-500">Cephanelik</span></h2>
          <p className="text-white/40 text-xl font-medium">Uçtan uca teknoloji yığınında uzmanlaştığım alanlar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <TechCard icon={<Database />} title="Backend & DB" list={["Node.js", "Go", "PostgreSQL", "Redis"]} />
          <TechCard icon={<Globe />} title="Frontend" list={["Next.js 14", "React", "Tailwind", "Framer"]} />
          <TechCard icon={<Layers />} title="DevOps" list={["Docker", "Nginx", "CI/CD", "AWS"]} />
          <TechCard icon={<Smartphone />} title="Mobile" list={["Flutter", "GetX", "Android", "iOS"]} />
        </div>
      </section>

      {/* Education */}
      <section className="py-32 mb-32">
        <div className="glass p-12 md:p-24 rounded-[4rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[60%] h-full bg-blue-600/5 blur-[120px] -z-10 group-hover:bg-blue-600/10 transition-all duration-700"></div>
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none">Mühendislik <br /> <span className="text-blue-500">Temelleri</span></h2>
              <p className="text-white/50 text-xl leading-relaxed font-medium mb-12">
                Eğitim hayatım boyunca teorik bilgiyi pratikle harmanlayarak kendimi geliştirdim. 
                Sürekli öğrenme ve gelişim odaklı bir kariyer path'i izliyorum.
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
