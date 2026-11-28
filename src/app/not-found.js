import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex-grow flex flex-col items-center justify-center text-center py-24">
      <p className="text-blue-500 font-black tracking-[0.3em] uppercase text-xs mb-6">404</p>
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6">Sayfa bulunamadı</h1>
      <p className="text-white/50 text-lg font-medium mb-10">Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.</p>
      <Link href="/" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-black uppercase tracking-widest text-sm no-underline glow-blue transition-all">
        Ana Sayfaya Dön
      </Link>
    </section>
  );
}
