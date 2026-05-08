'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CartDrawer } from '../cart/CartDrawer'
import { PackageSearch, Menu, Search, User, LogOut, ShoppingBag, ChevronRight } from 'lucide-react'
import { Button, buttonVariants } from '../ui/button'
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet'
import { createClient } from '@/lib/supabase/client'
import { useRouter, usePathname } from 'next/navigation'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success('Sessão encerrada.')
    router.refresh()
    router.push('/')
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/40 backdrop-blur-xl transition-all duration-300 no-print">
      <div className="container mx-auto px-4 flex h-20 items-center justify-between">
        
        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <Sheet>
            <SheetTrigger className={buttonVariants({ variant: "ghost", size: "icon", className: "mr-2 text-white" })}>
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] border-r-white/5 bg-black/95 backdrop-blur-2xl p-0">
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center gap-3 mb-10 pb-6 border-b border-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20">
                    <PackageSearch className="h-6 w-6" />
                  </div>
                  <span className="font-bold text-xl tracking-tighter text-white">WJ IMPORTADOS</span>
                </div>

                <nav className="flex flex-col space-y-2">
                  {[
                    { name: 'Início', href: '/' },
                    { name: 'Catálogo', href: '/catalog' },
                    { name: 'Sobre Nós', href: '/about' },
                  ].map((link) => {
                    const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                    
                    return (
                      <Link 
                        key={link.name}
                        href={link.href} 
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl transition-all duration-300",
                          isActive ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20" : "text-white/60 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <span className="font-bold uppercase tracking-widest text-xs">{link.name}</span>
                      </Link>
                    )
                  })}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 transition-transform hover:scale-105 active:scale-95 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30 group-hover:shadow-[#D4AF37]/50 transition-shadow">
            <PackageSearch className="h-6 w-6" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="inline-block font-black text-2xl tracking-tighter text-white uppercase">WJ <span className="text-[#D4AF37]">Importados</span></span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-bold uppercase tracking-widest">
          {[
            { name: 'Início', href: '/' },
            { name: 'Catálogo', href: '/catalog' },
            { name: 'Sobre Nós', href: '/about' },
            { name: 'Destaques', href: '/#destaques' },
          ].map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            
            return (
              <Link 
                key={link.name}
                href={link.href} 
                className={cn(
                  "relative py-2 transition-all duration-300",
                  isActive ? "text-white" : "text-white/60 hover:text-[#D4AF37]"
                )}
              >
                {link.name}
                {isActive && (
                  <motion.span 
                    layoutId="underline"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Link href="/catalog" className="p-2 text-white/70 hover:text-[#D4AF37] transition-colors">
            <Search className="h-5 w-5" />
          </Link>
          
          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/dashboard" className="p-2 text-[#D4AF37] hover:scale-110 transition-all" title="Painel">
                <User className="h-5 w-5" />
              </Link>
              <button 
                onClick={handleLogout} 
                className="p-2 text-white/40 hover:text-red-500 transition-colors"
                title="Sair"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <Link href="/dashboard" className="p-2 text-white/70 hover:text-[#D4AF37] transition-colors">
              <User className="h-5 w-5" />
            </Link>
          )}

          <CartDrawer />
        </div>
      </div>
    </header>
  )
}
