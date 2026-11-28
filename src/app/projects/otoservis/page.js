export const metadata = {
  title: "Kurumsal Oto Servis | Servis Web Sitesi ve Yönetim Paneli",
  description:
    "Bağımsız oto servisler için kurumsal web sitesi, iş emri ve servis yönetim paneli, atölye TV ekranı. Kendi adınız, logonuz ve alan adınızla kurulur.",
};

const problems = [
  ["Kâğıt iş emirleri kayboluyor, okunmuyor.", "Her araç için dijital iş emri açılır; kim ne yaptı, ne zaman yaptı kayıtlı kalır."],
  ["“Aracım ne durumda?” telefonları gün boyu sürüyor.", "Araç hangi aşamadaysa panoda görünür; danışmanınız tek bakışta yanıt verir."],
  ["Müşteriye sormadan yapılan işler tartışma çıkarıyor.", "Önerilen işler müşteriyle telefonda birlikte onaylanır, onay kayda geçer."],
  ["Eski servis geçmişi bulunamıyor.", "Plaka ya da isimle aranır; geçmiş işler ve fotoğraflar saniyeler içinde açılır."],
  ["Fiyatlar her seferinde farklı hesaplanıyor.", "İşçilik, parça, indirim ve KDV aynı ekranda; toplam anında hesaplanır."],
];

const stages = [
  ["Sırada", "Araç kabul edildi, sırasını bekliyor."],
  ["Lift / Tespit", "Usta aracı inceler, müşteri şikâyetlerini ve kontrol listesini doldurur."],
  ["Danışman Onayı", "Danışman müşteriyi arar, önerilen işleri birlikte onaylarlar."],
  ["Tamir", "Onaylanan işler yapılır; parça bekleniyorsa not düşmek zorunludur."],
  ["Yıkama", "Araç teslime hazırlanır."],
  ["Teslim", "Servis formu yazdırılır, araç müşteriye teslim edilir."],
];

const modules = [
  {
    title: "Kurumsal Web Sitesi",
    items: [
      "Panelden kolayca değiştirdiğiniz ana sayfa görselleri (slider), hizmetleriniz, adres ve harita.",
      "Müşteri üye olmadan geri arama talebi bırakır: ad, telefon, e-posta ve KVKK onayı.",
      "Araç modeline göre bakım rehberleri (örnek kurulumda Honda Civic ve CR-V, lisanslı fotoğraflarla).",
      "Türkçe ve İngilizce; Google gibi arama motorlarında bulunmanızı kolaylaştıran yapı.",
    ],
  },
  {
    title: "Servis Yönetim Paneli",
    items: [
      "Müşteri ve araç kaydı; aynı müşteriye birden fazla araç ekleme, aynı kişi iki kez kaydedilirse uyarı.",
      "Lift sihirbazı: müşteri şikâyetleri ve 7 başlık altında 43 kontrol maddesi, adım adım.",
      "Onaylanmamış ya da yapılmamış iş varken araç teslime geçemez; unutulan iş kalmaz.",
      "Usta otomatik atanır; işler adil ve takip edilebilir şekilde dağılır.",
      "Fiyatlandırma: işçilik ve parça kalemleri, indirim, KDV ve anlık toplam.",
      "A4 servis formu: kalemler, KDV, onaylanan ve onaylanmayan işler, imza alanları. Yazdırın ya da PDF olarak gönderin.",
      "Araç geçmişi ve her aşamada çekilen fotoğraflar.",
      "Ekip ve izin planı; yönetici, müdür, danışman ve usta için ayrı yetkiler.",
    ],
  },
  {
    title: "Atölye TV Ekranı",
    items: [
      "Atölyedeki ekranda sıradaki araçlar ve hangi aşamada oldukları görünür.",
      "Müşteri adı yarı gizli gösterilir (ör. “Ay** Yı****”); plaka ve telefon hiç gösterilmez.",
      "Ekran ayrı bir anahtarla açılır; o ekrandan panele girilemez.",
    ],
  },
];

const security = [
  "Her kullanıcı yalnızca rolünün izin verdiği bilgileri görür; müşteri bilgileri rol bazlı korunur.",
  "Oturumlar güvenli çerezlerde tutulur.",
  "Atölye TV ekranı ayrı bir anahtarla çalışır ve personel yetkisi vermez.",
  "Her servis kendi adı, logosu, alan adı ve verisiyle ayrı kurulur; verileriniz başka servislerle karışmaz.",
];

