'use client'

import { useCart } from '@/context/cart-context'
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ChevronLeft, PackageSearch } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeItem, updateQuantity, cartTotal } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-20 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-voltix-dark rounded-full flex items-center justify-center mb-6 animate-in zoom-in">
          <ShoppingBag className="w-10 h-10 text-gray-500" />
        </div>
        <h1 className="text-3xl font-bold mb-2 font-heading">Tu carrito está vacío</h1>
        <p className="text-gray-400 mb-8 max-w-md text-center">
          Parece que aún no has agregado productos. Explora nuestro catálogo para encontrar lo mejor en tecnología.
        </p>
        <Link 
          href="/" 
          className="bg-voltix-blue hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-[0_0_20px_rgba(20,123,255,0.3)] hover:shadow-[0_0_30px_rgba(20,123,255,0.5)]"
        >
          Volver al Catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag className="w-8 h-8 text-voltix-blue" />
          <h1 className="text-4xl font-bold font-heading">Tu Carrito</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* --- LISTA DE PRODUCTOS --- */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-[#0F0F0F] border border-gray-800 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 group hover:border-gray-700 transition-all">
                
                {/* Imagen */}
                <div className="w-24 h-24 bg-black rounded-xl border border-gray-800 flex items-center justify-center shrink-0 p-2 overflow-hidden">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                  ) : (
                    <PackageSearch className="w-8 h-8 text-gray-700" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 text-center sm:text-left w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                      <p className="text-sm text-voltix-blue font-semibold">{item.category}</p>
                    </div>
                    {/* Precio Móvil Oculto / Desktop Visible */}
                    <div className="hidden sm:block text-right">
                       <div className="text-xl font-bold text-white">${(item.price * item.quantity).toFixed(2)}</div>
                       <div className="text-xs text-gray-500">${item.price} c/u</div>
                    </div>
                  </div>

                  {/* Controles (Fila inferior) */}
                  <div className="flex items-center justify-between mt-4">
                    
                    {/* Selector de Cantidad */}
                    <div className="flex items-center gap-3 bg-black rounded-lg p-1 border border-gray-800">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded text-gray-400 hover:text-white transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded text-gray-400 hover:text-white transition-colors"
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Precio (Móvil) + Eliminar */}
                    <div className="flex items-center gap-4">
                      <span className="sm:hidden font-bold text-white text-lg">${(item.price * item.quantity).toFixed(2)}</span>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            ))}
            
            <Link href="/" className="inline-flex items-center text-gray-400 hover:text-voltix-blue mt-6 transition-colors">
              <ChevronLeft className="w-4 h-4 mr-1" /> Seguir comprando
            </Link>
          </div>

          {/* --- RESUMEN DE PEDIDO (Sticky) --- */}
          <div className="lg:col-span-1">
            <div className="bg-[#0F0F0F] border border-gray-800 rounded-2xl p-6 sticky top-28">
              <h2 className="text-xl font-bold mb-6 font-heading">Resumen del Pedido</h2>
              
              <div className="space-y-4 mb-6 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Subtotal ({items.reduce((acc, item) => acc + item.quantity, 0)} productos)</span>
                  <span className="text-white font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Envío</span>
                  <span className="text-green-500 font-medium font-bold">Gratis</span>
                </div>
                <div className="border-t border-gray-800 pt-4 flex justify-between text-base">
                  <span className="text-white font-bold">Total Final</span>
                  <span className="text-2xl font-bold text-voltix-blue">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <Link 
                href="/checkout"
                className="w-full py-4 bg-voltix-blue hover:bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(20,123,255,0.3)] hover:shadow-[0_0_30px_rgba(20,123,255,0.5)] transform active:scale-95"
              >
                Continuar al Pago <ArrowRight className="w-5 h-5" />
              </Link>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                <span className="bg-gray-800 px-2 py-1 rounded">SSL Seguro</span>
                <span className="bg-gray-800 px-2 py-1 rounded">Garantía Oficial</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}