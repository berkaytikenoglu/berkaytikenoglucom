export const metadata = {
  title: "Sık Sorulan Sorular | Kurumsal Oto Servis",
  description: "Kurulum süresi, alan adı, verilerin güvenliği, veri aktarımı ve servis formu hakkında sık sorulan sorular.",
};

const faqs = [
  [
    "Kurulum ne kadar sürer?",
    "Süre seçtiğiniz pakete ve hazırlığınıza bağlıdır. Alan adınız, logonuz ve iletişim bilgileriniz hazırsa kurulum hızlı ilerler; eğitim oturumları ve eski kayıtların aktarımı içeren paketlerde süre biraz uzar. Kesin takvimi ilk görüşmede birlikte planlarız.",
  ],
  [
    "Kendi alan adımı kullanabilir miyim?",
    "Evet. Mevcut alan adınızı (ör. servisinizinadi.com.tr) kullanabilirsiniz; yoksa yeni bir alan adı alınmasına yardımcı oluruz. Alan adı, DNS ve SSL (güvenli bağlantı) ayarları tüm kurulum paketlerine dahildir.",
  ],
  [
    "Verilerim kimde durur, başka servislerle karışır mı?",
    "Karışmaz. Her servis için sistem ayrı kurulur ve kendi veritabanını kullanır; başka bir servis sizin verinizi göremez. Barındırma hizmetimizi seçerseniz verileriniz bizim yönettiğimiz sunucuda, kendi sunucunuzu seçerseniz sizin sunucunuzda durur. Barındırma, yasal yer sağlayıcı yükümlülüklerine uygun yapılır ve KVKK'ya uygun veri işleme sözleşmesi sunulur.",
  ],
  [
    "İnternet kesilirse ne olur?",
    "Sistem internet üzerinden çalışır; verileriniz servisinizde değil sunucuda durduğu için kesinti kayıtlarınıza zarar vermez ve web siteniz yayında kalmaya devam eder. Servisinizdeki internet kesildiğinde panele bağlantı geri gelene kadar erişilemez; bu sırada telefonun mobil internetiyle çalışmaya devam edebilirsiniz.",
  ],
  [
    "Ustalarım telefondan kullanabilir mi?",
    "Evet. Panel tarayıcıdan açılır; ayrı bir uygulama yüklemeye gerek kalmadan telefon ve tabletten kullanılabilir. Her usta kendi hesabıyla girer ve yalnızca rolünün izin verdiği bilgileri görür.",
  ],
  [
    "Mevcut müşteri listemi aktarabilir miyim?",
    "Evet. Kapsamlı pakette eski müşteri ve araç listeniz (ör. bir Excel dosyası) sisteme aktarılır. Listenizin biçimini ilk görüşmede birlikte inceleriz.",
  ],
  [
    "Servis formu resmi belge yerine geçer mi?",
    "Servis formu, yapılan ve onaylanan işleri, kalemleri ve imzaları gösteren bir servis kayıt belgesidir. E-fatura ya da e-arşiv fatura değildir; faturalarınızı mevcut fatura veya muhasebe çözümünüzle kesmeye devam edersiniz. Belge yükümlülükleriniz için mali müşavirinizin görüşünü almanızı öneririz.",
  ],
  [
    "Hizmeti sonlandırırsam verilerim ne olur?",
    "Verileriniz sizindir. Hizmeti sonlandırmak isterseniz müşteri, araç ve servis kayıtlarınız dışa aktarılıp size teslim edilir.",
  ],
  [
    "Hangi altyapı kullanılıyor?",
    "Kısaca: web sitesi ve panel Next.js ve Express ile geliştirildi; veri ve kullanıcı yönetimi Phatsa altyapısıyla çalışır. Yayına alma ve güncellemeler Coolify ile yapılır, sistem Hetzner gibi güvenilir bulut sunucularda barındırılır.",
  ],
];

export default function FaqPage() {
  return (
    <>
      <section className="max-w-4xl mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter uppercase leading-none">
          Sık Sorulan <span className="text-blue-500">Sorular</span>
        </h1>
        <p className="text-white/60 text-xl leading-relaxed font-medium">Aklınıza takılan başka bir soru varsa bize yazmanız yeterli.</p>
      </section>

      <section className="max-w-4xl space-y-4">
        {faqs.map(([q, a]) => (
          <details key={q} className="group glass rounded-[2rem] border border-white/5 open:border-blue-500/40">
            <summary className="cursor-pointer list-none p-8 flex justify-between items-center gap-6 text-lg md:text-xl font-black">
              {q}
              <span className="text-blue-500 text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="px-8 pb-8 -mt-2 text-white/60 font-medium leading-relaxed">{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