export default function ProductPage() {
  return (
    <>
      <section className="max-w-5xl mb-20">
        <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter uppercase leading-none">
          Kurumsal <span className="text-blue-500">Oto Servis</span>
        </h1>
        <p className="text-white/60 text-lg md:text-xl leading-relaxed font-medium">
          Servisinizin web sitesi, iş emri takibi ve atölye ekranı tek sistemde. Kâğıt iş emrine, kaybolan servis
          geçmişine ve müşteri onayı alınmadan yapılan işlere son.
        </p>
        <p className="text-white/40 text-lg leading-relaxed font-medium mt-6">
          Hazır bir üründür: sıfırdan yazılım yaptırmanıza gerek kalmaz. Sizin servisiniz için kendi adınız, logonuz
          ve alan adınızla ayrı olarak kurulur.
        </p>
        <div className="flex flex-wrap gap-4 mt-10">
          <a
            href="https://otoservis.berkaytikenoglu.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-black uppercase tracking-widest text-sm no-underline glow-blue transition-all"
          >
            Canlı örneği incele ↗
          </a>
          <a
            href="/projects/otoservis/paketler"
            className="inline-flex px-8 py-4 glass rounded-2xl text-white font-black uppercase tracking-widest text-sm no-underline border border-white/10 hover:bg-white/5 transition-all"
          >
            Paketleri gör
          </a>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-12">
          Hangi sorunu <span className="text-blue-500">çözer?</span>
        </h2>
        <div className="grid gap-4">
          {problems.map(([problem, solution]) => (
            <div key={problem} className="glass rounded-[2rem] p-8 grid md:grid-cols-2 gap-4 md:gap-10 border border-white/5">
              <p className="text-white/50 font-semibold text-lg">{problem}</p>
              <p className="text-white font-semibold text-lg border-l-4 border-blue-500 pl-5">{solution}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
          Araç kabulünden <span className="text-blue-500">teslime</span>
        </h2>
        <p className="text-white/50 text-lg font-medium mb-12 max-w-3xl">
          Her araç 6 aşamalı bir panoda ilerler. Kimin aracı nerede, bir bakışta görürsünüz.
        </p>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0">
          {stages.map(([name, desc], i) => (
            <li key={name} className="glass rounded-[2rem] p-8 border border-white/5">
              <span className="text-blue-500 font-black text-sm tracking-widest">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl font-black uppercase tracking-tight mt-2 mb-3">{name}</h3>
              <p className="text-white/50 font-medium">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-20">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-12">
          Neler <span className="text-blue-500">dahil?</span>
        </h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {modules.map((m) => (
            <div key={m.title} className="glass rounded-[1.75rem] p-8 border border-white/5">
              <h3 className="text-2xl font-black uppercase tracking-tight mb-6 text-blue-400">{m.title}</h3>
              <ul className="space-y-4 text-white/60 font-medium leading-relaxed pl-5 list-disc marker:text-blue-500">
                {m.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20 grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-[1.75rem] p-8 border border-white/5">
          <h2 className="text-3xl font-black uppercase tracking-tight mb-6">
            Güvenlik ve <span className="text-teal-400">gizlilik</span>
          </h2>
          <ul className="space-y-4 text-white/60 font-medium leading-relaxed pl-5 list-disc marker:text-teal-400">
            {security.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="text-white/40 text-sm font-medium mt-6">KVKK'ya uygun veri işleme sözleşmesi sunulur.</p>
        </div>
        <div className="glass rounded-[1.75rem] p-8 border border-white/5">
          <h2 className="text-3xl font-black uppercase tracking-tight mb-6">
            <span className="text-blue-500">Yakında</span>
          </h2>
          <ul className="space-y-4 text-white/60 font-medium leading-relaxed pl-5 list-disc marker:text-blue-500">
            <li>Stok ve fiyat listesi modülü: iş emrinde kullanılan parça stoktan otomatik düşer.</li>
            <li>SMS bildirimi: müşteriye aracının durumu kısa mesajla bildirilir.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
