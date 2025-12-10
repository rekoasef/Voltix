import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, Truck, Shield, Star, Package } from 'lucide-react'
import { AddToCartButton } from '@/components/product/add-to-cart-button'

// Generar metadatos dinámicos para SEO (Título de la pestaña)
export async function generateMetadata({ params }: { params: { id: string } }) {
  const supabase = createServerComponentClient({ cookies })
  const { data: product } = await supabase.from('products').select('name').eq('id', params.id).single()
  
  return {
    title: product ? `${product.name} | VOLTIX` : 'Producto no encontrado',
  }
}

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = createServerComponentClient({ cookies })

  // Buscar producto en DB
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!product) {
    notFound() // Muestra la página 404 de Next.js si no existe
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Volver */}
        <Link href="/" className="inline-flex items-center text-gray-400 hover:text-voltix-blue mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" /> Volver al catálogo
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* --- COLUMNA IZQUIERDA: IMAGEN --- */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-voltix-dark rounded-3xl border border-gray-800 overflow-hidden flex items-center justify-center group">
              {product.image_url ? (
                <img 
                  src={product.image_url} 
                  alt={product.name} 
                  className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-500" 
                />
              ) : (
                <div className="text-gray-600 flex flex-col items-center">
                  <Package className="w-20 h-20 mb-2 opacity-20" />
                  <span>Sin imagen disponible</span>
                </div>
              )}
              
              {/* Etiqueta de Stock */}
              {product.stock > 0 ? (
                <div className="absolute top-6 left-6 bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-bold border border-green-500/20 backdrop-blur-md">
                  En Stock ({product.stock} un.)
                </div>
              ) : (
                <div className="absolute top-6 left-6 bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-xs font-bold border border-red-500/20 backdrop-blur-md">
                  Agotado
                </div>
              )}
            </div>
          </div>

          {/* --- COLUMNA DERECHA: INFO --- */}
          <div>
            <div className="mb-2">
              <span className="text-voltix-blue font-bold tracking-wider uppercase text-sm">
                {product.category || 'Tecnología'}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white leading-tight">
              {product.name}
            </h1>

            {/* Rating Simulado (Fase 7 agregaremos reviews reales) */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-voltix-accent">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-gray-500">(4.9 de 5 basado en reviews)</span>
            </div>

            <div className="text-4xl font-bold text-white mb-8 flex items-baseline gap-2">
              ${product.price.toFixed(2)}
              <span className="text-lg text-gray-500 font-normal line-through opacity-50">
                ${(product.price * 1.2).toFixed(2)}
              </span>
            </div>

            <div className="prose prose-invert prose-sm text-gray-400 mb-8 max-w-none">
              <p>{product.description || "Sin descripción detallada disponible para este producto."}</p>
            </div>

            {/* Acciones */}
            <div className="space-y-4 border-t border-gray-800 pt-8">
              <AddToCartButton product={product} />
              
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-voltix-blue">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span>Envío gratis comprando mas de $50.000</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-voltix-blue">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span>Garantía de 12 meses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}