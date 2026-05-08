'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ShoppingBag, Check, Plus, Minus } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  price: number
  image: string
  description?: string
}

export function AddToCartDialog({ product }: { product: Product }) {
  const { items, addItem, updateQuantity } = useCartStore()
  const [open, setOpen] = useState(false)

  const cartItem = items.find((i) => i.id === product.id)
  const isInCart = !!cartItem

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className="rounded-full h-10 w-10 flex items-center justify-center border border-border/50 bg-background hover:bg-muted transition-transform active:scale-95"
      >
        {isInCart ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <ShoppingBag className="h-4 w-4" />
        )}
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur-xl border-border/50">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {isInCart ? 'Item já está no carrinho' : 'Adicionar ao Carrinho'}
          </DialogTitle>
          <DialogDescription>
            {isInCart 
              ? 'Você já possui este item no carrinho. Deseja alterar a quantidade?' 
              : 'Deseja adicionar este item ao seu pedido?'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center space-x-4 py-4">
          <div className="relative h-24 w-24 overflow-hidden rounded-xl border border-border/50">
            <img
              src={product.image}
              alt={product.name}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-lg">{product.name}</h4>
            <p className="text-primary font-medium">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </p>
            
            {isInCart && cartItem && (
              <div className="mt-4 flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-6 text-center font-medium">{cartItem.quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2 sm:justify-between w-full">
          {!isInCart ? (
            <>
              <Button variant="outline" className="w-full sm:w-1/2" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button 
                className="w-full sm:w-1/2" 
                onClick={() => {
                  addItem(product)
                  setOpen(false)
                }}
              >
                Adicionar Produto
              </Button>
            </>
          ) : (
            <Button className="w-full" onClick={() => setOpen(false)}>
              Concluir
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
