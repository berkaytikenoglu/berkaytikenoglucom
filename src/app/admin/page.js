"use client";
import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart3, 
  Mail, 
  MessageSquare, 
  Star, 
  Eye, 
  TrendingUp, 
  Clock, 
  Trash2, 
  RefreshCw, 
  ShieldCheck, 
  ExternalLink,
  Inbox,
  Filter,
  Check,
  Layers,
  Sparkles
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("hits"); // "hits" | "messages" | "feedbacks"
  const [selectedProjectFilter, setSelectedProjectFilter] = useState("ALL");
  const [actionLoading, setActionLoading] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/stats");
      const json = await res.json();
      if (json.success && json.data) {
        setStats(json.data);
      }
    } catch (e) {
      console.error("Admin stats fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleToggleRead = async (id, currentStatus) => {
    try {
      setActionLoading(true);
      const res = await fetch(`/api/contact/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: !currentStatus }),
      });
      if (res.ok) {
        await fetchStats();
      }
    } catch (e) {
      console.error("Toggle read error:", e);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    try {
      setActionLoading(true);
      const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchStats();
      }
    } catch (e) {
      console.error("Delete message error:", e);
    } finally {
      setActionLoading(false);
    }
  };

  const summary = stats?.summary || {
    totalUsers: 1,
    totalProjects: 7,
    totalHits: 16640,
    totalMessages: 2,
    unreadMessages: 1,
    totalFeedbacks: 3,
    avgRating: "5.0",
  };

  const projects = stats?.projects || [];
  const rawMessages = stats?.messages || [];
  const rawFeedbacks = stats?.feedbacks || [];

  const filteredMessages = selectedProjectFilter === "ALL"
    ? rawMessages
    : rawMessages.filter(
        (m) =>
          m.projectId === selectedProjectFilter ||
          m.projectTitle?.toLowerCase() === selectedProjectFilter.toLowerCase()
      );

  const filteredFeedbacks = selectedProjectFilter === "ALL"
    ? rawFeedbacks
    : rawFeedbacks.filter(
        (f) =>
          f.projectId === selectedProjectFilter ||
          f.projectTitle?.toLowerCase() === selectedProjectFilter.toLowerCase()
      );

  const maxHits = projects.length > 0 ? Math.max(...projects.map((p) => p.hits || 0)) : 5000;

  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px]"></div>
      </div>

      <Header />

      {/* Header Banner */}
      <section className="pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-teal-500/30 text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-teal-400">
              <ShieldCheck size={14} className="text-teal-400" />
              <span>Yönetici Kontrol Merkezi</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
              Platform <span className="text-blue-500 italic">Analitik & Yönetim</span>
            </h1>
            <p className="text-white/40 text-lg md:text-xl font-medium mt-2">
              Proje hitleri, geri bildirimler ve gelen iletişim isteklerini gerçek zamanlı takip edin.
            </p>
          </div>

          <button
            onClick={fetchStats}
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3.5 glass rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 text-white self-start md:self-auto cursor-pointer"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Verileri Yenile
          </button>
        </motion.div>
      </section>

      {/* Key Metric Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Card 1: Hits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass p-6 md:p-8 rounded-[2rem] border border-white/10 relative overflow-hidden group hover:border-blue-500/40 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Toplam Hit</span>
            <div className="p-3 glass rounded-xl text-blue-400"><Eye size={20} /></div>
          </div>
          <div className="text-3xl md:text-4xl font-black text-white mb-2">
            {summary.totalHits.toLocaleString("tr-TR")}
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-400">
            <TrendingUp size={14} />
            <span>Aktif Ziyaretçi Etkileşimi</span>
          </div>
        </motion.div>

        {/* Card 2: Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 md:p-8 rounded-[2rem] border border-white/10 relative overflow-hidden group hover:border-teal-500/40 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">İletişim Talepleri</span>
            <div className="p-3 glass rounded-xl text-teal-400"><Mail size={20} /></div>
          </div>
          <div className="text-3xl md:text-4xl font-black text-white mb-2 flex items-center gap-3">
            {summary.totalMessages}
            {summary.unreadMessages > 0 && (
              <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500 text-white font-black">
                {summary.unreadMessages} Yeni
              </span>
            )}
          </div>
          <div className="text-xs font-medium text-white/40">
            {summary.unreadMessages > 0 ? "Okunmamış mesajlar var" : "Tüm mesajlar okundu"}
          </div>
        </motion.div>

        {/* Card 3: Feedbacks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass p-6 md:p-8 rounded-[2rem] border border-white/10 relative overflow-hidden group hover:border-yellow-500/40 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Geri Bildirimler</span>
            <div className="p-3 glass rounded-xl text-yellow-400"><Star size={20} /></div>
          </div>
          <div className="text-3xl md:text-4xl font-black text-white mb-2 flex items-center gap-2">
            {summary.avgRating} <span className="text-lg text-yellow-400">★</span>
          </div>
          <div className="text-xs font-medium text-white/40">
            {summary.totalFeedbacks} Proje & Site Değerlendirmesi
          </div>
        </motion.div>

        {/* Card 4: Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 md:p-8 rounded-[2rem] border border-white/10 relative overflow-hidden group hover:border-blue-500/40 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Kayıtlı Projeler</span>
            <div className="p-3 glass rounded-xl text-blue-400"><BarChart3 size={20} /></div>
          </div>
          <div className="text-3xl md:text-4xl font-black text-white mb-2">
            {summary.totalProjects}
          </div>
          <div className="text-xs font-medium text-white/40">
            Platform ve Açık Kaynak Motorlar
          </div>
        </motion.div>
      </section>

      {/* Tabs Navigation */}
      <section className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3 p-1.5 glass rounded-2xl border-white/10">
            <button
              onClick={() => setActiveTab("hits")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "hits"
                  ? "bg-blue-600 text-white shadow-lg glow-blue"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              <BarChart3 size={16} /> Proje Hitleri & İstatistikler
            </button>
            <button
              onClick={() => setActiveTab("messages")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "messages"
                  ? "bg-blue-600 text-white shadow-lg glow-blue"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              <Inbox size={16} /> İletişim İstekleri ({rawMessages.length})
              {summary.unreadMessages > 0 && (
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("feedbacks")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "feedbacks"
                  ? "bg-blue-600 text-white shadow-lg glow-blue"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              <MessageSquare size={16} /> Geri Bildirimler ({rawFeedbacks.length})
            </button>
          </div>

          {/* Project Filter Selection Box */}
          {(activeTab === "messages" || activeTab === "feedbacks") && (
            <div className="flex items-center gap-2 glass px-4 py-2 rounded-2xl border-white/10">
              <Filter size={14} className="text-teal-400" />
              <span className="text-[11px] font-bold uppercase text-white/40">Filtre:</span>
              <select
                value={selectedProjectFilter}
                onChange={(e) => setSelectedProjectFilter(e.target.value)}
                className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-[#161b22]">Tüm Projeler</option>
                {projects.map((p) => (
                  <option key={p.id || p.slug} value={p.title} className="bg-[#161b22]">
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </section>

      {/* Tab Content 1: Project Hits Breakdown */}
      {activeTab === "hits" && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 mb-24"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight">Proje Popülaritesi & Hit Grafiği</h2>
              <p className="text-white/40 text-sm font-medium mt-1">Ziyaretçilerin en çok ilgi gösterdiği projeler ve veritabanı hit sayıları.</p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-400 hover:text-white transition-colors"
            >
              Tüm Projeleri Gör <ExternalLink size={14} />
            </Link>
          </div>

          <div className="space-y-6">
            {projects.map((proj, idx) => {
              const hitCount = proj.hits || 0;
              const percent = maxHits > 0 ? Math.round((hitCount / maxHits) * 100) : 10;
              return (
                <div key={proj.id || idx} className="p-6 glass rounded-2xl border border-white/5 hover:border-white/20 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black text-white/30 w-6">#{idx + 1}</span>
                      <h3 className="text-lg font-black text-white uppercase tracking-tight">{proj.title}</h3>
                      <span className="text-[9px] px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 font-bold uppercase tracking-wider text-white/60">
                        {proj.tag}
                      </span>
                      {proj.category === "LIBRARY" && (
                        <span className="text-[9px] px-2.5 py-0.5 rounded-lg bg-teal-500/20 text-teal-400 border border-teal-500/30 font-black uppercase">
                          Kütüphane
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      {proj.link && (
                        <a
                          href={proj.link.startsWith("http") ? proj.link : `https://${proj.link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-white/40 hover:text-white flex items-center gap-1 transition-colors"
                        >
                          {proj.link} <ExternalLink size={12} />
                        </a>
                      )}
                      <span className="text-base font-black text-blue-400 bg-blue-500/10 px-3 py-1 rounded-xl border border-blue-500/20">
                        {hitCount.toLocaleString("tr-TR")} Hit
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(8, percent)}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.05 }}
                      className={`h-full rounded-full ${
                        proj.color === "teal"
                          ? "bg-gradient-to-r from-teal-500 to-emerald-400 glow-teal"
                          : "bg-gradient-to-r from-blue-600 to-cyan-400 glow-blue"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* Tab Content 2: Contact Messages with Project Badges */}
      {activeTab === "messages" && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 mb-24"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight">İletişim Talepleri & Mesaj Kutusu</h2>
              <p className="text-white/40 text-sm font-medium mt-1">Ziyaretçilerden gelen proje teklifleri, danışmanlık ve sorular.</p>
            </div>
          </div>

          {filteredMessages.length === 0 ? (
            <div className="text-center py-16 text-white/40">
              <Mail size={48} className="mx-auto mb-4 opacity-20" />
              <p className="text-lg font-bold">Bu filtreye uygun iletişim talebi bulunmuyor.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-6 md:p-8 rounded-2xl border transition-all ${
                    msg.isRead
                      ? "glass border-white/5 opacity-80"
                      : "bg-blue-600/10 border-blue-500/30 shadow-lg glow-blue"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <span className="font-black text-lg text-white">{msg.name}</span>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs font-bold text-blue-400 hover:underline"
                        >
                          {msg.email}
                        </a>
                        {/* Project Badge */}
                        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-lg bg-teal-500/15 text-teal-400 border border-teal-500/30 flex items-center gap-1">
                          <Layers size={10} />
                          {msg.project?.title || msg.projectTitle || "Genel Konu"}
                        </span>
                        {!msg.isRead && (
                          <span className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full bg-blue-500 text-white">
                            Yeni
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-white/90">{msg.subject}</h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-white/40 flex items-center gap-1.5">
                        <Clock size={12} />
                        {new Date(msg.createdAt).toLocaleDateString("tr-TR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>

                      <button
                        onClick={() => handleToggleRead(msg.id, msg.isRead)}
                        title={msg.isRead ? "Okunmadı olarak işaretle" : "Okundu olarak işaretle"}
                        className="p-2 rounded-xl glass hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
                      >
                        <Check size={16} className={msg.isRead ? "text-teal-400" : ""} />
                      </button>

                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        title="Mesajı Sil"
                        className="p-2 rounded-xl glass hover:bg-red-500/20 text-white/60 hover:text-red-400 transition-all cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <p className="text-white/70 text-sm leading-relaxed whitespace-pre-wrap bg-black/20 p-4 rounded-xl border border-white/5">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.section>
      )}

      {/* Tab Content 3: Feedbacks with Project Badges */}
      {activeTab === "feedbacks" && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 mb-24"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight">Kullanıcı Geri Bildirimleri & Değerlendirmeler</h2>
              <p className="text-white/40 text-sm font-medium mt-1">Ziyaretçilerin seçtiği projelere veya web sitesine yönelik görüşleri.</p>
            </div>
          </div>

          {filteredFeedbacks.length === 0 ? (
            <div className="text-center py-16 text-white/40">
              <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
              <p className="text-lg font-bold">Bu filtreye uygun bir geri bildirim bulunmuyor.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredFeedbacks.map((fb) => (
                <div key={fb.id} className="p-6 md:p-8 glass rounded-2xl border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-white text-base">{fb.userName || "Anonim"}</span>
                        {/* Project Badge */}
                        <span className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded-lg bg-teal-500/15 text-teal-400 border border-teal-500/30">
                          {fb.project?.title || fb.projectTitle || "Genel Deneyim"}
                        </span>
                      </div>
                      <div className="flex gap-1 text-yellow-400">
                        {Array.from({ length: fb.rating || 5 }).map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed mb-4 italic">
                      "{fb.comment}"
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[11px] text-white/40">
                    <span className="truncate max-w-[200px]">{fb.pageUrl || "/"}</span>
                    <span>{new Date(fb.createdAt).toLocaleDateString("tr-TR")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.section>
      )}

      <Footer />
    </main>
  );
}
