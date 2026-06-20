'use server'

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function registerUser(data: any) {
  const { name, email, password } = data
  try {
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) return { error: "E-mail já cadastrado." }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'CUSTOMER'
      }
    })
    return { success: true }
  } catch (error: any) {
    return { error: error.message || "Erro ao cadastrar." }
  }
}
