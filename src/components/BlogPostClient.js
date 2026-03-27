"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, Clock, Share2, Bookmark } from "lucide-react";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";

export default function BlogPostClient({ post }) {
  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px]"></div>
      </div>

      <Header />

      <article className="pt-12 pb-32 max-w-5xl mx-auto">
        {/* Back Link */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors uppercase font-black tracking-widest text-xs no-underline">
            <ArrowLeft size={16} className="text-blue-500" /> Blog'a Dön
          </Link>
        </motion.div>

        {/* Header Section */}
        <header className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className={`inline-flex items-center gap-4 text-blue-500 mb-8 font-black tracking-[0.3em] uppercase text-xs`}>
              <span className={`w-12 h-[3px] bg-blue-600 glow-blue`}></span>
              {post.category}
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-tight uppercase">
              {post.title}
            </h1>
            <p className="text-white/50 text-xl md:text-2xl font-medium mb-10 leading-relaxed max-w-4xl italic border-l-4 border-blue-500 pl-8">
              {post.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-8 border-y border-white/5 py-8">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-blue-500 font-black italic border border-white/10">BT</div>
                  <div>
                    <div className="text-white font-black text-sm uppercase tracking-wider">{post.author}</div>
                    <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest italic">{post.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-white/40 text-xs font-bold uppercase tracking-widest hidden md:flex">
                  <div className="flex items-center gap-2"><Clock size={14} /> {post.readTime}</div>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="p-3 glass rounded-xl hover:bg-white/5 transition-all text-white/50 hover:text-white border border-white/5"><Share2 size={18} /></button>
                <button className="p-3 glass rounded-xl hover:bg-white/5 transition-all text-white/50 hover:text-white border border-white/5"><Bookmark size={18} /></button>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Featured Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative h-[400px] md:h-[600px] w-full rounded-[3rem] overflow-hidden mb-20 glass border border-white/10 shadow-2xl"
        >
          <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-80" />
        </motion.div>

        {/* Content Section */}
        <div className="relative">
          <div className="absolute -left-24 top-0 h-full w-[2px] bg-gradient-to-b from-blue-500/20 via-teal-500/20 to-transparent hidden xl:block"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="prose prose-invert prose-blue max-w-4xl mx-auto
              prose-headings:font-black prose-headings:tracking-tighter prose-headings:uppercase 
              prose-h3:text-3xl prose-h3:text-blue-400 prose-h3:mb-6 prose-h3:mt-12
              prose-p:text-white/70 prose-p:text-xl prose-p:leading-relaxed prose-p:mb-8 prose-p:font-medium
              prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-500/5 prose-blockquote:p-8 prose-blockquote:rounded-3xl prose-blockquote:italic prose-blockquote:text-white/80 prose-blockquote:text-2xl prose-blockquote:font-bold
              prose-strong:text-blue-400 prose-strong:font-black
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Footer Navigation */}
        <div className="mt-32 pt-16 border-t border-white/10 flex justify-between items-center group">
          <div>
            <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mb-2 px-1">Yalnız Değilsiniz</div>
            <div className="text-2xl font-black uppercase tracking-tighter group-hover:text-blue-400 transition-colors">Sıradaki Yazı: Docker ve CI/CD</div>
          </div>
          <Link href="/blog" className="px-8 py-4 glass rounded-2xl font-black hover:bg-blue-600 transition-all text-xs tracking-widest uppercase border border-white/10 no-underline">Tüm Yazılar</Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}
