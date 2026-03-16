"use client";
import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, LogIn } from "lucide-react";

export default function RegisterPage() {
  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px] animate-slow-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px] animate-slow-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <Header />

      <section className="pt-24 pb-32 flex justify-center items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-8 md:p-16 rounded-[3rem] w-full max-w-xl border border-white/10 relative overflow-hidden"
        >
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-600/10 blur-3xl -z-10"></div>
          
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase italic text-blue-500">Kayıt <span className="text-white">Ol</span></h1>
            <p className="text-white/40 font-medium">Birlikte dünyayı şekillendirelim.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">Ad Soyad</label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Berkay Tikenoğlu" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white placeholder:text-white/10 focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">E-posta</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  placeholder="info@example.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white placeholder:text-white/10 focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">Şifre</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white placeholder:text-white/10 focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                />
              </div>
            </div>

            <button className="w-full py-6 bg-blue-600 rounded-2xl font-black text-lg uppercase tracking-tight hover:bg-blue-700 transition-all glow-blue mt-8 flex items-center justify-center gap-3">
              Hesap Oluştur <ArrowRight size={22} />
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-white/30 text-sm font-medium">Zaten üye misin?</p>
            <a href="/login" className="inline-flex items-center gap-2 mt-4 text-white font-black uppercase tracking-widest text-xs hover:text-blue-400 transition-colors no-underline group">
              <LogIn size={16} className="text-blue-500 group-hover:text-teal-400 transition-colors" /> Giriş Yap
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
