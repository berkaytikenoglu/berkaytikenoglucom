export const metadata = {
  title: "Paketler | Kurumsal Oto Servis",
  description: "Kurumsal Oto Servis kurulum paketleri, barındırma ve bakım seçenekleri.",
};

const packages = [
  {
    name: "Temel",
    lead: "Sistemi kendi alan adınızla yayına almak için gereken her şey.",
    items: [
      "Sunucunun hazırlanması",
      "Alan adı, DNS ve SSL (güvenli bağlantı) ayarları",
      "Sistemin kurulumu ve yayına alınması",
      "Otomatik yedekleme ve sürekli izleme",
    ],
  },
  {
    name: "Standart",
    featured: true,
    lead: "Kurulumla birlikte sistemi sizin servisinize göre hazırlayıp ekibinize öğretiyoruz.",
    items: [
      "Temel paketteki her şey",
      "Site içeriği: logo, ana sayfa görselleri, iletişim bilgileri",
      "Servis ayarları: işyeri bilgileri, KDV, personel ve usta hesapları",
      "Atölye TV ekranının kurulumu",
      "Danışman ve ustalar için 2 eğitim oturumu",
      "Baştan sona deneme ve devir notu",
    ],
  },
  {
    name: "Kapsamlı",
    lead: "Eski kayıtlarınızla birlikte, ilk günden dolu bir sistemle başlayın.",
    items: [
      "Standart paketteki her şey",
      "Eski müşteri ve araç listenizin sisteme aktarılması",
      "Fiyat listenizin ilk girişi (stok modülü yayınlandığında)",
    ],
  },
];

const operations = [
  {
    title: "Barındırma hizmeti (önerilen)",
    desc: "Sunucu, yedekleme, SSL, güncellemeler ve izleme bizde; siz yalnızca işinize bakarsınız.",
    accent: true,
  },
  {
    title: "Kendi sunucunuzda",
    desc: "Sunucuyu kendiniz kiralamak isterseniz: 4 işlemci ve 8 GB belleğe sahip bir bulut sunucu, otomatik yedekleme ve bir alan adı yeterlidir. Kurulumu biz yaparız.",
  },
  {
    title: "Bakım anlaşması (isteğe bağlı)",
    desc: "Ayda 2–4 saat destek, küçük değişiklikler ve güncellemeler.",
  },
  {
    title: "SMS bildirimi · yakında",
    desc: "Müşteriye aracının durumunu kısa mesajla bildirme. Yayınlandığında isteğe bağlı olarak açılabilecek.",
  },
];

export default function PackagesPage() {
  return (
    <>
      <section className="max-w-4xl mb-20">
        <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter uppercase leading-none">
          Kurulum <span className="text-blue-500">Paketleri</span>
        </h1>
        <p className="text-white/60 text-xl leading-relaxed font-medium">
          Bu sistemi sıfırdan yaptırmak yaklaşık 108 adam/gün (yaklaşık 860 saat) iş demek. Hazır ürünle bu süreyi
          beklemezsiniz: sistem sizin servisinize kurulur ve hemen kullanmaya başlarsınız.
        </p>
        <p className="text-white/40 font-medium mt-4">
          Tüm paketlerde ürünün bütün özellikleri vardır; paketler kurulum hizmetinin kapsamında ayrılır. Size uygun
          paket için bizimle iletişime geçin.
        </p>
      </section>

      <section className="mb-20">
        <div className="grid lg:grid-cols-3 gap-6">
          {packages.map((p) => (
            <div
              key={p.name}
              className={`glass rounded-[1.75rem] p-8 border relative ${p.featured ? "border-blue-500/60 glow-blue" : "border-white/5"}`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-10 px-4 py-1 bg-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  Önerilen
                </span>
              )}
              <h2 className="text-2xl font-black uppercase tracking-tight">{p.name}</h2>
              <p className="text-white/50 font-medium mt-3 mb-8 min-h-[3rem]">{p.lead}</p>
              <ul className="space-y-3 text-white/60 font-medium pl-5 list-disc marker:text-blue-500">
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-12">
          İşletme <span className="text-blue-500">seçenekleri</span>
        </h2>
        <div className="grid lg:grid-cols-2 gap-6">
          {operations.map((o) => (
            <div key={o.title} className={`glass rounded-[1.75rem] p-8 border ${o.accent ? "border-blue-500/40" : "border-white/5"}`}>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-3">{o.title}</h3>
              <p className="text-white/50 font-medium">{o.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-white/40 font-medium mt-8">
          Barındırma, yasal yer sağlayıcı yükümlülüklerine uygun yapılır. KVKK'ya uygun veri işleme sözleşmesi sunulur.
        </p>
      </section>
    </>
  );
}
