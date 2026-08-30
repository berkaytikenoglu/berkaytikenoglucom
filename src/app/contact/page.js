"use client";
import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import { Mail, Send, Star, MessageSquare, CheckCircle2, AlertCircle, Loader2, Sparkles, Layers, Globe, Code2 } from "lucide-react";

export default function ContactPage() {
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    projectId: "general",
    projectTitle: "Genel Konu & Danışmanlık",
  });

  const [feedbackData, setFeedbackData] = useState({
    userName: "",
    userEmail: "",
    rating: 5,
    comment: "",
    projectId: "general",
    projectTitle: "Genel Web Sitesi Deneyimi",
  });

  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState("");
  const [contactError, setContactError] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState("");
  const [feedbackError, setFeedbackError] = useState("");

  // Load real projects from database
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setProjectsLoading(true);
        const res = await fetch("/api/projects");
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setProjects(json.data);
        }
      } catch (e) {
        console.error("Projects fetch error:", e);
      } finally {
        setProjectsLoading(false);
      }
    };
    loadProjects();
  }, []);

  const handleContactProjectChange = (e) => {
    const selectedId = e.target.value;
    if (selectedId === "general") {
      setFormData({ ...formData, projectId: "general", projectTitle: "Genel Konu & Danışmanlık" });
    } else {
      const selectedProj = projects.find((p) => p.id === selectedId || p.slug === selectedId);
      setFormData({
        ...formData,
        projectId: selectedProj?.id || selectedId,
        projectTitle: selectedProj?.title || selectedId,
      });
    }
  };

  const handleFeedbackProjectChange = (e) => {
    const selectedId = e.target.value;
    if (selectedId === "general") {
      setFeedbackData({ ...feedbackData, projectId: "general", projectTitle: "Genel Web Sitesi Deneyimi" });
    } else {
      const selectedProj = projects.find((p) => p.id === selectedId || p.slug === selectedId);
      setFeedbackData({
        ...feedbackData,
        projectId: selectedProj?.id || selectedId,
        projectTitle: selectedProj?.title || selectedId,
      });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactError("");
    setContactSuccess("");
    setContactLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setContactSuccess("Mesajınız iletildi! En kısa sürede geri dönüş sağlayacağım.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          projectId: "general",
          projectTitle: "Genel Konu & Danışmanlık",
        });
      } else {
        setContactError(data.error || "Mesaj gönderilemedi.");
      }
    } catch (err) {
      setContactError("Bağlantı hatası oluştu.");
    } finally {
      setContactLoading(false);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setFeedbackError("");
    setFeedbackSuccess("");
    setFeedbackLoading(true);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...feedbackData,
          pageUrl: `/contact#${feedbackData.projectTitle}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFeedbackSuccess("Değerli geri bildiriminiz için teşekkürler! Veritabanına kaydedildi.");
        setFeedbackData({
          userName: "",
          userEmail: "",
          rating: 5,
          comment: "",
          projectId: "general",
          projectTitle: "Genel Web Sitesi Deneyimi",
        });
      } else {
        setFeedbackError(data.error || "Geri bildirim gönderilemedi.");
      }
    } catch (err) {
      setFeedbackError("Bağlantı hatası oluştu.");
    } finally {
      setFeedbackLoading(false);
    }
  };

  return (
    <main className="relative z-10 min-h-screen px-6 md:px-12 lg:px-24">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px]"></div>
      </div>

      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border-white/10 text-xs font-bold uppercase tracking-[0.2em] mb-6 text-blue-400">
            <Sparkles size={14} />
            <span>İletişim & İş Birliği</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none mb-6">
            Birlikte <span className="text-blue-500 italic">İnşa Edelim</span>
          </h1>
          <p className="text-white/50 text-lg md:text-xl font-medium">
            Projeler hakkında soru sormak, iş birliği teklifinde bulunmak veya doğrudan geri bildirim paylaşmak için formu doldurabilirsiniz.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto mb-24">
          {/* Left: Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 relative overflow-hidden"
          >
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-2">Mesaj Gönderin</h2>
            <p className="text-white/40 text-sm font-medium mb-8">Doğrudan yönetici paneline ve e-postama iletilir.</p>

            {contactError && (
              <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-sm font-semibold">
                <AlertCircle size={18} className="shrink-0" />
                <span>{contactError}</span>
              </div>
            )}

            {contactSuccess && (
              <div className="mb-6 p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center gap-3 text-teal-400 text-sm font-semibold">
                <CheckCircle2 size={18} className="shrink-0" />
                <span>{contactSuccess}</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-5">
              {/* Project Selection Box */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-blue-400 ml-3 flex items-center gap-1.5">
                  <Layers size={12} /> İlgili Proje / Konu
                </label>
                <div className="relative">
                  <select
                    value={formData.projectId}
                    onChange={handleContactProjectChange}
                    className="w-full bg-[#0d1117] border border-white/15 rounded-2xl py-4 px-5 text-white focus:outline-none focus:border-blue-500/50 transition-all font-bold text-sm cursor-pointer appearance-none"
                  >
                    <option value="general">🌐 Genel Konu & Danışmanlık</option>
                    <optgroup label="🚀 Projeler & Platformlar">
                      {projects
                        .filter((p) => p.category === "PROJECT")
                        .map((p) => (
                          <option key={p.id || p.slug} value={p.id || p.slug}>
                            {p.title} ({p.tag})
                          </option>
                        ))}
                    </optgroup>
                    <optgroup label="⚙️ Kütüphaneler & Motorlar">
                      {projects
                        .filter((p) => p.category === "LIBRARY")
                        .map((p) => (
                          <option key={p.id || p.slug} value={p.id || p.slug}>
                            {p.title} ({p.tag})
                          </option>
                        ))}
                    </optgroup>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-white/40">
                    ▼
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-3">İsim Soyisim</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Adınız Soyadınız"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all font-medium text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-3">E-posta</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ornek@sirket.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all font-medium text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-3">Konu Başlığı</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Proje Teklifi / Entegrasyon / Danışmanlık"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all font-medium text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-3">Mesajınız</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Projenizden, hedeflerinizden veya detaylardan bahsedin..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all font-medium text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={contactLoading}
                className="w-full py-5 bg-blue-600 disabled:opacity-50 rounded-2xl font-black text-base uppercase tracking-tight hover:bg-blue-700 transition-all glow-blue mt-4 flex items-center justify-center gap-3 cursor-pointer text-white"
              >
                {contactLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> İletiliyor...
                  </>
                ) : (
                  <>
                    Mesajı Gönder <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right: Feedback & Project Selection Box (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Quick Feedback Card with Project Selection Box */}
            <div className="glass p-8 rounded-[2.5rem] border border-white/10 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-2">
                <Star size={20} className="text-yellow-400" />
                <h3 className="text-xl font-black uppercase tracking-tight">Geri Bildirim Paylaş</h3>
              </div>
              <p className="text-white/40 text-xs font-medium mb-6">Deneyiminizi ve proje bazlı görüşlerinizi doğrudan veritabanına iletin.</p>

              {feedbackSuccess && (
                <div className="mb-4 p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold">
                  {feedbackSuccess}
                </div>
              )}

              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                {/* Feedback Project Selection Box */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-teal-400 block">
                    Değerlendirilen Proje
                  </label>
                  <div className="relative">
                    <select
                      value={feedbackData.projectId}
                      onChange={handleFeedbackProjectChange}
                      className="w-full bg-[#0d1117] border border-white/15 rounded-xl py-3 px-4 text-white text-xs font-bold focus:outline-none focus:border-teal-400/50 cursor-pointer appearance-none"
                    >
                      <option value="general">✨ Genel Web Sitesi Deneyimi</option>
                      <optgroup label="🚀 Projeler">
                        {projects
                          .filter((p) => p.category === "PROJECT")
                          .map((p) => (
                            <option key={p.id || p.slug} value={p.id || p.slug}>
                              {p.title}
                            </option>
                          ))}
                      </optgroup>
                      <optgroup label="⚙️ Kütüphaneler & Motorlar">
                        {projects
                          .filter((p) => p.category === "LIBRARY")
                          .map((p) => (
                            <option key={p.id || p.slug} value={p.id || p.slug}>
                              {p.title}
                            </option>
                          ))}
                      </optgroup>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white/40 text-xs">
                      ▼
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-2">Puanınız</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFeedbackData({ ...feedbackData, rating: star })}
                        className={`p-2 rounded-xl text-lg transition-all ${
                          feedbackData.rating >= star
                            ? "text-yellow-400 bg-yellow-400/10 scale-110"
                            : "text-white/20 bg-white/5"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={feedbackData.userName}
                    onChange={(e) => setFeedbackData({ ...feedbackData, userName: e.target.value })}
                    placeholder="İsminiz (Opsiyonel)"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-yellow-400/50"
                  />
                </div>

                <div className="space-y-2">
                  <textarea
                    required
                    rows={3}
                    value={feedbackData.comment}
                    onChange={(e) => setFeedbackData({ ...feedbackData, comment: e.target.value })}
                    placeholder="Bu proje veya site hakkındaki görüşünüz..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-yellow-400/50 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={feedbackLoading}
                  className="w-full py-3.5 bg-teal-600/80 hover:bg-teal-600 rounded-xl text-xs font-black uppercase tracking-widest text-white border border-teal-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg glow-teal"
                >
                  {feedbackLoading ? <Loader2 size={14} className="animate-spin" /> : "Geri Bildirimi Kaydet"}
                </button>
              </form>
            </div>

            {/* Direct Info Card */}
            <div className="glass p-8 rounded-[2.5rem] border border-white/10 space-y-4 text-sm font-medium">
              <div className="flex items-center gap-4 text-white/80">
                <div className="p-3 glass rounded-xl text-blue-400"><Mail size={18} /></div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-white/40">E-Posta</div>
                  <a href="mailto:info@berkaytikenoglu.com" className="font-bold hover:text-blue-400 transition-colors">info@berkaytikenoglu.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white/80">
                <div className="p-3 glass rounded-xl text-teal-400"><Globe size={18} /></div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-white/40">Konum</div>
                  <span className="font-bold">Türkiye / Global Remote</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
