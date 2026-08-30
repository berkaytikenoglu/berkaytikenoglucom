const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Veritabanı tohumlama başlatılıyor...');

  // 1. Admin Kullanıcı Oluştur / Güncelle
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@berkaytikenoglu.com' },
    update: {},
    create: {
      email: 'admin@berkaytikenoglu.com',
      name: 'Berkay Tikenoğlu',
      passwordHash: adminPassword,
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin kullanıcısı hazır:', admin.email);

  // 2. Projeler ve Hit Değerleri
  const initialProjects = [
    {
      slug: 'aracfilom',
      title: 'AraçFilom',
      tag: 'Filo & IoT Telemetri',
      desc: 'Kurumsal filoların canlı GPS telemetrisi, yakıt tüketim analizi, sürücü zimmetleme ve anlaşmalı servis iş emri operasyonlarını tek merkezde toplayan yeni nesil filo yönetim platformu.',
      techs: ['Next.js 16', 'TypeScript', 'Leaflet.js', 'PostgreSQL', 'Prisma', 'Docker'],
      color: 'blue',
      image: '/projects/aracfilom.png',
      link: 'aracfilom.berkaytikenoglu.com',
      category: 'PROJECT',
      order: 1,
      hits: 2850,
      isFeatured: true,
    },
    {
      slug: 'webtoolkit',
      title: 'WebToolkit',
      tag: 'SaaS & Web Araçları',
      desc: 'PDF işleme, Excel çoklu sıralayıcı, video/ses dönüştürücü ve geliştirici yardımcılarını tek çatı altında toplayan mikroservis & RabbitMQ destekli çok amaçlı web araçları ekosistemi.',
      techs: ['Next.js 16', 'TypeScript', 'RabbitMQ', 'PostgreSQL', 'FFmpeg', 'Docker'],
      color: 'teal',
      image: '/projects/webtoolkit.png',
      link: 'toolkit.berkaytikenoglu.com',
      category: 'PROJECT',
      order: 2,
      hits: 3410,
      isFeatured: true,
    },
    {
      slug: 'lingualevel',
      title: 'LinguaLevel',
      tag: 'EdTech & Dil Analizi',
      desc: 'Avrupa Ortak Dil Kriterleri (CEFR A1-C2) standartlarında yabancı dil seviye tespiti, detaylı beceri analizi ve doğrulanabilir dijital başarı belgesi platformu.',
      techs: ['Next.js 14', 'Express.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
      color: 'blue',
      image: '/projects/lingualevel.png',
      link: 'yourlanguagelevel.com',
      category: 'PROJECT',
      order: 3,
      hits: 2190,
      isFeatured: true,
    },
    {
      slug: 'menudensec',
      title: 'MenüdenSeç',
      tag: 'FoodTech & QR Menü',
      desc: 'Restoran ve kafeler için anlık fiyat/ürün yönetimi, alerjen filtreleme ve interaktif sipariş deneyimi sunan yeni nesil dijital QR Menü platformu.',
      techs: ['Next.js 14', 'Express.js', 'PostgreSQL', 'Prisma', 'Docker', 'Tailwind CSS'],
      color: 'teal',
      image: '/projects/menudensec.png',
      link: 'menudensec.berkaytikenoglu.com',
      category: 'PROJECT',
      order: 4,
      hits: 1980,
      isFeatured: true,
    },
    {
      slug: 'benimdersim',
      title: 'BenimDersim',
      tag: 'EdTech & Gamification',
      desc: 'Ders çalışmayı XP puanlama, seviye atlama, 3D Flashcards ve interaktif quiz arenası ile eğlenceli ve kalıcı bir yarışa dönüştüren yeni nesil oyunlaştırılmış eğitim platformu.',
      techs: ['Next.js 16', 'Express.js', 'PostgreSQL', 'Docker', 'Prisma'],
      color: 'teal',
      image: '/projects/benimdersim.png',
      link: 'benimdersim.berkaytikenoglu.com',
      category: 'PROJECT',
      order: 5,
      hits: 1420,
      isFeatured: true,
    },
    {
      slug: 'yoklama-ecosystem',
      title: 'Yoklama Ecosystem',
      tag: 'Web & Backend',
      desc: 'Kampüs yönetiminde dijital bir çözüm. Binlerce öğrencinin anlık senkronizasyonunu yöneten, Dockerized mikroservis mimarisiyle ölçeklenen, kapsamlı bir yazılım ekosistemi.',
      techs: ['Next.js 14', 'Docker', 'Node.js', 'PostgreSQL'],
      color: 'blue',
      image: '/projects/yoklama.berkaytikenoglu.png',
      link: 'yoklama.berkaytikenoglu.com',
      category: 'PROJECT',
      order: 6,
      hits: 3890,
      isFeatured: true,
    },
    {
      slug: 'armoyu-mobile',
      title: 'ARMOYU Mobile',
      tag: 'Mobile & Social',
      desc: 'On binlerce kullanıcıyı bir araya getiren topluluk platformu. Flutter tabanlı hibrit mimariyle tasarlanmış, real-time etkileşimleri ve topluluk dinamiklerini barındıran bir platform.',
      techs: ['Flutter', 'Socket.IO', 'Redis', 'Nginx'],
      color: 'teal',
      image: '/projects/aramizdakioyuncu.png',
      link: 'aramizdakioyuncu.com',
      category: 'PROJECT',
      order: 3,
      hits: 5210,
      isFeatured: true,
    },
    {
      slug: 'spacewar-physics',
      title: 'SpaceWar Physics',
      tag: 'Game Development',
      desc: 'Saf Java ile geliştirilmiş, fizik motoru ve mermi mekaniklerini barındıran SpaceWar oyunu. Matematiksel düşünce ve render optimizasyonlarının odak noktası.',
      techs: ['Java SE', 'Physics Engine', 'Math'],
      color: 'teal',
      category: 'PROJECT',
      order: 4,
      hits: 940,
      isFeatured: true,
    },
    {
      slug: 'feedback-station',
      title: 'Feedback Station',
      tag: 'Utility Tool',
      desc: 'Kullanıcı geri bildirimlerini işleyen, çapraz platform esnekliğiyle tasarlanmış feedback yönetim aracı. Modern UI/UX mimarisinin temiz kodla buluşma noktası.',
      techs: ['Dart', 'Flutter', 'Clean Architecture'],
      color: 'blue',
      category: 'PROJECT',
      order: 5,
      hits: 1120,
      isFeatured: true,
    },
    {
      slug: 'armoyu-core-engine',
      title: 'ARMOYU Core Engine',
      tag: 'Backend & Systems',
      desc: 'Sunucu ve web platformları arasında veri akışını sağlayan Java tabanlı gelişmiş API sistemi. Yüksek performanslı veri senkronizasyonu ve backend motoru altyapısı.',
      techs: ['Java', 'API Design', 'System Integration'],
      color: 'blue',
      image: '/projects/armoyu_server.png',
      category: 'LIBRARY',
      order: 10,
      hits: 2310,
      isFeatured: true,
    },
    {
      slug: 'armoyu-widgets',
      title: 'ARMOYU Widgets',
      tag: 'UI Library',
      desc: 'Farklı platformlarda kullanılabilen, tekrar kullanılabilir (reusable) modern widget kütüphanesi. Modüler tasarım sistemlerinin ve UI bileşenlerinin birleşimi.',
      techs: ['Dart', 'Flutter', 'Modular UI'],
      color: 'teal',
      category: 'LIBRARY',
      order: 11,
      hits: 1750,
      isFeatured: true,
    },
  ];

  const createdProjects = {};
  for (const proj of initialProjects) {
    const p = await prisma.project.upsert({
      where: { slug: proj.slug },
      update: proj,
      create: proj,
    });
    createdProjects[p.slug] = p;
  }
  console.log(`✅ ${initialProjects.length} adet proje başarıyla veritabanına eklendi/güncellendi.`);

  // 3. Örnek İletişim İstekleri (Gelen Kutusu)
  const sampleMessages = [
    {
      name: 'Ahmet Yılmaz',
      email: 'ahmet.yilmaz@techcorp.com',
      subject: 'Mobil Uygulama Mimarisi Danışmanlığı',
      message: 'Merhaba Berkay Bey, şirketimizin yeni fintech projesinde Flutter & mikroservis mimarisi kurmak istiyoruz. Müsait olduğunuzda bir toplantı ayarlayabilir miyiz?',
      projectId: createdProjects['armoyu-mobile']?.id || null,
      projectTitle: 'ARMOYU Mobile',
      isRead: false,
    },
    {
      name: 'Zeynep Kaya',
      email: 'zeynep.kaya@edustart.io',
      subject: 'BenimDersim Projesi Hakkında',
      message: 'BenimDersim projesindeki gamification ve flashcard mekaniklerini çok beğendik. Tebrik ederiz!',
      projectId: createdProjects['benimdersim']?.id || null,
      projectTitle: 'BenimDersim',
      isRead: true,
    },
  ];

  for (const msg of sampleMessages) {
    const existing = await prisma.contactMessage.findFirst({
      where: { email: msg.email, subject: msg.subject },
    });
    if (!existing) {
      await prisma.contactMessage.create({ data: msg });
    }
  }
  console.log('✅ Örnek iletişim mesajları projelerle ilişkilendirildi.');

  // 4. Örnek Geri Bildirimler
  const sampleFeedbacks = [
    {
      userName: 'Mert Aksoy',
      userEmail: 'mert@aksoy.dev',
      rating: 5,
      comment: 'Yoklama Ecosystem arayüzü ve hızı inanılmaz akıcı. Tebrikler!',
      pageUrl: '/projects',
      projectId: createdProjects['yoklama-ecosystem']?.id || null,
      projectTitle: 'Yoklama Ecosystem',
      isApproved: true,
    },
    {
      userName: 'Elif Şahin',
      userEmail: 'elif@edutech.com',
      rating: 5,
      comment: 'BenimDersim quiz arenasında soru çözmek gerçekten bağımlılık yapıyor, harika bir eğitim projesi.',
      pageUrl: 'https://benimdersim.berkaytikenoglu.com',
      projectId: createdProjects['benimdersim']?.id || null,
      projectTitle: 'BenimDersim',
      isApproved: true,
    },
    {
      userName: 'Selin Demir',
      userEmail: 'selin@design.co',
      rating: 5,
      comment: 'Karanlık tema ve glassmorphism tasarımı çok modern ve zarif olmuş.',
      pageUrl: '/',
      projectId: null,
      projectTitle: 'Genel Web Sitesi Deneyimi',
      isApproved: true,
    },
  ];

  for (const fb of sampleFeedbacks) {
    const existing = await prisma.feedback.findFirst({
      where: { userEmail: fb.userEmail, comment: fb.comment },
    });
    if (!existing) {
      await prisma.feedback.create({ data: fb });
    }
  }
  console.log('✅ Örnek geri bildirimler projelerle ilişkilendirildi.');

  console.log('🎉 Veritabanı tohumlama tamamlandı!');
}

main()
  .catch((e) => {
    console.error('❌ Hata oluştu:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
