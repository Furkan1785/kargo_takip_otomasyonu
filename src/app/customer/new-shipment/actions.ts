"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createShipment(formData: FormData) {
  const session = await getSession();
  if (!session || session.role !== "CUSTOMER") {
    throw new Error("Yetkisiz işlem.");
  }

  const customer = await prisma.user.findUnique({
    where: { id: session.userId }
  });

  if (!customer) throw new Error("Müşteri bulunamadı.");

  const receiverName = formData.get("receiverName") as string;
  const receiverPhone = formData.get("receiverPhone") as string;
  const receiverAddress = formData.get("receiverAddress") as string;
  const packageType = formData.get("packageType") as string;
  const weight = parseFloat(formData.get("weight") as string);
  const originBranchId = formData.get("originBranchId") as string;
  const destinationBranchId = formData.get("destinationBranchId") as string;

  // Generate unique tracking number TRK-YYYYMMDD-XXXX
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const trackingNumber = `TRK-${dateStr}-${randomSuffix}`;

  let shipmentId = "";

  try {
    const shipment = await (prisma as any).$transaction(async (tx: any) => {
      const s = await tx.shipment.create({
        data: {
          trackingNumber,
          senderName: customer.name,
          senderPhone: (customer as any).phone || "05XX XXX XX XX",
          senderAddress: "Varsayılan Adres", // Placeholder
          receiverName,
          receiverPhone,
          receiverAddress,
          packageType,
          weight,
          shippingType: "Standart",
          currentStatus: "Oluşturuldu",
          price: 150.0, // Varsayılan gönderi ücreti
          customerId: session.userId,
          originBranchId,
          destinationBranchId,
          currentBranchId: originBranchId, // Başlangıçta çıkış şubesinde
          statusHistory: {
            create: {
              status: "Oluşturuldu",
              note: "Gönderi kaydı oluşturuldu. 30 dakika boyunca personeller tarafından teslim alınabilir.",
              actorUserId: session.userId,
            }
          }
        }
      });

      await tx.notification.create({
        data: {
          userId: session.userId,
          title: "Yeni Gönderi Oluşturuldu",
          message: `${trackingNumber} numaralı gönderiniz başarıyla kaydedildi.`,
        }
      });

      return s;
    });
    shipmentId = shipment.id;
  } catch (error: any) {
    console.error("SHIPMENT_CREATE_ERROR:", error);
    throw new Error("Kargo oluşturulurken bir hata oluştu: " + (error.message || "Bilinmeyen hata"));
  }

  revalidatePath("/customer/shipments");
  revalidatePath("/admin/shipments");
  revalidatePath("/staff/dashboard");
  
  redirect(`/customer/shipments/${shipmentId}`);
}
