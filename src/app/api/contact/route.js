import { NextResponse } from 'next/server';
import { phatsaInsert, PORTFOLIO } from '../../../lib/phatsa';

export async function POST(request) {
  try {
    const { name, email, subject, message, projectId, projectTitle } = await request.json();

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Lütfen isim, e-posta ve mesaj alanlarını doldurun.' },
        { status: 400 }
      );
    }

    await phatsaInsert(`${PORTFOLIO}/contact_messages`, {
      name: name.trim().slice(0, 120),
      email: email.trim().toLowerCase().slice(0, 200),
      subject: subject?.trim().slice(0, 200) || 'İletişim Talebi',
      message: message.trim().slice(0, 5000),
      project_slug: projectId && projectId !== 'general' ? String(projectId).slice(0, 80) : null,
      project_title: projectTitle?.trim().slice(0, 200) || 'Genel Konu',
    });

    return NextResponse.json({
      success: true,
      message: 'Mesajınız başarıyla iletildi. En kısa sürede dönüş yapılacaktır.',
    });
  } catch (error) {
    console.error('Contact submit error:', error);
    return NextResponse.json(
      { success: false, error: 'Mesaj gönderilirken bir hata oluştu.' },
      { status: 500 }
    );
  }
}
