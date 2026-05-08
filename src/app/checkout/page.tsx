'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useCartStore } from '@/store/cartStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { generateWhatsAppMessage, getWhatsAppLink } from '@/services/whatsapp'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const checkoutSchema = z.object({
  name: z.string().min(3, 'Nome é obrigatório'),
  email: z.string().email('Email inválido'),
  address: z.object({
    zipCode: z.string().min(8, 'CEP inválido'),
    street: z.string().min(3, 'Rua é obrigatória'),
    number: z.string().min(1, 'Número é obrigatório'),
    complement: z.string().optional(),
    neighborhood: z.string().min(2, 'Bairro é obrigatório'),
    city: z.string().min(2, 'Cidade é obrigatória'),
    state: z.string().min(2, 'Estado é obrigatório').max(2, 'Use a sigla do estado'),
  })
})

type CheckoutForm = z.infer<typeof checkoutSchema>

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema)
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const onSubmit = (data: CheckoutForm) => {
    if (items.length === 0) return

    const cartTotal = total()
    const message = generateWhatsAppMessage(items, data, cartTotal)
    const link = getWhatsAppLink(message)
    
    clearCart()
    window.location.href = link
  }

  if (!mounted) return null

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center space-y-6">
        <ShoppingBag className="h-24 w-24 text-muted-foreground/30" />
        <h1 className="text-3xl font-bold">Seu carrinho está vazio</h1>
        <p className="text-muted-foreground">Adicione produtos para prosseguir com o checkout.</p>
        <Link href="/catalog">
          <Button size="lg">
            Voltar ao Catálogo
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Finalizar Pedido</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <div className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-md p-6">
            <h2 className="text-xl font-semibold mb-6">Informações Pessoais</h2>
            <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input id="name" {...register('name')} className="bg-background/50" />
                  {errors.name && <span className="text-xs text-destructive">{errors.name.message}</span>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" {...register('email')} className="bg-background/50" />
                  {errors.email && <span className="text-xs text-destructive">{errors.email.message}</span>}
                </div>
              </div>

              <Separator className="my-6" />
              
              <h2 className="text-xl font-semibold mb-6">Endereço de Entrega</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="zipCode">CEP</Label>
                    <Input id="zipCode" {...register('address.zipCode')} className="bg-background/50" />
                    {errors.address?.zipCode && <span className="text-xs text-destructive">{errors.address.zipCode.message}</span>}
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="street">Rua</Label>
                    <Input id="street" {...register('address.street')} className="bg-background/50" />
                    {errors.address?.street && <span className="text-xs text-destructive">{errors.address.street.message}</span>}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="number">Número</Label>
                    <Input id="number" {...register('address.number')} className="bg-background/50" />
                    {errors.address?.number && <span className="text-xs text-destructive">{errors.address.number.message}</span>}
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="complement">Complemento (opcional)</Label>
                    <Input id="complement" {...register('address.complement')} className="bg-background/50" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="neighborhood">Bairro</Label>
                    <Input id="neighborhood" {...register('address.neighborhood')} className="bg-background/50" />
                    {errors.address?.neighborhood && <span className="text-xs text-destructive">{errors.address.neighborhood.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">Cidade</Label>
                    <Input id="city" {...register('address.city')} className="bg-background/50" />
                    {errors.address?.city && <span className="text-xs text-destructive">{errors.address.city.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">Estado (UF)</Label>
                    <Input id="state" {...register('address.state')} maxLength={2} className="bg-background/50 uppercase" />
                    {errors.address?.state && <span className="text-xs text-destructive">{errors.address.state.message}</span>}
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-border/50 bg-primary/5 backdrop-blur-md p-6">
            <h2 className="text-xl font-semibold mb-6">Resumo do Pedido</h2>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id as string} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 rounded bg-background overflow-hidden border border-border">
                      <img src={item.image as string} alt={item.name as string} className="object-cover w-full h-full" />
                    </div>
                    <div>
                      <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qtd: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-medium text-sm">
                    R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                  </span>
                </div>
              ))}
            </div>
            
            <Separator className="my-4" />
            
            <div className="space-y-2">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>R$ {total().toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Frete (Calculado no WhatsApp)</span>
                <span>--</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 text-primary">
                <span>Total Estimado</span>
                <span>R$ {total().toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            <Button 
              type="submit" 
              form="checkout-form" 
              className="w-full mt-8 rounded-xl h-14 text-lg font-medium"
            >
              Confirmar via WhatsApp
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-4">
              Você não pagará nada agora. O pagamento será combinado via WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
