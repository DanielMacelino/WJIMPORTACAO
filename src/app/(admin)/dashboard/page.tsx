'use client'

import { useEffect, useState } from 'react'
import { Package, ShoppingBag, Users, DollarSign, Plus, Settings, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { AdminGuard } from '@/components/auth/AdminGuard'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    productsCount: 0,
    ordersCount: 0,
    loading: true
  })
  const supabase = createClient()

  useEffect(() => {
    const fetchStats = async () => {
      // Conta produtos
      const { count: pCount } = await supabase
        .from('Product')
        .select('*', { count: 'exact', head: true })

      // Conta pedidos
      const { count: oCount } = await supabase
        .from('Order')
        .select('*', { count: 'exact', head: true })

      setStats({
        productsCount: pCount || 0,
        ordersCount: oCount || 0,
        loading: false
      })
    }
    fetchStats()
  }, [])

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background">
        <div className="flex-1 space-y-4 p-8 pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Dashboard Administrativo</h2>
              <p className="text-muted-foreground">Bem-vindo de volta! Aqui está o resumo da sua loja.</p>
            </div>
            <div className="flex items-center space-x-2">
              <Link href="/dashboard/products/new">
                <Button className="gap-2">
                  <Plus className="h-4 w-4" /> Novo Produto
                </Button>
              </Link>
              <Link href="/dashboard/products">
                <Button variant="outline" className="gap-2">
                  <Package className="h-4 w-4" /> Gerenciar Estoque
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border bg-card text-card-foreground shadow p-6 transition-all hover:shadow-md">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Receita Total</h3>
                <DollarSign className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">R$ 0,00</div>
                <p className="text-xs text-muted-foreground">Aguardando primeiras vendas</p>
              </div>
            </div>

            <Link href="/dashboard/products" className="block transition-transform hover:scale-[1.02] active:scale-[0.98]">
              <div className="rounded-xl border bg-card text-card-foreground shadow p-6 border-primary/20 bg-primary/5">
                <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <h3 className="tracking-tight text-sm font-medium text-primary">Produtos Ativos</h3>
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {stats.loading ? <Loader2 className="h-6 w-6 animate-spin" /> : stats.productsCount}
                  </div>
                  <p className="text-xs text-primary/70">Clique para gerenciar</p>
                </div>
              </div>
            </Link>

            <div className="rounded-xl border bg-card text-card-foreground shadow p-6 transition-all hover:shadow-md">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Pedidos</h3>
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.ordersCount}</div>
                <p className="text-xs text-muted-foreground">Novos pedidos hoje</p>
              </div>
            </div>

            <div className="rounded-xl border bg-card text-card-foreground shadow p-6 transition-all hover:shadow-md">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Configurações</h3>
                <Settings className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <div className="text-2xl font-bold">Ajustes</div>
                <p className="text-xs text-muted-foreground">Personalize sua loja</p>
              </div>
            </div>
          </div>
          
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7 mt-4">
            <div className="rounded-xl border bg-card text-card-foreground shadow col-span-4 p-6">
              <div className="flex flex-col space-y-1.5 pb-4">
                <h3 className="font-semibold leading-none tracking-tight">Atalhos de Gestão</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Link href="/dashboard/products/new">
                  <div className="flex flex-col items-center justify-center p-6 rounded-lg border border-dashed border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <Plus className="h-8 w-8 mb-2 text-primary" />
                    <span className="text-sm font-medium">Adicionar Item</span>
                  </div>
                </Link>
                <Link href="/dashboard/products">
                  <div className="flex flex-col items-center justify-center p-6 rounded-lg border border-dashed border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <Package className="h-8 w-8 mb-2 text-primary" />
                    <span className="text-sm font-medium">Ver Estoque</span>
                  </div>
                </Link>
              </div>
            </div>
            
            <div className="rounded-xl border bg-card text-card-foreground shadow col-span-3 p-6">
              <div className="flex flex-col space-y-1.5 pb-4">
                <h3 className="font-semibold leading-none tracking-tight">Status da Loja</h3>
                <p className="text-sm text-muted-foreground">Visão geral da sua operação.</p>
              </div>
              <div className="space-y-4">
                 {stats.productsCount > 0 ? (
                   <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5" />
                      <div className="text-sm">
                        <p className="font-bold">Loja Ativa</p>
                        <p className="opacity-90">Seu catálogo já tem {stats.productsCount} produtos.</p>
                      </div>
                   </div>
                 ) : (
                   <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-600 flex items-center gap-3">
                      <AlertCircle className="h-5 w-5" />
                      <div className="text-sm">
                        <p className="font-bold">Ação Necessária</p>
                        <p className="opacity-90">Sua loja está sem produtos cadastrados.</p>
                      </div>
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  )
}
