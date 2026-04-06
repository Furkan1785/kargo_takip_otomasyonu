"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

/**
 * Boşta kalan (30 dakikayı doldurmuş) kargoları otomatik olarak şube personeline atar.
 */
export async function autoAssignShipments() {
  const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

  // 30 dakikadan eski ve personeli atanmamış kargoları bul
  const unassignedShipments = await prisma.shipment.findMany({
    where: {
      assignedStaffId: null,
      createdAt: { lt: thirtyMinutesAgo },
    },
    include: {
      originBranch: {
        include: {
          staff: {
            where: { role: "STAFF" }
          }
        }
      }
    } as any
  });

  if (unassignedShipments.length === 0) return;

  for (const shipment of unassignedShipments) {
    // Sube personeli varsa ilkine ata, yoksa herhangi bir personeli bul
    const foundStaffId = (shipment as any).originBranch.staff[0]?.id;
    let staffId: string | undefined = foundStaffId;

    if (!staffId) {
      const anyStaff = await prisma.user.findFirst({
        where: { role: "STAFF" }
      });
      staffId = anyStaff?.id;
    }

    if (staffId) {
      const staff = await prisma.user.findUnique({ where: { id: staffId } });
      
      await (prisma.shipment.update as any)({
        where: { id: shipment.id },
        data: {
          assignedStaffId: staffId,
          staffCommission: (staff as any)?.commissionRate || 25.0,
          statusHistory: {
            create: {
              status: "Personel Atandı",
              note: "30 dakika içerisinde kimse almadığı için sistem tarafından otomatik atama yapıldı.",
              actorUserId: "SYSTEM"
            }
          }
        }
      });
    }
  }

  // revalidatePath calls removed to allow calling from Page components without RSC errors
}

/**
 * Personelin bir kargoyu kendi üzerine almasını sağlar.
 */
export async function claimShipment(shipmentId: string) {
  const session = await getSession();
  if (!session || session.role !== "STAFF") {
    throw new Error("Yetkisiz işlem.");
  }

  const staff = await prisma.user.findUnique({
    where: { id: session.userId }
  });

  if (!staff) throw new Error("Personel bulunamadı.");

  const shipment = await prisma.shipment.findUnique({
    where: { id: shipmentId }
  });

  if (!shipment) throw new Error("Kargo bulunamadı.");
  if (shipment.assignedStaffId) throw new Error("Bu kargo zaten bir personele atanmış.");

  await (prisma.shipment.update as any)({
    where: { id: shipmentId },
    data: {
      assignedStaffId: staff.id,
      staffCommission: (staff as any).commissionRate,
      statusHistory: {
        create: {
          status: "Personel Üstlendi",
          note: `Kargo ${staff.name} tarafından sisteme alınmıştır.`,
          actorUserId: staff.id
        }
      }
    }
  });

  revalidatePath("/staff/dashboard");
  revalidatePath("/admin/shipments");
  
  return { success: true };
}
