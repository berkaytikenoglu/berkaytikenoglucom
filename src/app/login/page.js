"use client";
import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, UserPlus, AlertCircle, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess("Giriş başarılı! Yönlendiriliyorsunuz...");
        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 1000);
      } else {
        setError(data.error || "Giriş yapılamadı. Bilgilerinizi kontrol edin.");
      }
    } catch (err) {
      setError("Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail("admin@berkaytikenoglu.com");
    setPassword("admin123");
  };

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
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl -z-10"></div>
          
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase italic">Giriş <span className="text-blue-500">Yap</span></h1>
            <p className="text-white/40 font-medium">Berkay Tikenoğlu platformuna hoş geldin.</p>
          </div>

          {/* Quick Demo Fill Button */}
          <div className="mb-6 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-blue-400 font-bold">
              <Sparkles size={16} />
              <span>Yönetici Demo Hesabı</span>
            </div>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="text-[10px] px-3 py-1.5 bg-blue-600/80 hover:bg-blue-600 text-white rounded-lg font-black uppercase tracking-wider transition-all"
            >
              Bilgileri Doldur
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-sm font-semibold">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center gap-3 text-teal-400 text-sm font-semibold">
              <CheckCircle2 size={18} className="shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">E-posta</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@berkaytikenoglu.com" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">Şifre</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-6 bg-blue-600 disabled:opacity-50 rounded-2xl font-black text-lg uppercase tracking-tight hover:bg-blue-700 transition-all glow-blue mt-8 flex items-center justify-center gap-3 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={22} className="animate-spin" /> Giriş Yapılıyor...
                </>
              ) : (
                <>
                  Giriş Yap <ArrowRight size={22} />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-white/30 text-sm font-medium">Hesabın yok mu?</p>
            <a href="/register" className="inline-flex items-center gap-2 mt-4 text-white font-black uppercase tracking-widest text-xs hover:text-blue-400 transition-colors no-underline group">
              <UserPlus size={16} className="text-teal-400 group-hover:text-blue-500 transition-colors" /> Aramıza Katıl
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
