import { NextResponse } from 'next/server';
import { phatsaInsert, PORTFOLIO } from '../../../lib/phatsa';

export async function POST(request) {
  try {
    const { userName, userEmail, rating, comment, pageUrl, projectId, projectTitle } = await request.json();

    if (!comment?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Lütfen bir geri bildirim yorumu yazın.' },
        { status: 400 }
      );
    }

    await phatsaInsert(`${PORTFOLIO}/feedbacks`, {
      user_name: userName?.trim().slice(0, 120) || 'Ziyaretçi',
      user_email: userEmail?.trim().toLowerCase().slice(0, 200) || null,
      rating: typeof rating === 'number' ? Math.min(5, Math.max(1, Math.round(rating))) : 5,
      comment: comment.trim().slice(0, 3000),
      page_url: String(pageUrl || '/').slice(0, 300),
      project_slug: projectId && projectId !== 'general' ? String(projectId).slice(0, 80) : null,
      project_title: projectTitle?.trim().slice(0, 200) || 'Genel Web Sitesi',
    });

    return NextResponse.json({ success: true, message: 'Geri bildiriminiz için teşekkürler!' });
  } catch (error) {
    console.error('Feedback error:', error);
    return NextResponse.json(
      { success: false, error: 'Geri bildirim kaydedilemedi.' },
      { status: 500 }
    );
  }
}
