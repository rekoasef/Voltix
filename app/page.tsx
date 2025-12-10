import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { Zap, ChevronRight, Truck, ShieldCheck, CreditCard } from 'lucide-react'
import { ProductCard } from '@/components/product/product-card'
import { Product } from '@/types'

// Revalidar datos cada 0 segundos (siempre fresco) o poner un tiempo de caché (ej: 60)
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const supabase = createServerComponentClient({ cookies })

  // 1. Obtener productos destacados (últimos 8 cargados)
  const { data: latestProducts } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(8)

  return (
    <main className="min-h-screen bg-black text-white">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-voltix-blue rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-voltix-accent rounded-full mix-blend-screen filter blur-[128px] opacity-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] border border-voltix-blue/30 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="flex h-2 w-2 rounded-full bg-voltix-accent"></span>
            <span className="text-xs font-semibold tracking-wider text-gray-300 uppercase">
              Nueva Colección 2024
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 font-heading animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Tecnología que <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-voltix-blue to-[#60a5fa]">
              impulsa tu mundo
            </span>
          </h1>
          
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            Encuentra lo último en hardware, móviles y accesorios gaming.
            Potencia, diseño y rendimiento en un solo lugar.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
            <a href="#catalogo" className="px-8 py-4 bg-voltix-blue hover:bg-blue-600 text-white font-bold rounded-lg shadow-[0_0_20px_rgba(20,123,255,0.4)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
              Ver Catálogo <ChevronRight className="w-5 h-5" />
            </a>
            <button className="px-8 py-4 bg-[#1A1A1A] hover:bg-[#252525] border border-gray-800 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2">
              Ofertas Flash <Zap className="w-5 h-5 text-voltix-accent fill-current" />
            </button>
          </div>
        </div>
      </section>

      {/* --- FEATURES BANNER --- */}
      <section className="border-y border-gray-900 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <Truck className="w-8 h-8 text-voltix-blue" />
              <div>
                <h3 className="font-bold text-white">Envíos Rápidos</h3>
                <p className="text-sm text-gray-400">A todo el país en 24/48hs</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <CreditCard className="w-8 h-8 text-voltix-blue" />
              <div>
                <h3 className="font-bold text-white">Pagos Seguros</h3>
                <p className="text-sm text-gray-400">Tarjetas, Transferencia y Crypto</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <ShieldCheck className="w-8 h-8 text-voltix-blue" />
              <div>
                <h3 className="font-bold text-white">Garantía Oficial</h3>
                <p className="text-sm text-gray-400">12 meses en todos los productos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRODUCT GRID (REAL DATA) --- */}
      <section id="catalogo" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold flex items-center gap-3 font-heading">
                <span className="w-1 h-8 bg-voltix-blue rounded-full"></span>
                Últimos Ingresos
              </h2>
              <p className="text-gray-400 mt-2 ml-4">Lo más nuevo en tecnología ha llegado.</p>
            </div>
            <Link href="/catalogo" className="text-voltix-blue hover:text-white transition-colors flex items-center gap-1 text-sm font-semibold">
              Ver todo <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid de Productos */}
          {latestProducts && latestProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {latestProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-gray-800 rounded-2xl">
              <PackageSearch className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Aún no hay productos</h3>
              <p className="text-gray-400">
                Entra al panel de administrador para cargar tu inventario.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* --- FOOTER SIMPLE --- */}
      <footer className="bg-[#0A0A0A] border-t border-gray-900 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="text-voltix-blue w-6 h-6 fill-current" />
            <span className="text-2xl font-bold font-heading">VOLTIX</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 VOLTIX. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  )
}