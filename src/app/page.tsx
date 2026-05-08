'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, Star, Zap } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AddToCartDialog } from '@/components/cart/AddToCartDialog'

const products = [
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
  }
]

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        <div className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-4 max-w-4xl"
          >
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md uppercase tracking-widest">
              <Zap className="mr-2 h-4 w-4" />
              Direto do Paraguai
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight lg:text-8xl bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-primary">
              WJ <br className="hidden md:block" />
              <span className="text-primary drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">IMPORTADOS</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-primary md:text-xl/relaxed lg:text-2xl/relaxed italic font-serif opacity-90">
              "Qualidade & Confiança"
            </p>
            <p className="mx-auto max-w-[700px] text-sm text-muted-foreground md:text-base/relaxed">
              O catálogo mais exclusivo de eletrônicos e produtos premium. Qualidade garantida e atendimento personalizado via WhatsApp.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link href="/catalog" className="w-full sm:w-auto">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full w-full">
                Ver Catálogo Completo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#destaques" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full backdrop-blur-md bg-background/50 w-full">
                Ver Destaques
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="destaques" className="w-full py-20 md:py-32 bg-secondary/30 scroll-mt-16">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 space-y-4 md:space-y-0">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Destaques da Semana</h2>
              <p className="text-muted-foreground mt-2">Os produtos mais desejados pelos nossos clientes.</p>
            </div>
            <div className="hidden md:flex">
              <Link href="/catalog">
                <Button variant="ghost">Ver todos <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden bg-muted/20 p-6 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full rounded-xl mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center rounded-full bg-background/80 backdrop-blur-md px-2.5 py-0.5 text-xs font-semibold text-foreground border border-border/50">
                      <Star className="h-3 w-3 mr-1 text-yellow-500 fill-yellow-500" /> 5.0
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-medium text-primary mb-2 uppercase tracking-wider">{product.category}</span>
                  <h3 className="font-semibold text-lg line-clamp-1 mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <span className="text-lg font-bold">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                    <AddToCartDialog product={product} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="w-full mt-8 md:hidden">
            <Link href="/catalog">
              <Button variant="outline" className="w-full">Ver catálogo completo</Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer minimalista pro mockup */}
      <footer className="w-full py-8 border-t border-border/40 bg-background">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          © 2026 WJ Importados. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  )
}
