import Link from 'next/link'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { Plus, Edit, PackageSearch } from 'lucide-react'
import { Product } from '@/types'
import { DeleteButton } from '@/components/admin/delete-button'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage() {
  const supabase = createServerComponentClient({ cookies })
  
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading text-white">Productos</h1>
          <p className="text-gray-400 mt-1">Gestiona el inventario de VOLTIX</p>
        </div>
        <Link 
          href="/admin/products/new" 
          className="bg-voltix-blue hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-voltix-blue/20"
        >
          <Plus className="w-5 h-5" />
          Nuevo Producto
        </Link>
      </div>

      <div className="bg-voltix-dark border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-900/50 text-gray-400 text-sm border-b border-gray-800">
              <th className="p-4 font-medium">Producto</th>
              <th className="p-4 font-medium">Precio</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">Categoría</th>
              <th className="p-4 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {products?.map((product: Product) => (
              <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-gray-800 flex items-center justify-center text-gray-500 overflow-hidden">
                      {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <PackageSearch className="w-5 h-5" />
                      )}
                    </div>
                    <span className="font-medium text-white">{product.name}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-300">${product.price.toFixed(2)}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    product.stock > 10 ? 'bg-green-500/10 text-green-500' : 
                    product.stock > 0 ? 'bg-yellow-500/10 text-yellow-500' : 
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {product.stock} un.
                  </span>
                </td>
                <td className="p-4 text-gray-400 text-sm">{product.category || '-'}</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {/* Botón Editar: Enlace a la página dinámica */}
                    <Link 
                      href={`/admin/products/${product.id}`}
                      className="p-2 hover:bg-voltix-blue hover:text-white rounded-lg text-gray-400 transition-colors"
                      title="Editar"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    
                    {/* Botón Eliminar: Componente Cliente */}
                    <DeleteButton productId={product.id} />
                  </div>
                </td>
              </tr>
            ))}

            {(!products || products.length === 0) && (
              <tr>
                <td colSpan={5} className="p-12 text-center text-gray-500">
                  <PackageSearch className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  No hay productos registrados aún.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}