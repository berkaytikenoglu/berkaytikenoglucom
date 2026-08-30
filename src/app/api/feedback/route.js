import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export const dynamic = 'force-dynamic';

// Geri Bildirim Gönderme
export async function POST(request) {
  try {
    const body = await request.json();
    const { userName, userEmail, rating, comment, pageUrl, projectId, projectTitle } = body;

    if (!comment) {
      return NextResponse.json(
        { success: false, error: 'Lütfen bir geri bildirim yorumu yazın.' },
        { status: 400 }
      );
    }

    const feedback = await prisma.feedback.create({
      data: {
        userName: userName?.trim() || 'Ziyaretçi',
        userEmail: userEmail?.trim()?.toLowerCase() || null,
        rating: typeof rating === 'number' ? Math.min(5, Math.max(1, rating)) : 5,
        comment: comment.trim(),
        pageUrl: pageUrl || '/',
        projectId: projectId && projectId !== 'general' ? projectId : null,
        projectTitle: projectTitle?.trim() || 'Genel Web Sitesi',
        isApproved: true,
      },
      include: {
        project: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Geri bildiriminiz için teşekkürler!',
      data: feedback,
    });
  } catch (error) {
    console.error('Feedback error:', error);
    return NextResponse.json(
      { success: false, error: 'Geri bildirim kaydedilemedi.' },
      { status: 500 }
    );
  }
}

// Geri Bildirimleri Listeleme (Admin & Public)
export async function GET() {
  try {
    const feedbacks = await prisma.feedback.findMany({
      orderBy: { createdAt: 'desc' },
      include: { project: true },
    });

    return NextResponse.json({ success: true, data: feedbacks });
  } catch (error) {
    console.error('Feedback list error:', error);
    return NextResponse.json({ success: false, data: [] }, { status: 500 });
  }
}
