import { CartItem } from '../store/cartStore'

interface CheckoutData {
  name: string
  email: string
  address: {
    street: string
    number: string
    complement?: string
    neighborhood: string
    city: string
    state: string
    zipCode: string
  }
}

export function generateWhatsAppMessage(cartItems: CartItem[], data: CheckoutData, total: number) {
  let message = `Olá, gostaria de confirmar meu pedido.\n\n`
  message += `*Nome:* ${data.name}\n`
  message += `*Email:* ${data.email}\n\n`
  
  message += `*Produtos:*\n`
  cartItems.forEach(item => {
    message += `- ${item.name} (${item.quantity}x)\n`
  })
  
  message += `\n*Total:* R$ ${total.toFixed(2).replace('.', ',')}\n\n`
  
  message += `*Endereço:*\n`
  message += `${data.address.street}, ${data.address.number}`
  if (data.address.complement) {
    message += ` - ${data.address.complement}`
  }
  message += `\n${data.address.neighborhood}, ${data.address.city} - ${data.address.state}\n`
  message += `CEP: ${data.address.zipCode}\n`

  return encodeURIComponent(message)
}

export function getWhatsAppLink(message: string, phone: string = '5511999999999') {
  return `https://wa.me/${phone}?text=${message}`
}
