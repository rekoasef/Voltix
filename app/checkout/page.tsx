'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, CreditCard, MapPin, Truck, Loader2, Lock, ShoppingBag, AlertCircle } from 'lucide-react'
import Link from 'next/link'

// Definición de tipos
interface CartItem {
  id: string
  title: string
  price: number
  quantity: number
  image?: string
  image_url?: string 
  name?: string      
}

export default function CheckoutPage() {
  const router = useRouter()
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    province: ''
  })

  useEffect(() => {
    const storedCart = localStorage.getItem('cart')
    if (storedCart) {
      try {
        setItems(JSON.parse(storedCart))
      } catch (e) {
        console.error("Error al leer el carrito", e)
      }
    } else {
      setItems([
        { id: '1', title: 'Producto Demo', name: 'Producto Demo', price: 1500, quantity: 1 }
      ])
    }
  }, [])

  const cartTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // 1. Validaciones
      if (!formData.address || !formData.city || !formData.name || !formData.email) {
        throw new Error('Por favor completa todos los campos de envío.')
      }

      // 2. Preparamos los items para que vayan LIMPIOS a la API
      // Mercado Pago es estricto: unit_price debe ser número
      const cleanItems = items.map(item => ({
        id: item.id,
        title: item.title || item.name || "Producto sin nombre",
        quantity: Number(item.quantity),
        unit_price: Number(item.price), // Aseguramos que sea número
        currency_id: 'ARS', // Moneda explicita
        picture_url: item.image_url || item.image // Mapeamos a picture_url que es lo que usa MP
      }))

      console.log("Enviando a API:", { items: cleanItems, payer: formData })

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cleanItems,
          payer: formData,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        // Log detallado para que puedas ver el error real en la consola del navegador
        console.error("❌ Error API Respuesta:", JSON.stringify(data, null, 2))
        
        const errorMessage = data.message || data.error || 'Error desconocido del servidor'
        throw new Error(typeof errorMessage === 'object' ? JSON.stringify(errorMessage) : errorMessage)
      }

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('No se recibió la URL de pago')
      }

    } catch (err: any) {
      console.error('❌ Error Checkout Catch:', err)
      setError(err.message || 'Ocurrió un error al procesar el pago.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-500">
                <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
                <span>/</span>
                <span className="text-blue-500 font-bold">Checkout</span>
            </div>
        </div>

        {error && (
          <div className="mb-8 bg-red-900/20 border border-red-500/50 p-4 rounded-xl flex flex-col gap-2">
            <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                <div>
                <h3 className="text-red-400 font-bold text-sm">Error al procesar el pago</h3>
                <p className="text-red-200 text-sm mt-1">{error}</p>
                </div>
            </div>
            {error.includes("UNAUTHORIZED") && (
                <div className="ml-8 mt-2 p-2 bg-red-950/50 rounded border border-red-500/20 text-xs font-mono text-red-300">
                  <strong>POSIBLE SOLUCIÓN:</strong><br/>
                  Estás intentando pagar con el mismo email que tu cuenta de Mercado Pago.<br/>
                  1. Usa un email diferente en el formulario (ej: test_user@test.com).<br/>
                  2. O usa una ventana de incógnito.
                </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          <div>
            <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-blue-500" />
                <h2 className="text-2xl font-bold">Datos de Envío</h2>
            </div>
            
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Nombre Completo</label>
                        <input 
                            name="name"
                            required
                            type="text" 
                            placeholder="Juan Pérez"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full bg-[#0F0F0F] border border-gray-800 rounded-lg py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Email</label>
                        <input 
                            name="email"
                            required
                            type="email" 
                            placeholder="juan@ejemplo.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-[#0F0F0F] border border-gray-800 rounded-lg py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Dirección de Entrega</label>
                    <input 
                        name="address"
                        required
                        type="text" 
                        placeholder="Av. Siempre Viva 123"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full bg-[#0F0F0F] border border-gray-800 rounded-lg py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                    />
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-1 space-y-2">
                        <label className="text-sm font-medium text-gray-300">Ciudad</label>
                        <input 
                            name="city"
                            required
                            type="text" 
                            value={formData.city}
                            onChange={handleInputChange}
                            className="w-full bg-[#0F0F0F] border border-gray-800 rounded-lg py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                        />
                    </div>
                    <div className="col-span-1 space-y-2">
                        <label className="text-sm font-medium text-gray-300">C. Postal</label>
                        <input 
                            name="zip"
                            required
                            type="text" 
                            value={formData.zip}
                            onChange={handleInputChange}
                            className="w-full bg-[#0F0F0F] border border-gray-800 rounded-lg py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                        />
                    </div>
                     <div className="col-span-1 space-y-2">
                        <label className="text-sm font-medium text-gray-300">Provincia</label>
                        <select 
                            name="province"
                            value={formData.province}
                            onChange={handleInputChange}
                            className="w-full bg-[#0F0F0F] border border-gray-800 rounded-lg py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all appearance-none"
                        >
                            <option value="">Elegir...</option>
                            <option value="BA">Bs. As.</option>
                            <option value="CABA">CABA</option>
                            <option value="CBA">Córdoba</option>
                            <option value="SF">Santa Fe</option>
                            <option value="MZA">Mendoza</option>
                            <option value="OTRA">Otra</option>
                        </select>
                    </div>
                </div>

                <div className="bg-blue-900/10 border border-blue-500/20 p-4 rounded-xl flex items-start gap-3">
                    <Truck className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div className="text-sm">
                        <p className="font-bold text-white">Envío Estándar Gratuito</p>
                        <p className="text-gray-400">Entrega estimada: 3-5 días hábiles</p>
                    </div>
                </div>
            </form>
          </div>

          <div>
            <div className="bg-[#0F0F0F] border border-gray-800 rounded-2xl p-6 lg:p-8 sticky top-28">
                <h3 className="text-xl font-bold mb-6">Tu Pedido</h3>
                
                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {items.length === 0 ? (
                        <p className="text-gray-500 text-sm text-center py-4">Tu carrito está vacío</p>
                    ) : (
                        items.map((item, index) => (
                            <div key={`${item.id}-${index}`} className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-black rounded border border-gray-800 flex items-center justify-center p-1 overflow-hidden">
                                    {(item.image_url || item.image) ? (
                                        <img src={item.image_url || item.image} alt={item.title || item.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <ShoppingBag className="w-6 h-6 text-gray-600" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-white line-clamp-1">{item.title || item.name}</p>
                                    <p className="text-xs text-gray-500">Cant: {item.quantity}</p>
                                </div>
                                <div className="text-sm font-bold text-white">
                                    ${(item.price * item.quantity).toLocaleString('es-AR')}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t border-gray-800 my-6"></div>

                <div className="space-y-3 text-sm mb-8">
                    <div className="flex justify-between text-gray-400">
                        <span>Subtotal</span>
                        <span>${cartTotal.toLocaleString('es-AR')}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                        <span>Envío</span>
                        <span className="text-green-500 font-bold">Gratis</span>
                    </div>
                    <div className="flex justify-between text-white text-lg font-bold pt-3 border-t border-gray-800">
                        <span>Total a Pagar</span>
                        <span className="text-blue-500">${cartTotal.toLocaleString('es-AR')}</span>
                    </div>
                </div>

                <button 
                    type="submit"
                    form="checkout-form"
                    disabled={isLoading || items.length === 0}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" /> Procesando...
                        </>
                    ) : (
                        <>
                            Pagar con Mercado Pago <ArrowRight className="w-5 h-5" />
                        </>
                    )}
                </button>

                <div className="mt-6 flex flex-col gap-2 text-center">
                    <div className="flex items-center justify-center gap-2 text-gray-500 text-xs">
                        <Lock className="w-3 h-3" />
                        <span>Pago 100% seguro y encriptado</span>
                    </div>
                    <div className="flex justify-center gap-3 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        <CreditCard className="w-6 h-6" />
                        <span className="text-xs self-center">VISA</span>
                        <span className="text-xs self-center">Mastercard</span>
                    </div>
                </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}