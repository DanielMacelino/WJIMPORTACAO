'use server'

import { prisma } from "@/lib/prisma"

export async function getDashboardStats() {
  const productsCount = await prisma.product.count()
  const ordersCount = await prisma.order.count()
  return { productsCount, ordersCount }
}
