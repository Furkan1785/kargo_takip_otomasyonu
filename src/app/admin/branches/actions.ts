"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createBranch(formData: FormData) {
  const name = formData.get("name") as string;
  const city = formData.get("city") as string;

  if (!name || !city) {
    return { success: false, message: "Tüm alanları doldurun." };
  }

  try {
    await prisma.branch.create({
      data: { name, city }
    });
    revalidatePath("/admin/branches");
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
