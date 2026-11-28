import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink, Github } from "lucide-react";
import { projects, getProject } from "../../../data/projects";

// otoservis has its own hand-written detail pages under /projects/otoservis.
export const generateStaticParams = () => projects.filter((p) => p.slug !== "otoservis").map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  return p ? { title: `${p.title} | Berkay Tikenoğlu`, description: p.desc } : {};
}

export default function ProjectDetailPage({ params }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const accent = p.color === "blue" ? "text-blue-500" : "text-teal-400";
  const bar = p.color === "blue" ? "bg-blue-600" : "bg-teal-500";
  const url = p.link && (p.link.startsWith("http") ? p.link : `https://${p.link}`);

  return (
    <>
      <article className="pt-16 md:pt-24 pb-32 max-w-6xl">
        <a href="/projects" className="text-white/50 hover:text-white transition-colors uppercase font-black tracking-widest text-xs no-underline">
          ← Projeler
        </a>

        <div className={`flex items-center gap-4 ${accent} font-black tracking-[0.3em] uppercase text-xs mt-10 mb-6`}>
          <span className={`w-12 h-[3px] ${bar}`}></span>
          {p.tag}
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter uppercase leading-none">{p.title}</h1>
        <p className="text-white/60 text-lg md:text-xl leading-relaxed font-medium max-w-4xl">{p.desc}</p>

        <div className="flex flex-wrap gap-4 mt-10">
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-black uppercase tracking-widest text-sm no-underline glow-blue transition-all">
              Siteyi Ziyaret Et <ExternalLink size={16} />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 glass rounded-2xl text-white font-black uppercase tracking-widest text-sm no-underline border border-white/10 hover:bg-white/5 transition-all">
              Kaynak Kod <Github size={16} />
            </a>
          )}
        </div>

        {p.image && (
          <div className="relative w-full aspect-[2880/1362] mt-16 rounded-[1.75rem] overflow-hidden border border-white/10">
            <Image src={p.image} alt={p.title} fill sizes="(max-width: 1280px) 100vw, 1152px" className="object-cover" priority />
          </div>
        )}

        <section className="mt-16">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-6">Kullanılan Teknolojiler</h2>
          <div className="flex flex-wrap gap-3">
            {p.techs.map((t) => (
              <span key={t} className="text-xs px-4 py-2 rounded-xl bg-white/5 border border-white/10 font-black tracking-widest uppercase text-white/70">
                {t}
              </span>
            ))}
          </div>
        </section>
      </article>

    </>
  );
}
