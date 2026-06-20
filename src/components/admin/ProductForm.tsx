'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Loader2, Image as ImageIcon, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import Link from 'next/link'
import { getCategories, createCategory } from '@/actions/category'
import { getProduct, createProduct, updateProduct } from '@/actions/product'

interface ProductFormProps {
  productId?: string
}

export function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '',
    imageUrls: [] as string[]
  })

  useEffect(() => {
    const fetchData = async () => {
      // Carrega categorias
      const catData = await getCategories()
      if (catData) setCategories(catData)

      // Se for edição, carrega o produto
      if (productId) {
        setLoading(true)
        const prodData = await getProduct(productId)
        
        if (prodData) {
          setFormData({
            name: prodData.name,
            description: prodData.description,
            price: prodData.price.toString(),
            stock: prodData.stock.toString(),
            categoryId: prodData.categoryId,
            imageUrls: prodData.images || []
          })
        }
        setLoading(false)
      }
    }
    fetchData()
  }, [productId])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setLoading(true)

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setFormData(prev => ({ ...prev, imageUrls: [...prev.imageUrls, base64String] }));
      toast.success('Imagem adicionada!');
      setLoading(false);
    };
    reader.onerror = () => {
      toast.error('Erro ao processar imagem');
      setLoading(false);
    };
    reader.readAsDataURL(file);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const productPayload = {
      name: formData.name,
      slug: formData.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      description: formData.description,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      categoryId: formData.categoryId,
      images: formData.imageUrls,
    }

    let error;
    if (productId) {
      const res = await updateProduct(productId, productPayload)
      if (res?.error) error = res.error
    } else {
      const res = await createProduct(productPayload)
      if (res?.error) error = res.error
    }

    if (error) {
      toast.error('Erro ao salvar produto: ' + error)
    } else {
      toast.success(productId ? 'Produto atualizado!' : 'Produto criado com sucesso!')
      router.push('/dashboard/products')
      router.refresh()
    }
    setLoading(false)
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/products">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">{productId ? 'Editar Produto' : 'Novo Produto'}</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Nome do Produto</label>
            <Input 
              required
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Ex: iPhone 15 Pro Max"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Descrição Detalhada</label>
            <Textarea 
              required
              rows={6}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              placeholder="Descreva as características do produto..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Preço (R$)</label>
              <Input 
                required
                type="number"
                step="0.01"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Estoque Inicial</label>
              <Input 
                required
                type="number"
                value={formData.stock}
                onChange={e => setFormData({...formData, stock: e.target.value})}
                placeholder="0"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-xl border border-border/50 bg-card/50 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Categoria</label>
              <div className="flex gap-2">
                <select 
                  className="flex-1 h-10 px-3 rounded-md border border-input bg-background text-sm"
                  value={formData.categoryId}
                  onChange={e => setFormData({...formData, categoryId: e.target.value})}
                  required
                >
                  <option value="">Escolha...</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Seção de Nova Categoria */}
              <div className="pt-2 mt-2 border-t border-border/50">
                <p className="text-[10px] text-muted-foreground mb-2 uppercase font-bold tracking-wider">Ou crie uma nova:</p>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Nome da categoria" 
                    className="h-8 text-xs"
                    id="new-category-input"
                  />
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="h-8 px-2 text-xs"
                    onClick={async () => {
                      const input = document.getElementById('new-category-input') as HTMLInputElement;
                      const name = input.value.trim();
                      if (!name) return;
                      
                      setLoading(true);
                      const res = await createCategory(name);
                      
                      if (res?.error) {
                        toast.error('Erro ao criar categoria');
                      } else if (res?.data) {
                        toast.success('Categoria criada!');
                        setCategories([...categories, res.data]);
                        setFormData({...formData, categoryId: res.data.id});
                        input.value = '';
                      }
                      setLoading(false);
                    }}
                  >
                    <Plus className="h-3 w-3 mr-1" /> Criar
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Galeria de Fotos (Até 4)</label>
              <div className="grid grid-cols-2 gap-4 mb-4">
                {formData.imageUrls.map((url, index) => (
                  <div key={index} className="relative aspect-square rounded-lg bg-muted border overflow-hidden group">
                    <img src={url} className="w-full h-full object-cover" alt={`Preview ${index}`} />
                    <button 
                      type="button"
                      onClick={() => {
                        const newImages = [...formData.imageUrls];
                        newImages.splice(index, 1);
                        setFormData({...formData, imageUrls: newImages});
                      }}
                      className="absolute top-1 right-1 bg-destructive text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {formData.imageUrls.length < 4 && (
                  <label className="aspect-square rounded-lg border-2 border-dashed border-border/50 flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors">
                    <Plus className="h-6 w-6 text-muted-foreground" />
                    <span className="text-[10px] mt-1 text-muted-foreground">Adicionar</span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
                  </label>
                )}
              </div>
              
              <div className="space-y-2">
                <p className="text-[10px] text-muted-foreground italic">Ou cole uma URL externa abaixo:</p>
                <div className="flex gap-2">
                  <Input 
                    placeholder="https://..." 
                    className="h-8 text-xs"
                    id="external-url-input"
                  />
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="h-8 px-2 text-xs"
                    onClick={() => {
                      const input = document.getElementById('external-url-input') as HTMLInputElement;
                      if (input.value && formData.imageUrls.length < 4) {
                        setFormData({...formData, imageUrls: [...formData.imageUrls, input.value]});
                        input.value = '';
                      }
                    }}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full gap-2" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {productId ? 'Salvar Alterações' : 'Criar Produto'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
