'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Loader2, ShoppingBag, FileText } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AddToCartDialog } from '@/components/cart/AddToCartDialog'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import Link from 'next/link'

export default function CatalogPage() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState(15000)
  
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      
      let query = supabase
        .from('Product')
        .select('*, Category(name)')
      
      if (activeCategory !== 'Todos') {
        query = query.eq('Category.name', activeCategory)
      }
      
      if (searchQuery) {
        query = query.ilike('name', `%${searchQuery}%`)
      }

      query = query.lte('price', priceRange)

      const { data, error } = await query
      
      if (error) {
        toast.error('Erro ao carregar catálogo')
      } else if (data) {
        let sorted = [...data]
        if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price)
        if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price)
        if (sortBy === 'newest') sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        setProducts(sorted)
      }

      const { data: catData } = await supabase.from('Category').select('name')
      if (catData) {
        setCategories(['Todos', ...catData.map(c => c.name)])
      }
      
      setLoading(false)
    }
    fetchData()
  }, [activeCategory, searchQuery, sortBy, priceRange])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          @page { size: A4; margin: 0; }
          body { background: white !important; color: black !important; margin: 0; padding: 0; }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .catalog-container { width: 210mm; margin: 0 auto; background: white; min-height: 297mm; }
          .catalog-header { background: #000; color: white; padding: 20px 40px; display: flex; justify-content: space-between; align-items: center; border-bottom: 4px solid #D4AF37; }
          .catalog-hero { background: #000; color: white; padding: 25px 40px; margin: 15px; border-radius: 15px; position: relative; overflow: hidden; }
          .catalog-hero::before { content: ""; position: absolute; inset: 0; background-image: url('/hero-bg.png'); background-size: cover; opacity: 0.3; }
          .catalog-hero-content { position: relative; z-index: 1; }
          .product-grid-print { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; padding: 15px; }
          .product-card-print { border: 1px solid #eee; border-radius: 12px; overflow: hidden; break-inside: avoid; background: #fff; display: flex; flex-direction: column; height: 130mm; }
          .product-card-print img { height: 70mm; object-fit: contain; padding: 10px; }
          .price-print { color: #D4AF37; font-weight: 900; font-size: 20px; }
          .product-info-print { padding: 12px; flex: 1; display: flex; flex-direction: column; }
          .footer-print { background: #000; color: white; padding: 20px 40px; display: flex; justify-content: space-between; align-items: center; margin-top: auto; border-top: 4px solid #D4AF37; }
        }
        .print-only { display: none; }
      `}} />

      {/* Premium Print Version */}
      <div className="print-only catalog-container flex flex-col">
        <div className="catalog-header">
          <div className="flex flex-col">
            <span className="text-4xl font-black tracking-tighter">WJ <span className="text-[#D4AF37]">IMPORTADOS</span></span>
            <span className="text-[10px] uppercase tracking-widest text-white/60">Do Paraguai para o Brasil</span>
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-black uppercase tracking-widest border-l-4 border-[#D4AF37] pl-6 leading-none">Catálogo<br/><span className="text-[#D4AF37]">Oficial</span></h2>
          </div>
          <div className="text-right text-[10px] space-y-1">
            <p className="flex items-center justify-end gap-2"><span className="text-[#D4AF37]">📅</span> {new Date().toLocaleDateString()} {new Date().toLocaleTimeString().slice(0, 5)}</p>
            <p className="flex items-center justify-end gap-2"><span className="text-[#D4AF37]">📞</span> WhatsApp: (55) XXXXXXXXX</p>
            <p className="flex items-center justify-end gap-2"><span className="text-[#D4AF37]">🌐</span> Site: wjimportados.com.br</p>
            <p className="flex items-center justify-end gap-2"><span className="text-[#D4AF37]">📸</span> @wjimportados</p>
          </div>
        </div>

        <div className="catalog-hero">
          <div className="catalog-hero-content grid grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">Os melhores</span>
              <h1 className="text-4xl font-black leading-none">IMPORTADOS <br/><span className="text-[#D4AF37]">DO PARAGUAI</span></h1>
              <p className="text-xs text-white/70 italic">Qualidade, procedência e atendimento premium.</p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-full border border-[#D4AF37]"><span className="text-[10px]">✔</span></div>
                  <span className="text-[8px] font-bold uppercase">Produtos 100% Originais</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-full border border-[#D4AF37]"><span className="text-[10px]">✈</span></div>
                  <span className="text-[8px] font-bold uppercase">Entrega em todo Brasil</span>
                </div>
              </div>
            </div>
            <div className="flex justify-end items-center gap-6">
               <div className="bg-white p-2 rounded-lg">
                 <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://wa.me/55XXXXXXXXXXX" alt="QR WhatsApp" className="w-20 h-20" />
                 <p className="text-[8px] text-black font-bold text-center mt-1">WHATSAPP</p>
               </div>
               <div className="text-right">
                 <p className="text-xl font-black text-[#D4AF37] tracking-tighter">QUALIDADE QUE VOCÊ CONFIA</p>
               </div>
            </div>
          </div>
        </div>

        <div className="px-10 py-4 flex justify-between items-end border-b border-gray-100 mx-10">
          <h3 className="text-xl font-black uppercase tracking-tight">Produtos em <span className="text-[#D4AF37]">Destaque</span></h3>
          <span className="text-[8px] text-gray-400">Estoque e preços sujeitos a alteração</span>
        </div>

        <div className="product-grid-print">
          {products.map(product => (
            <div key={product.id} className="product-card-print">
              <div className="relative bg-gray-50 flex items-center justify-center">
                <img 
                  src={product.images?.[0] || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800'} 
                  alt={product.name} 
                  className="mix-blend-multiply" 
                />
                <div className="absolute top-2 left-2 flex gap-1">
                  <span className="bg-[#D4AF37] text-black text-[7px] font-black px-1.5 py-0.5 rounded-full uppercase">{product.Category?.name}</span>
                  <span className="bg-green-500 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full uppercase">Estoque OK</span>
                </div>
              </div>
              <div className="product-info-print">
                <h4 className="text-sm font-black leading-tight mb-1 line-clamp-1">{product.name}</h4>
                <p className="text-[9px] text-gray-500 line-clamp-2 mb-2 flex-1">{product.description}</p>
                <div className="flex justify-between items-center text-[8px] text-gray-400 mb-2 border-y border-gray-50 py-1">
                  <span>REF: {product.slug?.toUpperCase().slice(0, 8)}</span>
                  <span>{product.weight || 'Premium'}</span>
                </div>
                <div className="flex justify-between items-center">
                   <span className="price-print">R$ {Number(product.price).toFixed(2).replace('.', ',')}</span>
                   <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center">
                      <span className="text-white text-[10px]">🛒</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="footer-print mt-auto">
           <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37] text-black">
                <span className="font-black text-xl">WJ</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xs uppercase tracking-tighter text-white">WJ IMPORTADOS</span>
                <span className="text-[8px] text-white/50">Qualidade & Confiança</span>
              </div>
           </div>
           <div className="flex gap-8 text-[8px] uppercase font-bold tracking-widest">
              <div className="flex flex-col">
                 <span className="text-[#D4AF37]">WHATSAPP</span>
                 <span>(55) XXXXXXXX</span>
              </div>
              <div className="flex flex-col">
                 <span className="text-[#D4AF37]">INSTAGRAM</span>
                 <span>@wjimportados</span>
              </div>
              <div className="flex flex-col">
                 <span className="text-[#D4AF37]">SITE</span>
                 <span>wjimportados.com.br</span>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-[8px] font-bold text-[#D4AF37]">PÁGINA</span>
                <p className="text-xs font-black">01 / 01</p>
              </div>
              <div className="bg-white p-1 rounded">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=https://wjimportados.com.br" alt="QR Website" className="w-8 h-8" />
              </div>
           </div>
        </div>
      </div>

      {/* Screen Version */}
      <div className="container mx-auto px-4 py-8 md:py-12 no-print">
        <div className="flex flex-col space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 no-print">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Catálogo Completo</h1>
              <p className="text-muted-foreground mt-2">Encontre os melhores produtos com os melhores preços.</p>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Buscar produtos..." 
                  className="pl-10 h-12 rounded-full bg-background/50 backdrop-blur-md"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button 
                variant="outline" 
                className="h-12 rounded-full gap-2 border-primary/30 hover:bg-primary/10"
                onClick={() => window.print()}
              >
                <FileText className="h-5 w-5 text-primary" />
                <span className="hidden sm:inline">PDF</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="space-y-8 no-print">
              <div>
                <h3 className="font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Filter className="h-4 w-4" /> Categorias
                </h3>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={activeCategory === category ? 'default' : 'outline'}
                      className="justify-start rounded-full lg:rounded-lg h-9 text-xs"
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-widest">Ordenação</h3>
                <select 
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Lançamentos</option>
                  <option value="price-asc">Menor Preço</option>
                  <option value="price-desc">Maior Preço</option>
                </select>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-sm uppercase tracking-widest">Preço Máximo</h3>
                  <span className="text-xs font-mono text-primary font-bold">R$ {priceRange}</span>
                </div>
                <input 
                  type="range" min="0" max="15000" step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </aside>

            <div className="lg:col-span-3">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <div key={n} className="h-[400px] rounded-2xl bg-card/20 animate-pulse border border-border/50" />
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="py-20 text-center border border-dashed border-border rounded-3xl">
                  <p className="text-xl font-medium text-muted-foreground">Nenhum produto encontrado.</p>
                  <Button variant="link" onClick={() => { setActiveCategory('Todos'); setSearchQuery(''); setPriceRange(15000); }}>
                    Limpar filtros
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="group flex flex-col rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 product-card-print"
                    >
                      <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-muted/20 p-4 flex items-center justify-center">
                        <img
                          src={product.images?.[0] || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800'}
                          alt={product.name}
                          className="object-cover w-full h-full rounded-xl mix-blend-multiply dark:mix-blend-normal group-hover:scale-110 transition-transform duration-700"
                        />
                      </Link>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{product.Category?.name}</span>
                          <span className="text-[10px] text-muted-foreground">Estoque OK</span>
                        </div>
                        <Link href={`/product/${product.slug}`}>
                          <h3 className="font-bold text-lg line-clamp-1 mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                        </Link>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                          <span className="text-xl font-black">
                            R$ {Number(product.price).toFixed(2).replace('.', ',')}
                          </span>
                          <AddToCartDialog product={{...product, image: product.images?.[0]}} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
