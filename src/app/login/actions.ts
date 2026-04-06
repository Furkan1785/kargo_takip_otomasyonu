"use server";

import { prisma } from "@/lib/prisma";
import { comparePassword } from "@/lib/password";
import { encrypt } from "@/lib/auth";
import { cookies } from "next/headers";

export async function loginAction(formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, message: "Tüm alanları doldurun." };
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return { success: false, message: "Kullanıcı bulunamadı." };
  }

  const isMatch = await comparePassword(password, user.passwordHash);
  if (!isMatch) {
    return { success: false, message: "Hatalı şifre." };
  }

  // Create session
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const session = await encrypt({
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    expires,
  });

  cookies().set("session", session, {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });

  // Role based redirect
  let redirectTo = "/customer/dashboard";
  if (user.role === "ADMIN") redirectTo = "/admin/dashboard";
  if (user.role === "STAFF") redirectTo = "/staff/dashboard";

  return { success: true, redirectTo };
}
