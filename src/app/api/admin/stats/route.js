import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [
      totalUsers,
      projects,
      totalMessages,
      unreadMessages,
      feedbacks,
      messages,
    ] = await Promise.all([
      prisma.user.count().catch(() => 1),
      prisma.project.findMany({ orderBy: { hits: 'desc' } }).catch(() => []),
      prisma.contactMessage.count().catch(() => 0),
      prisma.contactMessage.count({ where: { isRead: false } }).catch(() => 0),
      prisma.feedback.findMany({ 
        orderBy: { createdAt: 'desc' }, 
        include: { project: true },
        take: 30 
      }).catch(() => []),
      prisma.contactMessage.findMany({ 
        orderBy: { createdAt: 'desc' }, 
        include: { project: true },
        take: 30 
      }).catch(() => []),
    ]);

    const totalHits = projects.reduce((acc, p) => acc + (p.hits || 0), 0);
    const avgRating =
      feedbacks.length > 0
        ? (feedbacks.reduce((acc, f) => acc + (f.rating || 5), 0) / feedbacks.length).toFixed(1)
        : '5.0';

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalUsers,
          totalProjects: projects.length,
          totalHits,
          totalMessages,
          unreadMessages,
          totalFeedbacks: feedbacks.length,
          avgRating,
        },
        projects,
        messages,
        feedbacks,
      },
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'İstatistikler alınırken hata oluştu.',
      },
      { status: 500 }
    );
  }
}
