import { ProductForm } from '@/components/admin/product-form'

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-heading text-white">Nuevo Producto</h1>
        <p className="text-gray-400 mt-1">Completa los detalles para añadir un ítem al catálogo.</p>
      </div>

      <ProductForm />
    </div>
  )
}