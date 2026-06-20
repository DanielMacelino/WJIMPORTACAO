'use server'

import { prisma } from "@/lib/prisma"

export async function getCategories() {
  return await prisma.category.findMany({
    orderBy: { name: 'asc' }
  })
}

export async function createCategory(name: string) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '-')
  try {
    const category = await prisma.category.create({
      data: { name, slug }
    })
    return { data: category }
  } catch (error: any) {
    return { error: error.message }
  }
}
