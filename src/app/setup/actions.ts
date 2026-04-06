"use server";

import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";

// Türkçe karakterleri standart İngilizce karakterlere çeviren helper
function slugifyEmail(name: string): string {
    const map: Record<string, string> = {
        'ç': 'c', 'ğ': 'g', 'ı': 'i', 'İ': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
        'Ç': 'c', 'Ğ': 'g', 'Ö': 'o', 'Ş': 's', 'Ü': 'u', ' ': '.'
    };
    return name.split('').map(char => map[char] || char.toLowerCase()).join('');
}

export async function setupDemoData() {
  try {
    // 1. ZORUNLU SIFIRLAMA
    await prisma.notification.deleteMany();
    await prisma.shipmentStatusHistory.deleteMany();
    await prisma.shipment.deleteMany();
    await prisma.branch.deleteMany();
    await prisma.user.deleteMany({ where: { role: { not: "ADMIN" } } });

    // 2. ADMİN GÜNCELLEME
    const defaultPassword = await hashPassword("admin123");
    await prisma.user.upsert({
      where: { email: "furkan@admin.com" },
      update: { name: "Furkan Admin", passwordHash: defaultPassword, role: "ADMIN" },
      create: { email: "furkan@admin.com", name: "Furkan Admin", passwordHash: defaultPassword, role: "ADMIN" }
    });

    // 3. Şubeler (Az ama Öz)
    const branches = [
      { name: "İstanbul Merkez Şube", city: "İstanbul" },
      { name: "Ankara Çankaya Şubesi", city: "Ankara" },
      { name: "İzmir Konak Şubesi", city: "İzmir" },
    ];
    const createdBranches = [];
    for (const b of branches) {
      createdBranches.push(await prisma.branch.create({ data: b }));
    }

    const staffPassword = await hashPassword("staff123");
    const customerPassword = await hashPassword("customer123");

    // 4. Personel (Şubelere Atanmış)
    const staffData = [
      { name: "Ahmet Yurtçu", email: "ahmet@kargo.com", branchId: createdBranches[0].id }, // İstanbul
      { name: "Mehmet Dağ", email: "mehmet@kargo.com", branchId: createdBranches[1].id },   // Ankara
    ];
    const createdStaff = [];
    for (const s of staffData) {
      createdStaff.push(await prisma.user.create({
        data: { ...s, passwordHash: staffPassword, role: "STAFF", commissionRate: 25.0 } as any
      }));
    }

    // 5. Müşteriler
    const customerData = [
      { name: "Mustafa Öztürk", email: "mustafa@gmail.com" },
      { name: "Fatma Çelik", email: "fatma@gmail.com" },
    ];
    const createdCustomers: any[] = [];
    for (const c of customerData) {
      createdCustomers.push(await prisma.user.create({
        data: { ...c, passwordHash: customerPassword, role: "CUSTOMER" }
      }));
    }

    // 6. Örnek Kargolar (Gerçekçi Senaryolar)
    const scenarios = [
      { 
        t: "TRK-2024-000001", s: "Teslim Edildi", 
        c: createdCustomers[0].id, o: createdBranches[0].id, d: createdBranches[1].id,
        st: createdStaff[0].id, p: 150.0, com: 25.0,
        hist: ["Oluşturuldu", "Şubede Kabul Edildi", "Yola Çıktı", "Teslim Edildi"]
      },
      { 
        t: "TRK-2024-000002", s: "Transfer Sürecinde", 
        c: createdCustomers[0].id, o: createdBranches[1].id, d: createdBranches[2].id,
        st: createdStaff[1].id, p: 150.0, com: 25.0,
        hist: ["Oluşturuldu", "Şubede Kabul Edildi", "Transfer Sürecinde"]
      },
      { 
        t: "TRK-2024-000003", s: "Oluşturuldu", // Havuzda görünecek (İstanbul)
        c: createdCustomers[1].id, o: createdBranches[0].id, d: createdBranches[2].id,
        st: null, p: 150.0, com: null,
        hist: ["Oluşturuldu"]
      },
      { 
        t: "TRK-2024-000004", s: "Oluşturuldu", // Havuzda görünecek (Ankara)
        c: createdCustomers[1].id, o: createdBranches[1].id, d: createdBranches[0].id,
        st: null, p: 150.0, com: null,
        hist: ["Oluşturuldu"]
      },
      { 
        t: "TRK-2024-000005", s: "Dağıtıma Çıktı", 
        c: createdCustomers[0].id, o: createdBranches[2].id, d: createdBranches[0].id,
        st: createdStaff[0].id, p: 150.0, com: 25.0,
        hist: ["Oluşturuldu", "Varış Şubesine Ulaştı", "Dağıtıma Çıktı"]
      }
    ];

    for (const sc of scenarios) {
      const shipment = await (prisma.shipment.create as any)({
        data: {
          trackingNumber: sc.t,
          senderName: "Gönderici Firm Ltd.",
          senderPhone: "0555 111 22 33",
          senderAddress: "Merkez Ofis No:1",
          receiverName: customerData.find(c => c.email === (createdCustomers.find(cu => cu.id === sc.c) as any).email)?.name || "Alıcı",
          receiverPhone: "0532 999 88 77",
          receiverAddress: "Hedef Sokak No:5",
          packageType: "Kutu/Paket",
          weight: 2.5,
          shippingType: "Standart",
          currentStatus: sc.s,
          price: sc.p,
          staffCommission: sc.com,
          originBranchId: sc.o,
          destinationBranchId: sc.d,
          currentBranchId: sc.o,
          customerId: sc.c,
          assignedStaffId: sc.st,
          createdAt: new Date(),
        }
      });

      for (const hStatus of sc.hist) {
        await prisma.shipmentStatusHistory.create({
          data: {
            shipmentId: shipment.id,
            status: hStatus,
            note: `${hStatus} işlemi gerçekleştirildi.`,
            actorUserId: sc.st || createdStaff[0].id
          }
        });
      }
    }

    return { success: true };
  } catch (error: any) {
    console.error("SETUP_ERROR:", error);
    return { success: false, message: error.message };
  }
}
