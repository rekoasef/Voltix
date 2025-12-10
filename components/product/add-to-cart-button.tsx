'use client'

import { useState } from 'react'
import { ShoppingCart, Check, AlertCircle } from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/context/cart-context' // <--- Hook del carrito
import { toast } from 'sonner' // <--- Notificaciones

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart() // <--- Extraemos la función
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    // 1. Agregar al estado global
    addItem(product)
    
    // 2. Notificación Toast
    toast.success('Producto agregado al carrito', {
      description: `${product.name} se sumó a tu pedido.`,
      duration: 2000,
    })
    
    // 3. Feedback visual en el botón
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  // Estado: Sin Stock
  if (product.stock <= 0) {
    return (
      <button disabled className="w-full py-4 bg-gray-800 text-gray-400 font-bold rounded-xl cursor-not-allowed flex items-center justify-center gap-2">
        <AlertCircle className="w-5 h-5" /> Sin Stock
      </button>
    )
  }

  // Estado: Activo
  return (
    <button
      onClick={handleAddToCart}
      className={`w-full py-4 font-bold rounded-xl flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
        isAdded 
          ? 'bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]' 
          : 'bg-voltix-blue hover:bg-blue-600 text-white shadow-[0_0_20px_rgba(20,123,255,0.4)] hover:shadow-[0_0_30px_rgba(20,123,255,0.6)]'
      }`}
    >
      {isAdded ? (
        <>
          <Check className="w-5 h-5" /> Agregado
        </>
      ) : (
        <>
          <ShoppingCart className="w-5 h-5" /> Agregar al Carrito
        </>
      )}
    </button>
  )
}