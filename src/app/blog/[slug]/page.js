import React from "react";
import BlogPostClient from "../../../components/BlogPostClient";

export async function generateStaticParams() {
  return [
    { slug: "gelecegin-yazilim-mimarileri" },
    { slug: "flutter-ile-real-time-topluluk-uygulamalari" },
    { slug: "docker-ve-cicd-otomatize-edilmis-gelecek" },
  ];
}

export default function BlogPostPage({ params }) {
  // In a real app, you would fetch post based on params.slug
  const post = {
    title: "Geleceğin Yazılım Mimarileri: Mikroservisler ve Ötesi",
    subtitle: "Modern platformlarda ölçeklenebilirlik neden bu kadar kritik? Yoklama App örneği üzerinden derinlemesine bir bakış.",
    date: "15 Mart 2026",
    author: "Berkay Tikenoğlu",
    category: "Mimari",
    readTime: "8 dk okuma",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Modern yazılım dünyasında "ölçeklenebilirlik" artık bir opsiyon değil, bir zorunluluk haline geldi. Özellikle binlerce öğrencinin aynı anda yoklama verdiği bir sistem tasarlarken, geleneksel monolitik yapılar hızla yetersiz kalabiliyor.</p>
      
      <h3>Neden Mikroservisler?</h3>
      <p>Yoklama App projesinde mikroservis mimarisini tercih etmemizin temel nedeni, her bir bileşenin bağımsız olarak ölçeklenebilmesini sağlamaktı. Örneğin, sınav dönemlerinde yoklama servisimize gelen yük 10 kat artarken, kullanıcı profil servisi aynı kalabiliyor. Mikroservisler sayesinde sadece yoğun olan servisi çoğaltarak kaynak verimliliği sağlıyoruz.</p>
      
      <blockquote>
        Mimari karar vermek, gelecekteki değişiklikleri ne kadar kolay yapabileceğinizi seçmektir.
      </blockquote>

      <h3>Docker ve Konteynerizasyon</h3>
      <p>Konteynerizasyon sayesinde "benim makinemde çalışıyordu" sorununu tarihe gömdük. Her mikroservis, kendi bağımlılıkları ve çalışma ortamıyla birlikte paketlendi. Bu da bize Nginx load balancer arkasında saniyeler içinde yeni instance'lar ayağa kaldırma esnekliği sundu.</p>

      <h3>Sonuç</h3>
      <p>Geleceğin mimarileri sadece kodun nasıl yazıldığıyla değil, nasıl dağıtıldığı ve nasıl yaşadığıyla ilgili. Mikroservisler bu yolculukta sadece bir durak, asıl hedef her zaman sürdürülebilir bir sistem inşa etmek.</p>
    `
  };

  return <BlogPostClient post={post} />;
}
