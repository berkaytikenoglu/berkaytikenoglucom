"use client";
import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";

import Link from "next/link";

export default function BlogPage() {
  const posts = [
    {
      slug: "gelecegin-yazilim-mimarileri",
      title: "Geleceğin Yazılım Mimarileri: Mikroservisler ve Ötesi",
      excerpt: "Modern platformlarda ölçeklenebilirlik neden bu kadar kritik? Yoklama App örneği üzerinden derinlemesine bir bakış.",
      date: "15 Mart 2026",
      author: "Berkay Tikenoğlu",
      category: "Mimari",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
    },
    {
      slug: "flutter-ile-real-time-topluluk-uygulamalari",
      title: "Flutter ile Real-time Topluluk Uygulamaları",
      excerpt: "ARMOYU Mobile projesinde karşılaştığımız zorluklar ve real-time veri senkronizasyonu için kullandığımız yöntemler.",
      date: "10 Mart 2026",
      author: "Berkay Tikenoğlu",
      category: "Mobil",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800"
    },
    {
      slug: "docker-ve-cicd-otomatize-edilmis-gelecek",
      title: "Docker ve CI/CD: Otomatize Edilmiş Gelecek",
      excerpt: "Kendi sunucunda güvenli ve hızlı bir deployment akışı kurmak neden önemli? SSH'dan Runner'a geçiş hikayesi.",
      date: "5 Mart 2026",
      author: "Berkay Tikenoğlu",
      category: "DevOps",
      image: "https://images.unsplash.com/photo-1605745341112-85968b193ef5?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px] animate-slow-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px] animate-slow-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <Header />

      <section className="pt-24 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase">Berkay <span className="text-blue-500 italic">Haberler</span></h1>
          <p className="text-white/50 text-xl font-medium max-w-2xl">Teknoloji, mimari ve geliştirme süreçlerine dair notlarım.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {posts.map((post, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-hover glass rounded-[2.5rem] overflow-hidden group border border-white/5"
            >
              <div className="h-64 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80" />
                <div className="absolute top-6 left-6 px-4 py-2 glass rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10">{post.category}</div>
              </div>
              <div className="p-10">
                <div className="flex items-center gap-6 text-white/40 text-xs font-bold uppercase tracking-widest mb-6">
                  <div className="flex items-center gap-2"><Calendar size={14} className="text-blue-500" /> {post.date}</div>
                  <div className="flex items-center gap-2"><User size={14} className="text-teal-400" /> {post.author}</div>
                </div>
                <h2 className="text-3xl font-black mb-6 tracking-tight leading-tight group-hover:text-blue-400 transition-colors uppercase">{post.title}</h2>
                <p className="text-white/50 text-lg mb-8 leading-relaxed font-medium line-clamp-3">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-white font-black uppercase tracking-widest text-sm hover:gap-4 transition-all no-underline">
                  Devamını Oku <ArrowRight size={18} className="text-blue-500" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
