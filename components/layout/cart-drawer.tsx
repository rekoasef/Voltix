'use client'

import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect } from 'react'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, cartTotal } = useCart()

  // Bloquear el scroll del body cuando el carrito está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Overlay Oscuro (Fondo) */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Panel Deslizante */}
      <div className="relative w-full max-w-md h-full bg-[#0F0F0F] border-l border-gray-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* --- Header --- */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold font-heading text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-voltix-blue" />
            Tu Carrito
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* --- Lista de Productos --- */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
              <ShoppingBag className="w-16 h-16" />
              <p className="text-lg font-medium">Tu carrito está vacío</p>
              <button 
                onClick={onClose}
                className="text-voltix-blue hover:underline text-sm"
              >
                Seguir navegando
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 animate-in fade-in slide-in-from-bottom-2">
                {/* Imagen Miniatura */}
                <div className="w-20 h-20 bg-gray-900 rounded-lg border border-gray-800 flex items-center justify-center shrink-0 p-2">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-contain" />
                  ) : (
                    <div className="w-full h-full bg-gray-800 rounded" />
                  )}
                </div>

                {/* Info y Controles */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-2">{item.name}</h3>
                    <p className="text-xs text-gray-400 mt-1">{item.category}</p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-gray-900 rounded-lg p-1 border border-gray-800">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-800 rounded text-gray-400 hover:text-white"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-800 rounded text-gray-400 hover:text-white"
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-bold text-voltix-blue">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* --- Footer (Total y Checkout) --- */}
        {items.length > 0 && (
          <div className="p-6 border-t border-gray-800 bg-[#0F0F0F]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Total estimado</span>
              <span className="text-2xl font-bold font-heading text-white">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            
            <Link 
              href="/checkout" 
              onClick={onClose}
              className="w-full py-4 bg-voltix-blue hover:bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(20,123,255,0.4)]"
            >
              Iniciar Compra <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}