'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Truck, Clock, Award, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: "Os produtos são originais?",
    answer: "Sim! Na WJ Importados, trabalhamos exclusivamente com produtos 100% originais. Nossa reputação é construída sobre a confiança e a qualidade de cada item que sai de nossa loja."
  },
  {
    question: "Qual o prazo de entrega?",
    answer: "Como nossos produtos vêm diretamente de distribuidores parceiros, o prazo médio de entrega para todo o Brasil varia de 7 a 15 dias úteis, dependendo da sua região."
  },
  {
    question: "Quais as formas de pagamento?",
    answer: "Aceitamos PIX (com desconto especial), Cartão de Crédito e Boleto. O fechamento do pedido e a escolha da forma de pagamento são feitos de forma segura via nosso atendimento oficial no WhatsApp."
  },
  {
    question: "Como acompanho meu pedido?",
    answer: "Assim que seu pedido for postado, você receberá o código de rastreamento diretamente no seu WhatsApp para acompanhar cada passo até a sua casa."
  }
]

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <div className="container px-4 mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            Sua Conexão com o <br />
            <span className="text-primary italic">Melhor do Mundo</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-muted-foreground text-lg"
          >
            A WJ Importados nasceu da paixão por tecnologia e exclusividade. 
            Trazemos diretamente do Paraguai o que há de mais moderno, 
            garantindo o melhor preço e a confiança que você merece.
          </motion.p>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20 bg-secondary/20">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "100% Original", desc: "Procedência garantida em todos os itens." },
              { icon: Clock, title: "Agilidade", desc: "Processamento rápido do seu pedido." },
              { icon: Award, title: "Qualidade Premium", desc: "Apenas as melhores marcas mundiais." },
              { icon: Truck, title: "Envio Seguro", desc: "Embalagem reforçada e rastreio total." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-card border border-border/50 text-center space-y-4 shadow-xl shadow-primary/5"
              >
                <div className="inline-flex p-3 rounded-2xl bg-primary/10 text-primary mb-2">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Dúvidas Frequentes</h2>
            <p className="text-muted-foreground">Tudo o que você precisa saber para comprar com segurança.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="rounded-2xl border border-border/50 bg-card overflow-hidden transition-all duration-300"
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-bold">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container px-4 mx-auto mt-10">
        <div className="p-12 rounded-[3rem] bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-center space-y-6 shadow-2xl shadow-primary/20">
          <h2 className="text-3xl md:text-5xl font-black">Pronto para sua nova conquista?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
            Nossa equipe está pronta para te atender e tirar todas as suas dúvidas agora mesmo.
          </p>
          <a 
            href="https://wa.me/55XXXXXXXXXXX" 
            target="_blank"
            className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-lg font-bold text-primary hover:bg-white/90 transition-all scale-105 active:scale-100 shadow-xl"
          >
            Falar com Atendente
          </a>
        </div>
      </section>
    </div>
  )
}
