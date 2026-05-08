'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Star, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cartStore'
import { AddToCartDialog } from '@/components/cart/AddToCartDialog'

const allProducts = [
  {
    id: '1',
    name: 'Relógio Luxo Dourado',
    description: 'Aço Inoxidável, Resistente à água, Automático',
    price: 499.90,
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=800&auto=format&fit=crop',
    category: 'Relógios'
  },
  {
    id: '2',
    name: 'Perfume Coco Chanel',
    description: 'Eau de Parfum 100ml, Importado Original',
    price: 899.90,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
    category: 'Perfumes'
  },
  {
    id: '3',
    name: 'Bolsa Padrão Xadrez',
    description: 'Couro Premium, Alça transversal',
    price: 349.90,
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop',
    category: 'Bolsas'
  },
  {
    id: '4',
    name: 'Óculos de Sol Aviador',
    description: 'Lentes polarizadas, Proteção UV400',
    price: 199.90,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop',
    category: 'Acessórios'
  },
  {
    id: '5',
    name: 'Headphone Studio Pro',
    description: 'Cancelamento de Ruído, Bluetooth 5.0',
    price: 399.00,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    category: 'Eletrônicos'
  },
  {
    id: '6',
    name: 'Tênis Esportivo Premium',
    description: 'Preto, Branco e Vermelho, Super Leve',
    price: 289.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    category: 'Calçados'
  }
]

const categories = ['Todos', 'Relógios', 'Perfumes', 'Bolsas', 'Acessórios', 'Eletrônicos', 'Calçados']

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory
    
    return matchesSearch && matchesCategory
  })

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col space-y-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Catálogo Completo</h1>
            <p className="text-muted-foreground mt-2">Encontre os melhores produtos com os melhores preços.</p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar produtos..." 
              className="pl-10 h-12 rounded-full bg-background/50 backdrop-blur-md"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 scrollbar-hide">
          <Button variant="outline" className="hidden sm:flex rounded-full px-4" disabled>
            <Filter className="h-4 w-4 mr-2" />
            Categorias
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'secondary'}
              className="rounded-full whitespace-nowrap"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <h3 className="text-xl font-medium">Nenhum produto encontrado.</h3>
            <p className="text-muted-foreground mt-2">Tente buscar com outros termos ou altere a categoria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group flex flex-col rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted/20 p-4 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full rounded-xl mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-medium text-primary mb-2 uppercase tracking-wider">{product.category}</span>
                  <h3 className="font-semibold text-lg line-clamp-1 mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <span className="text-lg font-bold text-foreground">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </span>
                    <AddToCartDialog product={product} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
