import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  
  // Creamos el cliente de Supabase específico para middleware
  // Esto permite leer y escribir cookies de sesión automáticamente
  const supabase = createMiddlewareClient({ req, res })

  // Refrescamos la sesión si ha expirado
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // --- Lógica de Protección de Rutas (Fase 1.7) ---
  
  const path = req.nextUrl.pathname

  // Si intenta acceder a rutas protegidas sin sesión
  if (!session && (path.startsWith('/admin') || path.startsWith('/profile'))) {
    const redirectUrl = req.nextUrl.clone()
    redirectUrl.pathname = '/login'
    return NextResponse.redirect(redirectUrl)
  }

  // Si tiene sesión e intenta entrar a login/signup, lo mandamos al home
  if (session && (path.startsWith('/login') || path.startsWith('/signup'))) {
    const redirectUrl = req.nextUrl.clone()
    redirectUrl.pathname = '/'
    return NextResponse.redirect(redirectUrl)
  }

  return res
}

// Configuración: A qué rutas afecta el middleware
export const config = {
  matcher: [
    /*
     * Coincide con todas las rutas excepto:
     * - _next/static (archivos estáticos)
     * - _next/image (optimización de imágenes)
     * - favicon.ico (icono)
     * - auth/callback (necesario para confirmar email)
     */
    '/((?!_next/static|_next/image|favicon.ico|auth/callback).*)',
  ],
}