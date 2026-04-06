"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateShipmentStatus(formData: FormData) {
  const shipmentId = formData.get("shipmentId") as string;
  const status = formData.get("status") as string;
  const note = formData.get("note") as string;
  const session = await getSession();

  if (!session) return { success: false, message: "Oturum açın." };

  try {
    const shipment = await prisma.shipment.update({
      where: { id: shipmentId },
      data: {
        currentStatus: status,
      },
      include: { customer: true }
    });

    await prisma.shipmentStatusHistory.create({
      data: {
        shipmentId,
        status,
        note: note || "Durum güncellendi.",
        actorUserId: session.userId,
      },
    });

    await prisma.notification.create({
      data: {
        userId: shipment.customerId,
        title: `Kargo Durumu: ${status}`,
        message: `${shipment.trackingNumber} numaralı kargonuzun durumu '${status}' olarak güncellendi.`,
      },
    });

    revalidatePath(`/admin/shipments/${shipmentId}`);
    revalidatePath(`/customer/shipments/${shipmentId}`);
    return { success: true };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function assignStaffAction(formData: FormData) {
  const shipmentId = formData.get("shipmentId") as string;
  const staffId = formData.get("staffId") as string;
  const session = await getSession();

  if (!session) return { success: false, message: "Oturum açın." };

  try {
    await prisma.shipment.update({
      where: { id: shipmentId },
      data: {
        assignedStaffId: staffId || null,
      },
    });

    if (staffId) {
        await prisma.notification.create({
            data: {
                userId: staffId,
                title: "Yeni Kargo Atandı",
                message: "Size yeni bir kargo sevkiyatı atandı. Detayları kontrol edin.",
            }
        });
    }

    revalidatePath(`/admin/shipments/${shipmentId}`);
    return { success: true };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}
