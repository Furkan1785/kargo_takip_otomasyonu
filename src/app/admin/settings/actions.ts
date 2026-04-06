"use server";

import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { getSession } from "@/lib/auth";

export async function resetDemoData() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return { success: false, message: "Yetkisiz erişim." };
  }

  try {
    // 1. Her şeyi sil (şubeler, kargolar, bildirimler vb.)
    await prisma.notification.deleteMany();
    await prisma.shipmentStatusHistory.deleteMany();
    await prisma.shipment.deleteMany();
    await prisma.branch.deleteMany();
    
    // 2. Mevcut login olan admin dışındaki tüm kullanıcıları sil
    await prisma.user.deleteMany({
      where: {
        id: { not: session.userId }
      }
    });

    // 3. MEVCUT ADMİNİ GÜNCELLE (Burası senin istediğin 'furkan' kısmını garanti altına alır)
    const newPasswordHash = await hashPassword("admin123");
    await prisma.user.update({
      where: { id: session.userId },
      data: {
        email: "furkan@admin.com",
        name: "Furkan",
        passwordHash: newPasswordHash
      }
    });

    return { success: true };
  } catch (error: any) {
    console.error(error);
    return { success: false, message: error.message };
  }
}
