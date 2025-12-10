'use client'

import { useState } from 'react'
import { createClientSupabaseClient } from '@/lib/supabase'
import { UploadCloud, X, Loader2 } from 'lucide-react'

interface ImageUploadProps {
  value: string | null
  onChange: (url: string) => void
  disabled?: boolean
}

export function ImageUpload({ value, onChange, disabled }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const supabase = createClientSupabaseClient()

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)

    try {
      // 1. Crear nombre único para evitar colisiones
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `${fileName}`

      // 2. Subir a Supabase Storage (Bucket 'products')
      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file)

      if (uploadError) {
        throw uploadError
      }

      // 3. Obtener la URL pública
      const { data } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      // 4. Pasar la URL al formulario padre
      onChange(data.publicUrl)

    } catch (error) {
      console.error('Error subiendo imagen:', error)
      alert('Error al subir la imagen. Asegúrate de haber creado el bucket "products" como PÚBLICO en Supabase.')
    } finally {
      setIsUploading(false)
    }
  }

  // Estado: Si ya hay una imagen cargada, mostramos la preview
  if (value) {
    return (
      <div className="relative w-full h-64 bg-black/50 rounded-lg overflow-hidden border border-gray-700 flex items-center justify-center group">
        <div className="relative w-full h-full">
          {/* Usamos img estándar para evitar problemas de dominios en Next.js por ahora */}
          <img src={value} alt="Product" className="object-contain w-full h-full" />
        </div>
        <button
          onClick={() => onChange('')}
          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg z-10"
          type="button"
          disabled={disabled}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    )
  }

  // Estado: No hay imagen, mostramos el botón de subir
  return (
    <div className="w-full">
      <label className={`
        flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-black/30 
        hover:bg-gray-900/50 transition-colors group
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'border-gray-700 hover:border-voltix-blue'}
      `}>
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-400 group-hover:text-voltix-blue transition-colors">
          {isUploading ? (
            <>
              <Loader2 className="w-10 h-10 mb-3 animate-spin text-voltix-blue" />
              <p className="text-sm">Subiendo a la nube...</p>
            </>
          ) : (
            <>
              <UploadCloud className="w-10 h-10 mb-3 text-gray-500 group-hover:text-voltix-blue" />
              <p className="text-sm font-semibold mb-1">Haz clic para subir imagen</p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG (Max. 2MB)</p>
            </>
          )}
        </div>
        <input 
          type="file" 
          className="hidden" 
          accept="image/*"
          disabled={disabled || isUploading}
          onChange={onUpload}
        />
      </label>
    </div>
  )
}