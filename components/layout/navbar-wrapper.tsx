'use client'

import { usePathname } from 'next/navigation'

export default function NavbarWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  
  // Lista de rutas exactas donde NO queremos ver el Navbar
  const authRoutes = ['/login', '/signup']
  
  // 1. Si es una ruta de auth, ocultamos
  if (authRoutes.includes(pathname)) {
    return null
  }

  // 2. Si estamos dentro del panel de admin (cualquier ruta que empiece con /admin), ocultamos
  if (pathname.startsWith('/admin')) {
    return null
  }

  // Si estamos en la tienda pública, mostramos el Navbar
  return <>{children}</>
}