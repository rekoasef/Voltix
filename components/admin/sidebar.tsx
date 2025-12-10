'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Settings, 
  LogOut,
  Zap
} from 'lucide-react'
import { createClientSupabaseClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Package, label: 'Productos', href: '/admin/products' },
  { icon: ShoppingBag, label: 'Pedidos', href: '/admin/orders' },
  { icon: Users, label: 'Clientes', href: '/admin/customers' },
  { icon: Settings, label: 'Configuración', href: '/admin/settings' },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClientSupabaseClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.refresh()
    router.push('/login')
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-voltix-black border-r border-gray-800 flex flex-col z-50">
      {/* Header del Sidebar */}
      <div className="h-20 flex items-center px-6 border-b border-gray-800">
        <div className="flex items-center gap-2 text-voltix-blue">
          <div className="w-8 h-8 bg-voltix-blue rounded flex items-center justify-center text-white">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <span className="font-heading font-bold text-xl tracking-wider text-white">
            VOLTIX <span className="text-xs text-gray-500 font-normal ml-1">ADMIN</span>
          </span>
        </div>
      </div>

      {/* Menú de Navegación */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all group ${
                isActive 
                  ? 'bg-voltix-blue/10 text-voltix-blue' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-voltix-blue' : 'text-gray-500 group-hover:text-white'}`} />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer del Sidebar */}
      <div className="p-4 border-t border-gray-800">
        <button 
          onClick={handleSignOut}
          className="flex items-center gap-3 w-full px-3 py-3 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  )
}