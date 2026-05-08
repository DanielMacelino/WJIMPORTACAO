'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Zap, Loader2, ShieldCheck, Award, Truck, Headphones } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AddToCartDialog } from '@/components/cart/AddToCartDialog'
import { createClient } from '@/lib/supabase/client'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await supabase
        .from('Product')
        .select('*, category:Category(name)')
        .limit(4)
        .order('createdAt', { ascending: false })
      
      if (data) setFeaturedProducts(data)
      setLoading(false)
    }
    fetchFeatured()
  }, [])

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="WJ Importados Hero" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/50"></div>
        </div>

        {/* Floating Dot Pattern */}
        <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold text-[#D4AF37] backdrop-blur-md uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                <img 
                  src="https://flagcdn.com/w40/py.png" 
                  alt="PY Flag" 
                  className="h-3 w-auto rounded-sm shadow-sm"
                />
                Direto do Paraguai
              </div>

              <div className="space-y-2">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] flex flex-col">
                  <span className="text-white">WJ</span>
                  <span className="gold-gradient text-glow -mt-2">IMPORTADOS</span>
                </h1>
                <p className="text-xl md:text-2xl text-foreground/80 font-medium max-w-xl">
                  Do <span className="text-[#D4AF37]">Paraguai</span> para o <span className="text-green-500">Brasil</span>, com qualidade que você confia.
                </p>
              </div>

              {/* USP Grid */}
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                    <ShieldCheck className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest leading-none">Produtos</span>
                    <span className="text-xs font-semibold text-white">100% ORIGINAIS</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                    <Award className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest leading-none">Melhores</span>
                    <span className="text-xs font-semibold text-white">MARCAS</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                    <Truck className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest leading-none">Entrega Segura</span>
                    <span className="text-xs font-semibold text-white">PARA TODO BRASIL</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                    <Headphones className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest leading-none">Atendimento</span>
                    <span className="text-xs font-semibold text-white">PERSONALIZADO</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/catalog">
                  <Button size="lg" className="gold-button h-14 px-8 rounded-full text-lg w-full sm:w-auto">
                    VER CATÁLOGO COMPLETO
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="#destaques">
                  <Button size="lg" variant="outline" className="gold-border h-14 px-8 rounded-full text-lg w-full sm:w-auto backdrop-blur-md bg-white/5">
                    VER DESTAQUES
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Shopping Cart Visual (Optional or from Background) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
              className="hidden lg:flex justify-end"
            >
              {/* This space is naturally filled by the background image focal point */}
            </motion.div>
          </div>

          {/* Bottom Trust Bar */}
          <div className="mt-20 w-full grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-4 px-4 py-2 border-r border-white/10 last:border-none">
              <ShieldCheck className="h-6 w-6 text-[#D4AF37]" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Importados com procedência</span>
                <span className="text-[10px] text-foreground/60">Direto do Paraguai</span>
              </div>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 border-r border-white/10 last:border-none">
              <Star className="h-6 w-6 text-[#D4AF37]" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Preços competitivos</span>
                <span className="text-[10px] text-foreground/60">Melhor custo-benefício</span>
              </div>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 border-r border-white/10 last:border-none">
              <Zap className="h-6 w-6 text-[#D4AF37]" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Compra segura</span>
                <span className="text-[10px] text-foreground/60">Seus dados protegidos</span>
              </div>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 last:border-none">
              <Headphones className="h-6 w-6 text-[#D4AF37]" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Atendimento via WhatsApp</span>
                <span className="text-[10px] text-foreground/60">Rápido e personalizado</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="destaques" className="w-full py-20 md:py-32 bg-secondary/30 scroll-mt-16">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 space-y-4 md:space-y-0">
            <div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase">Destaques da <span className="text-[#D4AF37]">Semana</span></h2>
              <p className="text-muted-foreground mt-2 font-medium">Os produtos mais desejados pelos nossos clientes com qualidade premium.</p>
            </div>
            <div className="hidden md:flex">
              <Link href="/catalog">
                <Button variant="outline" className="gold-border rounded-full px-6">Ver todos <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-10 w-10 animate-spin text-[#D4AF37]" />
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="py-20 text-center border border-dashed border-white/10 rounded-3xl bg-white/5">
              <p className="text-muted-foreground font-medium">Nenhum produto em destaque no momento.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -10 }}
                  className="group flex flex-col rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl overflow-hidden hover:border-[#D4AF37]/30 hover:shadow-[0_20px_50px_rgba(212,175,55,0.1)] transition-all duration-500"
                >
                  <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-white/[0.02] p-8 flex items-center justify-center">
                    <img
                      src={product.images?.[0] || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800'}
                      alt={product.name}
                      className="object-contain w-full h-full rounded-2xl group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-[#D4AF37] border border-[#D4AF37]/20 uppercase tracking-widest">
                        <Star className="h-3 w-3 mr-1 fill-[#D4AF37]" /> Premium
                      </span>
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-[10px] font-bold text-[#D4AF37] mb-2 uppercase tracking-[0.2em]">{product.category?.name}</span>
                    <Link href={`/product/${product.slug}`}>
                      <h3 className="font-bold text-xl line-clamp-1 mb-1 group-hover:text-[#D4AF37] transition-colors text-white tracking-tight">{product.name}</h3>
                    </Link>
                    <p className="text-xs text-foreground/50 line-clamp-2 mb-6 flex-1 font-medium leading-relaxed">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-5 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-tighter">A partir de</span>
                        <span className="text-xl font-black text-white group-hover:text-[#D4AF37] transition-colors">R$ {Number(product.price).toFixed(2).replace('.', ',')}</span>
                      </div>
                      <AddToCartDialog product={{...product, image: product.images?.[0]}} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          
          <div className="w-full mt-8 md:hidden">
            <Link href="/catalog">
              <Button variant="outline" className="w-full">Ver catálogo completo</Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer minimalista */}
      <footer className="w-full py-8 border-t border-border/40 bg-background">
        <div className="container px-4 text-center text-sm text-muted-foreground mx-auto">
          © 2026 WJ Importados. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  )
}
