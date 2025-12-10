import { Package, DollarSign, ShoppingBag, Users } from 'lucide-react'

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div>
        <h1 className="text-3xl font-bold font-heading text-white">Dashboard</h1>
        <p className="text-gray-400 mt-2">Bienvenido al centro de control de VOLTIX.</p>
      </div>

      {/* Tarjetas de Resumen (KPIs Mock) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Ingresos Totales', value: '$24,500', icon: DollarSign, color: 'text-green-500' },
          { label: 'Pedidos Activos', value: '12', icon: ShoppingBag, color: 'text-voltix-blue' },
          { label: 'Productos', value: '48', icon: Package, color: 'text-voltix-accent' },
          { label: 'Clientes', value: '1,204', icon: Users, color: 'text-purple-500' },
        ].map((stat) => (
          <div key={stat.label} className="bg-voltix-dark p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Área de contenido futuro */}
      <div className="h-96 rounded-xl border-2 border-dashed border-gray-800 flex items-center justify-center text-gray-600 bg-voltix-dark/30">
        Próximamente: Gráficos de Ventas y Últimos Pedidos
      </div>
    </div>
  )
}