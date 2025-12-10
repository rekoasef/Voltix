'use client'

import { Product } from '@/types'
import { ShoppingCart, PackageSearch } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-voltix-dark border border-gray-800 rounded-2xl overflow-hidden hover:border-voltix-blue transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,123,255,0.15)] flex flex-col h-full">
      
      {/* --- Imagen del Producto --- */}
      <Link href={`/product/${product.id}`} className="relative h-64 bg-black p-4 flex items-center justify-center overflow-hidden">
        {product.image_url ? (
          <div className="relative w-full h-full">
            {/* Usamos <img> simple para evitar conflictos de dominio en Next/Image por ahora */}
            <img 
              src={product.image_url} 
              alt={product.name} 
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-700">
            <PackageSearch className="w-12 h-12 mb-2 opacity-50" />
            <span className="text-xs">Sin imagen</span>
          </div>
        )}

        {/* Badge de Stock */}
        {product.stock <= 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
            Agotado
          </div>
        )}
      </Link>
      
      {/* --- Info del Producto --- */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-1">
          <span className="text-xs font-bold text-voltix-blue uppercase tracking-wider">
            {product.category || 'General'}
          </span>
        </div>
        
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-voltix-blue transition-colors">
            {product.name}
          </h3>
        </Link>
        
        {/* Espaciador para empujar el precio al fondo */}
        <div className="flex-1"></div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-800">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 font-medium">Precio</span>
            <span className="text-xl font-bold text-white font-heading">
              ${product.price.toFixed(2)}
            </span>
          </div>
          
          <button 
            disabled={product.stock <= 0}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-voltix-blue hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>
    </div>
  )
}