import './globals.css'
import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import Navbar from '@/components/layout/navbar'
import NavbarWrapper from '@/components/layout/navbar-wrapper'
import { CartProvider } from '@/context/cart-context' // <--- 1. Importamos el Contexto

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const montserrat = Montserrat({ 
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'VOLTIX | Tecnología que impulsa tu mundo',
  description: 'E-commerce líder en tecnología.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${montserrat.variable}`}>
      <body className={inter.className}>
        {/* 2. Envolvemos toda la app con CartProvider */}
        <CartProvider>
          <NavbarWrapper>
            <Navbar />
          </NavbarWrapper>
          
          {children}
        </CartProvider>
      </body>
    </html>
  )
}