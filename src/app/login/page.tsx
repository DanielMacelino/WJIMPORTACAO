'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { Lock, Mail, PackageSearch, User } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()
  const ADMIN_EMAILS = ['danielmarcelinomunizfreitas@gmail.com', 'admin@wjimportados.com']

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (isRegistering) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          }
        }
      })

      if (error) {
        toast.error(error.message || 'Erro ao cadastrar.')
        setLoading(false)
        return
      }

      // Tenta criar o perfil na tabela User manualmente (caso o trigger falhe)
      if (data.user) {
        await supabase.from('User').insert([
          { 
            id: data.user.id, 
            email: email, 
            name: name, 
            role: 'CUSTOMER' 
          }
        ])
      }

      toast.success('Cadastro realizado com sucesso!')
      setIsRegistering(false)
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.error('ERRO DE LOGIN DETALHADO:', error.message, error.status)
        toast.error(`Falha no login: ${error.message}`)
        setLoading(false)
        return
      }

      toast.success('Login realizado com sucesso!')
      
      const isAdmin = ADMIN_EMAILS.includes(data.user?.email || '')
      
      setTimeout(() => {
        window.location.href = isAdmin ? '/dashboard' : '/'
      }, 500)
    }
    setLoading(false)
  }

  // Se o usuário já estiver logado, redireciona direto
  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const isAdmin = ADMIN_EMAILS.includes(user.email || '')
        router.push(isAdmin ? '/dashboard' : '/')
      }
    }
    checkUser()
  }, [router, supabase.auth])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-8 rounded-2xl border border-border/50 bg-card/40 backdrop-blur-xl p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center space-y-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground mb-4 shadow-lg shadow-primary/20">
            <PackageSearch className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isRegistering ? 'Criar Nova Conta' : 'Acesso Restrito'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isRegistering 
              ? 'Preencha os dados abaixo para se cadastrar.' 
              : 'Entre com suas credenciais para acessar o painel.'
            }
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {isRegistering && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Seu Nome Completo"
                      className="pl-10 h-12 bg-background/50 backdrop-blur-sm"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required={isRegistering}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  className="pl-10 h-12 bg-background/50 backdrop-blur-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 h-12 bg-background/50 backdrop-blur-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 rounded-xl text-md"
            disabled={loading}
          >
            {loading 
              ? (isRegistering ? 'Cadastrando...' : 'Acessando...') 
              : (isRegistering ? 'Criar Conta' : 'Entrar no Painel')
            }
          </Button>
        </form>

        <div className="flex flex-col space-y-4 text-center">
          <button
            type="button"
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            {isRegistering 
              ? 'Já tem uma conta? Entre aqui' 
              : 'Não tem uma conta? Cadastre-se agora'
            }
          </button>
          
          <Link href="/" className="text-sm text-primary hover:underline underline-offset-4">
            Voltar para a loja
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
