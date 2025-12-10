'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { Product } from '@/types'
import { toast } from 'sonner' // Opcional: Para notificaciones bonitas, o usamos alert/console por ahora

// Extendemos el tipo Product para incluir la cantidad en el carrito
export interface CartItem extends Product {
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // 1. Cargar carrito desde LocalStorage al iniciar
  useEffect(() => {
    const savedCart = localStorage.getItem('voltix-cart')
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (e) {
        console.error('Error parseando carrito:', e)
      }
    }
    setIsLoaded(true)
  }, [])

  // 2. Guardar en LocalStorage cada vez que cambia
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('voltix-cart', JSON.stringify(items))
    }
  }, [items, isLoaded])

  // --- ACCIONES ---

  const addItem = (product: Product) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)
      
      if (existingItem) {
        // Si ya existe, aumentamos cantidad (máximo el stock disponible)
        if (existingItem.quantity >= product.stock) {
          // Aquí podríamos mostrar un toast de error "Sin stock suficiente"
          return currentItems
        }
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      // Si es nuevo, lo agregamos con cantidad 1
      return [...currentItems, { ...product, quantity: 1 }]
    })
  }

  const removeItem = (id: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id === id) {
          // Validar contra stock y mínimos
          const newQuantity = Math.max(1, Math.min(quantity, item.stock))
          return { ...item, quantity: newQuantity }
        }
        return item
      })
    )
  }

  const clearCart = () => {
    setItems([])
  }

  // --- DATOS DERIVADOS ---
  const cartCount = items.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = items.reduce((total, item) => total + (item.price * item.quantity), 0)

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  )
}

// Hook personalizado para usar el carrito fácilmente
export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart debe usarse dentro de un CartProvider')
  }
  return context
}