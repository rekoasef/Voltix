'use client'

import { useState, useEffect } from 'react'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import Link from 'next/link' // <--- Usamos Link en vez de botón

export function CartWidget() {
  const { cartCount } = useCart()
  const [mounted, setMounted] = useState(false)

  // Evitar error de hidratación
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="relative text-gray-300 hover:text-voltix-accent transition-colors">
        <ShoppingCart className="w-6 h-6" />
      </div>
    )
  }

  return (
    <Link 
      href="/cart" // <--- Navegación directa a la página dedicada
      className="relative text-gray-300 hover:text-voltix-accent transition-colors"
    >
      <ShoppingCart className="w-6 h-6" />
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-voltix-blue text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white animate-in zoom-in">
          {cartCount}
        </span>
      )}
    </Link>
  )
}