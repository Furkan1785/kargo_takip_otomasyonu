"use server";

import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { revalidatePath } from "next/cache";

export async function createUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = formData.get("role") as string || "CUSTOMER";

  if (!name || !email || !password) {
    return { success: false, message: "Tüm alanları doldurun." };
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return { success: false, message: "Bu e-posta adresi zaten kullanımda." };
    }

    const commissionRate = formData.get("commissionRate") ? parseFloat(formData.get("commissionRate") as string) : 25.0;
    const branchId = formData.get("branchId") as string || null;

    const passwordHash = await hashPassword(password);
    await prisma.user.create({
      data: { 
        name, 
        email, 
        passwordHash, 
        role,
        commissionRate,
        branchId
      } as any
    });

    revalidatePath(role === "STAFF" ? "/admin/staff" : "/admin/users");
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
