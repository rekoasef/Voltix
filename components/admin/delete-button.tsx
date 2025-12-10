'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClientSupabaseClient } from '@/lib/supabase'
import { Trash2, Loader2 } from 'lucide-react'

interface DeleteButtonProps {
  productId: string
}

export function DeleteButton({ productId }: DeleteButtonProps) {
  const router = useRouter()
  const supabase = createClientSupabaseClient()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    // Confirmación simple del navegador
    const confirmed = window.confirm('¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer.')
    
    if (!confirmed) return

    setIsDeleting(true)

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId)

      if (error) {
        throw error
      }

      // Recargar la página para actualizar la lista
      router.refresh()
    } catch (error) {
      console.error('Error al eliminar:', error)
      alert('Error al eliminar el producto.')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="p-2 hover:bg-red-500 hover:text-white rounded-lg text-gray-400 transition-colors disabled:opacity-50"
      title="Eliminar producto"
    >
      {isDeleting ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Trash2 className="w-4 h-4" />
      )}
    </button>
  )
}