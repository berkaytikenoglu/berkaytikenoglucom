"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";

import Link from "next/link";

export default function BlogListClient({ posts }) {
  return (
    <>
      <section className="pt-24 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter uppercase">Berkay <span className="text-blue-500 italic">Haberler</span></h1>
          <p className="text-white/50 text-xl font-medium max-w-2xl">Teknoloji, mimari ve geliştirme süreçlerine dair notlarım.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {posts.length === 0 && <p className="text-white/40 text-lg font-medium">Henüz yayınlanmış yazı yok.</p>}
          {posts.map((post, index) => (
            <motion.div 
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-hover glass rounded-[1.75rem] overflow-hidden group border border-white/5"
            >
              <div className="h-64 overflow-hidden relative">
                {post.image && <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80" />}
                {post.category && <div className="absolute top-6 left-6 px-4 py-2 glass rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10">{post.category}</div>}
              </div>
              <div className="p-8">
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

    </>
  );
}
