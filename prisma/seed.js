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

  // 2. Projeler
  const initialProjects = [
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
      order: 1,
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
      order: 2,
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
      isFeatured: true,
    },
  ];

  for (const proj of initialProjects) {
    await prisma.project.upsert({
      where: { slug: proj.slug },
      update: proj,
      create: proj,
    });
  }
  console.log(`✅ ${initialProjects.length} adet proje başarıyla veritabanına eklendi/güncellendi.`);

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
