'use server'

import { prisma } from "@/lib/prisma"

// Helper para converter campos que não podem ser passados para Client Components (ex: Decimal do Prisma)
function serializeProduct(product: any) {
  if (!product) return null
  return {
    ...product,
    price: Number(product.price)
  }
}

export async function getProducts(options?: { categoryId?: string }) {
  const where = options?.categoryId ? { categoryId: options.categoryId } : {}
  const products = await prisma.product.findMany({
    where,
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  })
  return products.map(serializeProduct)
}

export async function getProduct(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true }
  })
  return serializeProduct(product)
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true }
  })
  return serializeProduct(product)
}

export async function createProduct(data: any) {
  try {
    const product = await prisma.product.create({ data })
    return { data: serializeProduct(product) }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function updateProduct(id: string, data: any) {
  try {
    const product = await prisma.product.update({
      where: { id },
      data
    })
    return { data: serializeProduct(product) }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({ where: { id } })
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}
