import ProductTabs from "../../../components/ProductTabs";

export default function ProductLayout({ children }) {
  return (
    <>
      <div className="pt-16 md:pt-24 pb-32">
        <div className="flex flex-wrap items-center gap-6 mb-6">
          <a href="/projects" className="text-white/50 hover:text-white transition-colors uppercase font-black tracking-widest text-xs no-underline">
            ← Projeler
          </a>
          <span className="text-blue-500 font-black uppercase tracking-[0.3em] text-xs">Hazır Ürün</span>
        </div>
        <ProductTabs />
        {children}

        <section className="mt-32 glass p-8 md:p-10 rounded-[2rem] border border-white/5 text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-6">
            Servisiniz için <span className="text-blue-500">konuşalım</span>
          </h2>
          <p className="text-white/50 text-lg font-medium max-w-2xl mx-auto mb-10">
            İşleyişinizi dinleyelim, size uygun paketi birlikte netleştirelim.
          </p>
          <a href="/contact" className="inline-flex px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-black uppercase tracking-widest text-sm no-underline glow-blue transition-all">
            Teklif İste
          </a>
        </section>
      </div>

    </>
  );
}
