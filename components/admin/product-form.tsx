'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { createClientSupabaseClient } from '@/lib/supabase'
import { productSchema, type ProductSchema } from '@/lib/validations/product'
import { Loader2, Save, X, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { ImageUpload } from '@/components/admin/image-upload'
import { Product } from '@/types' // Asegúrate de tener este tipo definido en types/index.ts

interface ProductFormProps {
  initialData?: Product | null
}

export function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter()
  const supabase = createClientSupabaseClient()
  const [serverError, setServerError] = useState<string | null>(null)

  const title = initialData ? 'Editar Producto' : 'Nuevo Producto'
  const action = initialData ? 'Guardar Cambios' : 'Crear Producto'

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProductSchema>({
    resolver: zodResolver(productSchema),
    defaultValues: initialData ? {
      name: initialData.name,
      description: initialData.description || '',
      price: initialData.price,
      stock: initialData.stock,
      category: initialData.category || '',
      image_url: initialData.image_url || '',
    } : {
      stock: 0,
      price: 0,
      category: '',
      image_url: '',
    }
  })

  const imageUrl = watch('image_url')

  const onSubmit = async (data: ProductSchema) => {
    setServerError(null)

    try {
      if (initialData) {
        // --- MODO EDICIÓN: ACTUALIZAR ---
        const { error } = await supabase
          .from('products')
          .update({
            name: data.name,
            description: data.description,
            price: data.price,
            stock: data.stock,
            category: data.category,
            image_url: data.image_url || null,
          })
          .eq('id', initialData.id)

        if (error) throw error
      } else {
        // --- MODO CREACIÓN: INSERTAR ---
        const { error } = await supabase
          .from('products')
          .insert({
            name: data.name,
            description: data.description,
            price: data.price,
            stock: data.stock,
            category: data.category,
            image_url: data.image_url || null,
          })

        if (error) throw error
      }

      router.refresh()
      router.push('/admin/products')
      
    } catch (error: any) {
      setServerError(error.message)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-heading text-white">{title}</h1>
        <p className="text-gray-400 mt-1">Completa los detalles del producto.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
        <div className="bg-voltix-dark border border-gray-800 rounded-xl p-6 space-y-6">
          
          {/* Nombre */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Nombre del Producto</label>
            <input
              {...register('name')}
              className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 px-4 text-white focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue focus:outline-none transition-all"
              placeholder="Ej: Laptop Gamer X1"
            />
            {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
          </div>

          {/* Descripción */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Descripción</label>
            <textarea
              {...register('description')}
              rows={4}
              className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 px-4 text-white focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue focus:outline-none transition-all resize-none"
              placeholder="Detalles técnicos, características..."
            />
          </div>

          {/* Componente de Imagen */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Imagen del Producto</label>
            <div className="mt-2">
              <ImageUpload 
                value={imageUrl || null} 
                onChange={(url) => setValue('image_url', url, { shouldValidate: true })}
                disabled={isSubmitting}
              />
            </div>
            {errors.image_url && <p className="text-red-500 text-xs">{errors.image_url.message}</p>}
          </div>

          {/* Precio y Stock */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Precio ($)</label>
              <input
                {...register('price')}
                type="number"
                step="0.01"
                className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 px-4 text-white focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue focus:outline-none transition-all"
              />
              {errors.price && <p className="text-red-500 text-xs">{errors.price.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Stock Inicial</label>
              <input
                {...register('stock')}
                type="number"
                className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 px-4 text-white focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue focus:outline-none transition-all"
              />
              {errors.stock && <p className="text-red-500 text-xs">{errors.stock.message}</p>}
            </div>
          </div>

          {/* Categoría */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Categoría</label>
            <select
              {...register('category')}
              className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 px-4 text-white focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue focus:outline-none transition-all appearance-none"
            >
              <option value="">Seleccionar categoría...</option>
              <option value="Notebooks">Notebooks</option>
              <option value="Celulares">Celulares</option>
              <option value="Periféricos">Periféricos</option>
              <option value="Smartwatches">Smartwatches</option>
              <option value="Audio">Audio</option>
            </select>
            {errors.category && <p className="text-red-500 text-xs">{errors.category.message}</p>}
          </div>
        </div>

        {serverError && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {serverError}
          </div>
        )}

        <div className="flex items-center gap-4">
          <Link
            href="/admin/products"
            className="px-6 py-3 rounded-lg border border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-2 font-medium"
          >
            <X className="w-5 h-5" /> Cancelar
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-voltix-blue hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(20,123,255,0.3)] hover:shadow-[0_0_20px_rgba(20,123,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" /> {action}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}