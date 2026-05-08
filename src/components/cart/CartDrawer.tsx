'use client'

import { useCartStore } from '@/store/cartStore'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button, buttonVariants } from '@/components/ui/button'
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export function CartDrawer() {
  const { items, removeItem, updateQuantity, total } = useCartStore()
  const [open, setOpen] = useState(false)

    const handleCheckout = () => {
      const phoneNumber = '55XXXXXXXXXXX' // <--- SUBSTITUA PELO SEU NÚMERO
      
      let message = `*NOVO PEDIDO - WJ IMPORTADOS*\n\n`
      message += `Olá! Gostaria de finalizar o seguinte pedido:\n`
      message += `--------------------------------\n`
      
      items.forEach(item => {
        message += `• *${item.name}* (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}\n`
      })
      
      message += `--------------------------------\n`
      message += `*TOTAL:* R$ ${total().toFixed(2).replace('.', ',')}\n\n`
      message += `Poderia me informar as condições de pagamento e entrega?`

      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
    }

    return (
      <Sheet open={open} onOpenChange={setOpen}>
        {/* ... restante do código do trigger ... */}
        <SheetTrigger
          className={buttonVariants({ variant: "outline", size: "icon", className: "relative h-10 w-10 rounded-full border-border/40 bg-background/50 backdrop-blur-md" })}
        >
          <ShoppingCart className="h-5 w-5" />
          {items.length > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {items.length}
            </span>
          )}
        </SheetTrigger>
        <SheetContent className="flex w-full flex-col sm:max-w-lg border-l-border/10 bg-background/95 backdrop-blur-xl">
          <SheetHeader>
            <SheetTitle>Seu Carrinho</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
                <ShoppingCart className="h-16 w-16 text-muted-foreground/30" />
                <p className="text-lg font-medium text-muted-foreground">Seu carrinho está vazio</p>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Continuar comprando
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id as string} className="flex items-center space-x-4 rounded-xl border border-border/50 bg-card/50 p-4 shadow-sm">
                    <div className="relative h-20 w-20 overflow-hidden rounded-lg">
                      <img
                        src={item.image as string}
                        alt={item.name as string}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <span className="font-medium line-clamp-1">{item.name}</span>
                      <span className="text-sm text-muted-foreground">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </span>
                      <div className="mt-2 flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 rounded-full"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-4 text-center text-sm">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 rounded-full"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-border/50 pt-4">
              <div className="flex items-center justify-between font-medium">
                <span>Total</span>
                <span className="text-xl font-bold text-primary">
                  R$ {total().toFixed(2).replace('.', ',')}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground text-center">
                Finalização será feita de forma segura no WhatsApp.
              </p>
              <div className="mt-4 grid gap-2">
                <Button size="lg" className="w-full rounded-xl" onClick={handleCheckout}>
                  Finalizar Pedido via WhatsApp
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
  )
}
