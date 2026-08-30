import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export const dynamic = 'force-dynamic';

// Mesaj Gönderme (Public)
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, projectId, projectTitle } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Lütfen isim, e-posta ve mesaj alanlarını doldurun.' },
        { status: 400 }
      );
    }

    const newMessage = await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject?.trim() || 'İletişim Talebi',
        message: message.trim(),
        projectId: projectId && projectId !== 'general' ? projectId : null,
        projectTitle: projectTitle?.trim() || 'Genel Konu',
      },
      include: {
        project: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Mesajınız başarıyla iletildi. En kısa sürede dönüş yapılacaktır.',
      data: newMessage,
    });
  } catch (error) {
    console.error('Contact submit error:', error);
    return NextResponse.json(
      { success: false, error: 'Mesaj gönderilirken bir hata oluştu.' },
      { status: 500 }
    );
  }
}

// Mesajları Listeleme (Admin)
export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
      include: { project: true },
    });

    return NextResponse.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error('Contact list error:', error);
    return NextResponse.json({ success: false, data: [] }, { status: 500 });
  }
}
