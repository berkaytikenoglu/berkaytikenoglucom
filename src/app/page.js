"use client";
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24 flex flex-col justify-between">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px] animate-slow-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px] animate-slow-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <Header />

      {/* Hero Section - Refined for Landing */}
      <section className="flex-grow flex flex-col items-center justify-center text-center relative py-20">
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
          <Link href="/projects" className="px-8 lg:px-12 py-5 lg:py-6 bg-blue-600 rounded-2xl font-black hover:bg-blue-700 transition-all glow-blue text-lg lg:text-xl tracking-tight uppercase no-underline">Portföyümü Gör</Link>
          <Link href="/about" className="px-8 lg:px-12 py-5 lg:py-6 glass rounded-2xl font-black hover:bg-white/5 transition-all text-lg lg:text-xl tracking-tight uppercase border border-white/10 no-underline">Hakkımda</Link>
        </motion.div>
      </section>

      {/* Stats Summary - Realistic & Credible Metrics */}
      <section className="pb-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {[
          { label: "Yıllık Deneyim", value: "8+" },
          { label: "Geliştirilen Proje", value: "15+" },
          { label: "Topluluk & Kullanıcı", value: "10K+" },
          { label: "Uptime & Güvenilirlik", value: "%99.9" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center glass p-4 md:p-6 rounded-3xl group hover:border-blue-500/30 transition-colors"
          >
            <div className="text-3xl lg:text-5xl font-black text-gradient mb-1">{stat.value}</div>
            <div className="text-white/40 text-[8px] lg:text-[10px] font-bold uppercase tracking-widest">{stat.label}</div>
          </motion.div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
