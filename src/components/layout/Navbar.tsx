import Link from 'next/link'
import { CartDrawer } from '../cart/CartDrawer'
import { PackageSearch, Menu, Search, User } from 'lucide-react'
import { Button, buttonVariants } from '../ui/button'
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        
        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <Sheet>
            <SheetTrigger className={buttonVariants({ variant: "ghost", size: "icon", className: "mr-2" })}>
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8 text-lg font-medium">
                <Link href="/" className="hover:text-primary transition-colors">Início</Link>
                <Link href="/catalog" className="hover:text-primary transition-colors">Catálogo</Link>
                <Link href="/catalog" className="hover:text-primary transition-colors">Categorias</Link>
                <Link href="/#destaques" className="hover:text-primary transition-colors">Destaques</Link>
                <Link href="/catalog" className="hover:text-primary transition-colors">Buscar Produtos</Link>
                <Link href="/dashboard" className="hover:text-primary transition-colors mt-4 text-primary">Área do Lojista (Login)</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 transition-transform hover:scale-105 active:scale-95">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <PackageSearch className="h-5 w-5" />
          </div>
          <span className="inline-block font-bold text-xl tracking-tight">WJ Importados</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="text-foreground/70 transition-colors hover:text-foreground">Início</Link>
          <Link href="/catalog" className="text-foreground/70 transition-colors hover:text-foreground">Catálogo</Link>
          <Link href="/catalog" className="text-foreground/70 transition-colors hover:text-foreground">Categorias</Link>
          <Link href="/#destaques" className="text-foreground/70 transition-colors hover:text-foreground">Destaques</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          <Link href="/catalog" className={buttonVariants({ variant: "ghost", size: "icon", className: "hidden sm:flex" })}>
            <Search className="h-5 w-5" />
          </Link>
          <Link href="/dashboard" className={buttonVariants({ variant: "ghost", size: "icon", className: "hidden sm:flex" })}>
            <User className="h-5 w-5" />
          </Link>
          <CartDrawer />
        </div>
      </div>
    </header>
  )
}
