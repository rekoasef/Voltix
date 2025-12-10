import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { SignOutButton } from '@/components/auth/sign-out-button'
import { Zap, User, Menu } from 'lucide-react'
import { CartWidget } from '@/components/layout/cart-widget' // <--- 1. Importar

export default async function Navbar() {
  const cookieStore = cookies()
  const supabase = createServerComponentClient({ cookies: () => cookieStore })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* --- LOGO --- */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="w-10 h-10 bg-voltix-blue rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(20,123,255,0.5)]">
              <Zap className="text-white w-6 h-6 fill-current" />
            </div>
            <span className="text-2xl font-bold tracking-wider font-heading text-white">
              VOLTIX
            </span>
          </Link>

          {/* --- MENÚ ESCRITORIO --- */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" className="text-gray-300 hover:text-voltix-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Home
              </Link>
              <Link href="/catalogo" className="text-gray-300 hover:text-voltix-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Catálogo
              </Link>
            </div>
          </div>

          {/* --- ZONA DE USUARIO Y CARRITO --- */}
          <div className="hidden md:flex items-center gap-6">
            
            {/* 2. Usar el Widget del Carrito */}
            <CartWidget />

            {/* Lógica de Sesión */}
            {session ? (
              <div className="flex items-center gap-4 border-l border-gray-700 pl-6">
                <div className="flex flex-col text-right hidden lg:block">
                  <span className="text-xs text-gray-400">Hola,</span>
                  <span className="text-sm font-semibold text-white max-w-[150px] truncate">
                    {session.user.email?.split('@')[0]}
                  </span>
                </div>
                <SignOutButton />
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link 
                  href="/login"
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Ingresar
                </Link>
                <Link 
                  href="/signup"
                  className="bg-voltix-blue hover:bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all"
                >
                  Registrarse
                </Link>
              </div>
            )}
          </div>

          {/* Móvil */}
          <div className="md:hidden flex items-center gap-4">
             <CartWidget />
             <button className="text-gray-300 hover:text-white">
               <Menu className="w-8 h-8" />
             </button>
          </div>
        </div>
      </div>
    </nav>
  )
}