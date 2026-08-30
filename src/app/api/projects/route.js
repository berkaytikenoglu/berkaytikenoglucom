import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export const dynamic = 'force-dynamic';

const fallbackProjects = [
  {
    id: '1',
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
    id: '2',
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
    id: '3',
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
    id: '4',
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
    id: '5',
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
    id: '6',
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
    id: '7',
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

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    let projects = [];
    try {
      const where = category ? { category } : {};
      projects = await prisma.project.findMany({
        where,
        orderBy: { order: 'asc' },
      });
    } catch (dbError) {
      console.warn('Database query failed, using fallback data:', dbError.message);
      projects = category
        ? fallbackProjects.filter((p) => p.category === category)
        : fallbackProjects;
    }

    if (!projects || projects.length === 0) {
      projects = category
        ? fallbackProjects.filter((p) => p.category === category)
        : fallbackProjects;
    }

    return NextResponse.json({
      success: true,
      data: projects,
      source: projects === fallbackProjects ? 'fallback' : 'database',
    });
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json({ success: true, data: fallbackProjects, source: 'fallback' });
  }
}
