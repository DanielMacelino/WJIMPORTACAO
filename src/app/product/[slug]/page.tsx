'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Truck, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

export default function ProductDetailsPage() {
  const { slug } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const addItem = useCartStore((state) => state.addItem)
  const supabase = createClient()

  useEffect(() => {
    const fetchProduct = async () => {
      const { data, error } = await supabase
        .from('Product')
        .select('*, category:Category(name)')
        .eq('slug', slug)
        .single()

      if (error || !data) {
        toast.error('Produto não encontrado')
        router.push('/catalog')
      } else {
        setProduct(data)
      }
      setLoading(false)
    }
    fetchProduct()
  }, [slug])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center space-y-4">
        <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-muted-foreground animate-pulse">Carregando detalhes do produto...</p>
      </div>
    )
  }

  if (!product) return null

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.images?.[0] || '',
      quantity: 1
    })
    toast.success('Adicionado ao carrinho!')
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Início</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/catalog" className="hover:text-primary transition-colors">Catálogo</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Galeria do Produto */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={activeImage}
            className="relative aspect-square rounded-3xl overflow-hidden bg-card/40 backdrop-blur-sm border border-border/50 shadow-2xl"
          >
            <img
              src={product.images?.[activeImage] || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=1200'}
              alt={product.name}
              className="object-cover w-full h-full"
            />
            <div className="absolute top-6 left-6">
              <span className="inline-flex items-center rounded-full bg-background/80 backdrop-blur-md px-3 py-1 text-sm font-semibold text-foreground border border-border/50">
                <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" /> 5.0
              </span>
            </div>
          </motion.div>

          {/* Miniaturas */}
          {product.images?.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-primary scale-95' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`Miniatura ${idx}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Informações do Produto */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col space-y-6"
        >
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm">{product.category?.name}</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-2 leading-tight">{product.name}</h1>
          </div>

          <div className="text-3xl font-bold text-foreground">
            R$ {Number(product.price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>

          <div className="space-y-4 text-muted-foreground text-lg leading-relaxed border-y border-border/50 py-6">
            <p>{product.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/30 border border-border/50">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <div className="text-sm">
                <p className="font-bold text-foreground">Garantia WJ</p>
                <p>Produto 100% Original</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/30 border border-border/50">
              <Truck className="h-6 w-6 text-primary" />
              <div className="text-sm">
                <p className="font-bold text-foreground">Entrega Ágil</p>
                <p>Envio para todo Brasil</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="flex-1 h-16 rounded-2xl text-lg gap-3" onClick={handleAddToCart}>
              <ShoppingCart className="h-6 w-6" />
              Adicionar ao Carrinho
            </Button>
            <Link href="/catalog" className="flex-1 sm:flex-none">
              <Button size="lg" variant="outline" className="w-full h-16 rounded-2xl text-lg px-8">
                Voltar
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Seção Relacionados (Simulada) */}
      <section className="mt-20 pt-20 border-t border-border/50">
        <h2 className="text-2xl font-bold mb-8">Outros que você pode gostar</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
           <p className="text-muted-foreground italic">Em breve, mais sugestões...</p>
        </div>
      </section>
    </div>
  )
}
