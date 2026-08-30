import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { isRead } = body;

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: isRead !== undefined ? isRead : true },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Update message error:', error);
    return NextResponse.json({ success: false, error: 'Güncellenemedi' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    await prisma.contactMessage.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Mesaj silindi' });
  } catch (error) {
    console.error('Delete message error:', error);
    return NextResponse.json({ success: false, error: 'Silinemedi' }, { status: 500 });
  }
}
