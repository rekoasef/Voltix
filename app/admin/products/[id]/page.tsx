import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { ProductForm } from '@/components/admin/product-form'
import { redirect } from 'next/navigation'

// Definimos que esta página recibe parámetros (el ID)
export default async function EditProductPage({ params }: { params: { id: string } }) {
  const supabase = createServerComponentClient({ cookies })

  // Buscamos el producto por ID
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', params.id)
    .single()

  // Si no existe, redirigimos a la lista
  if (!product) {
    redirect('/admin/products')
  }

  // Renderizamos el formulario pasándole los datos iniciales
  return (
    <div className="space-y-6">
      <ProductForm initialData={product} />
    </div>
  )
}